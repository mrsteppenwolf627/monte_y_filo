import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { r as eventSchema, t as countEvent } from "./store_D7PiYIlv.mjs";
// src/pages/api/event.ts
var event_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
/** Contador agregado sin cookies: no lee ni guarda IP, user-agent ni identificadores. */
var POST = async ({ request }) => {
	const parsed = eventSchema.safeParse(await request.json().catch(() => null));
	if (!parsed.success) return Response.json({ ok: false }, { status: 400 });
	try {
		await countEvent(parsed.data.metric, parsed.data.group, parsed.data.page);
	} catch {
		return Response.json({ ok: false }, { status: 503 });
	}
	return Response.json({ ok: true }, { status: 202 });
};
// \0virtual:astro:page:src/pages/api/event@_@ts
var page = () => event_exports;
export { page };
