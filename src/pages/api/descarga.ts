import type { APIRoute } from "astro";
import { fetchEbookPdf, paidEbookForSession, purchasesEnabled } from "../../lib/checkout";

export const prerender = false;

/** Entrega el PDF solo si Stripe confirma que la sesión está pagada. Desactivado mientras no haya venta. */
export const GET: APIRoute = async ({ url }) => {
  if (!purchasesEnabled()) return new Response("disabled", { status: 503 });
  const ebook = await paidEbookForSession(url.searchParams.get("session_id") ?? "");
  if (!ebook) return new Response("not found", { status: 404 });
  const pdf = await fetchEbookPdf(ebook);
  if (!pdf) return new Response("storage unavailable", { status: 503 });
  return new Response(pdf.body, { headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${ebook}.pdf"`, "Cache-Control": "private, no-store" } });
};
