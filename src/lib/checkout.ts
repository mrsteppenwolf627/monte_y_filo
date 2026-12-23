/**
 * Cobro con Stripe Checkout, sin SDK (solo fetch). DESACTIVADO por defecto:
 * no hace nada mientras PURCHASES_ENABLED no sea "true" y falten las claves.
 * Nunca se escriben claves en el repositorio: van como variables de entorno en Vercel.
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import { EBOOKS } from "../../content/ebooks";

const env = (k: string): string => (typeof process !== "undefined" ? process.env[k] ?? "" : "");

/** True solo si el propietario ha activado la venta y hay clave secreta. */
export const purchasesEnabled = (): boolean => env("PURCHASES_ENABLED") === "true" && /^(sk|rk)_/.test(env("STRIPE_SECRET_KEY"));

/** El precio de cada ebook vive en Stripe; aquí solo se lee su identificador desde el entorno. */
export const priceIdFor = (ebookId: string): string => env(`STRIPE_PRICE_${ebookId.toUpperCase().replace(/-/g, "_")}`);

export const knownEbook = (id: string): boolean => EBOOKS.some((b) => b.id === id);

export async function createCheckoutSession(ebookId: string, origin: string): Promise<{ url: string } | { error: string; status: number }> {
  if (!purchasesEnabled()) return { error: "disabled", status: 503 };
  if (!knownEbook(ebookId)) return { error: "unknown_product", status: 404 };
  const price = priceIdFor(ebookId);
  if (!price.startsWith("price_")) return { error: "price_not_configured", status: 503 };
  const body = new URLSearchParams({
    mode: "payment",
    "line_items[0][price]": price,
    "line_items[0][quantity]": "1",
    success_url: `${origin}/gracias?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/ebooks/${ebookId}`,
    "metadata[ebook]": ebookId,
    allow_promotion_codes: "false",
  });
  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${env("STRIPE_SECRET_KEY")}`, "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) return { error: "stripe_error", status: 502 };
  const data = (await res.json()) as { url?: string };
  return data.url ? { url: data.url } : { error: "stripe_error", status: 502 };
}

/** Verifica la cabecera Stripe-Signature (esquema v1, HMAC-SHA256) con tolerancia de 5 minutos. */
export function verifyStripeSignature(payload: string, header: string | null, secret: string, nowSeconds = Math.floor(Date.now() / 1000)): boolean {
  if (!header || !secret) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = Number(parts.t);
  const sigs = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!Number.isFinite(t) || sigs.length === 0 || Math.abs(nowSeconds - t) > 300) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${payload}`).digest("hex");
  return sigs.some((s) => s.length === expected.length && timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
}

/** Devuelve el ebook pagado de una sesión de Checkout, o null si no está pagada o no es válida. */
export async function paidEbookForSession(sessionId: string): Promise<string | null> {
  if (!purchasesEnabled() || !/^cs_[A-Za-z0-9_]{10,200}$/.test(sessionId)) return null;
  const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${sessionId}`, { headers: { Authorization: `Bearer ${env("STRIPE_SECRET_KEY")}` } });
  if (!res.ok) return null;
  const s = (await res.json()) as { payment_status?: string; metadata?: { ebook?: string } };
  const id = s.metadata?.ebook ?? "";
  return s.payment_status === "paid" && knownEbook(id) ? id : null;
}

/** Descarga el PDF desde el almacenamiento privado (EBOOKS_STORAGE_URL + "/<id>.pdf", con EBOOKS_STORAGE_TOKEN). */
export async function fetchEbookPdf(ebookId: string): Promise<Response | null> {
  const base = env("EBOOKS_STORAGE_URL").replace(/\/$/, "");
  if (!base || !knownEbook(ebookId)) return null;
  const token = env("EBOOKS_STORAGE_TOKEN");
  const res = await fetch(`${base}/${ebookId}.pdf`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
  return res.ok ? res : null;
}
