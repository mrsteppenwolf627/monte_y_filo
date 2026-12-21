import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { arc, catmullRom, estadoCuerda, type V3 } from "../../lib/nudos/geometria";

/**
 * Visor 3D de un nudo. La cuerda es una curva (Catmull-Rom por puntos de control) sobre la que la punta
 * de trabajo avanza paso a paso; se dibuja como un tubo de topología fija cuyos vértices se recalculan
 * en cada fotograma. Three.js se carga solo al hacerse visible. Sin WebGL (o sin JS) queda el dibujo SVG.
 */
interface Props {
  waypoints: V3[];
  perSeg: number;
  /** Índice del punto de control donde acaba cada paso. */
  stopIdx: number[];
  steps: { title: string; text: string; cam: { target: V3; dist: number }; final?: boolean }[];
  /** Paso final: tramos (longitud de ruta) y flechas de lo que se tensa al apretar. */
  tension: { tramos: { desde: number; hasta: number }[]; flechas: { en: V3; dir: V3 }[] };
  radius: number;
  staticSrc: string[];
  locale?: "es" | "en";
}

const T = {
  es: { prev: "Paso anterior", next: "Paso siguiente", play: "Reproducir", pause: "Pausa", restart: "Volver al inicio", mirror: "Espejo (zurdos)", speed: "Velocidad", step: "Paso", of: "de", help: "Arrastra para girar, rueda o pellizco para acercar. Teclas: ← → pasos, espacio reproduce.", loading: "Cargando visor 3D…", fallback: "Tu navegador no puede mostrar el visor 3D; se muestran los dibujos de cada paso.", region: "Visor 3D del nudo" },
  en: { prev: "Previous step", next: "Next step", play: "Play", pause: "Pause", restart: "Back to start", mirror: "Mirror (left-handed)", speed: "Speed", step: "Step", of: "of", help: "Drag to rotate, wheel or pinch to zoom. Keys: ← → steps, space plays.", loading: "Loading 3D viewer…", fallback: "Your browser can't show the 3D viewer; the step drawings are shown instead.", region: "3D knot viewer" },
};

const N = 240, SIDES = 12, TIP_LEN = 4.5;

export default function NudoVisor({ waypoints, perSeg, stopIdx, steps, tension, radius, staticSrc, locale = "es" }: Props) {
  const t = T[locale];
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{ goto: (i: number, instant?: boolean) => void; setMirror: (m: boolean) => void; setPlaying: (p: boolean) => void; setSpeed: (v: number) => void } | null>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [mirror, setMirror] = useState(false);
  const [state, setState] = useState<"ssr" | "loading" | "ready" | "fallback">("ssr");
  const route = useMemo(() => { const pts = catmullRom(waypoints, perSeg); return { pts, cum: arc(pts) }; }, [waypoints, perSeg]);
  const stops = useMemo(() => stopIdx.map((i) => route.cum[i * perSeg]), [route, stopIdx, perSeg]);

  const stepRef = useRef(step); stepRef.current = step;
  const playingRef = useRef(playing); playingRef.current = playing;

  const go = useCallback((i: number, instant = false) => {
    const k = Math.max(0, Math.min(steps.length - 1, i));
    setStep(k);
    api.current?.goto(k, instant);
  }, [steps.length]);

  // Resalta en la lista de pasos (HTML estático de la página) el paso actual.
  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-paso]").forEach((el) => { el.toggleAttribute("data-activo", Number(el.dataset.paso) === step); });
  }, [step]);

  useEffect(() => {
    let disposed = false;
    let raf = 0;
    let cleanup = () => {};
    setState("loading");
    (async () => {
      let THREE: typeof import("three");
      let OrbitControls: typeof import("three/examples/jsm/controls/OrbitControls.js").OrbitControls;
      try {
        THREE = await import("three");
        ({ OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js"));
      } catch { if (!disposed) setState("fallback"); return; }
      const el = host.current;
      if (disposed || !el) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      } catch { setState("fallback"); return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      const canvas = renderer.domElement;
      canvas.setAttribute("aria-hidden", "true");
      canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;display:block";
      el.appendChild(canvas);

      const css = getComputedStyle(el);
      const col = (v: string, d: string) => new THREE.Color(css.getPropertyValue(v).trim() || d);
      const tipCol = col("--signal", "#c85a32"), tenCol = new THREE.Color("#1f7a4d");
      const ropeCol = col("--ink", "#1c1e1b").lerp(col("--card", "#eae5d9"), 0.38); // gris cálido, legible sobre el fondo en claro y oscuro

      const scene = new THREE.Scene();
      const root = new THREE.Group();
      scene.add(root);
      scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8576, 1.55));
      const sun = new THREE.DirectionalLight(0xffffff, 1.9); sun.position.set(4, 7, 10); scene.add(sun);
      const camera = new THREE.PerspectiveCamera(32, 4 / 3, 0.5, 200);
      camera.position.set(0.8, 0.9, 1).normalize().multiplyScalar(18);
      const controls = new OrbitControls(camera, canvas);
      controls.enablePan = false; controls.minDistance = 7; controls.maxDistance = 40; controls.enableDamping = false;

      // Tubo de topología fija
      const ring = SIDES + 1;
      const pos = new Float32Array(N * ring * 3), nor = new Float32Array(N * ring * 3), colr = new Float32Array(N * ring * 3);
      const idx: number[] = [];
      for (let i = 0; i < N - 1; i++) for (let j = 0; j < SIDES; j++) { const a = i * ring + j, b = a + ring; idx.push(a, b, a + 1, a + 1, b, b + 1); }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(colr, 3));
      geo.setIndex(idx);
      const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 });
      const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; root.add(mesh);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(radius, 16, 12), new THREE.MeshStandardMaterial({ color: tipCol, roughness: 0.82 }));
      cap.frustumCulled = false; root.add(cap);
      // Flechas del paso final: hacia dónde se tira de cada cabo
      const flechas = new THREE.Group(); flechas.visible = false; root.add(flechas);
      const arrowMat = new THREE.MeshStandardMaterial({ color: tenCol, roughness: 0.6 });
      const arrowGeos: InstanceType<typeof THREE.BufferGeometry>[] = [];
      tension.flechas.forEach((fl) => {
        const g = new THREE.Group();
        const shaft = new THREE.CylinderGeometry(0.2, 0.2, 2, 12); shaft.translate(0, 1, 0);
        const head = new THREE.ConeGeometry(0.62, 1.5, 16); head.translate(0, 2.75, 0);
        arrowGeos.push(shaft, head);
        g.add(new THREE.Mesh(shaft, arrowMat), new THREE.Mesh(head, arrowMat));
        g.position.set(fl.en[0], fl.en[1], fl.en[2]);
        g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(fl.dir[0], fl.dir[1], fl.dir[2]).normalize());
        flechas.add(g);
      });

      const total = route.cum[route.cum.length - 1];
      const rad = radius;
      const v = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
      const norm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
      const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

      function build(s: number, hl = 0) {
        const p = estadoCuerda(route.pts, route.cum, s, N);
        const len = s + (s < total - 1e-6 ? 0.8 : 0);
        let nrm: V3 = [0, 0, 1];
        let prevT: V3 = norm(v(p[1], p[0]));
        if (Math.abs(prevT[2]) > 0.9) nrm = [1, 0, 0];
        for (let i = 0; i < N; i++) {
          const tg = norm(i === 0 ? v(p[1], p[0]) : i === N - 1 ? v(p[i], p[i - 1]) : v(p[i + 1], p[i - 1]));
          // transporte paralelo del marco
          const d = nrm[0] * tg[0] + nrm[1] * tg[1] + nrm[2] * tg[2];
          nrm = norm([nrm[0] - tg[0] * d, nrm[1] - tg[1] * d, nrm[2] - tg[2] * d]);
          const bn = cross(tg, nrm);
          const u = (len * i) / (N - 1);
          const k = Math.min(1, Math.max(0, (u - (len - TIP_LEN)) / 1.5)); // 0 cuerda, 1 punta
          const tk = hl > 0 && tension.tramos.some((t) => u >= t.desde && u <= t.hasta) ? hl : 0;
          const base = ropeCol.clone().lerp(tenCol, tk);
          for (let j = 0; j <= SIDES; j++) {
            const ang = (j / SIDES) * Math.PI * 2;
            const c = Math.cos(ang), sn = Math.sin(ang);
            const nx = c * nrm[0] + sn * bn[0], ny = c * nrm[1] + sn * bn[1], nz = c * nrm[2] + sn * bn[2];
            const o = (i * ring + j) * 3;
            pos[o] = p[i][0] + nx * rad; pos[o + 1] = p[i][1] + ny * rad; pos[o + 2] = p[i][2] + nz * rad;
            nor[o] = nx; nor[o + 1] = ny; nor[o + 2] = nz;
            const sh = 0.88 + 0.12 * Math.sin(u * 5.2 + ang * 2); // torsión de la cuerda
            colr[o] = (base.r * (1 - k) + tipCol.r * k) * sh;
            colr[o + 1] = (base.g * (1 - k) + tipCol.g * k) * sh;
            colr[o + 2] = (base.b * (1 - k) + tipCol.b * k) * sh;
          }
        }
        flechas.visible = hl > 0.02; flechas.scale.setScalar(Math.max(0.01, hl));
        cap.position.set(p[N - 1][0], p[N - 1][1], p[N - 1][2]);
        cap.visible = true;
        (geo.attributes.position as InstanceType<typeof THREE.BufferAttribute>).needsUpdate = true;
        (geo.attributes.normal as InstanceType<typeof THREE.BufferAttribute>).needsUpdate = true;
        (geo.attributes.color as InstanceType<typeof THREE.BufferAttribute>).needsUpdate = true;
      }

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const anim = { s: stops[0], target: stops[0], hl: 0, hlT: 0, speed: 1, wait: 0, camT: [0, 0, 0] as V3, camD: 18, camTween: false, last: 0, running: false };
      const setCam = (i: number, instant: boolean) => {
        anim.camT = steps[i].cam.target; anim.camD = steps[i].cam.dist; anim.camTween = !instant;
        if (instant) applyCam(1);
      };
      const applyCam = (f: number) => {
        const tg = controls.target;
        tg.set(tg.x + (anim.camT[0] - tg.x) * f, tg.y + (anim.camT[1] - tg.y) * f, tg.z + (anim.camT[2] - tg.z) * f);
        const dir = camera.position.clone().sub(tg).normalize();
        const cur = camera.position.distanceTo(tg);
        camera.position.copy(tg.clone().add(dir.multiplyScalar(cur + (anim.camD - cur) * f)));
        camera.lookAt(tg);
      };
      const render = () => renderer.render(scene, camera);
      const frame = (now: number) => {
        anim.running = false;
        const dt = Math.min(0.05, (now - anim.last) / 1000 || 0.016); anim.last = now;
        let active = false;
        if (Math.abs(anim.hl - anim.hlT) > 1e-3) {
          anim.hl += Math.sign(anim.hlT - anim.hl) * Math.min(Math.abs(anim.hlT - anim.hl), dt * 2.2 * anim.speed);
          build(anim.s, anim.hl); active = true;
        }
        if (Math.abs(anim.s - anim.target) > 1e-3) {
          const diff = anim.target - anim.s, rate = 12 * anim.speed * (0.3 + 0.7 * Math.min(1, Math.abs(diff) / 5));
          anim.s += Math.sign(diff) * Math.min(Math.abs(diff), rate * dt);
          build(anim.s, anim.hl); active = true;
        } else if (playingRef.current) {
          anim.wait += dt;
          if (anim.wait > 1.1 / anim.speed) {
            anim.wait = 0;
            if (stepRef.current < steps.length - 1) { const nx = stepRef.current + 1; setStep(nx); anim.target = stops[nx]; anim.hlT = steps[nx].final ? 1 : 0; setCam(nx, false); }
            else setPlaying(false);
          }
          active = playingRef.current;
        }
        if (anim.camTween) { applyCam(1 - Math.exp(-5 * dt)); const d = camera.position.distanceTo(controls.target); if (Math.abs(d - anim.camD) < 0.05) anim.camTween = false; active = true; }
        render();
        if (active) kick();
      };
      const kick = () => { if (!anim.running && !disposed) { anim.running = true; anim.last = performance.now(); raf = requestAnimationFrame(frame); } };

      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); render();
      };
      const ro = new ResizeObserver(resize); ro.observe(el);
      controls.addEventListener("change", render);
      const onCtx = (e: Event) => { e.preventDefault(); setState("fallback"); };
      canvas.addEventListener("webglcontextlost", onCtx);

      api.current = {
        goto: (i, instant) => { anim.target = stops[i]; anim.hlT = steps[i].final ? 1 : 0; anim.wait = 0; setCam(i, !!instant || reduce); if (instant || reduce) { anim.s = stops[i]; anim.hl = anim.hlT; build(anim.s, anim.hl); render(); } else kick(); },
        setMirror: (m) => { root.scale.x = m ? -1 : 1; render(); },
        setPlaying: (p) => { if (p) { anim.wait = 0; if (reduce) return; kick(); } },
        setSpeed: (sp) => { anim.speed = sp; },
      };
      anim.s = stops[0]; build(anim.s, 0); setCam(0, true); resize();
      setState("ready");
      cleanup = () => {
        cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); canvas.removeEventListener("webglcontextlost", onCtx);
        geo.dispose(); mat.dispose(); arrowGeos.forEach((g) => g.dispose()); arrowMat.dispose(); cap.geometry.dispose(); (cap.material as InstanceType<typeof THREE.Material>).dispose(); renderer.dispose(); canvas.remove(); api.current = null;
      };
    })();
    return () => { disposed = true; cleanup(); };
  }, [route, stops, steps, radius, tension]);

  useEffect(() => { api.current?.setMirror(mirror); }, [mirror]);
  useEffect(() => { api.current?.setSpeed(speed); }, [speed]);
  useEffect(() => { api.current?.setPlaying(playing); }, [playing]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(step + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(step - 1); }
    else if (e.key === " " && (e.target as HTMLElement).tagName !== "BUTTON") { e.preventDefault(); setPlaying((p) => !p); }
  };

  return (
    <div className="visor" role="region" aria-label={t.region} onKeyDown={onKey}>
      <div className="visor-lienzo" ref={host} tabIndex={0}>
        {state !== "ready" && <img src={staticSrc[step]} alt={steps[step].title} width={1340} height={1000} loading="eager" decoding="async" />}
        {state === "loading" && <p className="visor-estado" aria-live="polite">{t.loading}</p>}
      </div>
      {state === "fallback" && <p className="visor-estado" role="status">{t.fallback}</p>}
      <p className="visor-paso" aria-live="polite"><span className="tick">{t.step} {step + 1} {t.of} {steps.length}</span> <strong>{steps[step].title}</strong></p>
      <div className="visor-controles">
        <button type="button" onClick={() => go(0)} aria-label={t.restart} disabled={step === 0}>⏮</button>
        <button type="button" onClick={() => go(step - 1)} aria-label={t.prev} disabled={step === 0}>◀</button>
        <button type="button" onClick={() => setPlaying((p) => !p)} aria-pressed={playing} aria-label={playing ? t.pause : t.play} disabled={state !== "ready"}>{playing ? "⏸" : "▶"}</button>
        <button type="button" onClick={() => go(step + 1)} aria-label={t.next} disabled={step === steps.length - 1}>▶|</button>
        <label className="visor-sel">{t.speed}
          <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
            <option value={0.5}>0,5×</option><option value={1}>1×</option><option value={2}>2×</option>
          </select>
        </label>
        <button type="button" onClick={() => setMirror((m) => !m)} aria-pressed={mirror} disabled={state !== "ready"}>{t.mirror}</button>
      </div>
      <ol className="visor-puntos" aria-hidden="true">
        {steps.map((s, i) => <li key={s.title}><button type="button" tabIndex={-1} className={i === step ? "on" : i < step ? "hecho" : ""} onClick={() => go(i)} title={s.title}>{i + 1}</button></li>)}
      </ol>
      <p className="meta visor-ayuda">{t.help}</p>
    </div>
  );
}
