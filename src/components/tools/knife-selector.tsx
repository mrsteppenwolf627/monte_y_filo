"use client";
import { useState } from "react";
import Link from "next/link";
import { recommend, type Answers } from "@/lib/tools/selector";
import { track } from "@/lib/track";

const T = {
  es: { use: "¿Para qué lo quieres?", carve: "Tallar y campamento", hike: "Senderismo y comida", rough: "Trabajo duro con madera", wet: "Voy a zonas húmedas o no quiero mantenimiento", beginner: "Estoy aprendiendo a afilar", button: "Ver recomendación", look: "Busca", fixed: "hoja fija", folding: "navaja no automática", blade: "hoja de", thick: "grosor de", carbon: "acero al carbono", stainless: "acero inoxidable", matches: "Fichas que coinciden en tipo y acero", none: "Todavía no hay fichas que coincidan." },
  en: { use: "What is it for?", carve: "Carving and camp", hike: "Hiking and food", rough: "Heavy wood work", wet: "Wet places, or I want little maintenance", beginner: "I am learning to sharpen", button: "Show recommendation", look: "Look for", fixed: "fixed blade", folding: "non-automatic folder", blade: "blade", thick: "thickness", carbon: "carbon steel", stainless: "stainless steel", matches: "Entries matching type and steel", none: "No matching entries yet." },
};

export function KnifeSelector({ locale, options }: { locale: "es" | "en"; options: { name: string; href: string; type: string; steelKind: string }[] }) {
  const t = T[locale];
  const [result, setResult] = useState<ReturnType<typeof recommend> | null>(null);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    setResult(recommend({ use: d.get("use") as Answers["use"], wet: d.get("wet") === "on", beginner: d.get("beginner") === "on" }));
    track("tool_use", "knife-selector");
  }
  const matches = result ? options.filter((o) => o.type === result.type && o.steelKind === result.steelKind) : [];
  return (
    <form onSubmit={submit} onChange={() => setResult(null)} className="card space-y-4">
      <label className="block">{t.use}
        <select name="use" className="field mt-1">{(["carve", "hike", "rough"] as const).map((u) => <option key={u} value={u}>{t[u]}</option>)}</select>
      </label>
      <label className="flex gap-2"><input type="checkbox" name="wet" /> {t.wet}</label>
      <label className="flex gap-2"><input type="checkbox" name="beginner" /> {t.beginner}</label>
      <button className="btn">{t.button}</button>
      <div role="status">
        {result && (
          <>
            <p className="font-semibold">{t.look}: {t[result.type]}, {t.blade} {result.bladeMm[0]}-{result.bladeMm[1]} mm, {t[result.steelKind]}{result.thicknessMm ? `, ${t.thick} ${result.thicknessMm[0]}-${result.thicknessMm[1]} mm` : ""}.</p>
            <p className="mt-3 text-sm text-muted">{matches.length ? t.matches : t.none}</p>
            <ul>{matches.map((m) => <li key={m.href}><Link href={m.href} className="underline">{m.name}</Link></li>)}</ul>
          </>
        )}
      </div>
    </form>
  );
}
