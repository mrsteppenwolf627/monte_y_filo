import { describe, expect, it } from "vitest";
import { classifyKnife } from "../src/lib/tools/knife-law";
import { spineHeightMm } from "../src/lib/tools/sharpening";
import { packSummary } from "../src/lib/tools/pack";
import { path } from "../src/i18n/routes";
import { eventSchema, leadSchema } from "../src/lib/validation";
import { amazonUrl } from "../src/lib/affiliate";
import { ALL_PRODUCTS } from "../content/products";
import { EBOOKS } from "../content/ebooks";

describe("normativa de cuchillos", () => {
  const k = (kind: "fixed" | "folding" | "automatic", bladeCm: number, doubleEdgedPointed = false) => classifyKnife({ kind, bladeCm, doubleEdgedPointed });
  it("prohíbe automáticas, puñales y navajas de más de 11 cm", () => {
    expect(k("automatic", 7)?.reason).toBe("automatic");
    expect(k("fixed", 9, true)?.reason).toBe("dagger");
    expect(k("folding", 11.5)?.reason).toBe("longFolding");
  });
  it("11 cm exactos no excede el límite", () => expect(k("folding", 11)?.verdict).toBe("restricted"));
  it("fijo largo de un filo: no prohibido, pero con restricciones de porte", () => expect(k("fixed", 15)?.verdict).toBe("restricted"));
  it("doble filo largo se marca como dudoso", () => expect(k("fixed", 12, true)?.verdict).toBe("unclear"));
  it("rechaza longitudes no válidas", () => expect(k("fixed", 0)).toBeNull());
});

describe("afilado", () => {
  it("a 30° la altura es la mitad del ancho", () => expect(spineHeightMm(30, 30)).toBeCloseTo(15));
  it("rechaza valores imposibles", () => expect(spineHeightMm(0, 20)).toBeNull());
});

describe("peso de mochila", () => {
  it("suma e ignora pesos no válidos", () => {
    const s = packSummary([{ id: "a", category: "x", name: "a", grams: 3500, packed: true }, { id: "b", category: "x", name: "b", grams: NaN, packed: false }], 70);
    expect(s.grams).toBe(3500);
    expect(s.percent).toBeCloseTo(5);
    expect(s.pending).toBe(1);
  });
});

describe("rutas", () => {
  it("genera URL por idioma", () => {
    expect(path("es", "guides", "x")).toBe("/guias/x");
    expect(path("es", undefined, "cuchillos/navajas")).toBe("/cuchillos/navajas");
    expect(path("es")).toBe("/");
  });
});

describe("entradas de la API", () => {
  it("no admite URL con parámetros ni correos sin consentimiento", () => {
    expect(eventSchema.safeParse({ metric: "download", group: "", page: "/x?email=a@b.c" }).success).toBe(false);
    expect(leadSchema.safeParse({ email: "a@b.es", consent: false, locale: "es", source: "/" }).success).toBe(false);
  });
});

describe("afiliación", () => {
  it("todo enlace lleva la etiqueta y los ids de producto no se repiten", () => {
    for (const p of ALL_PRODUCTS) expect(amazonUrl(p.query, "equipo", p.asin)).toContain("tag=");
    for (const b of EBOOKS) expect(amazonUrl(b.amazon.query, "libros", b.amazon.asin)).toContain("tag=");
    for (const b of EBOOKS) if (b.amazon.asin) expect(b.amazon.asin).toMatch(/^(B[0-9A-Z]{9}|\d{9}[\dX])$/);
    expect(new Set(ALL_PRODUCTS.map((p) => p.id)).size).toBe(ALL_PRODUCTS.length);
  });
});
