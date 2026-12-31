"""Genera las páginas en inglés del kit a partir de las páginas en español.

    python scripts/kit-en/generar.py            (desde la raíz de 7-pasos)

El CSS y el JS viven solo en la página en español. Acá se cambian los textos, con pares (español, inglés) por archivo.
Si alguien toca un texto en español y no actualiza su par, el script corta y dice cuál falta. No editar a mano lo generado.
"""
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from textos_compra import SESION, GRACIAS, PACK  # noqa: E402
from textos_landing import LANDING, CORTES  # noqa: E402

SITIO = Path(__file__).resolve().parents[2] / "apps" / "gabiuccello"
AVISO = "<!-- Generado por scripts/kit-en/generar.py. No editar a mano: cambiar la página en español y sus pares. -->\n"


def traducir(origen, destino, pares, cortes=()):
    html = (SITIO / origen).read_text(encoding="utf-8")
    fallas = []
    for patron, nuevo in cortes:  # bloques que en inglés no van o son otros
        html, n = re.subn(patron, lambda _: nuevo, html, flags=re.S)
        if n != 1:
            fallas.append(f"corte ({n} veces): {patron[:90]}")
    # Los largos primero, para que un texto corto no rompa a otro que lo contiene.
    for es, en in sorted(pares, key=lambda p: -len(p[0])):
        if es not in html:
            fallas.append(es[:110])
        html = html.replace(es, en)
    if fallas:
        sys.exit(f"{origen}: faltan {len(fallas)} textos\n  " + "\n  ".join(fallas))
    html = html.replace("<!doctype html>\n", "<!doctype html>\n" + AVISO, 1)
    salida = SITIO / destino
    salida.parent.mkdir(parents=True, exist_ok=True)
    salida.write_text(html, encoding="utf-8", newline="\n")
    print("ok", destino)


if __name__ == "__main__":
    traducir("framework/gracias.html", "framework/thanks.html", GRACIAS)
    traducir("framework/sesion.html", "framework/session.html", SESION)
    traducir("framework/pack.html", "framework/pack-en.html", PACK)
    traducir("kit-construi-con-ia/index.html", "en/kit/index.html", LANDING, CORTES)
