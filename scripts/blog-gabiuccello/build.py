"""Genera el blog estático de gabiuccello.com.

Fuente: articulos/<slug>.md (frontmatter JSON entre líneas '---' + cuerpo Markdown).
Salida: apps/gabiuccello/blog/<slug>/index.html, blog/index.html y sitemap.xml.

Uso: python scripts/blog-gabiuccello/build.py   (desde la raíz de 7-pasos)
Falla si un artículo rompe las reglas: title 50-60, description 140-160, em dashes,
falta FAQ o "En corto".
"""
import html
import json
import pathlib
import re
import sys

import markdown

AQUI = pathlib.Path(__file__).resolve().parent
SITIO = AQUI.parent.parent / "apps" / "gabiuccello"
BLOG = SITIO / "blog"
BASE = "https://www.gabiuccello.com"

PAGINAS_FIJAS = [  # (url, lastmod) del sitemap que no son del blog
    ("/", "2026-12-20"),
    ("/consultoria.html", "2026-12-20"),
    ("/framework/", "2026-12-21"),
]

PERSONA = {"@type": "Person", "@id": f"{BASE}/#gabi", "name": "Gabi Uccello",
           "alternateName": "Gabriel Uccello", "url": f"{BASE}/",
           "image": f"{BASE}/assets/gabi.jpg", "jobTitle": "Fundador de Worker",
           "sameAs": ["https://www.linkedin.com/in/gabrieluccello/",
                      "https://www.instagram.com/gabiuccello/",
                      "https://www.youtube.com/@gabiuccello",
                      "https://beastmachine.space/es/"]}

MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto",
         "septiembre", "octubre", "noviembre", "diciembre"]


def fecha_larga(iso):
    a, m, d = iso.split("-")
    return f"{int(d)} de {MESES[int(m) - 1]} de {a}"


def leer(ruta):
    texto = ruta.read_text(encoding="utf-8")
    _, fm, cuerpo = texto.split("---\n", 2)
    meta = json.loads(fm)
    meta["cuerpo"] = cuerpo
    return meta


def validar(a):
    errores = []
    if not 50 <= len(a["title"]) <= 60:
        errores.append(f"title {len(a['title'])} caracteres (50-60)")
    if not 140 <= len(a["description"]) <= 160:
        errores.append(f"description {len(a['description'])} caracteres (140-160)")
    todo = json.dumps(a, ensure_ascii=False)
    if "\u2014" in todo or " -- " in todo:
        errores.append("tiene em dash o doble guion")
    if len(a.get("faq", [])) < 3:
        errores.append("menos de 3 preguntas en FAQ")
    if len(a.get("corto", [])) < 3:
        errores.append("menos de 3 puntos en 'En corto'")
    kw = a["keyword"].lower()
    if kw not in a["h1"].lower():
        errores.append("keyword no está en el H1")
    if kw not in a["intro"].lower():
        errores.append("keyword no está en la intro")
    subs = re.findall(r"^## (.+)$", a["cuerpo"], flags=re.M)
    if sum(kw in s.lower() for s in subs) < 2:
        errores.append("keyword en menos de 2 subtítulos")
    return errores


def nav():
    return """<div class="navbar" id="navbar">
  <div class="wrap">
    <nav class="nav">
      <a class="logo" href="/">Gabi Uccello<i></i></a>
      <button class="burger" aria-label="Abrir menú" aria-expanded="false"><span></span><span></span><span></span></button>
      <div class="links">
        <a href="/consultoria.html">Consultoría</a>
        <a href="/framework/">Code Framework</a>
        <a href="https://libro.gabiuccello.com" target="_blank" rel="noopener">7 Pasos (Libro)</a>
        <a href="/blog/" class="on">Blog</a>
        <a class="btn sm" href="/framework/">Construí con IA</a>
      </div>
    </nav>
  </div>
</div>"""


def footer():
    return """<footer>
  <div class="wrap">
    <div class="foot">
      <a class="logo" href="/">Gabi Uccello<i></i></a>
      <nav>
        <a href="/consultoria.html">Consultoría</a>
        <a href="/framework/">Code Framework</a>
        <a href="https://libro.gabiuccello.com" target="_blank" rel="noopener">7 Pasos (Libro)</a>
        <a href="/blog/">Blog</a>
        <a href="https://worker.ar" target="_blank" rel="noopener">Worker</a>
      </nav>
    </div>
    <p class="copy">© 2026 Gabi Uccello. Todos los derechos reservados.</p>
  </div>
</footer>
<script src="/gu.js"></script>"""


def head(title, desc, url, tipo, ld, publicado=None):
    t, d = html.escape(title), html.escape(desc)
    extra = ""
    if publicado:
        extra = f'\n<meta property="article:published_time" content="{publicado}">\n<meta property="article:author" content="{BASE}/">'
    return f"""<!doctype html>
<html lang="es-AR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{t}</title>
<meta name="description" content="{d}">
<meta name="author" content="Gabi Uccello">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="{url}">
<meta name="theme-color" content="#2546F5">
<meta property="og:type" content="{tipo}">
<meta property="og:url" content="{url}">
<meta property="og:site_name" content="Gabi Uccello">
<meta property="og:locale" content="es_AR">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:image" content="{BASE}/assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">{extra}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{t}">
<meta name="twitter:description" content="{d}">
<meta name="twitter:image" content="{BASE}/assets/og.jpg">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" title="Blog de Gabi Uccello" href="{BASE}/blog/feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/gu.css">
<link rel="stylesheet" href="/blog/blog.css">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>"""


def tarjeta(a):
    return (f'<a class="pcard" href="/blog/{a["slug"]}/"><div class="kicker">{html.escape(a["tema"])}</div>'
            f'<h3>{html.escape(a["h1"])}</h3><p>{html.escape(a["description"])}</p></a>')


def pagina_articulo(a, todos):
    url = f"{BASE}/blog/{a['slug']}/"
    md = markdown.Markdown(extensions=["tables"])
    cuerpo = md.convert(a["cuerpo"])
    cuerpo = re.sub(r'<a href="(https?://(?!www\.gabiuccello\.com)[^"]+)"',
                    r'<a href="\1" target="_blank" rel="noopener">', cuerpo)
    corto = "".join(f"<li>{html.escape(x)}</li>" for x in a["corto"])
    faq = "".join(f"<details><summary>{html.escape(q)}</summary><p>{html.escape(r)}</p></details>"
                  for q, r in a["faq"])
    otros = [o for o in todos if o["slug"] != a["slug"]][:2]
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "BlogPosting", "@id": f"{url}#post", "headline": a["h1"], "description": a["description"],
         "url": url, "mainEntityOfPage": url, "inLanguage": "es-AR", "datePublished": a["fecha"],
         "dateModified": a.get("modificado", a["fecha"]), "image": f"{BASE}/assets/og.jpg",
         "keywords": a["keyword"], "articleSection": a["tema"],
         "author": PERSONA, "publisher": {"@id": f"{BASE}/#gabi"},
         "isPartOf": {"@type": "Blog", "@id": f"{BASE}/blog/#blog", "name": "Blog de Gabi Uccello"}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Inicio", "item": f"{BASE}/"},
            {"@type": "ListItem", "position": 2, "name": "Blog", "item": f"{BASE}/blog/"},
            {"@type": "ListItem", "position": 3, "name": a["h1"], "item": url}]},
        {"@type": "FAQPage", "@id": f"{url}#faq", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": r}} for q, r in a["faq"]]}]}
    return f"""{head(a["title"], a["description"], url, "article", ld, a["fecha"])}
<body>

{nav()}

<header class="wrap bhero art">
  <div class="crumbs"><a href="/">Inicio</a> / <a href="/blog/">Blog</a> / {html.escape(a["tema"])}</div>
  <h1>{html.escape(a["h1"])}</h1>
  <div class="meta"><img src="/assets/gabi.jpg" alt="Gabi Uccello" width="40" height="40"><span>Por <b>Gabi Uccello</b> · {fecha_larga(a["fecha"])} · {a["minutos"]} min de lectura</span></div>
</header>

<article class="post">
  <p class="lead" style="max-width:none;font-size:20px;color:var(--ink)">{html.escape(a["intro"])}</p>
  <div class="corto"><div class="kicker">En corto</div><ul>{corto}</ul></div>
{cuerpo}
  <h2>Preguntas frecuentes</h2>
  <div class="faq">{faq}</div>
  <div class="autor"><img src="/assets/gabi.jpg" alt="Gabi Uccello" width="64" height="64"><div><b>Gabi Uccello</b><p>Fundador de <a href="https://worker.ar" target="_blank" rel="noopener">Worker</a>, agencia de marketing digital para ecommerce. 17 años en marketing digital; empecé como programador senior en JavaScript y hoy construyo el software de la agencia con Claude. <a href="https://www.linkedin.com/in/gabrieluccello/" target="_blank" rel="noopener">LinkedIn</a></p></div></div>
  <div class="cta-post"><h3>{html.escape(a["cta"]["titulo"])}</h3><p>{html.escape(a["cta"]["texto"])}</p><a class="btn" href="{a["cta"]["url"]}">{html.escape(a["cta"]["boton"])} <span class="arr">→</span></a></div>
</article>

<section class="related" style="padding-top:0">
  <h2>Seguí leyendo</h2>
  <div class="plist">{"".join(tarjeta(o) for o in otros)}</div>
</section>

{footer()}
</body>
</html>
"""


def pagina_indice(todos):
    url = f"{BASE}/blog/"
    title = "Blog de Gabi Uccello: IA, marketing y construir sin código"
    desc = ("Cómo uso Claude para construir software, operar una agencia de marketing y armar una tienda "
            "online. Procesos reales, con números y sin humo.")
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "Blog", "@id": f"{url}#blog", "name": "Blog de Gabi Uccello", "url": url,
         "description": desc, "inLanguage": "es-AR", "author": PERSONA,
         "blogPost": [{"@type": "BlogPosting", "headline": a["h1"], "url": f"{url}{a['slug']}/",
                       "datePublished": a["fecha"]} for a in todos]},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Inicio", "item": f"{BASE}/"},
            {"@type": "ListItem", "position": 2, "name": "Blog", "item": url}]}]}
    errores = [] if 50 <= len(title) <= 60 and 140 <= len(desc) <= 160 else [f"índice: title {len(title)}, desc {len(desc)}"]
    pagina = f"""{head(title, desc, url, "website", ld)}
<body>

{nav()}

<header class="wrap bhero">
  <div class="crumbs"><a href="/">Inicio</a> / Blog</div>
  <h1>Lo que construyo con IA, contado paso a paso.</h1>
  <p class="lead">Cómo uso Claude para construir software sin escribir código, operar una agencia de marketing y armar una tienda online desde cero. Procesos reales, con los números del trabajo.</p>
</header>

<section class="bindex">
  <div class="wrap"><div class="plist">{"".join(tarjeta(a) for a in todos)}</div></div>
</section>

{footer()}
</body>
</html>
"""
    return pagina, errores


def feed(todos):
    items = "".join(
        f"<item><title>{html.escape(a['h1'])}</title><link>{BASE}/blog/{a['slug']}/</link>"
        f"<guid>{BASE}/blog/{a['slug']}/</guid><pubDate>{a['fecha']}T12:00:00-03:00</pubDate>"
        f"<description>{html.escape(a['description'])}</description></item>" for a in todos)
    return ('<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>'
            f'<title>Blog de Gabi Uccello</title><link>{BASE}/blog/</link>'
            f'<description>IA, marketing y construir sin código.</description><language>es-AR</language>{items}'
            '</channel></rss>\n')


def main():
    todos = sorted((leer(p) for p in (AQUI / "articulos").glob("*.md")),
                   key=lambda a: (a["fecha"], a.get("orden", 0)), reverse=True)
    errores = []
    for a in todos:
        errores += [f"{a['slug']}: {e}" for e in validar(a)]
    indice, e = pagina_indice(todos)
    errores += e
    if errores:
        print("\n".join(errores))
        sys.exit(1)
    for a in todos:
        destino = BLOG / a["slug"]
        destino.mkdir(parents=True, exist_ok=True)
        (destino / "index.html").write_text(pagina_articulo(a, todos), encoding="utf-8")
    (BLOG / "index.html").write_text(indice, encoding="utf-8")
    (BLOG / "feed.xml").write_text(feed(todos), encoding="utf-8")
    ultima = max(a.get("modificado", a["fecha"]) for a in todos)
    urls = PAGINAS_FIJAS + [("/blog/", ultima)] + [(f"/blog/{a['slug']}/", a.get("modificado", a["fecha"])) for a in todos]
    sitemap = ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
               + "".join(f"  <url><loc>{BASE}{u}</loc><lastmod>{m}</lastmod></url>\n" for u, m in urls)
               + "</urlset>\n")
    (SITIO / "sitemap.xml").write_text(sitemap, encoding="utf-8")
    for a in todos:
        print(f"ok  {a['slug']}  title {len(a['title'])}  desc {len(a['description'])}  palabras {len(a['cuerpo'].split()) + len(a['intro'].split())}")


if __name__ == "__main__":
    main()
