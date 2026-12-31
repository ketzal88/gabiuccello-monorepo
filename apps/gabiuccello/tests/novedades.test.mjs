// Mail de versión nueva del kit: a quién le llega, qué le cuenta y cuándo no sale.
import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { iniciarMock, envDePrueba } from "./mock-servicios.mjs";
import { iniciarSitio } from "./servidor-local.mjs";
import { _resetMemoria, store } from "../api/_lib/store.js";
import { correrNovedades } from "../api/_lib/novedades.js";

const DIA = 86400e3;
const HOY = Date.parse("2027-01-12T13:00:00Z"); // martes
const v = (version, date, mail = false) => ({ version, date, mail, es: [`Novedad ${version}`], en: [`News ${version}`] });
let mock, sitio, n = 0;

before(async () => { mock = await iniciarMock(); envDePrueba(mock.url, "memory"); sitio = await iniciarSitio(); });
after(async () => { await sitio.cerrar(); await mock.cerrar(); });
beforeEach(() => {
  _resetMemoria(); mock.st.mails.length = 0; mock.st.idem.clear();
  mock.st.novedades = { versions: [v("1.16.0", "2027-01-11", true), v("1.15.1", "2027-01-05"), v("1.9.0", "2026-12-01")] };
});
const compra = async (diasAtras, campos = {}) => {
  const pago = `cs_test_${String(++n).padStart(16, "0")}`;
  const { rec } = await store().insertIfAbsent({ id: `stripe:${pago}`, medio: "stripe", pago_id: pago, producto: "framework", sesion: false, packs: [],
    email: `c${n}@ejemplo.test`, github_usuario: "dev", copia_repo: "dueno/code-framework-dev", mails: {}, creado_en: new Date(HOY - diasAtras * DIA).toISOString(), ...campos });
  return rec;
};

test("Cuenta lo que salió desde la compra y trae el pedido con su copia", async () => {
  await compra(20);
  assert.equal((await correrNovedades(HOY)).enviados, 1);
  const m = mock.st.mails[0];
  assert.equal(m.subject, "Kit 1.16.0: qué cambió y cómo actualizarlo");
  assert.match(m.text, /- Novedad 1\.16\.0\n- Novedad 1\.15\.1/);
  assert.doesNotMatch(m.text, /1\.9\.0|—|undefined|null/);
  assert.match(m.text, /https:\/\/github\.com\/dueno\/code-framework-dev[\s\S]*kit-update\.py[\s\S]*--apply/);
  assert.doesNotMatch(m.text, /USD|descuento/);
  assert.match(m.headers["List-Unsubscribe"], /api\/baja/);
});

test("En inglés sale en inglés", async () => {
  await compra(20, { idioma: "en", copia_repo: "dueno/build-with-ai-kit-dev" });
  await correrNovedades(HOY);
  assert.equal(mock.st.mails[0].subject, "Kit 1.16.0: what changed and how to update");
  assert.match(mock.st.mails[0].text, /- News 1\.16\.0/);
  assert.doesNotMatch(mock.st.mails[0].text, /Novedad|—|undefined|null/);
});

test("Una sola vez por versión, y la siguiente cuenta solo lo que falta", async () => {
  const rec = await compra(20);
  await correrNovedades(HOY); await correrNovedades(HOY + DIA);
  assert.equal(mock.st.mails.length, 1);
  await store().patch(rec.id, { mails: { "version_1.16.0": { id: "x", enviado_en: new Date(HOY).toISOString() } } });
  mock.st.novedades.versions.unshift(v("1.17.0", "2027-01-13", true));
  assert.equal((await correrNovedades(HOY + 2 * DIA)).enviados, 0, "menos de 7 días del aviso anterior");
  assert.equal((await correrNovedades(HOY + 7 * DIA)).enviados, 1);
  assert.match(mock.st.mails[1].text, /Novedad 1\.17\.0/);
  assert.doesNotMatch(mock.st.mails[1].text, /Novedad 1\.16\.0/);
});

test("No le llega a quien no corresponde", async () => {
  await compra(0.1);                                              // compró con la versión nueva ya puesta
  await compra(200);                                              // pasaron los 6 meses
  await compra(20, { github_usuario: null, copia_repo: null });   // todavía no instaló
  await compra(20, { baja_en: "2027-01-10T00:00:00Z" });          // se dio de baja
  await compra(20, { producto: "pack", packs: ["marketing"] });   // solo un pack
  assert.equal((await correrNovedades(HOY)).enviados, 0);
});

test("Sin versión marcada para mail, con la versión vieja o en feriado no sale nada", async () => {
  await compra(40);
  assert.equal((await correrNovedades(HOY + 20 * DIA)).enviados, 0);
  assert.equal((await correrNovedades(Date.parse("2027-01-16T13:00:00Z"))).motivo, "no_habil");
  mock.st.novedades.versions[0].mail = false;
  assert.equal((await correrNovedades(HOY)).enviados, 0);
});

test("Si el archivo de novedades no responde, el cron sigue con el seguimiento", async () => {
  mock.st.novedades = null;
  const r = await fetch(`${sitio.url}/api/cron-mails`, { headers: { Authorization: "Bearer cron_test" } });
  assert.equal(r.status, 200);
  assert.deepEqual(Object.keys(await r.json()).filter(k => k !== "motivo").sort(), ["enviados", "errores", "novedades"]);
});
