// Testes de navegador da versão de demonstração.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const baseURL = process.env.BASE_URL || "http://localhost:3000";
// Prefixo opcional para sites hospedados em subcaminho (ex.: GitHub Pages): BASE_PATH=/nome-do-repositorio
const basePath = (process.env.BASE_PATH || "").replace(/\/+$/, "");
const withBase = path => {
  if (!basePath || path === basePath || path.startsWith(basePath + "/")) return path;
  const full = basePath + (path.startsWith("/") ? path : "/" + path);
  return /\.[a-z0-9]+$/i.test(full) || full.endsWith("/") ? full : full + "/";
};
const WIDTHS = [320, 360, 768, 1024, 1440];
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
  args: ["--no-sandbox"],
});
const errors = [];
const external = [];

/** Abre uma aba isolada, registra erros e bloqueia qualquer pedido para fora do site. */
async function open(path, width = 1440, height = 900) {
  const context = await browser.newContext({ baseURL, viewport: { width, height } });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  page.on("pageerror", error => errors.push(path + ": " + error.message));
  page.on("console", message => message.type() === "error" && errors.push(path + ": " + message.text()));
  await context.route(url => url.origin !== new URL(baseURL).origin, route => {
    external.push(route.request().url());
    return route.fulfill({ contentType: "text/html", body: "<title>externo</title>" });
  });
  const response = await page.goto(withBase(path));
  assert.equal(response?.status(), 200, path);
  await page.evaluate(() => document.fonts.ready);
  return page;
}
const done = page => page.context().close();

async function pages() {
  const list = await open("/servicos");
  const details = await list.locator("article a.text-link").evaluateAll(links => links.map(link => link.getAttribute("href")));
  await done(list);
  assert(details.length >= 2);
  assert.equal(new Set(details).size, details.length);
  const paths = ["/", "/servicos", "/sobre", "/contato", "/privacidade", ...details];
  const targets = new Set();
  await Promise.all(paths.map(async path => {
    const page = await open(path);
    assert.equal(await page.locator("h1").count(), 1, path);
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex, nofollow/);
    assert.equal(await page.locator("img:not([alt])").count(), 0, path);
    for (const href of await page.locator('a[href^="/"]').evaluateAll(links => links.map(link => link.getAttribute("href")))) targets.add(href);
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 850 });
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert(overflow <= 1, `${path}: rolagem horizontal de ${overflow}px em ${width}px`);
    }
    await done(page);
  }));
  const page = await open("/");
  for (const target of targets) {
    const [path, hash] = target.split("#");
    const response = await page.request.get(withBase(path));
    assert.equal(response.status(), 200, target);
    if (hash) assert((await response.text()).includes(`id="${hash}"`), "âncora sem destino: " + target);
  }
  assert.match(await (await page.request.get(withBase("/robots.txt"))).text(), /Disallow: \//);
  assert(!(await (await page.request.get(withBase("/sitemap.xml"))).text()).includes("<loc>"));
  await done(page);
  return `${paths.length} páginas, ${targets.size} links internos, ${WIDTHS.length} larguras`;
}

async function firstScreen() {
  for (const [width, height] of [[360, 640], [768, 1024], [1440, 900]]) {
    const page = await open("/", width, height);
    const box = await page.locator(".hero .btn").first().boundingBox();
    assert(box && box.y + box.height <= height, `CTA fora da primeira tela em ${width}px`);
    await page.evaluate(() => window.scrollTo({ top: 2000, behavior: "instant" }));
    assert.equal((await page.locator(".site-header").boundingBox()).y, 0, "cabeçalho fixo");
    await done(page);
  }
  return "CTA na primeira tela e cabeçalho fixo";
}

async function mobileMenu() {
  const page = await open("/", 375, 800);
  const nav = page.locator("#nav");
  assert(!(await nav.isVisible()));
  await page.locator(".toggle").click();
  assert(await nav.isVisible());
  await page.keyboard.press("Escape");
  await nav.waitFor({ state: "hidden" });
  await page.locator(".toggle").click();
  await nav.getByRole("link", { name: "Dúvidas" }).click();
  await nav.waitFor({ state: "hidden" });
  await page.waitForFunction(() => {
    const top = document.getElementById("duvidas").getBoundingClientRect().top;
    return top >= 0 && top < 200;
  });
  assert.equal(new URL(page.url()).hash, "#duvidas");
  await page.locator("summary").first().click();
  assert(await page.locator("details[open] p").first().isVisible());
  await page.locator("summary").nth(1).click();
  assert.equal(await page.locator("details[open]").count(), 1, "acordeão abre um por vez");
  await done(page);
  return "menu mobile, âncora e FAQ";
}

async function filters() {
  const page = await open("/servicos");
  const count = await page.locator("article").count();
  const total = n => page.waitForFunction(n => document.querySelectorAll("article").length === n, n);
  await page.locator('input[type="search"]').fill("zzznothing");
  await page.getByText("Nenhuma opção encontrada").waitFor();
  await page.getByRole("button", { name: "Mostrar todas" }).click();
  await total(count);
  await page.locator("select").selectOption("Barba");
  await total(1);
  await page.getByRole("button", { name: "Limpar filtros" }).click();
  await total(count);
  await done(page);
  return "filtros";
}

async function contactChannels() {
  const page = await open("/");
  const buttons = page.locator("button[data-href]");
  for (const href of await buttons.evaluateAll(items => items.map(item => item.dataset.href)))
    assert.match(href, /^(tel:\+55\d{10,11}|https:\/\/(wa\.me|www\.google\.com|www\.instagram\.com)\/.+)$/);
  let asked = 0;
  page.on("dialog", dialog => { asked += dialog.type() === "confirm" ? 1 : 0; return dialog.dismiss(); });
  await page.locator(".hero button[data-href]").click();
  await page.locator(".float").click();
  assert.equal(asked, 2);
  await done(page);
  return "contato cancelado";
}

async function form() {
  const page = await open("/contato", 375, 800);
  const submit = page.getByRole("button", { name: "Enviar mensagem" });
  await submit.click();
  assert.equal(await page.locator(".field-error").count(), 3);
  assert.equal(await page.evaluate(() => document.activeElement.id), "contato-nome");
  assert.equal(await page.locator('[aria-invalid="true"]').count(), 3);
  await page.getByLabel("Nome").fill("Pessoa Teste");
  await page.getByLabel("Telefone com DDD").pressSequentially("51999998888");
  assert.equal(await page.getByLabel("Telefone com DDD").inputValue(), "(51) 99999-8888");
  await page.getByLabel("Mensagem").fill("Quero consultar um corte");
  assert.equal(await page.locator(".field-error").count(), 0);
  await page.locator("#contato-site").evaluate(input => { input.value = "robô"; });
  await page.waitForTimeout(2100);
  await submit.click();
  await page.locator(".form-alert").waitFor();
  assert.equal(await page.getByLabel("Nome").inputValue(), "Pessoa Teste", "erro preserva o texto");
  await page.locator("#contato-site").evaluate(input => { input.value = ""; });
  await submit.click();
  await page.getByRole("button", { name: "Enviando…" }).waitFor();
  await page.getByText("Simulação concluída").waitFor();
  await done(page);
  return "formulário simulado";
}

async function galleryAndMap() {
  const page = await open("/");
  const thumb = page.locator(".gallery button").first();
  await thumb.click();
  const dialog = page.locator("dialog.lightbox");
  assert(await dialog.isVisible());
  const first = await dialog.locator("img").getAttribute("src");
  await page.keyboard.press("ArrowRight");
  await page.waitForFunction(src => document.querySelector("dialog img").getAttribute("src") !== src, first);
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  assert(await thumb.evaluate(button => button === document.activeElement), "foco volta à miniatura");
  assert.deepEqual(external, [], "nenhum pedido externo antes do mapa");
  await page.getByRole("button", { name: "Carregar mapa" }).click();
  assert.match(await page.locator(".map iframe").getAttribute("src"), /^https:\/\/www\.google\.com\/maps/);
  assert.equal(await page.locator(".consent").count(), 0, "sem analytics, sem aviso de cookies");
  await done(page);
  return "galeria e mapa";
}

async function screenshots() {
  const dir = process.env.SCREENSHOT_DIR;
  if (!dir) return "capturas não pedidas";
  mkdirSync(dir, { recursive: true });
  await Promise.all([360, 768, 1440].map(async width => {
    const page = await open("/", width, 900);
    await page.screenshot({ path: join(dir, `home-${width}-topo.png`) });
    for (const image of await page.locator('img[loading="lazy"]').all()) await image.scrollIntoViewIfNeeded().catch(() => {});
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.screenshot({ path: join(dir, `home-${width}.png`), fullPage: true, animations: "disabled" });
    await done(page);
  }));
  return "capturas salvas";
}

try {
  const results = await Promise.allSettled([pages, firstScreen, mobileMenu, filters, contactChannels, form, galleryAndMap, screenshots].map(run => run()));
  for (const result of results) console.log(result.status === "fulfilled" ? "OK   " + result.value : "FALHA " + result.reason.stack);
  assert(results.every(result => result.status === "fulfilled"), "há testes com falha");
  assert.deepEqual(errors, [], "erros no console");
  console.log("PASS");
} finally {
  await browser.close();
}
