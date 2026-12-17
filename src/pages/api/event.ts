import type { APIRoute } from "astro";
import { eventSchema } from "../../lib/validation";
import { countEvent } from "../../lib/store";

export const prerender = false;

/** Contador agregado sin cookies: no lee ni guarda IP, user-agent ni identificadores. */
export const POST: APIRoute = async ({ request }) => {
  const parsed = eventSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });
  try {
    await countEvent(parsed.data.metric, parsed.data.group, parsed.data.page);
  } catch {
    return Response.json({ ok: false }, { status: 503 });
  }
  return Response.json({ ok: true }, { status: 202 });
};
