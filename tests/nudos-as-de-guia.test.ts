import { describe, expect, it } from "vitest";
import { PASOS, RADIUS, WAYPOINTS } from "../content/nudos/as-de-guia";
import { alexander } from "../src/lib/nudos/geometria";
import { cierre, construirRuta, tramosTension, validar } from "../src/lib/nudos/validar";
import type { V3 } from "../src/lib/nudos/geometria";

describe("as de guía: la trayectoria de la cuerda es un as de guía", () => {
  const informe = validar();

  it("el cierre de la cuerda es el nudo 6₂ (Δ = 1 − 3t + 3t² − 3t³ + t⁴), el tipo que da Wikipedia para el as de guía", () => {
    expect(informe.alexander).toEqual([1, -3, 3, -3, 1]);
  });

  it("los seis cruces del diagrama son los de la descripción («conejo, agujero, árbol»)", () => {
    expect(informe.cruces).toEqual([
      { sobre: "arriba-2", bajo: "arbol" }, // sube por delante del firme
      { sobre: "arbol", bajo: "detras-1" }, // vuelve por detrás del firme
      { sobre: "cruce", bajo: "arbol" }, // el seno: la punta sobre el firme
      { sobre: "seno-2", bajo: "ojo-5" }, // el ojo llega por debajo del seno
      { sobre: "sale-seno", bajo: "seno-5" }, // sale por delante del seno
      { sobre: "entra-seno-1", bajo: "seno-6" }, // vuelve a entrar por delante
    ]);
  });

  it("control negativo: dar la vuelta al firme en sentido contrario NO da un as de guía", () => {
    const mal = WAYPOINTS.map((w) => ({ id: w.id, p: [...w.p] as V3 }));
    const z = (id: string, v: number) => { mal.find((m) => m.id === id)!.p[2] = v; };
    z("arriba-2", -0.9); z("delante-arbol", -0.9); z("derecha-1", -0.5); z("derecha-2", 0.2); z("derecha-3", 0.9); z("detras-1", 1.0); z("detras-arbol", 1.0);
    const a = alexander(cierre(construirRuta(mal).points));
    expect(a).not.toEqual([1, -3, 3, -3, 1]);
    expect(a).toEqual([1, -2, 3, -2, 1]); // dos nudos de trébol unidos, como dos medios cotes
  });

  it("en ningún momento del tendido los tramos se atraviesan (distancia ≥ diámetro de cuerda)", () => {
    expect(informe.estados).toBeGreaterThan(100);
    expect(informe.claridadMinima).toBeGreaterThanOrEqual(informe.diametro);
    expect(informe.diametro).toBeCloseTo(RADIUS * 2);
  });

  it("los pasos avanzan por la ruta y acaban en la punta; solo el último es el paso final", () => {
    const r = construirRuta();
    expect(r.stops.every((s, i) => i === 0 || s >= r.stops[i - 1])).toBe(true);
    expect(r.stops.at(-1)).toBeCloseTo(r.total);
    expect(PASOS.length).toBe(7);
    expect(PASOS.filter((p) => p.final).map((p) => p.id)).toEqual(["aprieta"]);
    expect(PASOS.at(-1)!.final).toBe(true);
    expect(r.stops.at(-1)).toBeCloseTo(r.stops.at(-2)!); // el nudo ya estaba hecho: el último paso solo resalta
  });

  it("el paso final resalta el firme y el ojo, que son tramos válidos de la cuerda", () => {
    const r = construirRuta();
    const t = tramosTension(r);
    expect(t.map((x) => x.id)).toEqual(["firme", "ojo"]);
    for (const x of t) { expect(x.hasta).toBeGreaterThan(x.desde); expect(x.hasta).toBeLessThanOrEqual(r.total); }
    expect(t[0].desde).toBe(0); // el firme empieza en el cabo de carga
  });
});
