// Genera los PDF de public/descargas a partir de content/downloads.ts (Node >= 22.18 lee TypeScript).
import { mkdirSync, writeFileSync } from "node:fs";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { DOWNLOADS } from "../content/downloads.ts";

const SITE_NAME = "Bushcraft España";
const out = "public/descargas";
mkdirSync(out, { recursive: true });

for (const d of DOWNLOADS) {
  const doc = await PDFDocument.create();
  const fixed = new Date("2026-12-17T00:00:00Z"); // PDF reproducibles
  doc.setCreationDate(fixed);
  doc.setModificationDate(fixed);
  doc.setTitle(d.title);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  let page = doc.addPage([595, 842]);
  let y = 790;
  const room = (h) => { if (y - h < 50) { page = doc.addPage([595, 842]); y = 790; } };
  const text = (t, { x = 50, size = 11, f = font } = {}) => page.drawText(t, { x, y, size, font: f, color: rgb(0.12, 0.14, 0.12) });
  text(d.title, { size: 18, f: bold }); y -= 18;
  text(d.description, { size: 10 }); y -= 28;
  for (const s of d.sections) {
    room(40); text(s.heading, { size: 13, f: bold }); y -= 20;
    for (const item of s.items ?? []) {
      room(18);
      page.drawRectangle({ x: 52, y: y - 1, width: 9, height: 9, borderWidth: 0.8, borderColor: rgb(0.3, 0.3, 0.3) });
      text(item, { x: 68 }); y -= 18;
    }
    for (let i = 0; i < (s.blankLines ?? 0); i++) {
      room(22); y -= 16;
      page.drawLine({ start: { x: 50, y }, end: { x: 545, y }, thickness: 0.5, color: rgb(0.7, 0.7, 0.7) });
      y -= 6;
    }
    y -= 14;
  }
  for (const p of doc.getPages()) p.drawText(SITE_NAME, { x: 50, y: 25, size: 8, font, color: rgb(0.45, 0.45, 0.45) });
  writeFileSync(`${out}/${d.id}.pdf`, await doc.save({ useObjectStreams: false }));
}
console.log(`PDF generados: ${DOWNLOADS.length}`);
