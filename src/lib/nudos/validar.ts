import { WAYPOINTS, PASOS, RADIUS, TENSION } from "../../../content/nudos/as-de-guia";
import { alexander, arc, catmullRom, claridadMinima, cruces, estadoCuerda, type V3 } from "./geometria";

/** Muestras por tramo entre puntos de control (la ruta que se dibuja y se valida). */
export const PER_SEG = 24;

export interface Ruta { points: V3[]; cum: number[]; total: number; stops: number[] }

export function construirRuta(waypoints: { id: string; p: V3 }[] = WAYPOINTS, pasos: { to: string }[] = PASOS): Ruta {
  const points = catmullRom(waypoints.map((w) => w.p), PER_SEG);
  const cum = arc(points);
  const stops = pasos.map((p) => {
    const i = waypoints.findIndex((w) => w.id === p.to);
    if (i < 0) throw new Error(`Paso sin punto de ruta: ${p.to}`);
    return cum[i * PER_SEG];
  });
  return { points, cum, total: cum[cum.length - 1], stops };
}

/**
 * Cierra la cuerda uniendo la punta con el cabo de carga mediante un arco que pasa por detrás de todo
 * (la punta queda detrás del nudo), para poder calcular el tipo de nudo como en teoría de nudos.
 */
export function cierre(route: V3[]): V3[] {
  const last = route[route.length - 1], first = route[0];
  return [...route, [last[0], last[1], -8], [-9, last[1], -8], [-9, first[1] + 3, -8], [first[0], first[1] + 3, -8], [first[0], first[1], -8]];
}

export interface Informe {
  cruces: { sobre: string; bajo: string }[];
  alexander: number[];
  claridadMinima: number;
  diametro: number;
  estados: number;
  longitud: number;
}

export function validar(waypoints = WAYPOINTS, pasos = PASOS): Informe {
  const route = construirRuta(waypoints, pasos);
  const name = (pos: number) => waypoints[Math.min(Math.floor(pos / PER_SEG), waypoints.length - 1)].id;
  const closed = cierre(route.points);
  const lista = cruces(closed).list
    .filter((c) => c.a < route.points.length - 1 && c.b < route.points.length - 1)
    .map((c) => ({ sobre: name(c.over), bajo: name(c.under) }));
  let worst = Infinity, estados = 0;
  const step = route.total / 150;
  for (let s = 8; s <= route.total + 1e-6; s += step) {
    worst = Math.min(worst, claridadMinima(estadoCuerda(route.points, route.cum, s, 220), 4.5));
    estados++;
  }
  return { cruces: lista, alexander: alexander(closed), claridadMinima: worst, diametro: RADIUS * 2, estados, longitud: route.total };
}

/** Tramos de cuerda (en longitud de ruta) que se resaltan como «se tensan» en el paso final. */
export function tramosTension(ruta: Ruta, waypoints = WAYPOINTS): { id: string; desde: number; hasta: number }[] {
  const at = (id: string) => {
    const i = waypoints.findIndex((w) => w.id === id);
    if (i < 0) throw new Error(`Tensión: punto de ruta inexistente ${id}`);
    return ruta.cum[i * PER_SEG];
  };
  return TENSION.tramos.map((t) => ({ id: t.id, desde: at(t.desde), hasta: at(t.hasta) }));
}
