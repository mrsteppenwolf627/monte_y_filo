#!/usr/bin/env python3
"""Genera el inventario SEO y GEO de todas las URLs a partir del build (dist/client).

Uso (desde la raíz del repo, tras `VERCEL= PUBLIC_SITE_URL=https://bushcraftespana.com npm run build`):

    python3 -I scripts/inventario-seo.py           # regenera docs/INVENTARIO-SEO.md, .csv y .xlsx
    python3 -I scripts/inventario-seo.py --check   # además sale con error si queda algún punto a mejorar

Qué escribe:
- docs/INVENTARIO-SEO.md (índice), docs/inventario/*.md (análisis por URL), docs/inventario-seo.csv y .xlsx: versión pública
  (el repositorio es público).
- docs/inventario-seo.estado.json y docs/inventario-seo.historial.csv: última foto de cada URL y registro acumulado de
  cambios entre regeneraciones (título, meta, H1, keyword, palabras, encabezados, enlaces, schema...). El historial solo crece.
- private/seo/inventario/ (ignorado por git), solo si existe private/seo/keywords.json: la versión completa, que añade
  volúmenes, dificultad, autocompletado y datos de Search Console.

De dónde sale cada dato:
- Lo medible, del HTML construido. Nada se estima.
- Keyword principal, intención y definición: scripts/inventario-seo.manual.json (URL nueva: se infiere del H1).
- Investigación de keywords (SE Ranking, autocompletado): private/seo/keywords.json.
- Search Console: private/seo/gsc.json (formato en docs/SCRIPTS-Y-CALIDAD.md).
Requiere beautifulsoup4 y openpyxl.
"""
import csv, json, math, re, subprocess, sys, unicodedata
from collections import Counter, deque
from datetime import date
from pathlib import Path
from urllib.parse import unquote, urlparse
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist" / "client"
SITE = "https://bushcraftespana.com"
TODAY = date.today().isoformat()
PRIV = ROOT / "private" / "seo"
LEGAL = {"/aviso-legal", "/privacidad", "/cookies", "/en/legal-notice", "/en/privacy", "/en/cookies"}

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
    n_scripts = len([x for x in soup.find_all("script") if x.get("type") != "application/ld+json"])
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
    deep = deepen(p, f, soup, content, ld, hreflang, n_scripts, robots)
    return {
        "_d": deep, "_h2": h2, "_hreflang": hreflang,
        # Las metas legales llevan datos personales del titular: aquí solo se registra su longitud
        "URL": p, "Idioma": "EN" if p == "/en" or p.startswith("/en/") else "ES", "Tipo": typ, "Tema": tema, "Subtema": sub,
        "Título": title, "Long. título": len(title), "Meta": "(texto legal, no se reproduce)" if p in LEGAL else meta, "Long. meta": len(meta), "H1": h1, "H1s": len(h1s), "Palabras": words,
        "Secundarias (H2, inferidas)": " | ".join(h2[:4]), "Hreflang": " ; ".join(f"{k}: {v}" for k, v in hreflang.items() if k != "x-default"),
        "Schema": ", ".join(str(t) for t in ld_types if t), "Recursos": res, "Enlaces internos": len(internal), "Imágenes sin alt": noalt,
        "Indexación": "noindex" if noindex else "index", "Actualizada": lastmod or "", "_canon": canon["href"] if canon else "", "_faq": faq,
    }


STOP = {
    "ES": set("a al algo ante antes así aun aunque bien cada casi como con contra cual cuando cuanto de del desde donde dos e el ella ellas ellos en entre era es esa ese eso esta estas este esto estos está están fue ha han hasta hay la las le les lo los más me mi mientras muy nada ni no nos o otra otras otro otros para pero poco por porque pues que qué quien se sea según ser si sí sin sobre solo son su sus también tan tanto te tiene tienen todo todos tu tus un una unas uno unos ver vez y ya puede pueden hace hacer debe deben tres cómo cuál cuándo mejor menos misma mismo parte luego quieres vas usa usar lleva llevar siempre nunca suele suelen además".split()),
    "EN": set("a about after all also an and any are as at be been before but by can could do does each for from get has have how if in into is it its just like make many more most much no not of off on one only or other our out over so some such than that the their them then there these they this those to too two under up use used very was what when where which while who why will with without you your always never".split()),
}
AUTH = re.compile(r"(\.gob\.es|boe\.es|\.gov$|\.gov\.|who\.int|cdc\.gov|europa\.eu|aemet\.es|cruzroja|redcross|fedme|wikipedia\.org|\.edu$|iso\.org|cercp|resus)", re.I)
QUESTION = re.compile(r"^(¿|qué|cómo|cuál|cuáles|cuándo|cuánto|cuánta|cuántos|dónde|por qué|what|how|which|when|where|why|do|does|can|is|are|should)\b|\?$|^¿", re.I)


def text_of(el):
    return re.sub(r"\s+", " ", el.get_text(" ", strip=True)) if el else ""


def local_path(href):
    """Ruta interna normalizada, o None si es externa, ancla o archivo."""
    if href.startswith(SITE):
        href = href[len(SITE):] or "/"
    if not href.startswith("/") or href.startswith("//"):
        return None
    p = unquote(href.split("#")[0].split("?")[0]) or "/"
    return p if p == "/" else p.rstrip("/")


def zone(a, content_id="content"):
    """Zona de un enlace: cabecera/pie, migas, índice, texto (cuerpo) o bloque de relacionados."""
    ps = list(a.parents)
    if not any(getattr(x, "get", None) and x.get("id") == content_id for x in ps):
        return "plantilla"
    for x in ps:
        cl = x.get("class") or [] if hasattr(x, "get") else []
        if "crumbs" in cl:
            return "migas"
        if x.name == "details" and "toc" in cl or x.name == "aside" and "side" in cl:
            return "lateral"
        if "strip" in cl or "cards" in cl or "subs" in cl:
            return "bloque"
        if x.get("id") == content_id if hasattr(x, "get") else False:
            break
    return "texto"


def source_file(p):
    seg = p.rstrip("/").split("/")[-1]
    lang = "en" if p == "/en" or p.startswith("/en/") else "es"
    f = ROOT / "content" / "guides" / lang / f"{seg}.mdx"
    return f.relative_to(ROOT).as_posix() if f.exists() else ""


def commits(rel):
    if not rel:
        return []
    try:
        out = subprocess.run(["git", "log", "--follow", "--date=short", "--format=%ad|%h|%s", "--", rel], cwd=ROOT, capture_output=True, text=True, encoding="utf8", timeout=60).stdout
    except Exception:
        return []
    return [dict(zip(("fecha", "commit", "asunto"), l.split("|", 2))) for l in out.splitlines() if l.count("|") >= 2]


def deepen(p, f, soup, content, ld, hreflang, n_scripts, robots):
    """Todo lo que se puede medir de una página ya construida."""
    d = {"kb_html": round(f.stat().st_size / 1024), "scripts": n_scripts, "elementos": len(soup.find_all(True)), "robots": robots.get("content", "") if robots else ""}
    # Encabezados con las palabras que cuelgan de cada uno
    heads, cur = [], None
    for node in content.descendants:
        if getattr(node, "name", None) in ("h1", "h2", "h3", "h4"):
            cur = {"nivel": int(node.name[1]), "texto": text_of(node), "id": node.get("id") or "", "palabras": 0}
            heads.append(cur)
        elif cur is not None and isinstance(node, str) and not any(x.name in ("h1", "h2", "h3", "h4") for x in node.parents):
            cur["palabras"] += len(node.split())
    d["encabezados"] = heads
    d["saltos"] = [f"{a['texto']} → {b['texto']}" for a, b in zip(heads, heads[1:]) if b["nivel"] - a["nivel"] > 1]
    # Primer párrafo de contenido: lo que lee un buscador o un asistente como respuesta
    first = ""
    for x in content.find_all("p"):
        cl = set(x.get("class") or [])
        if cl & {"tick", "meta", "category", "date", "kicker"} or x.find_parent(["nav", "aside", "figure"]):
            continue
        if len(text_of(x).split()) >= 12:
            first = text_of(x)
            break
    strong = next((text_of(x) for x in content.find_all(["strong", "b"]) if len(text_of(x).split()) >= 12), "")
    d["primer_parrafo"], d["respuesta_negrita"] = ("" if p in LEGAL else first), ("" if p in LEGAL else strong)
    paras = [len(text_of(x).split()) for x in content.find_all("p") if len(text_of(x).split()) > 5]
    d["parrafos"], d["media_parrafo"], d["parrafos_largos"] = len(paras), round(sum(paras) / len(paras)) if paras else 0, sum(1 for n in paras if n > 100)
    body_text = text_of(content)
    d["_texto"] = body_text
    # Texto propio para detectar keywords: sin migas, índice, tienda, vídeos ni tarjetas de otras páginas, y cortado por bloques
    own = []
    for node in content.descendants:
        if not isinstance(node, str) or not node.strip():
            continue
        anc = [x for x in node.parents if getattr(x, "get", None)]
        cls = {c for x in anc for c in (x.get("class") or [])}
        if cls & {"crumbs", "side", "strip", "shop", "videos", "cards", "subs"} or any(x.name in ("nav", "figcaption", "button") for x in anc):
            continue
        block = next((x for x in anc if x.name in ("p", "li", "td", "th", "h1", "h2", "h3", "h4", "dt", "dd", "figcaption", "div", "section")), None)
        own.append((id(block), str(node)))
    d["_propio"] = "".join((" " if i and own[i - 1][0] == b else " | ") + t for i, (b, t) in enumerate(own))
    d["cifras"] = len(re.findall(r"\b\d+(?:[.,]\d+)?\s?(?:%|°|º|cm|mm|m|km|kg|g|l|ml|litros|grados|HRC|€|min|minutos|horas|metros|inches|hours|minutes)(?!\w)", body_text))
    d["tablas"], d["listas"], d["ordenadas"] = len(content.find_all("table")), len([x for x in content.find_all("ul") if not x.find_parent(["nav", "aside"])]), len(content.find_all("ol"))
    # Imágenes
    imgs = []
    for i in (soup.body.find_all("img") if soup.body else []):
        src = i.get("src") or ""
        file = DIST / unquote(src.split("?")[0]).lstrip("/")
        imgs.append({"src": src, "alt": i.get("alt") or "", "ancho": i.get("width") or "", "alto": i.get("height") or "", "kb": round(file.stat().st_size / 1024) if src.startswith("/") and file.is_file() else "", "srcset": bool(i.get("srcset")), "carga": i.get("loading") or "", "prioridad": i.get("fetchpriority") or "", "pie": text_of(i.find_parent("figure").find("figcaption")) if i.find_parent("figure") else ""})
    d["imagenes"] = imgs
    # Enlaces
    out, ext = [], []
    for a in (soup.body.find_all("a", href=True) if soup.body else []):
        h, anchor = a["href"], text_of(a) or (a.get("aria-label") or "").strip() or next((i.get("alt") for i in a.find_all("img") if i.get("alt")), "")
        lp = local_path(h)
        if lp is not None:
            out.append({"destino": lp, "ancla": anchor[:120], "zona": zone(a)})
        elif h.startswith("http"):
            host = urlparse(h).netloc.replace("www.", "")
            rel = " ".join(a.get("rel") or [])
            kind = "afiliado" if "sponsored" in rel else "vídeo" if "youtu" in host else "fuente"
            ext.append({"url": h, "dominio": host, "ancla": anchor[:120], "rel": rel, "tipo": kind, "etiqueta": (re.search(r"[?&]tag=([^&]+)", h) or [None, ""])[1]})
    d["salientes"], d["externos"] = out, ext
    # Datos estructurados
    d["schema"] = [{"tipo": str(x.get("@type")), "campos": [k for k in x if not k.startswith("@")], "json": x} for x in ld]
    d["faq"] = [{"p": q.get("name", ""), "r": (q.get("acceptedAnswer") or {}).get("text", "")} for x in ld if x.get("@type") == "FAQPage" for q in x.get("mainEntity", [])]
    og = {m.get("property") or m.get("name"): m.get("content", "") for m in soup.find_all("meta") if (m.get("property") or m.get("name") or "").startswith(("og:", "twitter:"))}
    d["og"] = og
    d["fechas"] = sorted({t.get("datetime") or text_of(t) for t in content.find_all("time")})
    d["migas"] = next(([i["name"] for i in x["itemListElement"]] for x in ld if x.get("@type") == "BreadcrumbList"), [])
    d["archivo"] = source_file(p)
    d["commits"] = commits(d["archivo"])
    return d


def flat(s):
    return " ".join(norm(s).split())


def count(needle, hay):
    return len(re.findall(rf"(?<![a-z0-9]){re.escape(needle)}(?![a-z0-9])", hay)) if needle else 0


def ngrams(text, lang, n):
    words = [w.lower() for w in re.findall(r"\w+(?:[-'.,]\w+)*|[^\w\s]", text)]
    stop = STOP[lang]
    for i in range(len(words) - n + 1):
        g = words[i:i + n]
        if not all(w[0].isalnum() for w in g):  # no se cruzan signos de puntuación ni bloques
            continue
        if g[0] in stop or g[-1] in stop or any(len(w) < 2 for w in (g[0], g[-1])) or all(w[0].isdigit() or len(w) < 3 for w in g):
            continue
        yield " ".join(g)


def load_json(path):
    try:
        return json.loads(path.read_text(encoding="utf8"))
    except FileNotFoundError:
        return {}


def placement(kw, r, first100):
    """Dónde aparece una keyword: E = frase exacta, T = todas las palabras, - = no."""
    k, tk = flat(kw), tokens(kw)
    d = r["_d"]
    def lv(s):
        fs = flat(s)
        return "E" if count(k, fs) else "T" if tk and tk <= tokens(s) else "-"
    slug = r["URL"].replace("/", " ").replace("-", " ")
    heads = [h["texto"] for h in d["encabezados"] if h["nivel"] > 1]
    best = lambda xs: "E" if "E" in xs else "T" if "T" in xs else "-"
    return {"título": lv(r["Título"]), "H1": lv(r["H1"]), "meta": lv(r["Meta"]), "URL": lv(slug), "inicio": lv(first100), "H2-H4": best([lv(h) for h in heads] or ["-"]), "alt": best([lv(i["alt"]) for i in d["imagenes"]] or ["-"]), "anclas": best([lv(e["ancla"]) for e in d["entrantes"]] or ["-"])}


def cross(rows):
    """Lo que necesita ver todas las páginas a la vez: enlaces entrantes, profundidad, hreflang recíproco, keywords y observaciones."""
    byurl = {r["URL"]: r for r in rows}
    llms = (DIST / "llms.txt").read_text(encoding="utf8") if (DIST / "llms.txt").exists() else ""
    robots = (DIST / "robots.txt").read_text(encoding="utf8") if (DIST / "robots.txt").exists() else ""
    bots = [b for b in ("OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Applebot-Extended", "Bingbot", "Googlebot") if b in robots]
    redirects = {}
    for x in load_json(ROOT / "vercel.json").get("redirects", []):
        redirects.setdefault(x["destination"], []).append(x["source"])
    for r in rows:
        r["_d"]["entrantes"] = []
    for r in rows:
        for e in r["_d"]["salientes"]:
            t = byurl.get(e["destino"])
            if t and t is not r:
                t["_d"]["entrantes"].append({"origen": r["URL"], "ancla": e["ancla"], "zona": e["zona"]})
    # Profundidad de clics desde la portada de su idioma, con y sin menú/pie
    for only_content in (False, True):
        for root in ("/", "/en"):
            if root not in byurl:
                continue
            dist, q = {root: 0}, deque([root])
            while q:
                u = q.popleft()
                for e in byurl[u]["_d"]["salientes"]:
                    if e["destino"] in byurl and e["destino"] not in dist and not (only_content and e["zona"] == "plantilla"):
                        dist[e["destino"]] = dist[u] + 1
                        q.append(e["destino"])
            for u, n in dist.items():
                if (byurl[u]["Idioma"] == "EN") == (root == "/en"):
                    byurl[u]["_d"]["prof_contenido" if only_content else "prof_total"] = n
    # Frases propias de cada página: n-gramas frecuentes aquí y raros en el resto (tf-idf por idioma)
    grams, df, npages = {}, {"ES": Counter(), "EN": Counter()}, Counter()
    for r in rows:
        if r["URL"] in LEGAL or r["Indexación"] == "noindex":
            continue
        c = Counter()
        for n in (1, 2, 3, 4):
            c.update(ngrams(r["_d"]["_propio"], r["Idioma"], n))
        grams[r["URL"]] = c
        df[r["Idioma"]].update(c.keys())
        npages[r["Idioma"]] += 1
    research, gsc = load_json(PRIV / "keywords.json"), load_json(PRIV / "gsc.json")
    vols = {flat(k): v for k, v in research.get("volumenes", {}).items()}
    last = (gsc.get("mediciones") or [{}])[-1]
    for r in rows:
        d, u, lang = r["_d"], r["URL"], r["Idioma"]
        first100 = " ".join(d["primer_parrafo"].split()[:100]) or " ".join(d["_texto"].split()[:100])
        ft = flat(d["_texto"])
        top = []
        if u in grams:
            scored = sorted(((n * math.log(1 + npages[lang] / df[lang][g]) * (1 + 0.6 * (len(g.split()) - 1)), g, n) for g, n in grams[u].items() if n >= 3 and (len(g.split()) > 1 or len(g) > 3)), reverse=True)
            for _, g, n in scored:
                if any((g in h or h in g) and abs(n - m) <= max(1, 0.35 * max(n, m)) for h, m in top):
                    continue
                top.append((g, n))
                if len(top) >= 15:
                    break
        inv = research.get("urls", {}).get(u, {})
        cands, seen = [], set()
        def add(kw, origin):
            k = flat(kw)
            if k and k not in seen:
                seen.add(k)
                cands.append((kw, origin))
        if u not in LEGAL:
            add(r["_kw"], "principal")
            for k in inv.get("investigacion_principal", []):
                add(k, "investigación (principal)")
            for k in inv.get("investigacion_secundarias", []):
                add(k, "investigación (secundaria)")
            for q in last.get("consultas", []):
                if q["url"] == u:
                    add(q["consulta"], "consulta real (GSC)")
            for g, _ in top:
                add(g, "detectada en el texto")
        kws = []
        for kw, origin in cands:
            pl = placement(kw, r, first100)
            n = count(flat(kw), ft)
            v = vols.get(flat(kw), {})
            q = next((x for x in last.get("consultas", []) if x["url"] == u and flat(x["consulta"]) == flat(kw)), {})
            kws.append({"kw": kw, "origen": origin, "veces": n, "densidad": round(100 * n * len(flat(kw).split()) / max(1, len(ft.split())), 2), **pl, "volumen": v.get("volumen", ""), "kd": v.get("kd", ""), "clics": q.get("clics", ""), "impresiones": q.get("impresiones", ""), "posicion": q.get("posicion", "")})
        d["keywords"] = kws
        d["preguntas"] = list(dict.fromkeys([q["p"] for q in d["faq"]] + [h["texto"] for h in d["encabezados"] if h["nivel"] > 1 and QUESTION.search(h["texto"])]))
        # Autocompletado: se asigna a la página cuya keyword coincide con la semilla y se mira qué variantes cubre el texto
        d["autocompletado"] = []
        targets = [tokens(k["kw"]) for k in kws if k["origen"] in ("principal", "investigación (principal)")]
        if r["Tipo"] in ("Guía", "Hub de tema", "Portada") and lang == "ES":
            words = set(ft.split())
            for seed, sugg in research.get("autocompletado", {}).items():
                ts = tokens(seed)
                if any(ts and (ts == t or (len(ts) > 1 and (ts <= t or t <= ts) and len(t) > 1)) for t in targets):
                    d["autocompletado"] += [{"semilla": seed, "variante": x, "cubierta": tokens(x) <= words} for x in sugg]
        d["motivo_kw"] = inv.get("motivo", "")
        d["en_llms"] = f"({SITE}{'' if u == '/' else u})" in llms
        d["bots"] = bots
        d["redirecciones"] = redirects.get(u, [])
        d["hreflang_ok"] = all((t := byurl.get(h.replace(SITE, "") or "/")) is not None and (SITE + ("" if u == "/" else u)) in t["_hreflang"].values() for h in r["_hreflang"].values())
        idx = gsc.get("indexacion", {}).get(u, {})
        d["gsc_index"] = idx
        d["gsc"] = [{"fecha": m["fecha"], "periodo": m.get("periodo", ""), **m["paginas"].get(u, {"clics": 0, "impresiones": 0, "ctr": 0, "posicion": ""})} for m in gsc.get("mediciones", [])]
        d["observaciones"] = observe(r)


def observe(r):
    """Lecturas objetivas de los datos. No bloquean --check: son contexto para interpretar subidas y bajadas."""
    d, o = r["_d"], []
    if r["Indexación"] == "noindex" or r["URL"] in LEGAL:
        return o
    main = d["keywords"][0] if d["keywords"] else None
    if main:
        miss = [z for z in ("título", "H1", "meta", "URL", "inicio", "H2-H4") if main[z] == "-"]
        if miss:
            o.append(f"La keyword principal «{main['kw']}» no está completa en: {', '.join(miss)}.")
        if main["veces"] == 0:
            o.append("La keyword principal no aparece como frase exacta en el texto.")
    src = {e["origen"] for e in d["entrantes"] if e["zona"] == "texto"}
    allc = {e["origen"] for e in d["entrantes"] if e["zona"] in ("texto", "bloque")}
    if len(allc) <= 2:
        o.append(f"Pocos enlaces internos desde contenido: {len(allc)} páginas de origen.")
    elif not src and r["Tipo"] != "Portada":
        o.append("Recibe enlaces de bloques y menús, pero ninguno dentro del texto de otra página.")
    ty = {x["tipo"] for x in d["schema"]}
    if r["Tipo"] == "Guía":
        art = next((x for x in d["schema"] if x["tipo"] == "Article"), None)
        if art and "datePublished" not in art["campos"]:
            o.append("Article sin datePublished (solo dateModified).")
        if art and (art["json"].get("author") or {}).get("@type") == "Organization":
            o.append("Article firmado por la organización, sin autor persona.")
        if not any(e["tipo"] == "fuente" for e in d["externos"]):
            o.append("Sin fuentes externas enlazadas.")
    if r["Tipo"] == "Ficha de modelo" and "FAQPage" not in ty and any("frecuentes" in h["texto"].lower() for h in d["encabezados"]):
        o.append("Preguntas frecuentes visibles sin FAQPage (decisión documentada en FICHAS-MODELO.md).")
    if not d["en_llms"]:
        o.append("No figura en llms.txt.")
    if d["saltos"]:
        o.append(f"{len(d['saltos'])} saltos de nivel en los encabezados.")
    if not d["hreflang_ok"]:
        o.append("hreflang sin reciprocidad.")
    n = [i["src"] for i in d["imagenes"] if not i["srcset"]]
    if n:
        o.append(f"{len(n)} imágenes sin srcset.")
    big = [i for i in d["imagenes"] if i["kb"] and i["kb"] > 250]
    if big:
        o.append(f"{len(big)} imágenes de más de 250 KB.")
    if not d["imagenes"] and r["Tipo"] not in ("Informativa",):
        o.append("Sin imágenes en la página.")
    fp = len(d["primer_parrafo"].split())
    if r["Tipo"] == "Guía" and not 25 <= len((d["respuesta_negrita"] or d["primer_parrafo"]).split()) <= 90:
        o.append(f"Respuesta inicial de {len((d['respuesta_negrita'] or d['primer_parrafo']).split())} palabras (orientación para citas: 25–90).")
    return o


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
    cross(rows)
    history = track(rows)
    write_all(rows, history)
    bad = [r for r in rows if r["Puntos a mejorar"].startswith("Sin incidencias") is False and r["Indexación"] == "index"]
    print(f"{len(rows)} páginas; {len(bad)} con puntos a mejorar")
    for r in bad:
        print(" ", r["URL"], "->", r["Puntos a mejorar"])
    if "--check" in sys.argv and bad:
        sys.exit(1)


COLS = ["URL", "Idioma", "Tipo", "Tema", "Subtema", "Título", "Long. título", "Meta", "Long. meta", "H1", "Palabras", "Keyword principal (inferida)", "Intención", "Secundarias (H2, inferidas)", "Hreflang", "Schema", "Recursos", "Enlaces internos", "Imágenes sin alt", "Canibalización (kw repetida)", "Indexación", "Actualizada", "Definición SEO", "Puntos a mejorar", "ID"]
COLS_DEEP = ["Keywords analizadas", "Preguntas que responde", "Encabezados H2", "Encabezados H3-H4", "Tablas", "Listas", "Imágenes", "Enlaces en el texto", "Páginas que la enlazan (texto)", "Páginas que la enlazan (texto y bloques)", "Clics desde portada (sin menú)", "Fuentes externas", "Enlaces de afiliado", "FAQ con schema", "Datos con unidad", "En llms.txt", "Respuesta inicial (palabras)", "HTML (KB)", "Redirecciones 301 que llegan", "Observaciones"]
COLS_GSC = ["Volumen kw principal", "KD kw principal", "GSC: estado", "GSC: comprobado", "GSC: indexación solicitada", "GSC: clics", "GSC: impresiones", "GSC: CTR", "GSC: posición", "GSC: periodo"]
CHANGES = "inventario-seo.historial.csv"
STATE = "inventario-seo.estado.json"


def origins(d, zones):
    return sorted({e["origen"] for e in d["entrantes"] if e["zona"] in zones})


def fill(r):
    d = r["_d"]
    hs = [h["nivel"] for h in d["encabezados"]]
    main = d["keywords"][0] if d["keywords"] else {}
    m = d["gsc"][-1] if d["gsc"] else {}
    ix = d["gsc_index"]
    r.update({
        "Keywords analizadas": len(d["keywords"]), "Preguntas que responde": len(d["preguntas"]), "Encabezados H2": hs.count(2), "Encabezados H3-H4": hs.count(3) + hs.count(4),
        "Tablas": d["tablas"], "Listas": d["listas"] + d["ordenadas"], "Imágenes": len(d["imagenes"]),
        "Enlaces en el texto": sum(1 for e in d["salientes"] if e["zona"] == "texto"), "Páginas que la enlazan (texto)": len(origins(d, ("texto",))), "Páginas que la enlazan (texto y bloques)": len(origins(d, ("texto", "bloque"))),
        "Clics desde portada (sin menú)": d.get("prof_contenido", ""), "Fuentes externas": len({e["url"] for e in d["externos"] if e["tipo"] == "fuente"}), "Enlaces de afiliado": sum(1 for e in d["externos"] if e["tipo"] == "afiliado"),
        "FAQ con schema": len(d["faq"]), "Datos con unidad": d["cifras"], "En llms.txt": "sí" if d["en_llms"] else "no", "Respuesta inicial (palabras)": len((d["respuesta_negrita"] or d["primer_parrafo"]).split()),
        "HTML (KB)": d["kb_html"], "Redirecciones 301 que llegan": " ; ".join(d["redirecciones"]), "Observaciones": " ".join(d["observaciones"]),
        "Volumen kw principal": main.get("volumen", ""), "KD kw principal": main.get("kd", ""), "GSC: estado": ix.get("estado", ""), "GSC: comprobado": ix.get("fecha", ""), "GSC: indexación solicitada": ix.get("solicitada", ""),
        "GSC: clics": m.get("clics", ""), "GSC: impresiones": m.get("impresiones", ""), "GSC: CTR": m.get("ctr", ""), "GSC: posición": m.get("posicion", ""), "GSC: periodo": m.get("periodo", ""),
    })


def photo(r):
    """Foto comparable de una URL: lo que, si cambia, puede explicar una subida o una bajada."""
    d = r["_d"]
    return {"título": r["Título"], "meta": r["Meta"], "H1": r["H1"], "keyword": r["_kw"], "palabras": r["Palabras"], "encabezados H2": [h["texto"] for h in d["encabezados"] if h["nivel"] == 2],
            "schema": r["Schema"], "FAQ": len(d["faq"]), "imágenes": [i["src"] for i in d["imagenes"]], "enlaces en el texto": sorted({e["destino"] for e in d["salientes"] if e["zona"] == "texto"}),
            "páginas que la enlazan": origins(d, ("texto", "bloque")), "fuentes externas": sorted({e["url"] for e in d["externos"] if e["tipo"] == "fuente"}), "enlaces de afiliado": sum(1 for e in d["externos"] if e["tipo"] == "afiliado"),
            "hreflang": r["Hreflang"], "indexación": r["Indexación"], "actualizada": r["Actualizada"]}


def track(rows):
    """Compara con la foto anterior y añade las diferencias al historial."""
    docs, state = ROOT / "docs", {}
    old_file, hist = docs / STATE, docs / CHANGES
    if old_file.exists():
        state = json.loads(old_file.read_text(encoding="utf8"))["urls"]
    elif (docs / "inventario-seo.csv").exists():  # primera vez: se parte del inventario anterior
        with open(docs / "inventario-seo.csv", encoding="utf-8-sig", newline="") as fh:
            for x in csv.DictReader(fh, delimiter=";"):
                state[x["URL"]] = {"título": x["Título"], **({} if x["URL"] in LEGAL else {"meta": x["Meta"]}), "H1": x["H1"], "keyword": x["Keyword principal (inferida)"], "palabras": int(x["Palabras"]), "schema": x["Schema"], "indexación": x["Indexación"]}
    log = []
    if hist.exists():
        with open(hist, encoding="utf-8-sig", newline="") as fh:
            log = [list(x.values()) for x in csv.DictReader(fh, delimiter=";")]
    new = {r["URL"]: photo(r) for r in rows}
    if state:
        for u in new.keys() - state.keys():
            log.append([TODAY, u, "página", "", "nueva"])
        for u in state.keys() - new.keys():
            log.append([TODAY, u, "página", "existía", "retirada"])
        for u, cur in new.items():
            for k, v in cur.items():
                if u not in state or k not in state[u] or state[u][k] == v:
                    continue
                a = state[u][k]
                if isinstance(v, list):
                    gone, came = [x for x in a if x not in v], [x for x in v if x not in a]
                    a, v = f"{len(a)}" + (" · quitados: " + ", ".join(gone) if gone else ""), f"{len(v)}" + (" · añadidos: " + ", ".join(came) if came else "") + ("" if gone or came else " · cambia el orden")
                log.append([TODAY, u, k, str(a), str(v)])
    log.sort(key=lambda x: (x[0], x[1]))
    with open(hist, "w", encoding="utf-8-sig", newline="") as fh:
        w = csv.writer(fh, delimiter=";")
        w.writerow(["fecha", "url", "campo", "antes", "después"])
        w.writerows(log)
    old_file.write_text(json.dumps({"fecha": TODAY, "urls": new}, ensure_ascii=False, indent=1), encoding="utf8", newline="\n")
    return log


def timeline():
    try:
        out = subprocess.run(["git", "log", "--no-merges", "--date=short", "--format=%ad|%h|%s"], cwd=ROOT, capture_output=True, text=True, encoding="utf8", timeout=60).stdout
    except Exception:
        return []
    return [l.split("|", 2) for l in out.splitlines() if l.count("|") >= 2]


def write_all(rows, history):
    for r in rows:
        fill(r)
    write_outputs(rows, history, ROOT / "docs", False)
    if (PRIV / "keywords.json").exists():
        (PRIV / "inventario").mkdir(parents=True, exist_ok=True)
        write_outputs(rows, history, PRIV / "inventario", True)


def visible(d, full):
    return [k for k in d["keywords"] if full or not k["origen"].startswith(("investigación", "consulta"))]


def sheets(rows, history, full):
    """Hojas del .xlsx: (nombre, cabecera, filas)."""
    cols = COLS + COLS_DEEP + (COLS_GSC if full else [])
    out = [("Inventario", cols, [[r.get(c, "") for c in cols] for r in rows])]
    zones = ["título", "H1", "meta", "URL", "inicio", "H2-H4", "alt", "anclas"]
    kc = ["URL", "Tipo", "Keyword", "Origen", "Veces", "Densidad %"] + [f"En {z}" for z in zones] + (["Volumen", "KD", "Clics", "Impresiones", "Posición"] if full else [])
    out.append(("Keywords", kc, [[r["URL"], r["Tipo"], k["kw"], k["origen"], k["veces"], k["densidad"]] + [k[z] for z in zones] + ([k["volumen"], k["kd"], k["clics"], k["impresiones"], k["posicion"]] if full else []) for r in rows for k in visible(r["_d"], full)]))
    out.append(("Preguntas", ["URL", "Pregunta", "Con schema FAQPage"], [[r["URL"], q, "sí" if any(q == f["p"] for f in r["_d"]["faq"]) else "no"] for r in rows for q in r["_d"]["preguntas"]]))
    if full:
        out.append(("Autocompletado", ["URL", "Semilla", "Variante buscada en Google", "Palabras presentes en el texto"], [[r["URL"], a["semilla"], a["variante"], "sí" if a["cubierta"] else "no"] for r in rows for a in r["_d"]["autocompletado"]]))
    out.append(("Encabezados", ["URL", "Orden", "Nivel", "Encabezado", "Palabras debajo"], [[r["URL"], i, f"H{h['nivel']}", h["texto"], h["palabras"]] for r in rows for i, h in enumerate(r["_d"]["encabezados"], 1)]))
    out.append(("Enlaces internos", ["Origen", "Destino", "Texto del enlace", "Zona"], [[r["URL"], e["destino"], e["ancla"], e["zona"]] for r in rows for e in r["_d"]["salientes"] if e["zona"] in ("texto", "bloque")]))
    out.append(("Enlaces externos", ["URL", "Tipo", "Dominio", "Destino", "Texto del enlace", "rel", "Etiqueta de afiliado"], [[r["URL"], e["tipo"], e["dominio"], e["url"], e["ancla"], e["rel"], e["etiqueta"]] for r in rows for e in r["_d"]["externos"]]))
    out.append(("Imágenes", ["URL", "Archivo", "Texto alternativo", "Pie", "Ancho", "Alto", "KB", "srcset", "Carga", "Prioridad"], [[r["URL"], i["src"], i["alt"], i["pie"], i["ancho"], i["alto"], i["kb"], "sí" if i["srcset"] else "no", i["carga"], i["prioridad"]] for r in rows for i in r["_d"]["imagenes"]]))
    out.append(("Schema", ["URL", "Tipo", "Campos"], [[r["URL"], s["tipo"], ", ".join(s["campos"])] for r in rows for s in r["_d"]["schema"]]))
    if full:
        out.append(("GSC páginas", ["Fecha", "Periodo", "URL", "Clics", "Impresiones", "CTR", "Posición"], [[m["fecha"], m["periodo"], r["URL"], m["clics"], m["impresiones"], m["ctr"], m["posicion"]] for r in rows for m in r["_d"]["gsc"]]))
        out.append(("GSC consultas", ["Fecha", "Periodo", "Consulta", "URL", "Clics", "Impresiones", "CTR", "Posición"], [[m["fecha"], m["periodo"], q["consulta"], q["url"], q["clics"], q["impresiones"], q.get("ctr", ""), q["posicion"]] for m in load_json(PRIV / "gsc.json").get("mediciones", []) for q in m.get("consultas", [])]))
    out.append(("Historial de cambios", ["Fecha", "URL", "Campo", "Antes", "Después"], history))
    out.append(("Commits por guía", ["URL", "Fecha", "Commit", "Asunto"], [[r["URL"], c["fecha"], c["commit"], c["asunto"]] for r in rows for c in r["_d"]["commits"]]))
    out.append(("Cronología del sitio", ["Fecha", "Commit", "Asunto"], timeline()))
    return out


def write_outputs(rows, history, dest, full):
    cols = COLS + COLS_DEEP + (COLS_GSC if full else [])
    with open(dest / "inventario-seo.csv", "w", encoding="utf-8-sig", newline="") as fh:
        w = csv.writer(fh, delimiter=";", quoting=csv.QUOTE_MINIMAL)
        w.writerow(cols)
        for r in rows:
            w.writerow([r.get(c, "") for c in cols])
    try:
        import openpyxl
        from openpyxl.styles import Alignment, Font, PatternFill
        from openpyxl.utils import get_column_letter
        wb = openpyxl.Workbook()
        wb.remove(wb.active)
        wide = {"URL": 46, "Origen": 46, "Destino": 46, "Título": 44, "Meta": 56, "H1": 40, "Definición SEO": 60, "Puntos a mejorar": 50, "Observaciones": 70, "Keyword": 36, "Pregunta": 60, "Encabezado": 60, "Texto del enlace": 44, "Texto alternativo": 60, "Archivo": 40, "Campos": 60, "Asunto": 90, "Antes": 60, "Después": 60, "Variante buscada en Google": 44, "Canibalización (kw repetida)": 44, "Secundarias (H2, inferidas)": 50, "Hreflang": 40, "Recursos": 36}
        clean = lambda v: "'" + v if isinstance(v, str) and v.startswith(("=", "+", "@")) else v
        for name, head, data in sheets(rows, history, full):
            ws = wb.create_sheet(name)
            ws.append(head)
            for x in data:
                ws.append([clean(v) for v in x])
            for c in ws[1]:
                c.font = Font(bold=True, color="FFFFFF")
                c.fill = PatternFill("solid", fgColor="2F4F3A")
                c.alignment = Alignment(vertical="center", wrap_text=True)
            for i, c in enumerate(head, 1):
                ws.column_dimensions[get_column_letter(i)].width = wide.get(c, 16)
            ws.freeze_panes = "B2"
            ws.auto_filter.ref = ws.dimensions
        wb.save(dest / "inventario-seo.xlsx")
    except ImportError:
        print("openpyxl no instalado: no se genera el .xlsx", file=sys.stderr)
    # Completa: un solo documento. Pública: índice y un archivo por tema, porque GitHub no muestra Markdown de ese tamaño.
    save = lambda path, lines: path.write_text("\n".join(lines).rstrip() + "\n", encoding="utf8", newline="\n")
    head = markdown(rows, history, full)
    if full:
        save(dest / "INVENTARIO-SEO.md", head + ["", "## Análisis por URL", ""] + analysis(rows, history, full))
        return
    save(dest / "INVENTARIO-SEO.md", head)
    (dest / "inventario").mkdir(exist_ok=True)
    for g in dict.fromkeys(group(r) for r in rows):
        mine = [r for r in rows if group(r) == g]
        save(dest / "inventario" / f"{g}.md", [f"# Inventario SEO: {g}", "", f"Análisis individual de {len(mine)} URLs ({TODAY}). Índice, método y leyenda en [INVENTARIO-SEO.md](../INVENTARIO-SEO.md). Archivo generado; no editar a mano.", ""] + analysis(mine, history, full))


def group(r):
    """Archivo de la versión pública en el que va cada URL."""
    seg = r["URL"].strip("/").split("/")[0]
    return "ingles" if r["Idioma"] == "EN" else seg if r["Tema"] else "general"


def analysis(rows, history, full):
    out = []
    for t in TYPES:
        for lang in ("ES", "EN"):
            g = [r for r in rows if r["Tipo"] == t and r["Idioma"] == lang]
            if g:
                out += [f"## {t} · {lang}", ""]
                for r in g:
                    out += sheet_md(r, history, full)
    return out


def esc(s):
    return str(s).replace("|", "\\|").replace("\n", " ")


def cut(items, n):
    return ", ".join(items[:n]) + (f" y {len(items) - n} más" if len(items) > n else "")


def sheet_md(r, history, full):
    """Ficha completa de una URL."""
    d, u = r["_d"], r["URL"]
    o = [f'<a id="u{r["ID"]}"></a>', "", f"### {r['ID']}. `{u}`", "", r["Definición SEO"], "",
         f"- **Tipo:** {r['Tipo']} · {r['Idioma']}" + (f" · {r['Tema']}" if r["Tema"] else "") + (f" › {r['Subtema']}" if r["Subtema"] else "") + f" · {r['Indexación']} · actualizada {r['Actualizada'] or 'sin fecha'}",
         f"- **Intención:** {r['Intención']}",
         f"- **Puntos a mejorar:** {r['Puntos a mejorar']}"]
    if d["observaciones"]:
        o.append("- **Observaciones:** " + " ".join(d["observaciones"]))
    if u in LEGAL:
        o += [f"- **Título ({r['Long. título']}):** {r['Título']}", f"- **Meta ({r['Long. meta']}):** {r['Meta']}", f"- **Construcción:** {r['Palabras']} palabras. Página legal: no compite por keywords.", ""]
        return o
    if full:
        o += ["", "**Search Console**", ""]
        ix = d["gsc_index"]
        o.append(f"- Indexación: {ix.get('estado', 'sin comprobar')}" + (f" (comprobado {ix['fecha']})" if ix.get("fecha") else "") + (f"; solicitada el {ix['solicitada']}" if ix.get("solicitada") else "") + ".")
        if ix.get("incidencia"):
            o.append(f"- Incidencia en Search Console: {ix['incidencia']}.")
        if d["gsc"]:
            o += ["", "| Fecha | Periodo | Clics | Impresiones | CTR | Posición |", "|---|---|---|---|---|---|"] + [f"| {m['fecha']} | {m['periodo']} | {m['clics']} | {m['impresiones']} | {m['ctr']} | {m['posicion']} |" for m in d["gsc"]]
        else:
            o.append("- Rendimiento: sin datos exportados.")
    o += ["", "**Keywords**", ""]
    kws = visible(d, full)
    if full and d["motivo_kw"]:
        o += [f"Motivo de la elección: {d['motivo_kw']}", ""]
    if kws:
        o += ["| Keyword | Origen | Veces | Dens. % | Tít. | H1 | Meta | URL | Inicio | H2-H4 | Alt | Anclas |" + (" Vol. | KD | Impr. | Pos. |" if full else ""), "|---|---|---|---|---|---|---|---|---|---|---|---|" + ("---|---|---|---|" if full else "")]
        o += [f"| {esc(k['kw'])} | {k['origen']} | {k['veces']} | {k['densidad']} | {k['título']} | {k['H1']} | {k['meta']} | {k['URL']} | {k['inicio']} | {k['H2-H4']} | {k['alt']} | {k['anclas']} |" + (f" {k['volumen']} | {k['kd']} | {k['impresiones']} | {k['posicion']} |" if full else "") for k in kws]
        o.append("")
    if d["preguntas"]:
        o.append(f"- Preguntas que responde ({len(d['preguntas'])}): " + " · ".join(d["preguntas"]))
    if full and d["autocompletado"]:
        no = [a["variante"] for a in d["autocompletado"] if not a["cubierta"]]
        o.append(f"- Autocompletado de Google: {len(d['autocompletado']) - len(no)} de {len(d['autocompletado'])} variantes con todas sus palabras en el texto." + (f" Sin cubrir: {', '.join(no)}." if no else ""))
    if r["Canibalización (kw repetida)"]:
        o.append(f"- Canibalización: {r['Canibalización (kw repetida)']}")
    hs = d["encabezados"]
    o += ["", "**Construcción**", "", f"- Título ({r['Long. título']}): {r['Título']}", f"- Meta ({r['Long. meta']}): {r['Meta']}", f"- H1: {r['H1']}", f"- Migas: {' › '.join(d['migas']) or 'no tiene'}",
          f"- Contenido: {r['Palabras']} palabras, {d['parrafos']} párrafos (media de {d['media_parrafo']} palabras, {d['parrafos_largos']} de más de 100), {d['tablas']} tablas, {d['listas'] + d['ordenadas']} listas."]
    if r["Recursos"]:
        o.append(f"- Recursos: {r['Recursos']}")
    if len(hs) > 1:
        o.append("- Encabezados (palabras bajo cada uno):")
        for h in hs[1:]:
            o.append("  " * (h["nivel"] - 1) + f"- H{h['nivel']} {h['texto']} ({h['palabras']})")
    if d["imagenes"]:
        o.append(f"- Imágenes ({len(d['imagenes'])}):")
        o += [f"  - `{i['src']}` {i['ancho']}×{i['alto']}, {i['kb']} KB{', srcset' if i['srcset'] else ''}{', ' + i['carga'] if i['carga'] else ''}{', prioridad ' + i['prioridad'] if i['prioridad'] else ''}. Alt: «{i['alt']}»" for i in d["imagenes"]]
    txt = {}
    for e in d["salientes"]:
        if e["zona"] == "texto":
            txt.setdefault(e["destino"], e["ancla"])
    blk = sorted({e["destino"] for e in d["salientes"] if e["zona"] == "bloque"})
    o += ["", "**Enlazado**", ""]
    o.append(f"- Salen del texto ({len(txt)} destinos): " + ("; ".join(f"`{k}` («{v}»)" for k, v in txt.items()) or "ninguno"))
    if blk:
        o.append(f"- Salen de bloques de relacionados ({len(blk)}): " + ", ".join(f"`{x}`" for x in blk))
    ti, bi = origins(d, ("texto",)), origins(d, ("bloque",))
    o.append(f"- Llegan desde el texto de {len(ti)} páginas: " + (", ".join(f"`{x}`" for x in ti) or "ninguna"))
    o.append(f"- Llegan desde bloques de {len(bi)} páginas" + (f": {cut([f'`{x}`' for x in bi], 12)}" if bi else ""))
    an = Counter(e["ancla"] for e in d["entrantes"] if e["zona"] in ("texto", "bloque") and e["ancla"])
    if an:
        o.append("- Textos de enlace que recibe: " + "; ".join(f"«{a}» ×{n}" for a, n in an.most_common(8)))
    o.append(f"- Profundidad desde la portada: {d.get('prof_total', 'no alcanzable')} clics con menú, {d.get('prof_contenido', 'no alcanzable')} sin menú ni pie.")
    if d["redirecciones"]:
        o.append("- Redirecciones 301 que llegan: " + ", ".join(f"`{x}`" for x in d["redirecciones"]))
    af = Counter(e["etiqueta"] or "sin etiqueta" for e in d["externos"] if e["tipo"] == "afiliado")
    if af:
        o.append("- Enlaces de afiliado: " + ", ".join(f"{n} con `{t}`" for t, n in af.items()))
    o += ["", "**SEO técnico**", "",
          f"- Canonical: {'propia' if r['_canon'].rstrip('/') == (SITE + (u if u != '/' else '')).rstrip('/') else r['_canon'] or 'no tiene'}. Robots: `{d['robots'] or 'por defecto'}`.",
          f"- Hreflang: {r['Hreflang'] or 'no tiene'}{' (recíproco)' if d['hreflang_ok'] and len(r['_hreflang']) > 2 else ''}.",
          "- Schema: " + ("; ".join(f"{s['tipo']} ({', '.join(s['campos'])})" for s in d["schema"]) or "ninguno") + ".",
          f"- Open Graph: tipo `{d['og'].get('og:type', '')}`, imagen `{d['og'].get('og:image', '').replace(SITE, '')}`, tarjeta `{d['og'].get('twitter:card', '')}`.",
          f"- Peso del HTML: {d['kb_html']} KB, {d['elementos']} elementos, {d['scripts']} scripts."]
    so = {}
    for e in d["externos"]:
        if e["tipo"] == "fuente":
            so.setdefault(e["dominio"], e["url"])
    au = [x for x in so if AUTH.search(x)]
    o += ["", "**GEO (motores de respuesta)**", ""]
    ans = d["respuesta_negrita"] or d["primer_parrafo"]
    o.append(f"- Respuesta inicial ({len(ans.split())} palabras): " + (f"«{ans}»" if ans else "no tiene"))
    o.append(f"- Preguntas con FAQPage: {len(d['faq'])}. Encabezados en forma de pregunta: {sum(1 for h in hs if h['nivel'] > 1 and QUESTION.search(h['texto']))}. Datos con unidad: {d['cifras']} ({round(1000 * d['cifras'] / max(1, r['Palabras']), 1)} por cada 1.000 palabras).")
    o.append(f"- Fuentes externas: {len(so)} dominios" + (f" ({', '.join(so)}); institucionales o de referencia: {', '.join(au) or 'ninguna'}." if so else "."))
    o.append(f"- Fecha visible: {', '.join(d['fechas']) or 'no'}. En llms.txt: {'sí' if d['en_llms'] else 'no'}. Rastreadores de IA permitidos en robots.txt: {len(d['bots'])}.")
    mine = [x for x in history if x[1] == u]
    if mine or d["commits"]:
        o += ["", "**Historial**", ""]
        o += [f"- {x[0]} · {x[2]}: «{esc(x[3])[:300]}» → «{esc(x[4])[:300]}»" for x in mine]
        o += [f"- {c['fecha']} · commit `{c['commit']}`: {c['asunto']}" for c in d["commits"]]
    o.append("")
    return o


def markdown(rows, history, full):
    n_es = sum(1 for r in rows if r["Idioma"] == "ES")
    in_sm = sum(1 for r in rows if r["Indexación"] == "index")
    counts = Counter(r["Tipo"] for r in rows)
    out = ["# Inventario SEO y GEO de bushcraftespana.com", "",
           "Registro de todas las URLs públicas con su análisis individual: keywords, construcción, enlazado, SEO técnico, GEO e historial de cambios.", "",
           f"- Fuente: build del repo `monte_y_filo` ({TODAY}). {len(rows)} páginas ({in_sm} indexables; {n_es} en español y {len(rows) - n_es} en inglés).",
           "- Todo lo medible sale del HTML construido. La keyword principal se asigna en `scripts/inventario-seo.manual.json`.",
           ("- Versión completa, fuera del repositorio público: incluye volúmenes y dificultad (SE Ranking, España, 2026-12-17), autocompletado de Google y Search Console." if full else "- Versión pública: los volúmenes, la dificultad y los datos de Search Console están solo en la versión completa (`private/seo/inventario/`), porque este repositorio es público."),
           f"- Umbrales: título ≤ {TITLE_MAX} caracteres; meta {META_MIN}–{META_MAX}; hub, subhub, directorio, portada e índices ≥ {MIN_WORDS_DEFAULT} palabras; herramientas y ebooks ≥ {MIN_WORDS['Herramienta']}; guías ≥ {MIN_WORDS['Guía']}; fichas ≥ {MIN_WORDS['Ficha de modelo']}.",
           "- La misma información, filtrable y sin recortes, está en `inventario-seo.xlsx` (una hoja por dimensión) y el resumen por URL en `inventario-seo.csv`.",
           "- Se regenera con `npm run build` y `npm run inventario`. Cada regeneración compara con la anterior y añade las diferencias a `docs/inventario-seo.historial.csv`.", "",
           "**Cómo leer la tabla de keywords.** E: aparece la frase exacta. T: aparecen todas sus palabras, no seguidas. «-»: no aparece completa. «Inicio» es el primer párrafo; «Anclas», los textos de enlace que recibe la página. Una celda vacía en volumen o KD significa que no se ha medido.", "",
           "## Resumen por tipo", "", "| Tipo | URLs | Palabras (media) | Enlaces entrantes desde contenido (media) |", "|---|---|---|---|"]
    for t in TYPES:
        g = [r for r in rows if r["Tipo"] == t]
        if g:
            out.append(f"| {t} | {counts[t]} | {round(sum(r['Palabras'] for r in g) / len(g))} | {round(sum(r['Páginas que la enlazan (texto y bloques)'] for r in g) / len(g), 1)} |")
    ok = [r for r in rows if r["Indexación"] == "index"]
    out += ["", "## Estado de calidad", "",
            f"- Páginas finas: {sum('fina' in r['Puntos a mejorar'] for r in ok)}.", f"- Metas fuera de {META_MIN}–{META_MAX}: {sum(not META_MIN <= r['Long. meta'] <= META_MAX for r in ok)}.",
            f"- Títulos de más de {TITLE_MAX}: {sum(r['Long. título'] > TITLE_MAX for r in ok)}.", f"- URLs con keyword repetida: {sum(bool(r['Canibalización (kw repetida)']) for r in rows)}.",
            f"- URLs que solo reciben enlaces de menús y bloques, no de texto: {sum(not r['Páginas que la enlazan (texto)'] for r in ok)}.",
            f"- URLs fuera de llms.txt: {sum(r['En llms.txt'] == 'no' for r in ok)}.", ""]
    if full:
        st = Counter(r["GSC: estado"] or "Sin comprobar" for r in ok)
        out += ["## Search Console: resumen", "", "| Estado de indexación | URLs |", "|---|---|"] + [f"| {k} | {n} |" for k, n in st.most_common()] + [""]
        if any(r["_d"]["gsc"] for r in ok):
            top = sorted(ok, key=lambda r: (-(r["GSC: impresiones"] or 0), r["ID"]))
            out += [f"Periodo: {top[0]['GSC: periodo']}. Total: {sum(r['GSC: clics'] or 0 for r in ok)} clics y {sum(r['GSC: impresiones'] or 0 for r in ok)} impresiones (suma por página).", "", "| URL | Clics | Impresiones | CTR | Posición |", "|---|---|---|---|---|"]
            out += [f"| `{r['URL']}` | {r['GSC: clics']} | {r['GSC: impresiones']} | {r['GSC: CTR']} | {r['GSC: posición']} |" for r in top if r["GSC: impresiones"]] + [""]
            last = load_json(PRIV / "gsc.json")["mediciones"][-1]
            if last.get("otras_urls"):
                out += ["URLs antiguas que Google todavía muestra:", "", "| URL | Redirige a | Clics | Impresiones | Posición |", "|---|---|---|---|---|"] + [f"| `{u}` | `{m['redirige_a']}` | {m['clics']} | {m['impresiones']} | {m['posicion']} |" for u, m in last["otras_urls"].items()] + [""]
            if last.get("consultas"):
                out += ["Consultas (una consulta sin URL es un total del sitio, no de una página):", "", "| Consulta | URL | Clics | Impresiones | Posición |", "|---|---|---|---|---|"] + [f"| {esc(q['consulta'])} | {q['url'] or '—'} | {q['clics']} | {q['impresiones']} | {q['posicion']} |" for q in last["consultas"]] + [""]
        else:
            out += ["Rendimiento (clics, impresiones y posición): sin datos exportados todavía.", ""]
    out += ["## Índice de URLs", "", "| ID | URL | Tipo | Keyword principal | " + ("Vol. | KD | Indexación | " if full else "") + "Palabras | Enlazan (texto) | Puntos a mejorar |", "|---|---|---|---|" + ("---|---|---|" if full else "") + "---|---|---|"]
    for r in rows:
        pm = "—" if r["Puntos a mejorar"].startswith("Sin incidencias") else r["Puntos a mejorar"]
        out.append(f"| [{r['ID']}]({'' if full else f'inventario/{group(r)}.md'}#u{r['ID']}) | `{r['URL']}` | {r['Tipo']} | {esc(r['_kw'])} | " + (f"{r['Volumen kw principal']} | {r['KD kw principal']} | {r['GSC: estado'] or 'sin comprobar'} | " if full else "") + f"{r['Palabras']} | {r['Páginas que la enlazan (texto)']} | {esc(pm)} |")
    out += ["", "## Cronología del sitio", "", "Cambios publicados en el repositorio, para cruzarlos con subidas y bajadas.", "", "| Fecha | Commit | Cambio |", "|---|---|---|"] + [f"| {a} | `{b}` | {esc(c)} |" for a, b, c in timeline()] 
    return out


if __name__ == "__main__":
    main()
