import { useState } from "react";
import { spineHeightMm } from "../../lib/tools/sharpening";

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
    <div className="panel stack">
      <label className="">{t.width}<input type="number" min={5} max={100} value={width} onChange={(e) => setWidth(e.target.value)} className="field" /></label>
      <label className="">{t.angle}<input type="number" min={10} max={40} value={angle} onChange={(e) => setAngle(e.target.value)} className="field" /></label>
      <p role="status" className="big">{h === null ? "—" : t.result(h.toFixed(1))}</p>
      <p className="small muted">{t.tip}</p>
    </div>
  );
}
