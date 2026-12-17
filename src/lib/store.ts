import { appendFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

/**
 * Almacén de eventos y correos. Con SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY usa Supabase
 * (ver supabase/migrations); sin ellos, escribe líneas JSON en .data/.
 */
const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

async function local(file: string, row: object) {
  const dir = join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(join(dir, file), JSON.stringify({ at: new Date().toISOString(), ...row }) + "\n");
}

async function remote(endpoint: string, body: object, prefer = "return=minimal") {
  const res = await fetch(`${url}/rest/v1/${endpoint}`, {
    method: "POST",
    headers: { apikey: key!, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: prefer },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}`);
}

export async function countEvent(metric: string, group: string, page: string) {
  // En Vercel no hay disco: sin Supabase no se guarda nada (GA4 cubre la medición).
  if (!(url && key) && process.env.VERCEL) return;
  if (url && key) return remote("rpc/count_event", { p_metric: metric, p_group: group, p_page: page });
  return local("events.jsonl", { metric, group, page });
}

export async function saveLead(email: string, locale: string, source: string) {
  if (url && key) return remote("leads?on_conflict=email", { email, locale, source }, "resolution=ignore-duplicates,return=minimal");
  return local("leads.jsonl", { email, locale, source });
}
