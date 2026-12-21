import type { APIRoute } from "astro";
import { PASOS } from "../../../../../content/nudos/as-de-guia";
import { svgPaso } from "../../../../lib/nudos/svg";

export function getStaticPaths() {
  return PASOS.map((_, i) => ({ params: { n: String(i + 1) } }));
}

export const GET: APIRoute = ({ params }) =>
  new Response(svgPaso(Number(params.n) - 1), { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
