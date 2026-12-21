import type { Editorial, EditorialMap } from "./types";
import { HUBS } from "./hubs";
import { SUBS } from "./subs";
import { DIRS } from "./dirs";
import { TOOLS_ED } from "./tools";
import { MISC } from "./misc";
import { EN } from "./en";
import { EXTRA as EXTRA_A } from "./extra";
import { EXTRA2 } from "./extra2";

const EXTRA: Record<string, import("./types").Section[]> = { ...EXTRA_A };
for (const [k, v] of Object.entries(EXTRA2)) EXTRA[k] = [...(EXTRA[k] ?? []), ...v];

export type { Editorial, Section } from "./types";
const BASE: EditorialMap = { ...HUBS, ...SUBS, ...DIRS, ...TOOLS_ED, ...MISC, ...EN };
/** Las secciones de EXTRA se añaden al final del cuerpo de cada entrada, antes de las preguntas frecuentes. */
export const EDITORIAL: EditorialMap = Object.fromEntries([
  ...Object.entries(BASE).map(([k, e]) => [k, EXTRA[k] ? { ...e, sections: [...e.sections, ...EXTRA[k]!] } : e] as const),
  ...Object.entries(EXTRA).filter(([k]) => !BASE[k]).map(([k, sections]) => [k, { sections }] as const),
]);
export const editorialFor = (locale: string, key: string): Editorial | undefined => EDITORIAL[`${locale}:${key}`];

/** Palabras del texto editorial de una entrada (para el test de umbral). */
export const editorialWords = (e: Editorial) => [...e.sections.flatMap((s) => [s.h, ...(s.p ?? []), ...(s.ul ?? []), ...(s.ol ?? [])]), ...(e.faq ?? []).flatMap((f) => [f.q, f.a])].join(" ").split(/\s+/).filter(Boolean).length;
