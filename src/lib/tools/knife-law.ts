/**
 * Clasificación orientativa según el Reglamento de Armas (RD 137/1993), texto consolidado del BOE,
 * consultado el 17-dic-2026: arts. 4.1.f (puñales y navajas automáticas), 5.3 (navajas de más de 11 cm)
 * y 146 (llevar armas blancas fuera de casa). No es asesoramiento jurídico.
 */
export type KnifeKind = "fixed" | "folding" | "automatic";
export type Verdict = "prohibited" | "restricted" | "unclear";
export type Reason = "automatic" | "dagger" | "longFolding" | "longDoubleEdge" | "allowed";

export function classifyKnife(input: { kind: KnifeKind; bladeCm: number; doubleEdgedPointed: boolean }): { verdict: Verdict; reason: Reason } | null {
  const { kind, bladeCm, doubleEdgedPointed } = input;
  if (!Number.isFinite(bladeCm) || bladeCm <= 0 || bladeCm > 100) return null;
  if (kind === "automatic") return { verdict: "prohibited", reason: "automatic" };
  // El art. 4.1.f define puñal como hoja menor de 11 cm, dos filos y puntiaguda.
  if (doubleEdgedPointed && bladeCm < 11) return { verdict: "prohibited", reason: "dagger" };
  if (kind === "folding" && bladeCm > 11) return { verdict: "prohibited", reason: "longFolding" };
  if (doubleEdgedPointed) return { verdict: "unclear", reason: "longDoubleEdge" };
  return { verdict: "restricted", reason: "allowed" };
}
