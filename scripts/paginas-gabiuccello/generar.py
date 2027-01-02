"""Arma las páginas de consultoría y Claude Code de gabiuccello.com.
  python generar.py             vista previa en .preview-paginas/ (no toca el sitio)
  python generar.py --publicar  escribe en apps/gabiuccello y suma sitemap, llms.txt y enlaces (necesita OK de Gabriel; se publica al pushear)
Cabecera, menú, foto y pie salen de consultoria.html. Repetible."""
import sys, re, json, shutil, pathlib, datetime, html
from contenido import PAGINAS
AQUI = pathlib.Path(__file__).resolve().parent
RAIZ = AQUI.parents[1]; APP = RAIZ / "apps" / "gabiuccello"
PUB = "--publicar" in sys.argv
OUT = APP if PUB else RAIZ / ".preview-paginas"
BASE = "https://www.gabiuccello.com/"
HOY = datetime.date.today().isoformat()
leer = lambda p: p.read_text(encoding="utf-8")
def escribir(p, s): p.parent.mkdir(parents=True, exist_ok=True); p.write_text(s, encoding="utf-8", newline="\n")
T = leer(APP / "consultoria.html").replace("\r\n", "\n")
def entre(a, b): i = T.index(a); return T[i:T.index(b, i) + len(b)]
FUENTES = entre('<link rel="icon"', 'rel="stylesheet">')
NAV = entre('<div class="navbar"', "</nav>\n  </div>\n</div>").replace('href="consultoria.html" class="on"', 'href="/consultoria.html"')
PIE = entre("<footer>", "</footer>").replace('href="consultoria.html"', 'href="/consultoria.html"')
# No hay versión en inglés de estas páginas: el enlace va a la home en inglés
NAV, PIE = (x.replace("/en/consulting/", "/en/") for x in (NAV, PIE))
PERSONA = next(x for x in json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', T, re.S)[1])["@graph"] if x["@type"] == "Service")["provider"]
ESTILO = """<style>
.prosa{max-width:760px;margin:0 auto}.prosa p{color:var(--mute);line-height:1.7;margin:0 0 18px}.prosa h2{margin-bottom:22px}
.prosa a,.faq p a,.about .body a,.tabla a{color:var(--accent);text-decoration:underline;text-underline-offset:3px}.dk.glow-top .about .body a{color:var(--accentdk)}
.tabla{max-width:920px;margin:0 auto;overflow-x:auto}.tabla table{width:100%;border-collapse:collapse;text-align:left}.tabla th,.tabla td{padding:16px 14px;border-bottom:1px solid var(--line);vertical-align:top;line-height:1.5}.tabla th{font-weight:600}.tabla td{color:var(--mute)}
@media (max-width:640px){.tabla thead{display:none}.tabla tr{display:block;padding:14px 0;border-bottom:1px solid var(--line)}.tabla td{display:block;border:0;padding:3px 0}.tabla td:first-child{font-weight:600;color:var(--ink)}}
.miga{font-size:14px;color:var(--mute);margin-bottom:14px}.miga a{color:inherit}
</style>"""
plano = lambda s: html.unescape(re.sub(r"<[^>]+>", "", s))
ext = lambda u: ' target="_blank" rel="noopener"' if u.startswith("http") else ""

def cabeza(b): return f'<div class="head center rv"><div class="kicker">{b["kicker"]}</div><h2>{b["h2"]}</h2>' + (f'<p class="lead">{b["lead"]}</p>' if b.get("lead") else "") + "</div>"
def bloque(b, i):
    alt = ' class="alt"' if i % 2 == 0 else ""
    if b["tipo"] == "cards":
        g = f'<div class="grid{b.get("cols", 4)}">' + "".join(f'<article class="card spot rv"><h3 style="font-size:20px">{t}</h3><p>{p}</p></article>' for t, p in b["items"]) + "</div>"
        return f'<section{alt}><div class="wrap">{cabeza(b)}{g}</div></section>'
    if b["tipo"] == "pasos":
        g = '<div class="steps">' + "".join(f'<div class="step rv"><h4>{t}</h4><p>{p}</p></div>' for t, p in b["items"]) + "</div>"
        return f'<section{alt}><div class="wrap">{cabeza(b)}{g}</div></section>'
    if b["tipo"] == "texto":
        return f'<section{alt}><div class="wrap"><div class="prosa rv"><div class="kicker">{b["kicker"]}</div><h2>{b["h2"]}</h2>' + "".join(f"<p>{p}</p>" for p in b["ps"]) + "</div></div></section>"
    if b["tipo"] == "tabla":
        f = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in b["filas"])
        return f'<section{alt}><div class="wrap">{cabeza(b)}<div class="tabla rv"><table><thead><tr>' + "".join(f'<th scope="col">{c}</th>' for c in b["cab"]) + f"</tr></thead><tbody>{f}</tbody></table></div></div></section>"
    return ('<section class="dk glow-top"><div class="wrap about"><div class="photo rv"><img src="/assets/gabi.jpg" alt="Gabi Uccello" loading="lazy" width="420" height="450"></div><div class="rv rv-d1">'
            f'<div class="kicker">Sobre mí</div><h2>{b["h2"]}</h2>' + "".join(f'<p class="body">{p}</p>' for p in b["ps"])
            + '<div class="stats"><div class="stat"><b>+17</b><span>años en marketing</span></div><div class="stat"><b>+100</b><span>clientes</span></div></div></div></div></section>')

def pagina(p):
    url = f"{BASE}{p['ruta']}/"; migas = [("Inicio", "/"), *p["migas"], (p["corto"], f"/{p['ruta']}/")]
    s = p["servicio"]; oferta = s["precio"] and {"@type": "Offer", "price": s["precio"], "priceCurrency": "USD", "url": p["cta"][1] if p["cta"][1].startswith("http") else BASE + p["cta"][1].lstrip("/")}
    grafo = [{"@type": "WebPage", "@id": url + "#page", "url": url, "name": p["title"], "description": p["desc"], "inLanguage": "es-AR", "isPartOf": {"@id": BASE + "#web"}, "dateModified": HOY, **({} if s["tipo"] else {"author": PERSONA})}]
    if s["tipo"]:
        grafo.append({"@type": "Service", "@id": url + "#servicio", "name": s["nombre"], "serviceType": s["tipo"], "url": url, "description": p["desc"], "provider": PERSONA, "areaServed": [{"@type": "City", "name": "Buenos Aires"}, {"@type": "Country", "name": "Argentina"}], "availableLanguage": "es", **({"offers": oferta} if oferta else {})})
    grafo.append({"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": n, "name": a, "item": BASE + b.lstrip("/")} for n, (a, b) in enumerate(migas, 1)]})
    grafo.append({"@type": "FAQPage", "@id": url + "#faq", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": plano(a)}} for q, a in p["faq"]]})
    precio, sub, checks = p["card"]; ct, cu = p["cta"]
    t, d = html.escape(p["title"]), html.escape(p["desc"])
    nav = NAV.replace('<a class="btn sm" href="#agendar">Agendá tu sesión</a>', f'<a class="btn sm" href="#agendar">{ct}</a>')
    linkedin = "" if cu.startswith("/") else '<p class="note">O escribime "CONSULTORÍA" por <a href="https://www.linkedin.com/in/gabrieluccello/" target="_blank" rel="noopener">LinkedIn</a> y coordinamos directo.</p>'
    return f"""<!doctype html>
<html lang="es-AR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<script src="/ga.js" defer></script>
<title>{t}</title>
<meta name="description" content="{d}">
<meta name="theme-color" content="#2546F5">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:url" content="{url}">
<meta property="og:site_name" content="Gabi Uccello">
<meta property="og:locale" content="es_AR">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:image" content="{BASE}assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Gabi Uccello, especialista en marketing digital y software con IA">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{t}">
<meta name="twitter:description" content="{d}">
<meta name="twitter:image" content="{BASE}assets/og.jpg">
{FUENTES}
<link rel="stylesheet" href="/gu.css">
{ESTILO}
<script type="application/ld+json">{json.dumps({"@context": "https://schema.org", "@graph": grafo}, ensure_ascii=False)}</script>
</head>
<body>

{nav}

<header class="hero-bg">
  <div class="aurora" aria-hidden="true"><span></span><span></span><span></span></div>
  <div class="wrap hero">
    <div>
      <nav class="miga" aria-label="Ruta">{" / ".join(f'<a href="{b}">{a}</a>' for a, b in migas[:-1])} / {p["corto"]}</nav>
      <div class="kicker fade-up">{p["kicker"]}</div>
      <h1>{p["h1"]}</h1>
      <p class="lead fade-up" style="animation-delay:.5s">{p["lead"]}</p>
      <div class="ctas fade-up" style="animation-delay:.65s">
        <a class="btn shine" href="{cu}"{ext(cu)}>{ct} <span class="arr">→</span></a>
        <a class="btn line" href="#preguntas">Preguntas frecuentes</a>
      </div>
    </div>
    <div class="pricecard fade-up" style="animation-delay:.3s">
      <div class="kicker" style="margin-bottom:6px">Lo que sale</div>
      <div class="big"><b>{precio}</b></div>
      <p class="sub">{sub}</p>
      <ul class="checks">{"".join(f"<li>{c}</li>" for c in checks)}</ul>
    </div>
  </div>
</header>

{chr(10).join(bloque(b, i) for i, b in enumerate(p["bloques"]))}

<section id="preguntas" class="faq">
  <div class="wrap" style="max-width:820px">
    <div class="head center rv"><div class="kicker">Preguntas frecuentes</div><h2>Lo que me suelen <span class="grad">preguntar.</span></h2></div>
{chr(10).join(f'      <details class="rv"><summary>{q}</summary><p>{a}</p></details>' for q, a in p["faq"])}
  </div>
</section>

<section id="agendar" class="tight">
  <div class="wrap">
    <div class="final rv">
      <h2>{p["final"][0]}</h2>
      <p class="lead">{p["final"][1]}</p>
      <div class="ctas"><a class="btn shine" href="{cu}"{ext(cu)}>{p["cta_final"]} <span class="arr">→</span></a></div>
      {linkedin}
    </div>
  </div>
</section>

{PIE}

<script src="/gu.js"></script>
</body>
</html>
"""

# En espera: falta que Gabriel confirme si da capacitación a equipos. Para publicarla, vaciar EN_ESPERA
# y sumar el enlace a mano en consultoria.html (el bloque de enlaces ya va a estar puesto).
EN_ESPERA = {"consultoria/capacitacion-ia-empresas"}
if PUB:
    PAGINAS = [dict(p, faq=[f for f in p["faq"] if not any(e in f[1] for e in EN_ESPERA)]) for p in PAGINAS if p["ruta"] not in EN_ESPERA]

# ---- controles ----
for p in PAGINAS:
    assert len(p["title"]) <= 60, (len(p["title"]), p["title"]); assert 120 <= len(p["desc"]) <= 155, (len(p["desc"]), p["desc"])
    s = pagina(p); assert "—" not in s and "–" not in plano(s[s.index("<body"):]), p["ruta"]
    vis = plano(re.sub(r"<(script|style)[\s\S]*?</\1>", " ", s[s.index("<header"):s.index("<footer")]).replace("<", " <"))
    escribir(OUT / p["ruta"] / "index.html", s)
    print(f"{p['ruta']}: título {len(p['title'])}, descripción {len(p['desc'])}, {len(vis.split())} palabras")
if not PUB:
    for f in ("gu.css", "gu.js", "ga.js", "assets/gabi.jpg", "assets/favicon.svg"):
        (OUT / f).parent.mkdir(parents=True, exist_ok=True); shutil.copy(APP / f, OUT / f)
    print("vista previa en", OUT); sys.exit()

# ---- publicar: sitemap, llms.txt, enlaces internos y grupo de GA4 ----
sm = leer(APP / "sitemap.xml"); ll = leer(APP / "llms.txt")
for p in PAGINAS:
    u = f"{BASE}{p['ruta']}/"
    if f"<loc>{u}</loc>" not in sm: sm = sm.replace("</urlset>", f"  <url><loc>{u}</loc><lastmod>{HOY}</lastmod></url>\n</urlset>")
nuevas = "".join(f"- [{p['corto']}]({BASE}{p['ruta']}/): {p['llms']}\n" for p in PAGINAS if f"{BASE}{p['ruta']}/" not in ll)
if nuevas: assert "\n## Blog\n" in ll; ll = ll.replace("\n## Blog\n", f"\n## Servicios y guías en español\n\n{nuevas}\n## Blog\n", 1)
escribir(APP / "sitemap.xml", sm); escribir(APP / "llms.txt", ll)
c = leer(APP / "consultoria.html")
if "/consultoria/ecommerce/" not in c:
    ancla = '    <div class="notfor rv">'; assert c.count(ancla) == 1
    c = c.replace(ancla, '    <p class="lead center rv">Si tu tema es puntual, mirá la <a class="tlink" href="/consultoria/ecommerce/">consultoría de ecommerce</a> o la <a class="tlink" href="/consultoria/ia-para-pymes/">consultoría de IA para pymes</a>.</p>\n' + ancla)
    escribir(APP / "consultoria.html", c)
g = leer(APP / "ga.js")
if "aprender-claude-code" not in g:
    assert g.count("taller-ia|links)") == 1 and g.count('course: "curso" }') == 1
    escribir(APP / "ga.js", g.replace("taller-ia|links)", "taller-ia|links|aprender-claude-code)").replace('course: "curso" }', 'course: "curso", "aprender-claude-code": "framework" }'))
print("sitio actualizado. Falta: npm test en apps/gabiuccello, commit y push (publica).")
