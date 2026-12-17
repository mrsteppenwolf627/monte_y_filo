import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { i as leadSchema, n as saveLead } from "./store_D7PiYIlv.mjs";
// src/pages/api/subscribe.ts
var subscribe_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request }) => {
	const parsed = leadSchema.safeParse(await request.json().catch(() => null));
	if (!parsed.success) return Response.json({ ok: false }, { status: 400 });
	try {
		await saveLead(parsed.data.email, parsed.data.locale, parsed.data.source);
	} catch {
		return Response.json({ ok: false }, { status: 503 });
	}
	return Response.json({ ok: true }, { status: 201 });
};
// \0virtual:astro:page:src/pages/api/subscribe@_@ts
var page = () => subscribe_exports;
export { page };
