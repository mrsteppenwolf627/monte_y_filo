#!/usr/bin/env python3
"""Genera el inventario SEO de todas las URLs a partir del build (dist/client).

Uso (desde la raíz del repo, tras `VERCEL= PUBLIC_SITE_URL=https://bushcraftespana.com npm run build`):

    python3 -I scripts/inventario-seo.py           # regenera docs/INVENTARIO-SEO.md, .csv y .xlsx
    python3 -I scripts/inventario-seo.py --check   # además sale con error si queda algún punto a mejorar

Escribe docs/INVENTARIO-SEO.md, docs/inventario-seo.csv y docs/inventario-seo.xlsx.
Lo medible sale del HTML construido (título, meta, H1, palabras del contenido, hreflang, schema, enlaces, imágenes sin alt).
Lo editorial (keyword principal, intención y definición SEO de cada URL) está en scripts/inventario-seo.manual.json;
las URLs que no estén ahí (por ejemplo, fichas nuevas) reciben una keyword inferida del H1 y una definición por defecto.
Requiere beautifulsoup4 y openpyxl. La keyword NO es volumen ni posición: son datos de GSC que se añaden a mano cuando hay.
"""
import csv, json, re, sys, unicodedata
from datetime import date
from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist" / "client"
SITE = "https://bushcraftespana.com"
TODAY = date.today().isoformat()

# Umbrales de calidad (se aplican a «Puntos a mejorar» y los vigila tests/seo-editorial.test.ts)
TITLE_MAX, META_MIN, META_MAX = 60, 120, 160
MIN_WORDS = {"Guía": 5000, "Ficha de modelo": 600, "Herramienta": 500, "Ebook": 500}
MIN_WORDS_DEFAULT = 600
EXEMPT_THIN = {"/aviso-legal", "/privacidad", "/cookies", "/en/legal-notice", "/en/privacy", "/en/cookies", "/en/about", "/en/affiliates", "/sobre", "/afiliados"}
LEGAL_THIN = 250  # páginas legales e informativas: no deben quedarse en una frase

TYPES = ["Portada", "Índice de guías", "Índice de herramientas", "Índice de descargas", "Índice de directorios", "Índice de ebooks", "Hub de tema", "Subhub", "Directorio de modelos", "Guía", "Ficha de modelo", "Herramienta", "Ebook", "Informativa", "Utilidad (noindex)"]
INDEX_PATHS = {"/guias": "Índice de guías", "/en/guides": "Índice de guías", "/herramientas": "Índice de herramientas", "/en/tools": "Índice de herramientas", "/descargas": "Índice de descargas", "/en/downloads": "Índice de descargas", "/equipo": "Índice de directorios", "/ebooks": "Índice de ebooks"}
INFO_PATHS = {"/sobre", "/afiliados", "/aviso-legal", "/privacidad", "/cookies", "/en/about", "/en/affiliates", "/en/legal-notice", "/en/privacy", "/en/cookies"}
TOP_INTENT = {"Portada": "Navegacional (marca)", "Índice de guías": "Navegacional / categoría", "Índice de herramientas": "Navegacional / categoría", "Índice de descargas": "Navegacional / categoría", "Índice de directorios": "Navegacional / categoría", "Índice de ebooks": "Navegacional / categoría", "Hub de tema": "Navegacional / categoría", "Subhub": "Navegacional / categoría", "Directorio de modelos": "Comercial (investigación de compra)", "Guía": "Informacional (cómo / qué)", "Ficha de modelo": "Comercial (ficha técnica de modelo)", "Herramienta": "Funcional (herramienta)", "Ebook": "Transaccional (producto digital)", "Informativa": "Navegacional / legal"}


def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    return re.sub(r"[^a-z0-9 ]+", " ", "".join(c for c in s if unicodedata.category(c) != "Mn")).strip()


def tokens(s):
    return {w for w in norm(s).split() if w not in {"de", "la", "el", "los", "las", "para", "en", "y", "a", "un", "una", "del", "con", "the", "of", "to", "and", "how", "a"}}


def load_sitemap():
    xml = (DIST / "sitemap.xml").read_text(encoding="utf8")
    out = {}
    for m in re.finditer(r"<url><loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>", xml):
        p = m.group(1).replace(SITE, "") or "/"
        out[p] = m.group(2)
    return out


def html_file(p):
    if p == "/":
        return DIST / "index.html"
    f = DIST / (p.lstrip("/") + ".html")
    return f if f.exists() else DIST / p.lstrip("/") / "index.html"


def classify(p, soup, ld_types, noindex):
    if noindex:
        return "Utilidad (noindex)"
    if p in ("/", "/en"):
        return "Portada"
    if p in INDEX_PATHS:
        return INDEX_PATHS[p]
    if p in INFO_PATHS:
        return "Informativa"
    segs = [s for s in p.split("/") if s]
    en = bool(segs) and segs[0] == "en"
    rest = segs[1:] if en else segs
    if rest and rest[0] in ("herramientas", "tools") and len(rest) == 2:
        return "Herramienta"
    if rest and rest[0] == "ebooks" and len(rest) == 2:
        return "Ebook"
    if len(rest) == 1:
        return "Hub de tema"
    if len(rest) == 2:
        return "Directorio de modelos" if rest[1] == "directorio" else "Subhub"
    if len(rest) == 3:
        if rest[2] == "directorio":
            return "Directorio de modelos"
        return "Ficha de modelo" if "TechArticle" in ld_types else "Guía"
    return "Informativa"


def analyse(p, lastmod):
    f = html_file(p)
    soup = BeautifulSoup(f.read_text(encoding="utf8"), "html.parser")
    robots = soup.find("meta", attrs={"name": "robots"})
    noindex = bool(robots and "noindex" in robots.get("content", ""))
    ld = []
    for s in soup.find_all("script", type="application/ld+json"):
        try:
            d = json.loads(s.string or "{}")
        except Exception:
            continue
        ld.append(d)
    ld_types = [d.get("@type") for d in ld]
    title = (soup.title.string or "").strip() if soup.title else ""
    md = soup.find("meta", attrs={"name": "description"})
    meta = md["content"].strip() if md and md.get("content") else ""
    h1s = soup.find_all("h1")
    h1 = h1s[0].get_text(" ", strip=True) if h1s else ""
    canon = soup.find("link", rel="canonical")
    hreflang = {l["hreflang"]: l["href"] for l in soup.find_all("link", rel="alternate") if l.get("hreflang")}
    content = soup.find(id="content") or soup.find("main") or soup.body
    for t in content(["script", "style", "noscript", "svg"]):
        t.decompose()
    words = len(content.get_text(" ").split())
    h2 = [h.get_text(" ", strip=True) for h in content.find_all("h2")]
    body = soup.body
    internal = [a for a in (body.find_all("a", href=True) if body else []) if a["href"].startswith("/") and not a["href"].startswith("//")]
    noalt = sum(1 for i in (body.find_all("img") if body else []) if not (i.get("alt") or "").strip())
    typ = classify(p, soup, ld_types, noindex)
    faq = sum(len(d.get("mainEntity", [])) for d in ld if d.get("@type") == "FAQPage")
    res = ""
    if typ == "Guía":
        vids = len(content.select("section.videos li"))
        src = 0
        for h in content.find_all("h2"):
            if re.match(r"(Fuentes|Sources)", h.get_text(" ", strip=True)):
                ul = h.find_next("ul")
                src = len(ul.find_all("li")) if ul else 0
        prods = len(content.select('a[rel*="sponsored"]'))
        tool = next((a.get_text(" ", strip=True) for a in content.select("a.button") if re.search(r"/(herramientas|tools)/", a["href"])), "—")
        dl = next((re.search(r"/descargas/([^.]+)\.pdf", a["href"]).group(1) for a in content.select("a.button") if "/descargas/" in a["href"]), "—")
        res = f"FAQ {faq}; vídeos {vids}; fuentes {src}; productos {prods}; herramienta: {tool}; descarga: {dl}"
    elif faq:
        res = f"FAQ {faq}"
    crumbs = next((d for d in ld if d.get("@type") == "BreadcrumbList"), None)
    names = [i["name"] for i in crumbs["itemListElement"]] if crumbs else []
    in_topic = typ in ("Hub de tema", "Subhub", "Directorio de modelos", "Guía", "Ficha de modelo")
    tema = names[1] if in_topic and len(names) > 1 else ""
    sub = names[2] if typ in ("Subhub", "Directorio de modelos", "Guía", "Ficha de modelo") and len(names) > 2 else ""
    return {
        "URL": p, "Idioma": "EN" if p == "/en" or p.startswith("/en/") else "ES", "Tipo": typ, "Tema": tema, "Subtema": sub,
        "Título": title, "Long. título": len(title), "Meta": meta, "Long. meta": len(meta), "H1": h1, "H1s": len(h1s), "Palabras": words,
        "Secundarias (H2, inferidas)": " | ".join(h2[:4]), "Hreflang": " ; ".join(f"{k}: {v}" for k, v in hreflang.items() if k != "x-default"),
        "Schema": ", ".join(str(t) for t in ld_types if t), "Recursos": res, "Enlaces internos": len(internal), "Imágenes sin alt": noalt,
        "Indexación": "noindex" if noindex else "index", "Actualizada": lastmod or "", "_canon": canon["href"] if canon else "", "_faq": faq,
    }


def default_manual(r):
    name = re.sub(r":\s*ficha técnica\s*$", "", r["H1"], flags=re.I).strip()
    kw = (name if r["Tipo"] == "Ficha de modelo" else re.split(r"[:|]", r["H1"])[0].strip()).lower() or norm(r["Título"])
    definition = {
        "Ficha de modelo": f"Ficha técnica verificada de «{name}»: datos del fabricante con fecha de consulta, para quién encaja y qué no publica el fabricante. Compite por el nombre del modelo.",
        "Guía": f"Guía de «{r['H1']}».",
    }.get(r["Tipo"], f"Página «{r['H1']}».")
    return {"kw": kw, "intent": TOP_INTENT.get(r["Tipo"], "Informacional (cómo / qué)"), "def": definition}


def main():
    sm = load_sitemap()
    manual = json.loads((ROOT / "scripts" / "inventario-seo.manual.json").read_text(encoding="utf8"))
    paths = list(sm)
    for f in sorted(DIST.rglob("*.html")):
        rel = "/" + str(f.relative_to(DIST)).replace("\\", "/")[:-5]
        rel = rel[:-6] if rel.endswith("/index") else rel
        rel = rel or "/"
        if rel not in sm and rel != "/404" and not rel.startswith("/google") and rel not in paths:
            s = BeautifulSoup(f.read_text(encoding="utf8"), "html.parser")
            rb = s.find("meta", attrs={"name": "robots"})
            if rb and "noindex" in rb.get("content", ""):
                paths.append(rel)
    rows = [analyse(p, sm.get(p)) for p in paths]
    # Orden: ES por tipo, después EN por tipo, después utilidades
    order = {t: i for i, t in enumerate(TYPES)}
    def key(r):
        util = r["Tipo"] == "Utilidad (noindex)"
        return (util, r["Idioma"] == "EN", order[r["Tipo"]], r["Tema"], r["Subtema"], r["URL"])
    rows.sort(key=key)
    for i, r in enumerate(rows, 1):
        r["ID"] = i
        m = manual.get(r["URL"]) or default_manual(r)
        r["_kw"], r["Intención"], r["Definición SEO"] = m["kw"], m["intent"], m["def"]
        r["Keyword principal (inferida)"] = m["kw"]
    # Canibalización: misma keyword normalizada, o keyword contenida en otra del mismo subtema con la misma intención
    by = {}
    for r in rows:
        if r["Indexación"] == "index" and r["Idioma"] == "ES" or r["Indexación"] == "index":
            by.setdefault((r["Idioma"], norm(r["_kw"])), []).append(r)
    for r in rows:
        peers = [x["URL"] for x in by.get((r["Idioma"], norm(r["_kw"])), []) if x is not r]
        scope = (r["Idioma"], r["Tema"], r["Subtema"])
        for x in rows:
            if x is r or x["Indexación"] != "index" or r["Indexación"] != "index" or (x["Idioma"], x["Tema"], x["Subtema"]) != scope or x["URL"] in peers:
                continue
            if x["Intención"] == r["Intención"] and r["Tipo"] not in ("Ficha de modelo",) and x["Tipo"] not in ("Ficha de modelo",):
                a, b = tokens(r["_kw"]), tokens(x["_kw"])
                if a and b and (a <= b or b <= a):
                    peers.append(x["URL"])
        r["Canibalización (kw repetida)"] = f"Comparte «{r['_kw']}» con " + ", ".join(sorted(peers)) if peers else ""
    # Puntos a mejorar
    for r in rows:
        pts = []
        if r["Indexación"] == "noindex":
            pts.append("noindex a propósito (utilidad)")
        else:
            if r["Long. título"] > TITLE_MAX:
                pts.append(f"título de {r['Long. título']} caracteres (máx. {TITLE_MAX})")
            if not META_MIN <= r["Long. meta"] <= META_MAX:
                pts.append(f"meta de {r['Long. meta']} caracteres (ideal {META_MIN}–{META_MAX})")
            if r["H1s"] != 1:
                pts.append(f"{r['H1s']} etiquetas H1 (debe haber una)")
            if r["URL"] in EXEMPT_THIN:
                if r["Palabras"] < LEGAL_THIN and r["URL"] not in ("/aviso-legal", "/privacidad", "/cookies", "/en/legal-notice", "/en/privacy", "/en/cookies"):
                    pts.append(f"página informativa fina ({r['Palabras']} palabras)")
            else:
                need = MIN_WORDS.get(r["Tipo"], MIN_WORDS_DEFAULT)
                if r["Palabras"] < need:
                    pts.append(f"página fina ({r['Palabras']} palabras; mínimo {need})")
            if r["Imágenes sin alt"]:
                pts.append(f"{r['Imágenes sin alt']} imágenes sin alt")
            if r["_canon"] and r["_canon"].rstrip("/") != (SITE + (r["URL"] if r["URL"] != "/" else "")).rstrip("/"):
                pts.append("canonical distinto de la URL")
            if r["Canibalización (kw repetida)"]:
                pts.append("canibalización de keyword")
        r["Puntos a mejorar"] = "; ".join(pts) if pts else "Sin incidencias automáticas. Revisar posición real en GSC antes de decidir cambios."
    write_outputs(rows)
    bad = [r for r in rows if r["Puntos a mejorar"].startswith("Sin incidencias") is False and r["Indexación"] == "index"]
    print(f"{len(rows)} páginas; {len(bad)} con puntos a mejorar")
    for r in bad:
        print(" ", r["URL"], "->", r["Puntos a mejorar"])
    if "--check" in sys.argv and bad:
        sys.exit(1)


COLS = ["URL", "Idioma", "Tipo", "Tema", "Subtema", "Título", "Long. título", "Meta", "Long. meta", "H1", "Palabras", "Keyword principal (inferida)", "Intención", "Secundarias (H2, inferidas)", "Hreflang", "Schema", "Recursos", "Enlaces internos", "Imágenes sin alt", "Canibalización (kw repetida)", "Indexación", "Actualizada", "Definición SEO", "Puntos a mejorar", "ID"]


def write_outputs(rows):
    docs = ROOT / "docs"
    with open(docs / "inventario-seo.csv", "w", encoding="utf-8-sig", newline="") as fh:
        w = csv.writer(fh, delimiter=";", quoting=csv.QUOTE_MINIMAL)
        w.writerow(COLS)
        for r in rows:
            w.writerow([r.get(c, "") for c in COLS])
    try:
        import openpyxl
        from openpyxl.styles import Alignment, Font, PatternFill
        from openpyxl.utils import get_column_letter
        wb = openpyxl.Workbook()
        ws = wb.active
        ws.title = "Inventario SEO"
        ws.append(COLS)
        for r in rows:
            ws.append([r.get(c, "") for c in COLS])
        for c in ws[1]:
            c.font = Font(bold=True, color="FFFFFF")
            c.fill = PatternFill("solid", fgColor="2F4F3A")
            c.alignment = Alignment(vertical="center", wrap_text=True)
        widths = {"URL": 46, "Título": 44, "Meta": 56, "H1": 40, "Definición SEO": 60, "Puntos a mejorar": 50, "Canibalización (kw repetida)": 44, "Secundarias (H2, inferidas)": 50, "Hreflang": 40, "Recursos": 36}
        for i, c in enumerate(COLS, 1):
            ws.column_dimensions[get_column_letter(i)].width = widths.get(c, 16)
        ws.freeze_panes = "B2"
        ws.auto_filter.ref = ws.dimensions
        wb.save(docs / "inventario-seo.xlsx")
    except ImportError:
        print("openpyxl no instalado: no se genera el .xlsx", file=sys.stderr)
    # Markdown
    n_es = sum(1 for r in rows if r["Idioma"] == "ES")
    in_sm = sum(1 for r in rows if r["Indexación"] == "index")
    counts = {}
    for r in rows:
        counts[r["Tipo"]] = counts.get(r["Tipo"], 0) + 1
    out = ["# Inventario SEO de bushcraftespana.com", "",
           "Lista de todas las URLs públicas, con la keyword que ataca cada una, su intención, su definición SEO y los puntos a mejorar.", "",
           f"- Fuente: build del repo `monte_y_filo` ({TODAY}). {len(rows)} páginas en el build ({in_sm} en sitemap; {n_es} en español y {len(rows) - n_es} en inglés).",
           "- Keyword principal: asignada a mano en `scripts/inventario-seo.manual.json` (o inferida del H1 si la URL es nueva). No es volumen ni posición.",
           "- Posición GSC y volumen: no incluidos, pendientes de datos reales.",
           f"- Umbrales: título ≤ {TITLE_MAX} caracteres; meta {META_MIN}–{META_MAX}; páginas de hub, subhub, directorio, portada e índices ≥ {MIN_WORDS_DEFAULT} palabras; herramientas y ebooks ≥ {MIN_WORDS["Herramienta"]}; guías ≥ {MIN_WORDS['Guía']}; fichas ≥ {MIN_WORDS['Ficha de modelo']}.",
           "- Hoja completa con filtros: `docs/inventario-seo.xlsx` (y CSV `docs/inventario-seo.csv`).",
           "- Se regenera con `npm run build` y `python3 -I scripts/inventario-seo.py` (ver `docs/URLS-Y-SEO.md`).", "",
           "## Resumen por tipo", "", "| Tipo | URLs |", "|---|---|"]
    for t in TYPES:
        if t in counts:
            out.append(f"| {t} | {counts[t]} |")
    out += ["", "## Estado de calidad", ""]
    thin = [r for r in rows if "fina" in r["Puntos a mejorar"]]
    meta_bad = [r for r in rows if r["Indexación"] == "index" and not META_MIN <= r["Long. meta"] <= META_MAX]
    title_bad = [r for r in rows if r["Indexación"] == "index" and r["Long. título"] > TITLE_MAX]
    cann = [r for r in rows if r["Canibalización (kw repetida)"]]
    out += [f"- Páginas finas: {len(thin)}.", f"- Metas fuera de {META_MIN}–{META_MAX}: {len(meta_bad)}.", f"- Títulos de más de {TITLE_MAX}: {len(title_bad)}.", f"- URLs con keyword repetida: {len(cann)}.", ""]
    groups = {}
    for r in rows:
        groups.setdefault((r["Tipo"], r["Idioma"]), []).append(r)
    for t in TYPES:
        for lang in ("ES", "EN"):
            g = groups.get((t, lang))
            if not g:
                continue
            out += [f"## {t} · {lang}", "", "| ID | URL | Keyword principal | Intención | Palabras | Título (car.) | Definición SEO | Puntos a mejorar |", "|---|---|---|---|---|---|---|---|"]
            for r in g:
                esc = lambda s: str(s).replace("|", "\\|")
                out.append(f"| {r['ID']} | `{r['URL']}` | {esc(r['_kw'])} | {esc(r['Intención'])} | {r['Palabras']} | {r['Long. título']} | {esc(r['Definición SEO'])} | {esc(r['Puntos a mejorar'])} |")
            out.append("")
    (docs / "INVENTARIO-SEO.md").write_text("\n".join(out), encoding="utf8")


if __name__ == "__main__":
    main()
