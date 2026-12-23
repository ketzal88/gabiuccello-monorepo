// Tests de /en/tools: SEO de las páginas en inglés, textos de herramientas.js según <html lang> y números internacionales del link de WhatsApp. Correr: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const SITIO = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const EN = path.join(SITIO, "en", "tools");
const PARES = { "": "", "utm-builder": "generador-de-utm", "whatsapp-link-generator": "link-de-whatsapp", "qr-code-generator": "generador-de-qr",
  "character-counter": "contador-de-caracteres", "roas-calculator": "calculadora-roas", "discount-calculator": "calculadora-de-descuento", "prompt-generator": "generador-de-prompts" };
const ent = s => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const largo = s => [...ent(s)].length;
const palabras = html => ent(html.replace(/<[^>]+>/g, " ")).split(/\s+/).filter(Boolean).length;
const resuelve = href => { const p = path.join(SITIO, href); return existsSync(path.join(p, "index.html")) || existsSync(p) && !href.endsWith("/"); };

for (const [slug, es] of Object.entries(PARES)) {
  test(`página /en/tools/${slug}: SEO, hreflang, JSON-LD y texto en inglés`, async () => {
    const html = await fs.readFile(path.join(EN, slug, "index.html"), "utf8");
    const url = `https://www.gabiuccello.com/en/tools/${slug ? slug + "/" : ""}`;
    const esUrl = `https://www.gabiuccello.com/herramientas/${es ? es + "/" : ""}`;
    assert.ok(html.includes('<html lang="en">'));
    const title = html.match(/<title>([^<]*)<\/title>/)[1];
    const desc = html.match(/<meta name="description" content="([^"]*)"/)[1];
    assert.ok(largo(title) >= 50 && largo(title) <= 60, `title ${largo(title)}: ${title}`);
    assert.ok(largo(desc) >= 140 && largo(desc) <= 160, `desc ${largo(desc)}: ${desc}`);
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`));
    assert.ok(html.includes(`<link rel="alternate" hreflang="en" href="${url}">`));
    assert.ok(html.includes(`<link rel="alternate" hreflang="es-AR" href="${esUrl}">`));
    assert.ok(html.includes(`<link rel="alternate" hreflang="x-default" href="${esUrl}">`));
    assert.ok(html.includes(`href="/herramientas/${es ? es + "/" : ""}" hreflang="es" lang="es">ES</a>`), "switch ES");
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
    assert.ok(!html.includes("\u2014"), "em dash");
    assert.ok(!/\b(unlock|elevate|seamless|leverage|game-changer)\b/i.test(html), "palabras prohibidas");
    const visible = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
    assert.ok(!/\b(Herramientas|Copiar|Hacelo|Preguntas|Consultoría|Inicio|Cómo se usa)\b/.test(visible.replace(/>Español</g, "")), "texto en castellano");
    const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m => JSON.parse(m[1])["@graph"]);
    const tipos = lds.map(n => n["@type"]);
    assert.ok(tipos.includes("BreadcrumbList") && tipos.includes("FAQPage"), tipos.join());
    for (const n of lds) if (n.inLanguage) assert.equal(n.inLanguage, "en");
    assert.ok(!JSON.stringify(lds).includes("/herramientas/"), "JSON-LD con URL en castellano");
    for (const href of html.matchAll(/href="(\/[^"#?]*)/g)) if (!href[1].startsWith("/en/")) assert.ok(resuelve(href[1]), href[1]);
    if (slug) {
      assert.ok(tipos.includes("WebApplication"), tipos.join());
      const n = palabras(html.match(/<div class="guia">([\s\S]*?)<\/div>/)[1]);
      assert.ok(n >= 250 && n <= 450, `guia ${n} palabras`);
      assert.ok(html.includes(`data-herramienta="${slug}"`));
    }
  });
}

// herramientas.js en una sandbox mínima: devuelve el texto del botón después de copiar.
async function textoCopiado(lang) {
  const codigo = await fs.readFile(path.join(SITIO, "herramientas", "herramientas.js"), "utf8");
  const btn = { dataset: {}, textContent: "Copy" };
  const ctx = {
    document: { documentElement: { lang }, querySelectorAll: () => [] },
    navigator: { clipboard: { writeText: () => Promise.resolve() } },
    setTimeout: () => 0, Promise, TextEncoder
  };
  ctx.window = { isSecureContext: true };
  vm.runInNewContext(codigo, ctx);
  await ctx.window.GU.copiar("x", btn);
  return { en: ctx.window.GU.en, texto: btn.textContent };
}

test("herramientas.js: textos en inglés con lang=en y en castellano igual que antes", async () => {
  assert.deepEqual(await textoCopiado("en"), { en: true, texto: "Copied!" });
  assert.deepEqual(await textoCopiado("es-AR"), { en: false, texto: "¡Copiado!" });
  assert.deepEqual(await textoCopiado(""), { en: false, texto: "¡Copiado!" });
});

// La función normalizar() del link de WhatsApp en inglés, sacada de la página.
async function normalizar() {
  const html = await fs.readFile(path.join(EN, "whatsapp-link-generator", "index.html"), "utf8");
  const fn = html.match(/\/\* normalizar:start \*\/([\s\S]*?)\/\* normalizar:end \*\//)[1];
  return new Function(fn + "\nreturn normalizar;")();
}

test("WhatsApp EN: números de EE.UU., internacionales y Argentina", async () => {
  const f = await normalizar();
  assert.equal(f("1", "(212) 555-0123", false).completo, "12125550123");
  assert.equal(f("1", "1 212 555 0123", false).completo, "12125550123");
  assert.equal(f("1", "+44 7700 900123", false).completo, "447700900123");
  assert.equal(f("1", "0044 7700 900123", false).completo, "447700900123");
  assert.equal(f("44", "07700 900123", false).completo, "447700900123");
  assert.equal(f("54", "11 2345 6789", true).completo, "5491123456789");
  assert.equal(f("54", "11 2345 6789", false).completo, "541123456789");
  assert.match(f("1", "555 0123", false).aviso.join(" "), /10 digits/);
  assert.equal(f("1", "", false).completo, "");
  assert.equal(f("", "212", false).completo, "");
});
