import type { APIRoute } from "astro";
import { z } from "zod";
import { createCheckoutSession, purchasesEnabled } from "../../lib/checkout";

export const prerender = false;

const schema = z.object({ id: z.string().regex(/^[a-z0-9-]{1,60}$/) });

/** Crea una sesión de pago. Mientras la venta esté desactivada responde 503 y no llama a Stripe. */
export const POST: APIRoute = async ({ request, url }) => {
  if (!purchasesEnabled()) return Response.json({ ok: false, reason: "disabled" }, { status: 503 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });
  const result = await createCheckoutSession(parsed.data.id, url.origin);
  if ("error" in result) return Response.json({ ok: false, reason: result.error }, { status: result.status });
  return Response.json({ ok: true, url: result.url });
};

export const GET: APIRoute = () => new Response(null, { status: 405, headers: { Allow: "POST" } });
