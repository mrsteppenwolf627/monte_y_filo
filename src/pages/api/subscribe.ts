import type { APIRoute } from "astro";
import { leadSchema } from "../../lib/validation";
import { saveLead } from "../../lib/store";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const parsed = leadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });
  try {
    await saveLead(parsed.data.email, parsed.data.locale, parsed.data.source);
  } catch {
    return Response.json({ ok: false }, { status: 503 });
  }
  return Response.json({ ok: true }, { status: 201 });
};
