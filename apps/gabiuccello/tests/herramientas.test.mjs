// Tests de /herramientas: alta en la lista (/api/suscribir con Resend simulado) y chequeos SEO de las páginas. Correr: npm test
import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { iniciarMock, envDePrueba } from "./mock-servicios.mjs";
import { iniciarSitio } from "./servidor-local.mjs";

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "herramientas");
let mock, sitio;

before(async () => {
  mock = await iniciarMock();
  envDePrueba(mock.url, "memory");
  sitio = await iniciarSitio();
});
after(async () => { await sitio.cerrar(); await mock.cerrar(); });
beforeEach(() => {
  mock.st.contactos.length = 0;
  mock.st.fallarContactos = 0;
  process.env.RESEND_SEGMENT_ID = "";
});

const post = async data => {
  const r = await fetch(`${sitio.url}/api/suscribir`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  return { status: r.status, body: await r.json() };
};

// ---------- API ----------
test("suscribir: alta ok crea el contacto en Resend", async () => {
  const r = await post({ email: " Prueba@Ejemplo.test ", herramienta: "generador-de-utm" });
  assert.equal(r.status, 200);
  assert.equal(r.body.ok, true);
  assert.equal(mock.st.contactos.length, 1);
  assert.equal(mock.st.contactos[0].email, "prueba@ejemplo.test");
  assert.equal(mock.st.contactos[0].unsubscribed, false);
  assert.equal(mock.st.contactos[0].segments, undefined);
});

test("suscribir: con RESEND_SEGMENT_ID manda el segmento", async () => {
  process.env.RESEND_SEGMENT_ID = "seg_123";
  const r = await post({ email: "seg@ejemplo.test", herramienta: "calculadora-roas" });
  assert.equal(r.status, 200);
  assert.deepEqual(mock.st.contactos[0].segments, [{ id: "seg_123" }]);
});

test("suscribir: guarda el origen, también si el contacto ya existía, y si eso falla el alta vale", async () => {
  await post({ email: "origen@ejemplo.test", herramienta: "linkedin-tienda" });
  assert.deepEqual(mock.st.contactos[0].properties, { origen: "linkedin-tienda" });
  await post({ email: "origen@ejemplo.test", herramienta: "linkedin-google-ads" });
  assert.deepEqual(mock.st.contactos[0].properties, { origen: "linkedin-google-ads" });
  mock.st.fallarOrigen = 422;
  const r = await post({ email: "sin-origen@ejemplo.test", herramienta: "linkedin-tienda" });
  mock.st.fallarOrigen = 0;
  assert.equal(r.status, 200);
  assert.equal(mock.st.contactos.length, 2);
});

test("suscribir: honeypot lleno responde ok y no guarda", async () => {
  const r = await post({ email: "bot@ejemplo.test", website: "http://spam.test", herramienta: "generador-de-qr" });
  assert.equal(r.status, 200);
  assert.equal(r.body.ok, true);
  assert.equal(mock.st.contactos.length, 0);
});

test("suscribir: email inválido da 400", async () => {
  for (const email of ["", "sin-arroba", "a@b", `${"x".repeat(320)}@ejemplo.test`]) {
    const r = await post({ email, herramienta: "generador-de-qr" });
    assert.equal(r.status, 400, email);
    assert.equal(r.body.ok, false);
  }
  assert.equal(mock.st.contactos.length, 0);
});

test("suscribir: contacto duplicado (409) cuenta como ok", async () => {
  await post({ email: "dup@ejemplo.test", herramienta: "link-de-whatsapp" });
  const r = await post({ email: "dup@ejemplo.test", herramienta: "link-de-whatsapp" });
  assert.equal(r.status, 200);
  assert.equal(r.body.ok, true);
});

test("suscribir: Resend caído da 502", async () => {
  mock.st.fallarContactos = 500;
  const r = await post({ email: "caido@ejemplo.test", herramienta: "contador-de-caracteres" });
  assert.equal(r.status, 502);
  assert.equal(r.body.ok, false);
});

test("suscribir: solo acepta POST", async () => {
  const r = await fetch(`${sitio.url}/api/suscribir`);
  assert.equal(r.status, 405);
});

// ---------- páginas ----------
const SLUGS = ["", "generador-de-utm", "link-de-whatsapp", "generador-de-qr", "contador-de-caracteres", "calculadora-roas", "calculadora-de-descuento", "generador-de-prompts"];
const ent = s => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const largo = s => [...ent(s)].length;
const palabras = html => ent(html.replace(/<[^>]+>/g, " ")).split(/\s+/).filter(Boolean).length;

for (const slug of SLUGS) {
  test(`página /herramientas/${slug}: SEO, JSON-LD y texto`, async () => {
    const html = await fs.readFile(path.join(RAIZ, slug, "index.html"), "utf8");
    const title = html.match(/<title>([^<]*)<\/title>/)[1];
    const desc = html.match(/<meta name="description" content="([^"]*)"/)[1];
    console.log(`  /herramientas/${slug} title=${largo(title)} desc=${largo(desc)}`);
    assert.ok(largo(title) >= 50 && largo(title) <= 60, `title ${largo(title)}: ${title}`);
    assert.ok(largo(desc) >= 140 && largo(desc) <= 160, `desc ${largo(desc)}: ${desc}`);
    assert.ok(html.includes(`<link rel="canonical" href="https://www.gabiuccello.com/herramientas/${slug ? slug + "/" : ""}">`));
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
    assert.ok(!html.includes("\u2014"), "em dash");
    const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.ok(lds.length >= 1);
    const tipos = lds.flatMap(m => JSON.parse(m[1])["@graph"].map(n => n["@type"]));
    assert.ok(tipos.includes("BreadcrumbList") && tipos.includes("FAQPage"), tipos.join());
    if (slug) {
      assert.ok(tipos.includes("WebApplication"), tipos.join());
      const guia = html.match(/<div class="guia">([\s\S]*?)<\/div>/);
      assert.ok(guia, "falta .guia");
      const n = palabras(guia[1]);
      console.log(`    guia=${n} palabras`);
      assert.ok(n >= 250 && n <= 450, `guia ${n} palabras`);
      assert.ok(html.includes(`data-herramienta="${slug}"`));
    }
  });
}

test("herramientas.js y herramientas.css sin em dash", async () => {
  for (const f of ["herramientas.js", "herramientas.css"]) assert.ok(!(await fs.readFile(path.join(RAIZ, f), "utf8")).includes("\u2014"), f);
});
