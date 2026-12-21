import { PASOS, RADIUS, TENSION } from "../../../content/nudos/as-de-guia";
import { construirRuta, tramosTension } from "./validar";
import { estadoCuerda, type V3 } from "./geometria";

/** Colores del dibujo estático (siempre sobre fondo claro propio: se usa como imagen). */
export const COLORES = { fondo: "#eae5d9", cuerda: "#23382c", punta: "#c85a32", tension: "#1f7a4d", halo: "#eae5d9" };

const f = (n: number) => (Math.round(n * 100) / 100).toString();

/** Dibujo estático (proyección frontal) de la cuerda en el paso `i`, con huecos en los cruces. */
export function svgPaso(i: number): string {
  const ruta = construirRuta();
  const paso = PASOS[i];
  const { target, dist } = paso.cam;
  const w = dist * 1.34, h = dist; // 4:3
  const x0 = target[0] - w / 2, y0 = -(target[1] + h / 2); // y del SVG hacia abajo
  const px = (p: V3): [number, number] => [p[0], -p[1]];
  const N = 240;
  const pts = estadoCuerda(ruta.points, ruta.cum, ruta.stops[i], N);
  const lenVis = ruta.stops[i] + (i < PASOS.length - 1 ? 0.8 : 0);
  const SEG = 6;
  const trozos: { z: number; d: string; punta: boolean; tension: boolean }[] = [];
  const tens = paso.final ? tramosTension(ruta) : [];
  for (let a = 0; a < N - 1; a += SEG - 1) {
    const b = Math.min(a + SEG, N - 1);
    const trozo = pts.slice(a, b + 1);
    const d = "M" + trozo.map((p) => px(p).map(f).join(" ")).join("L");
    const zMedia = trozo.reduce((s, p) => s + p[2], 0) / trozo.length;
    const u = (lenVis * (a + b) / 2) / (N - 1);
    trozos.push({ z: zMedia, d, punta: lenVis - u < 4.5, tension: tens.some((t) => u >= t.desde && u <= t.hasta) });
  }
  trozos.sort((p, q) => p.z - q.z);
  const ancho = RADIUS * 2;
  const cuerpo = trozos
    .map((t) => `<path d="${t.d}" stroke="${COLORES.halo}" stroke-width="${f(ancho + 0.34)}" stroke-linecap="butt"/><path d="${t.d}" stroke="${t.punta ? COLORES.punta : t.tension ? COLORES.tension : COLORES.cuerda}" stroke-width="${f(ancho)}"/>`)
    .join("");
  const [tx, ty] = px(pts[N - 1]);
  const flechas = paso.final ? TENSION.flechas.map((fl) => {
    const [ax, ay] = px(fl.en as V3);
    const dx = fl.dir[0], dy = -fl.dir[1], nx = -dy, ny = dx;
    const L = 1.9, A = 0.75; // largo y mitad del ancho de la cabeza
    const bx = ax + dx * L, by = ay + dy * L;
    return `<path d="M${f(ax - dx * 1.6)} ${f(ay - dy * 1.6)}L${f(bx)} ${f(by)}" stroke="${COLORES.tension}" stroke-width="0.34" fill="none" stroke-linecap="round"/><path d="M${f(bx + dx * 1.2)} ${f(by + dy * 1.2)}L${f(bx + nx * A)} ${f(by + ny * A)}L${f(bx - nx * A)} ${f(by - ny * A)}Z" fill="${COLORES.tension}"/>`;
  }).join("") : "";
  const alt = `Paso ${i + 1} de ${PASOS.length}: ${paso.title}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${f(x0)} ${f(y0)} ${f(w)} ${f(h)}" role="img" aria-label="${alt}"><title>${alt}</title><rect x="${f(x0)}" y="${f(y0)}" width="${f(w)}" height="${f(h)}" fill="${COLORES.fondo}"/><g fill="none" stroke-linecap="round" stroke-linejoin="round">${cuerpo}</g>${flechas}<circle cx="${f(tx)}" cy="${f(ty)}" r="${f(RADIUS)}" fill="${COLORES.punta}"/></svg>\n`;
}
