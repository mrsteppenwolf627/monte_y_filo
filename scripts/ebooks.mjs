// Genera cada ebook (completo y muestra) a partir de las guías en español.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { EBOOKS } from "../content/ebooks.ts";

const SITE_NAME = "Bushcraft España";
const clean = (s) => s.replace(/<[^>]+>/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*|`/g, "").replace(/[^\x20-\x7E\u00A0-\u00FF\u2013\u2014\u2018\u2019\u201C\u201D\u2022\u2026\u20AC]/g, "");

async function build(book, chapters, file, sample) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.TimesRoman);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  doc.setTitle(book.title);
  let page, y;
  const next = () => { page = doc.addPage([420, 595]); y = 540; };
  const write = (text, f = font, size = 11, gap = 4, indent = 0) => {
    let line = "";
    const flush = () => { if (y < 56) next(); page.drawText(line, { x: 44 + indent, y, size, font: f, color: rgb(0.05, 0.05, 0.05) }); y -= size * 1.4; line = ""; };
    for (const word of clean(text).split(/\s+/).filter(Boolean)) {
      const probe = line ? `${line} ${word}` : word;
      if (line && f.widthOfTextAtSize(probe, size) > 332 - indent) flush();
      line = line ? `${line} ${word}` : word;
    }
    if (line) flush();
    y -= gap;
  };
  next(); y = 420;
  write(book.title, bold, 24, 16); write(book.description, font, 12, 16); write(sample ? `${SITE_NAME} · Muestra gratuita` : SITE_NAME, bold, 11);
  for (const slug of chapters) {
    const raw = readFileSync(`content/guides/es/${slug}.mdx`, "utf8");
    const [, front, body] = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    next(); write(front.match(/^title: "?(.*?)"?\r?$/m)[1], bold, 18, 14);
    for (const block of body.split(/\r?\n/)) {
      const l = block.trim();
      if (!l || /^\|[\s:|-]+\|$/.test(l)) continue;
      if (l.startsWith("#")) { y -= 6; write(l.replace(/^#+\s*/, ""), bold, 12.5, 6); }
      else if (/^([-*]|\d+\.)\s/.test(l)) write(`${/^\d/.test(l) ? l.match(/^\d+\./)[0] : "•"} ${l.replace(/^([-*]|\d+\.)\s+/, "")}`, font, 11, 2, 10);
      else if (l.startsWith("|")) write(l.split("|").filter(Boolean).map((c) => c.trim()).join(" · "), font, 10, 2);
      else write(l);
    }
  }
  writeFileSync(file, await doc.save());
}

mkdirSync("private/ebooks", { recursive: true });
mkdirSync("public/muestras", { recursive: true });
for (const book of EBOOKS) {
  await build(book, book.chapters, `private/ebooks/${book.id}.pdf`, false);
  await build(book, book.chapters.slice(0, book.sampleChapters), `public/muestras/${book.id}-muestra.pdf`, true);
}
console.log(`Ebooks generados: ${EBOOKS.length}`);
