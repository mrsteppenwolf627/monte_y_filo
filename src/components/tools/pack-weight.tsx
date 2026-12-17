import { useEffect, useState } from "react";
import { packSummary, type PackItem } from "../../lib/tools/pack";
import { track } from "../../lib/track";

const T = {
  es: { body: "Tu peso (kg)", item: "Objeto", grams: "Gramos", add: "Añadir", remove: "Quitar", total: "Total", ofBody: "de tu peso", pending: "sin meter", print: "Imprimir", reset: "Restablecer", hint: "Pesa cada cosa en una báscula de cocina. Tu lista se guarda solo en este navegador.", newItem: "Nuevo objeto", extra: "Otros",
    defaults: [["Agua y comida", ["Agua", "Comida"]], ["Ropa", ["Capa impermeable", "Abrigo"]], ["Seguridad", ["Botiquín", "Frontal", "Manta térmica"]], ["Noche", ["Saco", "Esterilla", "Refugio"]]] },
  en: { body: "Body weight (kg)", item: "Item", grams: "Grams", add: "Add", remove: "Remove", total: "Total", ofBody: "of body weight", pending: "still to pack", print: "Print", reset: "Reset", hint: "Weigh each item on a kitchen scale. Your list stays in this browser only.", newItem: "New item", extra: "Other",
    defaults: [["Water and food", ["Water", "Food"]], ["Clothing", ["Waterproof layer", "Warm layer"]], ["Safety", ["First-aid kit", "Headlamp", "Emergency blanket"]], ["Night", ["Sleeping bag", "Sleeping pad", "Shelter"]]] },
} as const;

export function PackWeight({ locale }: { locale: "es" | "en" }) {
  const t = T[locale];
  const storageKey = `pack-list-${locale}`;
  const initial = (): PackItem[] => t.defaults.flatMap(([category, names]) => names.map((name) => ({ id: `${category}-${name}`, category, name, grams: 0, packed: false })));
  const [items, setItems] = useState<PackItem[]>(initial);
  const [body, setBody] = useState("");
  const [name, setName] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
      if (Array.isArray(saved?.items)) { setItems(saved.items); setBody(String(saved.body ?? "")); }
    } catch { /* almacenamiento no disponible o dañado: se usa la lista por defecto */ }
    setLoaded(true);
  }, [storageKey]);
  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(storageKey, JSON.stringify({ items, body })); } catch { /* sin almacenamiento */ }
  }, [items, body, loaded, storageKey]);

  const s = packSummary(items, Number(body));
  const update = (id: string, patch: Partial<PackItem>) => setItems((list) => list.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  function add(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setItems((l) => [...l, { id: crypto.randomUUID(), category: t.extra, name: name.trim(), grams: 0, packed: false }]);
    setName("");
    track("tool_use", "pack-weight");
  }

  return (
    <div className="panel stack">
      <p className="small muted">{t.hint}</p>
      <label className="">{t.body}<input type="number" min={20} max={200} value={body} onChange={(e) => setBody(e.target.value)} className="field" /></label>
      <ul className="plain stack">
        {items.map((i) => (
          <li key={i.id} className="row">
            <input type="checkbox" checked={i.packed} onChange={(e) => update(i.id, { packed: e.target.checked })} aria-label={i.name} />
            <span className="grow">{i.name} <span className="small muted">· {i.category}</span></span>
            <input type="number" min={0} value={i.grams || ""} onChange={(e) => update(i.id, { grams: Number(e.target.value) })} aria-label={`${t.grams}: ${i.name}`} placeholder="g" className="field narrow" />
            <button type="button" onClick={() => setItems((l) => l.filter((x) => x.id !== i.id))} aria-label={`${t.remove}: ${i.name}`} className="button ghost">✕</button>
          </li>
        ))}
      </ul>
      <form onSubmit={add} className="row">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t.newItem} aria-label={t.item} className="field" />
        <button className="button">{t.add}</button>
      </form>
      <p role="status" className="big">
        {t.total}: {(s.grams / 1000).toFixed(2)} kg{s.percent !== null && s.grams > 0 ? ` · ${s.percent.toFixed(0)} % ${t.ofBody}` : ""} · {s.pending} {t.pending}
      </p>
      <ul className="small muted">{s.byCategory.map(([c, g]) => <li key={c}>{c}: {(g / 1000).toFixed(2)} kg</li>)}</ul>
      <div className="row">
        <button type="button" onClick={() => window.print()} className="button ghost">{t.print}</button>
        <button type="button" onClick={() => { setItems(initial()); setBody(""); }} className="button ghost">{t.reset}</button>
      </div>
    </div>
  );
}
