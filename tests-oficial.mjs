// Testa o modo oficial com serviços externos simulados: nada é enviado de verdade.
// Exige um build com NEXT_PUBLIC_DEMO=false e valores fictícios de site, Web3Forms e GA (ver docs/DEVELOPMENT.md).
import { chromium } from "playwright";
import assert from "node:assert/strict";

const baseURL = process.env.BASE_URL || "http://localhost:3000";
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
try {
  const context = await browser.newContext({ baseURL, viewport: { width: 375, height: 800 } });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  const errors = [], google = [], sent = [];
  let reply = { status: 500, json: { success: false } };
  page.on("pageerror", error => errors.push(error.message));
  await context.route(url => url.origin !== new URL(baseURL).origin, route => {
    const url = route.request().url();
    if (url.startsWith("https://api.web3forms.com/submit")) {
      sent.push(route.request().postDataJSON());
      return route.fulfill({ ...reply, headers: { "access-control-allow-origin": "*" } });
    }
    google.push(url);
    return route.fulfill({ contentType: "text/javascript", body: "" });
  });
  const events = () => page.evaluate(() => (window.dataLayer ?? []).map(item => Array.from(item)).filter(item => item[0] === "event").map(item => item[1]));

  // SEO
  await page.goto("/");
  assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /^index, follow/);
  assert.match(await page.locator('link[rel="canonical"]').getAttribute("href"), /^https:\/\//);
  assert.match(await page.locator('meta[property="og:image"]').getAttribute("content"), /^https:\/\/.+\/images\/og\.jpg$/);
  assert.equal((await page.request.get("/images/og.jpg")).status(), 200);
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  assert.equal(schema["@type"], "HairSalon");
  assert.equal(schema.address.addressLocality, "Cachoeirinha");
  assert.match(await (await page.request.get("/sitemap.xml")).text(), /<loc>https:\/\/.+\/privacidade<\/loc>/);
  assert.match(await (await page.request.get("/robots.txt")).text(), /Allow: \/\s+[\s\S]*Sitemap: https:/);

  // Placeholders e aviso de demonstração não aparecem
  assert.equal(await page.locator(".placeholder, .demo-notice, #galeria, #depoimentos").count(), 0);
  assert.equal(await page.locator('a[href*="#galeria"]').count(), 0);

  // Consentimento: nada do Google antes do aceite nem depois da recusa
  await page.getByRole("button", { name: "Recusar" }).click();
  await page.reload();
  assert.equal(await page.locator(".consent").count(), 0);
  assert.deepEqual(google, []);
  await page.getByRole("button", { name: "Preferências de cookies" }).click();
  await page.getByRole("button", { name: "Aceitar" }).click();
  await page.waitForFunction(() => document.querySelector('script[src*="googletagmanager"]'));

  // Clique de contato registra o evento
  const call = page.locator(".hero a.btn").first();
  assert.match(await call.getAttribute("href"), /^(tel:\+55|https:\/\/wa\.me\/55)/);
  await call.evaluate(link => { link.addEventListener("click", event => event.preventDefault()); link.click(); });
  assert.match((await events()).join(), /clique_(telefone|whatsapp)/);

  // Formulário: erro preserva o texto; nova tentativa entrega
  await page.getByLabel("Nome").fill("Pessoa Teste");
  await page.getByLabel("Telefone com DDD").fill("51999998888");
  await page.getByLabel("Mensagem").fill("Quero consultar um corte");
  await page.waitForTimeout(2100);
  const submit = page.getByRole("button", { name: "Enviar mensagem" });
  await submit.click();
  await page.locator(".form-alert").waitFor();
  assert.equal(await page.getByLabel("Mensagem").inputValue(), "Quero consultar um corte");
  assert(!(await events()).includes("envio_formulario"));
  reply = { status: 200, json: { success: true } };
  await submit.click();
  await page.getByText("Mensagem enviada").waitFor();
  assert.equal(sent.length, 2);
  assert.equal(sent[1].phone, "(51) 99999-8888");
  assert.equal(sent[1].name, "Pessoa Teste");
  assert((await events()).includes("envio_formulario"));

  // Retirar o consentimento interrompe a medição
  await page.getByRole("button", { name: "Preferências de cookies" }).click();
  await page.getByRole("button", { name: "Recusar" }).click();
  const before = (await events()).length;
  await call.evaluate(link => link.click());
  assert.equal((await events()).length, before);
  assert.deepEqual(errors, []);
  console.log("PASS modo oficial: SEO, consentimento, eventos e envio do formulário (simulados)");
} finally {
  await browser.close();
}
