"""Genera el blog estático de gabiuccello.com.

Fuente: articulos/<slug>.md (frontmatter JSON entre líneas '---' + cuerpo Markdown).
Salida: apps/gabiuccello/blog/ (es) y apps/gabiuccello/en/blog/ (en), feeds y sitemap.xml.
Versión en inglés: articulos-en/<slug>.md; "par" enlaza las dos versiones (hreflang).

Uso: python scripts/blog-gabiuccello/build.py   (desde la raíz de 7-pasos)
Falla si un artículo rompe las reglas: title 50-60, description 140-160, em dashes,
falta FAQ o "En corto".
"""
import datetime
import html
import os
import json
import pathlib
import re
import sys

import markdown

AQUI = pathlib.Path(__file__).resolve().parent
SITIO = AQUI.parent.parent / "apps" / "gabiuccello"
BLOG = SITIO / "blog"
BASE = "https://www.gabiuccello.com"

PAGINAS_FIJAS = [  # (url, lastmod, url en inglés o None) del sitemap que no son del blog
    ("/", "2026-12-23", "/en/"),
    ("/consultoria.html", "2026-12-23", "/en/consulting/"),
    ("/kit-construi-con-ia/", "2026-12-30", "/en/kit/"),
    ("/herramientas/", "2026-12-23", "/en/tools/"),
    ("/herramientas/generador-de-utm/", "2026-12-23", "/en/tools/utm-builder/"),
    ("/herramientas/link-de-whatsapp/", "2026-12-23", "/en/tools/whatsapp-link-generator/"),
    ("/herramientas/generador-de-qr/", "2026-12-23", "/en/tools/qr-code-generator/"),
    ("/herramientas/contador-de-caracteres/", "2026-12-23", "/en/tools/character-counter/"),
    ("/herramientas/calculadora-roas/", "2026-12-23", "/en/tools/roas-calculator/"),
    ("/herramientas/calculadora-de-descuento/", "2026-12-23", "/en/tools/discount-calculator/"),
    ("/herramientas/generador-de-prompts/", "2026-12-23", "/en/tools/prompt-generator/"),
    ("/agentes/", "2026-12-23", None),
    ("/en/owners/", "2026-12-26", None),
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
MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August",
          "September", "October", "November", "December"]

LI = "https://www.linkedin.com/in/gabrieluccello/"

# Textos por idioma. "par" en el frontmatter = slug del mismo artículo en el otro idioma.
IDIOMAS = {
    "es": {
        "carpeta": "articulos", "prefijo": "/blog/", "home": "/", "lang": "es-AR", "locale": "es_AR",
        "blog": "Blog de Gabi Uccello", "inicio": "Inicio", "en_corto": "En corto",
        "faq": "Preguntas frecuentes", "seguir": "Seguí leyendo", "por": "Por",
        "lectura": "min de lectura", "menu": "Abrir menú", "otro": ("en", "English"),
        "fecha": lambda a, m, d: f"{int(d)} de {MESES[int(m) - 1]} de {a}",
        "jobTitle": "Fundador de Worker",
        "bio": ('Fundador de <a href="https://worker.ar" target="_blank" rel="noopener">Worker</a>, agencia de marketing '
                'digital para ecommerce. 17 años en marketing digital; también fui programador senior en JavaScript y hoy '
                f'construyo el software de la agencia con Claude. <a href="{LI}" target="_blank" rel="noopener">LinkedIn</a>'),
        "links": ('<a href="/consultoria.html">Consultoría</a>\n        <a href="/kit-construi-con-ia/">Kit Construí con IA</a>\n'
                  '        <a href="https://libro.gabiuccello.com" target="_blank" rel="noopener">7 Pasos (Libro)</a>'),
        "despues_blog": '\n        <a href="/herramientas/">Herramientas</a>',
        "boton": '<a class="btn sm" href="/kit-construi-con-ia/">Quiero el kit</a>',
        "copy": "© 2026 Gabi Uccello. Todos los derechos reservados.",
        "indice_title": "Blog de Gabi Uccello: IA, marketing y construir sin código",
        "indice_desc": ("Cómo uso Claude para construir software, operar una agencia de marketing y armar una tienda "
                        "online. Procesos reales, con números y sin humo."),
        "indice_h1": "Lo que construyo con IA, contado paso a paso.",
        "indice_lead": ("Cómo uso Claude para construir software sin escribir código, operar una agencia de marketing y "
                        "armar una tienda online desde cero. Procesos reales, con los números del trabajo."),
        "feed_desc": "IA, marketing y construir sin código.", "tz": "-03:00",
    },
    "en": {
        "carpeta": "articulos-en", "prefijo": "/en/blog/", "home": "/en/", "lang": "en", "locale": "en_US",
        "blog": "Gabi Uccello's Blog", "inicio": "Home", "en_corto": "In short",
        "faq": "FAQ", "seguir": "Keep reading", "por": "By",
        "lectura": "min read", "menu": "Open menu", "otro": ("es", "Español"),
        "fecha": lambda a, m, d: f"{MONTHS[int(m) - 1]} {int(d)}, {a}",
        "jobTitle": "Founder of Worker",
        "bio": ('Founder of <a href="https://worker.ar" target="_blank" rel="noopener">Worker</a>, a digital marketing '
                'agency for ecommerce brands in Argentina. 17 years in digital marketing; I also worked as a senior JavaScript '
                f'developer and now build the agency\'s software with Claude. <a href="{LI}" target="_blank" rel="noopener">LinkedIn</a>'),
        "links": '<a href="/en/consulting/">Consulting</a>\n        <a href="/en/kit/">Build with AI Kit</a>',
        "despues_blog": '\n        <a href="/en/tools/">Free tools</a>',
        "boton": '<a class="btn sm" href="/en/kit/">Get the kit</a>',
        "copy": "© 2026 Gabi Uccello. All rights reserved.",
        "indice_title": "Gabi Uccello's Blog: AI, marketing and building without code",
        "indice_desc": ("How I use Claude to build software, run a digital marketing agency and launch an online store. "
                        "Real processes from a working agency, with the real numbers."),
        "indice_h1": "What I build with AI, step by step.",
        "indice_lead": ("How I use Claude to build software without writing code, run a marketing agency and launch an "
                        "online store from scratch. Real processes, with the numbers from the work."),
        "feed_desc": "AI, marketing and building without code.", "tz": "-03:00",
    },
}


# Banner del kit entre el texto: sale en todos los artículos, antes del H2 del medio.
# "banner" en el frontmatter elige la captura; sin eso va "brain". Son capturas reales de lo construido.
KIT = {
    "es": {"url": "/kit-construi-con-ia/?utm_source=blog&utm_medium=articulo&utm_campaign={slug}&utm_content=banner",
           "kicker": "Kit de vibe coding", "nombre": "Kit Construí con IA", "precio": "USD 50", "pago": "pago único",
           "boton": "Quiero el kit", "vos": "El pedido", "listo": "Hecho con IA, en uso todos los días",
           "texto": "Le escribís a Claude o ChatGPT lo que querés y ellos lo construyen. El kit trae las reglas, los controles y la guía para que funcione.",
           "shots": {
               "brain": ("Hacé el sistema que tu trabajo necesita, sin programar.", "Un panel que junte Meta, Google, la tienda y el mail de cada cliente, y que me avise cuando algo se sale de lo normal.", "Captura del Worker Brain, con los números ocultos"),
               "pedidos": ("Construí tu propia app sin saber programar.", "Una carta con QR que mande el pedido por WhatsApp y lo imprima en la cocina.", "Captura de hace-tu-pedido.site"),
               "lati": ("Hacé una web que venda, sin escribir código.", "Rediseñá la web para que Google y las IA la encuentren, y que cada página termine en una reserva.", "Captura de latitravel.com")}},
    "en": {"url": "/en/kit/?utm_source=blog&utm_medium=article&utm_campaign={slug}&utm_content=banner",
           "kicker": "Vibe coding kit", "nombre": "Build with AI Kit", "precio": "USD 50", "pago": "one-time",
           "boton": "Get the kit", "vos": "The request", "listo": "Made with AI, used every day",
           "texto": "You tell Claude or ChatGPT what you want and they build it. The kit brings the rules, the checks and the guide to make it work.",
           "shots": {
               "brain": ("Build the system your work needs, without coding.", "A dashboard that brings together Meta, Google, the store and the email of each client, and alerts me when something looks off.", "Screenshot of Worker Brain, with the numbers hidden"),
               "pedidos": ("Build your own app without knowing how to code.", "A QR menu that sends the order over WhatsApp and prints it in the kitchen.", "Screenshot of hace-tu-pedido.site"),
               "lati": ("Make a website that sells, without writing code.", "Redesign the site so Google and AI assistants can find it, and make every page lead to a booking.", "Screenshot of latitravel.com")}},
}


def banner_kit(a):
    K, shot = KIT[a["L"]], a.get("banner", "brain")
    titulo, pedido, alt = K["shots"][shot]
    url = html.escape(K["url"].format(slug=a["slug"]))
    return f"""<aside class="kitb" aria-label="{K['nombre']}">
  <div class="kitb-t"><span class="kitb-k">{K['kicker']}</span><p class="kitb-h">{titulo}</p><p>{K['texto']}</p>
    <div class="kitb-c"><a class="btn" href="{url}">{K['boton']} <span class="arr">→</span></a><span class="kitb-p"><b>{K['precio']}</b> {K['pago']}</span></div></div>
  <div class="kitb-v"><p class="kitb-m"><small>{K['vos']}</small>{pedido}</p>
    <a class="kitb-w" href="{url}" tabindex="-1"><img src="/kit-construi-con-ia/shots/{shot}.jpg" alt="{alt}" width="1280" height="800" loading="lazy"></a>
    <p class="kitb-ok"><b>✓</b> {K['listo']}</p></div>
</aside>
"""


def con_banner(cuerpo, a):
    cortes = [m.start() for m in re.finditer(r"<h2", cuerpo)]
    i = cortes[max(1, len(cortes) // 2)] if len(cortes) > 1 else len(cuerpo)
    return cuerpo[:i] + banner_kit(a) + cuerpo[i:]


def persona(L):
    return {**PERSONA, "jobTitle": IDIOMAS[L]["jobTitle"]}


def leer(ruta, L):
    texto = ruta.read_text(encoding="utf-8")
    _, fm, cuerpo = texto.split("---\n", 2)
    meta = json.loads(fm)
    meta["cuerpo"] = cuerpo
    meta["L"] = L
    meta["url"] = f"{BASE}{IDIOMAS[L]['prefijo']}{meta['slug']}/"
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
    pregunta = a.get("pregunta", "")
    if not pregunta.endswith("?"):
        errores.append("falta 'pregunta' (la que responde la intro, terminada en ?)")
    if pregunta in [q for q, _ in a.get("faq", [])]:
        errores.append("'pregunta' repetida en FAQ")
    kw = a["keyword"].lower()
    if kw not in a["h1"].lower():
        errores.append("keyword no está en el H1")
    if kw not in a["intro"].lower():
        errores.append("keyword no está en la intro")
    subs = re.findall(r"^## (.+)$", a["cuerpo"], flags=re.M)
    if sum(kw in s.lower() for s in subs) < 2:
        errores.append("keyword en menos de 2 subtítulos")
    return errores


def nav(L, otro_url):
    T = IDIOMAS[L]
    cod, nombre = T["otro"]
    return f"""<div class="navbar" id="navbar">
  <div class="wrap">
    <nav class="nav">
      <a class="logo" href="{T['home']}">Gabi Uccello<i></i></a>
      <button class="burger" aria-label="{T['menu']}" aria-expanded="false"><span></span><span></span><span></span></button>
      <div class="links">
        {T['links']}
        <a href="{T['prefijo']}" class="on">Blog</a>{T['despues_blog']}
        <a href="{otro_url}" hreflang="{cod}" lang="{cod}">{nombre}</a>
        {T['boton']}
      </div>
    </nav>
  </div>
</div>"""


def footer(L, otro_url):
    T = IDIOMAS[L]
    cod, nombre = T["otro"]
    return f"""<footer>
  <div class="wrap">
    <div class="foot">
      <a class="logo" href="{T['home']}">Gabi Uccello<i></i></a>
      <nav>
        {T['links']}
        <a href="{T['prefijo']}">Blog</a>{T['despues_blog']}
        <a href="{otro_url}" hreflang="{cod}" lang="{cod}">{nombre}</a>
        <a href="https://worker.ar" target="_blank" rel="noopener">Worker</a>
      </nav>
    </div>
    <p class="copy">{T['copy']}</p>
  </div>
</footer>
<script src="/gu.js"></script>"""


def head(L, title, desc, url, tipo, ld, alternos, publicado=None):
    T = IDIOMAS[L]
    t, d = html.escape(title), html.escape(desc)
    extra = ""
    if publicado:
        extra = f'\n<meta property="article:published_time" content="{publicado}">\n<meta property="article:author" content="{BASE}/">'
    hl = "".join(f'\n<link rel="alternate" hreflang="{IDIOMAS[k]["lang"]}" href="{u}">' for k, u in alternos.items())
    if "es" in alternos:
        hl += f'\n<link rel="alternate" hreflang="x-default" href="{alternos["es"]}">'
    return f"""<!doctype html>
<html lang="{T['lang']}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<script src="/ga.js" defer></script>
<title>{t}</title>
<meta name="description" content="{d}">
<meta name="author" content="Gabi Uccello">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="{url}">{hl}
<meta name="theme-color" content="#2546F5">
<meta property="og:type" content="{tipo}">
<meta property="og:url" content="{url}">
<meta property="og:site_name" content="Gabi Uccello">
<meta property="og:locale" content="{T['locale']}">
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
<link rel="alternate" type="application/rss+xml" title="{html.escape(T['blog'])}" href="{BASE}{T['prefijo']}feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/gu.css">
<link rel="stylesheet" href="/blog/blog.css">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>"""


def tarjeta(a):
    return (f'<a class="pcard" href="{IDIOMAS[a["L"]]["prefijo"]}{a["slug"]}/"><div class="kicker">{html.escape(a["tema"])}</div>'
            f'<h3>{html.escape(a["h1"])}</h3><p>{html.escape(a["description"])}</p></a>')


def alternos_de(a, por_slug):
    alt = {a["L"]: a["url"]}
    par = a.get("par")
    if par:
        otro = IDIOMAS[a["L"]]["otro"][0]
        alt[otro] = por_slug[(otro, par)]["url"]
    return alt


def pagina_articulo(a, todos, por_slug):
    L, T = a["L"], IDIOMAS[a["L"]]
    url = a["url"]
    md = markdown.Markdown(extensions=["tables"])
    cuerpo = md.convert(a["cuerpo"])
    cuerpo = re.sub(r'<a href="(https?://(?!www\.gabiuccello\.com)[^"]+)"',
                    r'<a href="\1" target="_blank" rel="noopener">', cuerpo)

    # Links a artículos programados que todavía no salieron: se dejan como texto hasta su fecha
    # (cada build regenera todo, así que el link aparece solo el día que se publica el destino).
    def sin_futuro(m):
        L = "en" if m.group(2) else "es"
        return m.group(0) if (L, m.group(3)) in por_slug else m.group(4)
    cuerpo = re.sub(r'<a href="((?:https://www\.gabiuccello\.com)?(/en)?/blog/([a-z0-9-]+)/)"[^>]*>(.*?)</a>',
                    sin_futuro, cuerpo)
    cuerpo = con_banner(cuerpo, a)
    seg = a["cta"].get("segundo")
    segundo = f' <a class="cta-2" href="{seg["url"]}">{html.escape(seg["boton"])}</a>' if seg else ""
    corto = "".join(f"<li>{html.escape(x)}</li>" for x in a["corto"])
    faq = "".join(f"<details><summary>{html.escape(q)}</summary><p>{html.escape(r)}</p></details>"
                  for q, r in a["faq"])
    otros = [o for o in todos if o["slug"] != a["slug"]][:2]
    alternos = alternos_de(a, por_slug)
    otro_cod = T["otro"][0]
    otro_url = alternos.get(otro_cod, f"{BASE}{IDIOMAS[otro_cod]['prefijo']}")
    blog_url = f"{BASE}{T['prefijo']}"
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "BlogPosting", "@id": f"{url}#post", "headline": a["h1"], "description": a["description"],
         "url": url, "mainEntityOfPage": url, "inLanguage": T["lang"], "datePublished": a["fecha"],
         "dateModified": a.get("modificado", a["fecha"]), "image": f"{BASE}/assets/og.jpg",
         "keywords": a["keyword"], "articleSection": a["tema"],
         "author": persona(L), "publisher": {"@id": f"{BASE}/#gabi"},
         "isPartOf": {"@type": "Blog", "@id": f"{blog_url}#blog", "name": T["blog"]},
         # Pregunta principal: la responde la intro visible. No usar QAPage (Google lo excluye en blogs).
         "mainEntity": {"@type": "Question", "@id": f"{url}#pregunta", "name": a["pregunta"],
                        "answerCount": 1, "acceptedAnswer": {
                            "@type": "Answer", "text": a["intro"], "url": url, "author": {"@id": f"{BASE}/#gabi"}}}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": T["inicio"], "item": f"{BASE}{T['home']}"},
            {"@type": "ListItem", "position": 2, "name": "Blog", "item": blog_url},
            {"@type": "ListItem", "position": 3, "name": a["h1"], "item": url}]},
        {"@type": "FAQPage", "@id": f"{url}#faq", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": r}} for q, r in a["faq"]]}]}
    return f"""{head(L, a["title"], a["description"], url, "article", ld, alternos, a["fecha"])}
<body>

{nav(L, otro_url)}

<header class="wrap bhero art">
  <div class="crumbs"><a href="{T['home']}">{T['inicio']}</a> / <a href="{T['prefijo']}">Blog</a> / {html.escape(a["tema"])}</div>
  <h1>{html.escape(a["h1"])}</h1>
  <div class="meta"><img src="/assets/gabi.jpg" alt="Gabi Uccello" width="40" height="40"><span>{T['por']} <b>Gabi Uccello</b> · {T['fecha'](*a["fecha"].split("-"))} · {a["minutos"]} {T['lectura']}</span></div>
</header>

<article class="post">
  <p class="lead" style="max-width:none;font-size:20px;color:var(--ink)">{html.escape(a["intro"])}</p>
  <div class="corto"><div class="kicker">{T['en_corto']}</div><ul>{corto}</ul></div>
{cuerpo}
  <h2>{T['faq']}</h2>
  <div class="faq">{faq}</div>
  <div class="autor"><img src="/assets/gabi.jpg" alt="Gabi Uccello" width="64" height="64"><div><b>Gabi Uccello</b><p>{T['bio']}</p></div></div>
  <div class="cta-post"><h3>{html.escape(a["cta"]["titulo"])}</h3><p>{html.escape(a["cta"]["texto"])}</p><a class="btn" href="{a["cta"]["url"]}"{' target="_blank" rel="noopener"' if a["cta"]["url"].startswith("http") else ""}>{html.escape(a["cta"]["boton"])} <span class="arr">→</span></a>{segundo}</div>
</article>

<section class="related" style="padding-top:0">
  <h2>{T['seguir']}</h2>
  <div class="plist">{"".join(tarjeta(o) for o in otros)}</div>
</section>

{footer(L, otro_url)}
</body>
</html>
"""


def pagina_indice(L, todos):
    T = IDIOMAS[L]
    url = f"{BASE}{T['prefijo']}"
    title, desc = T["indice_title"], T["indice_desc"]
    otro_cod = T["otro"][0]
    otro_url = f"{BASE}{IDIOMAS[otro_cod]['prefijo']}"
    alternos = {L: url, otro_cod: otro_url}
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "Blog", "@id": f"{url}#blog", "name": T["blog"], "url": url,
         "description": desc, "inLanguage": T["lang"], "author": persona(L),
         "blogPost": [{"@type": "BlogPosting", "headline": a["h1"], "url": a["url"],
                       "datePublished": a["fecha"]} for a in todos]},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": T["inicio"], "item": f"{BASE}{T['home']}"},
            {"@type": "ListItem", "position": 2, "name": "Blog", "item": url}]}]}
    errores = [] if 50 <= len(title) <= 60 and 140 <= len(desc) <= 160 else [f"índice {L}: title {len(title)}, desc {len(desc)}"]
    pagina = f"""{head(L, title, desc, url, "website", ld, alternos)}
<body>

{nav(L, otro_url)}

<header class="wrap bhero">
  <div class="crumbs"><a href="{T['home']}">{T['inicio']}</a> / Blog</div>
  <h1>{T['indice_h1']}</h1>
  <p class="lead">{T['indice_lead']}</p>
</header>

<section class="bindex">
  <div class="wrap"><div class="plist">{"".join(tarjeta(a) for a in todos)}</div></div>
</section>

{footer(L, otro_url)}
</body>
</html>
"""
    return pagina, errores


def feed(L, todos):
    T = IDIOMAS[L]
    items = "".join(
        f"<item><title>{html.escape(a['h1'])}</title><link>{a['url']}</link>"
        f"<guid>{a['url']}</guid><pubDate>{a['fecha']}T12:00:00{T['tz']}</pubDate>"
        f"<description>{html.escape(a['description'])}</description></item>" for a in todos)
    return ('<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>'
            f'<title>{html.escape(T["blog"])}</title><link>{BASE}{T["prefijo"]}</link>'
            f'<description>{T["feed_desc"]}</description><language>{T["lang"]}</language>{items}'
            '</channel></rss>\n')


def main():
    por_idioma, por_slug, errores = {}, {}, []
    for L, T in IDIOMAS.items():
        arts = sorted((leer(p, L) for p in (AQUI / T["carpeta"]).glob("*.md")),
                      key=lambda a: (a["fecha"], a.get("orden", 0)), reverse=True)
        por_idioma[L] = arts
        for a in arts:
            por_slug[(L, a["slug"])] = a
            errores += [f"{L}/{a['slug']}: {e}" for e in validar(a)]
    for (L, slug), a in por_slug.items():
        par = a.get("par")
        if par:
            otro = IDIOMAS[L]["otro"][0]
            b = por_slug.get((otro, par))
            if not b:
                errores.append(f"{L}/{slug}: par '{par}' no existe en {otro}")
            elif b.get("par") != slug:
                errores.append(f"{L}/{slug}: el par {otro}/{par} no apunta de vuelta")
    indices = {}
    for L in IDIOMAS:
        indices[L], e = pagina_indice(L, por_idioma[L])
        errores += e
    if errores:
        print("\n".join(errores))
        sys.exit(1)
    # Programados: se validan todos, pero solo se publica lo que tiene fecha <= hoy (Buenos Aires).
    hoy = os.environ.get("BLOG_HOY") or (datetime.datetime.utcnow() - datetime.timedelta(hours=3)).date().isoformat()
    futuros = [f"{L}/{a['slug']} ({a['fecha']})" for L in IDIOMAS for a in por_idioma[L] if a["fecha"] > hoy]
    por_idioma = {L: [a for a in arts if a["fecha"] <= hoy] for L, arts in por_idioma.items()}
    por_slug = {k: a for k, a in por_slug.items() if a["fecha"] <= hoy}
    indices = {L: pagina_indice(L, por_idioma[L])[0] for L in IDIOMAS}
    entradas = []
    for u, m, en in PAGINAS_FIJAS:
        alt = {"es": f"{BASE}{u}", "en": f"{BASE}{en}"} if en else {}
        entradas.append((f"{BASE}{u}", m, alt))
        if en:
            entradas.append((f"{BASE}{en}", m, alt))
    for L, T in IDIOMAS.items():
        raiz = SITIO / T["prefijo"].strip("/")
        todos = por_idioma[L]
        for a in todos:
            destino = raiz / a["slug"]
            destino.mkdir(parents=True, exist_ok=True)
            (destino / "index.html").write_text(pagina_articulo(a, todos, por_slug), encoding="utf-8")
        raiz.mkdir(parents=True, exist_ok=True)
        (raiz / "index.html").write_text(indices[L], encoding="utf-8")
        (raiz / "feed.xml").write_text(feed(L, todos), encoding="utf-8")
        otro = T["otro"][0]
        ultima = max(a.get("modificado", a["fecha"]) for a in todos)
        entradas.append((f"{BASE}{T['prefijo']}", ultima,
                         {L: f"{BASE}{T['prefijo']}", otro: f"{BASE}{IDIOMAS[otro]['prefijo']}"}))
        entradas += [(a["url"], a.get("modificado", a["fecha"]), alternos_de(a, por_slug) if a.get("par") else {})
                     for a in todos]

    def fila(u, m, alt):
        links = "".join(f'<xhtml:link rel="alternate" hreflang="{IDIOMAS[k]["lang"]}" href="{v}"/>' for k, v in alt.items())
        return f"  <url><loc>{u}</loc><lastmod>{m}</lastmod>{links}</url>\n"
    sitemap = ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
               'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + "".join(fila(*e) for e in entradas) + "</urlset>\n")
    (SITIO / "sitemap.xml").write_text(sitemap, encoding="utf-8")
    print(f"programados (no se publican hasta su fecha): {len(futuros)}")
    for L in IDIOMAS:
        for a in por_idioma[L]:
            print(f"ok  {L}  {a['slug']}  title {len(a['title'])}  desc {len(a['description'])}  palabras {len(a['cuerpo'].split()) + len(a['intro'].split())}")


if __name__ == "__main__":
    main()
