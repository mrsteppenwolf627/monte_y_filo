import { describe, expect, it } from "vitest";
import vercel from "../vercel.json";

describe("dominio único", () => {
  const rule = vercel.redirects[0] as { source: string; destination: string; statusCode: number; has?: { type: string; value: string }[] };
  const path = new RegExp(`^/${rule.source.replace(/^\/:path/, "")}$`);
  const host = new RegExp(`^${rule.has?.[0].value}$`);

  it("redirige con 301 la dirección de Vercel al dominio propio", () => {
    expect(rule.statusCode).toBe(301);
    expect(rule.destination).toBe("https://bushcraftespana.com/:path");
    for (const p of ["/", "/cuchillos", "/en/guides", "/sitemap.xml", "/apicultura"]) expect(path.test(p)).toBe(true);
  });

  it("deja fuera la API y la verificación de Google", () => {
    for (const p of ["/api/stripe-webhook", "/google0c848a0462bf54f1.html"]) expect(path.test(p)).toBe(false);
  });

  it("no afecta al dominio propio ni a las previsualizaciones", () => {
    expect(host.test("monte-y-filo.vercel.app")).toBe(true);
    for (const h of ["bushcraftespana.com", "www.bushcraftespana.com", "monte-y-filo-git-main-aitors-projects-b90cd59c.vercel.app", "monte-y-filo-4snwawuh4-aitors-projects-b90cd59c.vercel.app"]) expect(host.test(h)).toBe(false);
  });
});
