export interface Answers { use: "carve" | "hike" | "rough"; wet: boolean; beginner: boolean }

/** Características a buscar. Reglas sencillas y explicables; no puntúa modelos. */
export function recommend({ use, wet, beginner }: Answers) {
  const type = use === "hike" ? ("folding" as const) : ("fixed" as const);
  const bladeMm = use === "hike" ? [60, 90] : use === "carve" ? [80, 110] : [100, 130];
  const steelKind = wet ? ("stainless" as const) : beginner || use === "carve" ? ("carbon" as const) : ("stainless" as const);
  const thicknessMm = use === "hike" ? null : use === "carve" ? [2.5, 3.5] : [3, 4];
  return { type, bladeMm, steelKind, thicknessMm };
}
