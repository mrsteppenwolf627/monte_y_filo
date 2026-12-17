import { z } from "zod";
import { appendFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
var eventSchema = z.object({
	metric: z.enum([
		"download",
		"affiliate_click",
		"tool_use",
		"shop_interest"
	]),
	group: z.string().regex(/^[a-z0-9_-]{0,40}$/),
	/** Solo rutas propias: sin dominio, query ni fragmento (así no entra ningún dato personal). */
	page: z.string().regex(/^\/[a-z0-9/_-]{0,120}$/)
});
var leadSchema = z.object({
	email: z.string().trim().toLowerCase().email().max(200),
	consent: z.literal(true),
	locale: z.enum(["es", "en"]),
	source: z.string().regex(/^\/[a-z0-9/_-]{0,120}$/)
});
// src/lib/store.ts
/**
* Almacén de eventos y correos. Con SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY usa Supabase
* (ver supabase/migrations); sin ellos, escribe líneas JSON en .data/.
*/
var url = process.env.SUPABASE_URL;
var key = process.env.SUPABASE_SERVICE_ROLE_KEY;
async function local(file, row) {
	const dir = join(process.cwd(), ".data");
	await mkdir(dir, { recursive: true });
	await appendFile(join(dir, file), JSON.stringify({
		at: (/* @__PURE__ */ new Date()).toISOString(),
		...row
	}) + "\n");
}
async function remote(endpoint, body, prefer = "return=minimal") {
	const res = await fetch(`${url}/rest/v1/${endpoint}`, {
		method: "POST",
		headers: {
			apikey: key,
			Authorization: `Bearer ${key}`,
			"Content-Type": "application/json",
			Prefer: prefer
		},
		body: JSON.stringify(body)
	});
	if (!res.ok) throw new Error(`Supabase ${res.status}`);
}
async function countEvent(metric, group, page) {
	if (!(url && key) && process.env.VERCEL) return;
	if (url && key) return remote("rpc/count_event", {
		p_metric: metric,
		p_group: group,
		p_page: page
	});
	return local("events.jsonl", {
		metric,
		group,
		page
	});
}
async function saveLead(email, locale, source) {
	if (url && key) return remote("leads?on_conflict=email", {
		email,
		locale,
		source
	}, "resolution=ignore-duplicates,return=minimal");
	return local("leads.jsonl", {
		email,
		locale,
		source
	});
}
export { leadSchema as i, saveLead as n, eventSchema as r, countEvent as t };
