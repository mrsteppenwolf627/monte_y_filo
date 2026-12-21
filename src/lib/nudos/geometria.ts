/**
 * Geometría de cuerdas para el visor de nudos y su validación. Sin dependencias.
 * La cuerda es una curva 3D (x derecha, y arriba, z hacia quien mira). Se valida
 * proyectando sobre z: cruces con su orden por encima/debajo, claridad entre tramos
 * e invariante de teoría de nudos (polinomio de Alexander) del cierre.
 */
export type V3 = [number, number, number];

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const dist = (a: V3, b: V3) => len(sub(a, b));

/** Catmull-Rom centrípeta por los puntos de control (pasa por todos ellos). */
export function catmullRom(pts: V3[], perSeg = 24): V3[] {
  const out: V3[] = [];
  const n = pts.length;
  const P = (i: number): V3 => (i < 0 ? sub(mul(pts[0], 2), pts[1]) : i >= n ? sub(mul(pts[n - 1], 2), pts[n - 2]) : pts[i]);
  for (let i = 0; i < n - 1; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const t0 = 0, t1 = t0 + Math.sqrt(dist(p0, p1)) || 1e-6, t2 = t1 + Math.sqrt(dist(p1, p2)) || 1e-6, t3 = t2 + Math.sqrt(dist(p2, p3)) || 1e-6;
    for (let k = 0; k < perSeg; k++) {
      const t = t1 + ((t2 - t1) * k) / perSeg;
      const lerp = (a: V3, b: V3, ta: number, tb: number): V3 => add(mul(a, (tb - t) / (tb - ta)), mul(b, (t - ta) / (tb - ta)));
      const a1 = lerp(p0, p1, t0, t1), a2 = lerp(p1, p2, t1, t2), a3 = lerp(p2, p3, t2, t3);
      const b1 = lerp(a1, a2, t0, t2), b2 = lerp(a2, a3, t1, t3);
      out.push(lerp(b1, b2, t1, t2));
    }
  }
  out.push(pts[n - 1]);
  return out;
}

/** Longitud acumulada de cada punto de una polilínea. */
export function arc(poly: V3[]): number[] {
  const a = [0];
  for (let i = 1; i < poly.length; i++) a.push(a[i - 1] + dist(poly[i], poly[i - 1]));
  return a;
}

/** Punto y tangente a distancia s de la polilínea. */
export function at(poly: V3[], cum: number[], s: number): { p: V3; t: V3 } {
  const total = cum[cum.length - 1];
  const ss = Math.min(Math.max(s, 0), total);
  let lo = 0, hi = cum.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= ss) lo = m; else hi = m; }
  const seg = sub(poly[hi], poly[lo]);
  const l = len(seg) || 1;
  const f = (ss - cum[lo]) / l;
  return { p: add(poly[lo], mul(seg, f)), t: mul(seg, 1 / l) };
}

/**
 * Estado de la cuerda cuando la punta de trabajo ha recorrido s a lo largo de la ruta:
 * solo se muestra la cuerda ya colocada (el resto sigue fuera de cuadro) más un pequeño
 * remate recto `stub` para que la punta no sea plana. N puntos equidistantes.
 * Si se muestra la cuerda entera (s = total) no hay remate.
 */
export function estadoCuerda(route: V3[], cum: number[], s: number, n: number, stub = 0.8): V3[] {
  const total = cum[cum.length - 1];
  const ss = Math.min(Math.max(s, 0), total);
  const tip = at(route, cum, ss);
  const len = ss + (ss < total - 1e-6 ? stub : 0);
  const out: V3[] = [];
  for (let i = 0; i < n; i++) {
    const u = (len * i) / (n - 1);
    out.push(u <= ss ? at(route, cum, u).p : add(tip.p, mul(tip.t, u - ss)));
  }
  return out;
}

export interface Cruce { a: number; b: number; over: number; under: number; sign: number }

/** Cruces de la proyección (x,y) de una polilínea CERRADA (el último punto enlaza con el primero). */
export function cruces(poly: V3[]): { list: Cruce[]; pos: Map<number, number> } {
  const n = poly.length;
  const seg = (i: number): [V3, V3] => [poly[i], poly[(i + 1) % n]];
  const list: Cruce[] = [];
  for (let i = 0; i < n; i++) {
    const [p, q] = seg(i);
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      const [r, s] = seg(j);
      const d1x = q[0] - p[0], d1y = q[1] - p[1], d2x = s[0] - r[0], d2y = s[1] - r[1];
      const den = d1x * d2y - d1y * d2x;
      if (Math.abs(den) < 1e-12) continue;
      const t = ((r[0] - p[0]) * d2y - (r[1] - p[1]) * d2x) / den;
      const u = ((r[0] - p[0]) * d1y - (r[1] - p[1]) * d1x) / den;
      if (t < 0 || t >= 1 || u < 0 || u >= 1) continue;
      const za = p[2] + (q[2] - p[2]) * t, zb = r[2] + (s[2] - r[2]) * u;
      if (Math.abs(za - zb) < 1e-9) throw new Error(`Cruce sin separación en z (tramos ${i} y ${j})`);
      const pa = i + t, pb = j + u; // posición a lo largo de la curva (en tramos)
      const aOver = za > zb;
      const over = aOver ? pa : pb, under = aOver ? pb : pa;
      const dO = aOver ? [d1x, d1y] : [d2x, d2y], dU = aOver ? [d2x, d2y] : [d1x, d1y];
      list.push({ a: pa, b: pb, over, under, sign: Math.sign(dO[0] * dU[1] - dO[1] * dU[0]) });
    }
  }
  return { list, pos: new Map() };
}

/** Secuencia de cruces recorriendo la curva: +1 por encima, -1 por debajo, con id de cruce. */
export function secuenciaGauss(list: Cruce[]): { id: number; over: boolean }[] {
  const ev: { p: number; id: number; over: boolean }[] = [];
  list.forEach((c, id) => { ev.push({ p: c.over, id, over: true }); ev.push({ p: c.under, id, over: false }); });
  return ev.sort((x, y) => x.p - y.p).map(({ id, over }) => ({ id, over }));
}

// --- Aritmética exacta para el determinante ---------------------------------
const gcd = (a: bigint, b: bigint): bigint => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
class Q { constructor(public n: bigint, public d: bigint = 1n) { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; this.n = n / g; this.d = d / g; }
  add(o: Q) { return new Q(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o: Q) { return new Q(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o: Q) { return new Q(this.n * o.n, this.d * o.d); }
  div(o: Q) { return new Q(this.n * o.d, this.d * o.n); }
  zero() { return this.n === 0n; } }

function det(m: Q[][]): Q {
  const n = m.length;
  let d = new Q(1n);
  const a = m.map((r) => r.slice());
  for (let c = 0; c < n; c++) {
    let p = c;
    while (p < n && a[p][c].zero()) p++;
    if (p === n) return new Q(0n);
    if (p !== c) { [a[p], a[c]] = [a[c], a[p]]; d = d.mul(new Q(-1n)); }
    d = d.mul(a[c][c]);
    for (let r = c + 1; r < n; r++) {
      const f = a[r][c].div(a[c][c]);
      for (let k = c; k < n; k++) a[r][k] = a[r][k].sub(f.mul(a[c][k]));
    }
  }
  return d;
}

/** Polinomio de Alexander (coeficientes enteros, normalizado: sin potencias de t sobrantes, coef. de grado 0 positivo). */
export function alexander(poly: V3[]): number[] {
  const { list } = cruces(poly);
  const m = list.length;
  if (m < 3) return [1];
  const unders = list.map((c, i) => ({ p: c.under, i })).sort((x, y) => x.p - y.p);
  const arcOf = (p: number) => { // arco que contiene la posición p (los arcos acaban en cada paso por debajo)
    let k = -1;
    for (let q = 0; q < m; q++) if (unders[q].p < p) k = q;
    return k < 0 ? m - 1 : k; // antes del primer paso por debajo = último arco
  };
  const rank = new Map<number, number>();
  unders.forEach((u, k) => rank.set(u.i, k));
  const polyAt = (t: bigint): Q[][] => {
    const T = new Q(t);
    const rows: Q[][] = [];
    list.forEach((c, i) => {
      const row = Array.from({ length: m }, () => new Q(0n));
      const k = rank.get(i)!; // el arco k termina... el que entra es el anterior a k
      const inArc = (k + m - 1) % m, outArc = k;
      const over = arcOf(c.over);
      row[over] = row[over].add(new Q(1n).sub(T));
      if (c.sign > 0) { row[inArc] = row[inArc].add(T); row[outArc] = row[outArc].sub(new Q(1n)); }
      else { row[outArc] = row[outArc].add(T); row[inArc] = row[inArc].sub(new Q(1n)); }
      rows.push(row);
    });
    return rows.slice(1).map((r) => r.slice(1));
  };
  // det es un polinomio de grado <= m-1: evaluar en m puntos e interpolar (Newton).
  const xs = Array.from({ length: m }, (_, i) => BigInt(i + 2));
  const ys = xs.map((x) => det(polyAt(x)));
  const coef: Q[] = ys.slice();
  for (let j = 1; j < m; j++) for (let i = m - 1; i >= j; i--) coef[i] = coef[i].sub(coef[i - 1]).div(new Q(xs[i] - xs[i - j]));
  // Newton -> monomios
  let p: Q[] = [coef[m - 1]];
  for (let i = m - 2; i >= 0; i--) {
    const np: Q[] = Array.from({ length: p.length + 1 }, () => new Q(0n));
    p.forEach((c, k) => { np[k + 1] = np[k + 1].add(c); np[k] = np[k].sub(c.mul(new Q(xs[i]))); });
    np[0] = np[0].add(coef[i]);
    p = np;
  }
  if (p.some((c) => c.d !== 1n)) throw new Error("Alexander no entero: diagrama incoherente");
  let ints = p.map((c) => Number(c.n));
  while (ints.length && ints[ints.length - 1] === 0) ints.pop();
  while (ints.length && ints[0] === 0) ints.shift();
  if (!ints.length) return [0];
  if (ints[0] < 0) ints = ints.map((x) => -x);
  return ints;
}

/** Distancia mínima entre puntos de la curva separados más de `gap` de longitud de cuerda. */
export function claridadMinima(poly: V3[], gap: number): number {
  const cum = arc(poly);
  let best = Infinity;
  // densificar para no depender del muestreo
  for (let i = 0; i < poly.length; i++) for (let j = i + 1; j < poly.length; j++) {
    if (cum[j] - cum[i] <= gap) continue;
    const d = dist(poly[i], poly[j]);
    if (d < best) best = d;
  }
  return best;
}
