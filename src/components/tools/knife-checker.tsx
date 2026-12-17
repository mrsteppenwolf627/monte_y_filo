"use client";
import { useState } from "react";
import { classifyKnife, type KnifeKind, type Reason } from "@/lib/tools/knife-law";
import { track } from "@/lib/track";

const T = {
  es: {
    kind: "Tipo", fixed: "Cuchillo de hoja fija", folding: "Navaja no automática", automatic: "Navaja automática",
    length: "Longitud de la hoja (cm), desde el tope del mango hasta la punta", double: "Tiene dos filos y es puntiaguda", button: "Comprobar",
    note: "Orientativo, según el Reglamento de Armas (RD 137/1993) consultado el 17-dic-2026. No es asesoramiento jurídico.",
    reasons: {
      automatic: "Prohibida: las navajas automáticas están prohibidas (art. 4.1.f).",
      dagger: "Prohibido: hoja de menos de 11 cm, dos filos y puntiaguda es un puñal (art. 4.1.f).",
      longFolding: "Prohibida: navaja no automática con hoja de más de 11 cm (art. 5.3).",
      longDoubleEdge: "Caso dudoso: la definición de puñal cubre hojas de menos de 11 cm, pero no des por hecho que una de doble filo más larga sea legal. Consulta a la Guardia Civil.",
      allowed: "No figura entre las prohibidas, pero no puedes llevarlo fuera de casa sin una actividad que lo justifique (art. 146).",
    } as Record<Reason, string>,
  },
  en: {
    kind: "Type", fixed: "Fixed-blade knife", folding: "Non-automatic folding knife", automatic: "Automatic knife",
    length: "Blade length (cm), from the guard to the tip", double: "Double-edged and pointed", button: "Check",
    note: "Guidance only, based on Spain's Weapons Regulation (RD 137/1993) as read on 17 Dec 2026. Not legal advice.",
    reasons: {
      automatic: "Prohibited: automatic knives are banned (art. 4.1.f).",
      dagger: "Prohibited: under 11 cm, double-edged and pointed counts as a dagger (art. 4.1.f).",
      longFolding: "Prohibited: non-automatic folding knife with a blade over 11 cm (art. 5.3).",
      longDoubleEdge: "Unclear: the dagger definition covers blades under 11 cm, but do not assume a longer double-edged one is legal. Ask the Guardia Civil.",
      allowed: "Not on the banned list, but you may not carry it outside home without an activity that justifies it (art. 146).",
    } as Record<Reason, string>,
  },
};

export function KnifeChecker({ locale }: { locale: "es" | "en" }) {
  const t = T[locale];
  const [result, setResult] = useState<Reason | null>(null);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const r = classifyKnife({ kind: d.get("kind") as KnifeKind, bladeCm: Number(String(d.get("length")).replace(",", ".")), doubleEdgedPointed: d.get("double") === "on" });
    setResult(r?.reason ?? null);
    if (r) track("tool_use", "knife-checker");
  }
  return (
    <form onSubmit={submit} onChange={() => setResult(null)} className="card space-y-4">
      <label className="block">{t.kind}
        <select name="kind" className="field mt-1" defaultValue="folding">
          {(["fixed", "folding", "automatic"] as const).map((k) => <option key={k} value={k}>{t[k]}</option>)}
        </select>
      </label>
      <label className="block">{t.length}<input name="length" inputMode="decimal" required pattern="[0-9]+([.,][0-9]+)?" className="field mt-1" /></label>
      <label className="flex gap-2"><input type="checkbox" name="double" /> {t.double}</label>
      <button className="btn">{t.button}</button>
      <p role="status" className={result ? "rounded-card bg-warn-bg p-3 font-semibold text-warn" : ""}>{result ? t.reasons[result] : ""}</p>
      <p className="text-sm text-muted">{t.note}</p>
    </form>
  );
}
