"use client";
import { useState } from "react";
import { spineHeightMm } from "@/lib/tools/sharpening";

const T = {
  es: { width: "Ancho de la hoja (mm), del filo al lomo", angle: "Ángulo por lado (grados)", result: (mm: string) => `Levanta el lomo unos ${mm} mm sobre la piedra.`, tip: "En un bisel scandi no hace falta: apoya el bisel entero." },
  en: { width: "Blade width (mm), edge to spine", angle: "Angle per side (degrees)", result: (mm: string) => `Raise the spine about ${mm} mm above the stone.`, tip: "On a scandi grind you do not need this: lay the bevel flat." },
};

export function SharpeningAngle({ locale }: { locale: "es" | "en" }) {
  const t = T[locale];
  const [width, setWidth] = useState("25");
  const [angle, setAngle] = useState("20");
  const h = spineHeightMm(Number(width), Number(angle));
  return (
    <div className="card space-y-4">
      <label className="block">{t.width}<input type="number" min={5} max={100} value={width} onChange={(e) => setWidth(e.target.value)} className="field mt-1" /></label>
      <label className="block">{t.angle}<input type="number" min={10} max={40} value={angle} onChange={(e) => setAngle(e.target.value)} className="field mt-1" /></label>
      <p role="status" className="text-xl font-semibold">{h === null ? "—" : t.result(h.toFixed(1))}</p>
      <p className="text-sm text-muted">{t.tip}</p>
    </div>
  );
}
