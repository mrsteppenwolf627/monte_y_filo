import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { ALL_FICHAS, FICHAS, passesGate, ficha_words } from "../content/fichas";
import { DIRECTORIES } from "../content/products";

const guideKeys = new Set(readdirSync("content/guides/es").map((f) => readFileSync(`content/guides/es/${f}`, "utf8").match(/^key:\s*(.+)$/m)![1].trim()));
const guideSlugs = new Set(readdirSync("content/guides/es").map((f) => f.replace(/\.mdx$/, "")));
const shingles = (t: string) => { const w = t.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean); const s = new Set<string>(); for (let i = 0; i + 5 <= w.length; i++) s.add(w.slice(i, i + 5).join(" ")); return s; };
const editorial = (f: (typeof ALL_FICHAS)[number]) => f.sections.flatMap((s) => s.p).join(" ");

describe("fichas de modelo: puerta de calidad", () => {
  it("todas las fichas del lote pasan la puerta (si no, no se publicarían)", () => {
    expect(ALL_FICHAS.filter((f) => !passesGate(f)).map((f) => f.slug)).toEqual([]);
    expect(FICHAS.length).toBe(ALL_FICHAS.length);
  });
  it("slugs únicos y sin chocar con guías", () => {
    const slugs = ALL_FICHAS.map((f) => f.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(guideSlugs.has(s)).toBe(false);
  });
  it("las fichas respetan título, descripción y rutas", () => {
    for (const f of ALL_FICHAS) {
      expect(f.title.length, f.slug).toBeLessThanOrEqual(65);
      expect(f.description.length, f.slug).toBeGreaterThanOrEqual(80);
      expect(f.description.length, f.slug).toBeLessThanOrEqual(165);
      expect(ficha_words(f), f.slug).toBeGreaterThanOrEqual(600);
    }
  });
  it("guías y alternativas existen; ids de producto existen", () => {
    const slugs = new Set(ALL_FICHAS.map((f) => f.slug));
    const ids = new Set(DIRECTORIES.flatMap((d) => d.items.map((i) => i.id)));
    for (const f of ALL_FICHAS) {
      for (const g of f.guides) expect(guideKeys.has(g), `${f.slug}: guía ${g}`).toBe(true);
      for (const a of f.alternatives) expect(slugs.has(a.slug) && a.slug !== f.slug, `${f.slug}: alternativa ${a.slug}`).toBe(true);
      for (const p of f.productIds ?? []) expect(ids.has(p), `${f.slug}: producto ${p}`).toBe(true);
    }
  });
  it("sin precios, valoraciones ni «probado» en las fichas", () => {
    for (const f of ALL_FICHAS) {
      const t = JSON.stringify(f);
      expect(/€|\$\d|\bEUR\b|aggregateRating/i.test(t), `${f.slug}: precio o valoración`).toBe(false);
      expect(/hemos probado (?!este|esta)/i.test(t), f.slug).toBe(false);
    }
  });
  it("capa editorial distinta entre fichas del mismo subtema (similitud de 5-gramas)", () => {
    for (let i = 0; i < ALL_FICHAS.length; i++) for (let j = i + 1; j < ALL_FICHAS.length; j++) {
      const a = ALL_FICHAS[i]!, b = ALL_FICHAS[j]!;
      if (a.sub !== b.sub) continue;
      const sa = shingles(editorial(a)), sb = shingles(editorial(b));
      const inter = [...sa].filter((x) => sb.has(x)).length;
      expect(inter / (sa.size + sb.size - inter), `${a.slug} / ${b.slug}`).toBeLessThan(0.15);
    }
  });
});
