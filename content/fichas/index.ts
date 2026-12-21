import { CUCHILLOS_CAMPO } from "./cuchillos-campo";
import { CUCHILLOS_NAVAJAS } from "./cuchillos-navajas";
import { CUCHILLOS_COCINA_AFILADO } from "./cuchillos-cocina-afilado";
import { EQUIPO_BUSHCRAFT } from "./equipo-bushcraft";
import { EQUIPO_ACAMPADA } from "./equipo-acampada";
import { FAQ } from "./faq";
import type { Ficha } from "./types";
import type { ClusterId } from "../clusters";

export type { Ficha } from "./types";

/** Lote 1 de fichas de modelo. Cada ficha ha pasado `passesGate`; las que no, no se publican. */
export const ALL_FICHAS: Ficha[] = [...CUCHILLOS_CAMPO, ...CUCHILLOS_NAVAJAS, ...CUCHILLOS_COCINA_AFILADO, ...EQUIPO_BUSHCRAFT, ...EQUIPO_ACAMPADA].map((f) => ({ ...f, faq: FAQ[f.slug] ?? [] }));

const words = (f: Ficha) => [f.answer, ...f.forWho, ...f.notFor, ...f.limits, ...f.missing, ...f.specs.flat(), ...f.calc.flatMap((c) => [c.label, c.value, c.how]), ...f.alternatives.map((a) => a.why), ...(f.faq ?? []).flatMap((x) => [x.q, x.a]), ...f.sections.flatMap((s) => [s.h, ...s.p])].join(" ").split(/\s+/).filter(Boolean).length;

/** Puerta de calidad: una ficha sin datos verificados suficientes o sin capa editorial no se publica. */
export function passesGate(f: Ficha): boolean {
  return f.specs.length >= 4 && /^https:\/\//.test(f.source.url) && /^\d{4}-\d{2}-\d{2}$/.test(f.source.checked) && f.sections.length >= 3 && f.alternatives.length >= 2 && (f.faq?.length ?? 0) >= 3 && f.guides.length >= 1 && words(f) >= 600;
}
export const ficha_words = words;

export const FICHAS = ALL_FICHAS.filter(passesGate);
export const findFicha = (slug: string) => FICHAS.find((f) => f.slug === slug);
export const fichasOf = (cluster: ClusterId, sub: string) => FICHAS.filter((f) => f.cluster === cluster && f.sub === sub);
export const fichaForProduct = (productId: string) => FICHAS.find((f) => f.productIds?.includes(productId));
