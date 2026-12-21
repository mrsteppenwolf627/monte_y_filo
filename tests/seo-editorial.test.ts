import { describe, expect, it } from "vitest";
import { EDITORIAL, editorialWords } from "../content/editorial";
import { META } from "../content/seo-meta";
import { DIRECTORIES } from "../content/products";
import { CLUSTERS, CLUSTER_IDS, type Cluster, type Sub } from "../content/clusters";
import { TOOLS, TOOL_IDS } from "../content/tools";
import { EBOOKS } from "../content/ebooks";
import { recommend } from "../src/lib/tools/selector";

const SPANISH_ONLY = ["es:home", "es:tools", "es:downloads", "es:gear", "es:ebooks", "es:info:about", "es:info:affiliates"];

describe("capa editorial", () => {
  it("cada entrada tiene un mínimo de texto propio", () => {
    for (const [k, e] of Object.entries(EDITORIAL)) expect(editorialWords(e), k).toBeGreaterThanOrEqual(90);
  });
  it("los hubs, subhubs, directorios y herramientas en español tienen texto y preguntas frecuentes", () => {
    const keys = [
      ...CLUSTER_IDS.map((c) => `es:hub:${c}`),
      ...CLUSTER_IDS.flatMap((c) => Object.keys((CLUSTERS[c] as Cluster).subs).map((s) => `es:sub:${c}/${s}`)),
      ...DIRECTORIES.map((d) => `es:dir:${d.id}`),
      ...TOOL_IDS.map((t) => `es:tool:${t}`),
      ...EBOOKS.map((b) => `es:ebook:${b.id}`),
      ...SPANISH_ONLY,
    ];
    for (const k of keys) expect(EDITORIAL[k], `falta ${k}`).toBeDefined();
    for (const k of keys.filter((x) => /:(hub|sub|dir|tool):/.test(x))) expect(EDITORIAL[k]!.faq?.length ?? 0, `FAQ de ${k}`).toBeGreaterThanOrEqual(3);
  });
  it("las herramientas inglesas y las páginas inglesas con subhub tienen texto", () => {
    for (const t of TOOL_IDS) expect(EDITORIAL[`en:tool:${t}`], t).toBeDefined();
    for (const c of CLUSTER_IDS) {
      const cl = CLUSTERS[c] as Cluster;
      if (cl.en) expect(EDITORIAL[`en:hub:${c}`], c).toBeDefined();
      for (const [s, st] of Object.entries(cl.subs as Record<string, Sub>)) if (st.en) expect(EDITORIAL[`en:sub:${c}/${s}`], `${c}/${s}`).toBeDefined();
    }
  });
  it("los enlaces internos son rutas absolutas bien formadas", () => {
    for (const [k, e] of Object.entries(EDITORIAL)) {
      const text = [...e.sections.flatMap((s) => [...(s.p ?? []), ...(s.ul ?? []), ...(s.ol ?? [])]), ...(e.faq ?? []).map((f) => f.a)].join("\n");
      for (const m of text.matchAll(/\]\(([^)]*)\)/g)) expect(m[1], `${k}: ${m[1]}`).toMatch(/^\/[a-z0-9\-/]*$/);
    }
  });
  it("no hay precios", () => {
    for (const [k, e] of Object.entries(EDITORIAL)) {
      const text = JSON.stringify(e);
      expect(text, k).not.toMatch(/\d\s?€|€\s?\d/i);
    }
  });
});

describe("metadescripciones propias", () => {
  it("miden entre 120 y 160 caracteres", () => {
    for (const [k, v] of Object.entries(META)) {
      expect(v.length, `${k}: ${v.length}`).toBeGreaterThanOrEqual(120);
      expect(v.length, `${k}: ${v.length}`).toBeLessThanOrEqual(160);
    }
  });
});

describe("selector de cuchillo (reglas descritas en la página de la herramienta)", () => {
  it("senderismo: navaja plegable de 60 a 90 mm", () => {
    const r = recommend({ use: "hike", wet: false, beginner: false });
    expect(r.type).toBe("folding");
    expect(r.bladeMm).toEqual([60, 90]);
  });
  it("tallar: fijo de 80 a 110 mm, 2,5 a 3,5 mm y carbono", () => {
    const r = recommend({ use: "carve", wet: false, beginner: false });
    expect([r.type, r.bladeMm, r.thicknessMm, r.steelKind]).toEqual(["fixed", [80, 110], [2.5, 3.5], "carbon"]);
  });
  it("trabajo duro: fijo de 100 a 130 mm y 3 a 4 mm; con humedad, inoxidable", () => {
    const r = recommend({ use: "rough", wet: true, beginner: true });
    expect([r.type, r.bladeMm, r.thicknessMm, r.steelKind]).toEqual(["fixed", [100, 130], [3, 4], "stainless"]);
  });
  it("cada herramienta tiene ruta propia en español", () => {
    for (const t of TOOL_IDS) expect(TOOLS[t].es.slug.length).toBeGreaterThan(0);
  });
});
