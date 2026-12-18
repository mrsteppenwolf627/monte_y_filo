import type { APIRoute } from "astro";
import { purchasesEnabled, verifyStripeSignature } from "../../lib/checkout";

export const prerender = false;

/**
 * Recibe los eventos de Stripe. Desactivado hasta que haya venta real.
 * Cuando se active, aquí se registrará el pedido y se enviará el enlace de descarga (ver private/STRIPE.md).
 */
export const POST: APIRoute = async ({ request }) => {
  if (!purchasesEnabled()) return new Response("disabled", { status: 503 });
  const payload = await request.text();
  const ok = verifyStripeSignature(payload, request.headers.get("stripe-signature"), process.env.STRIPE_WEBHOOK_SECRET ?? "");
  if (!ok) return new Response("invalid signature", { status: 400 });
  // Pendiente de activar: registrar checkout.session.completed y entregar el PDF.
  return new Response("ok", { status: 200 });
};

export const GET: APIRoute = () => new Response(null, { status: 405, headers: { Allow: "POST" } });
