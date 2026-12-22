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
const route = existsSync("app/catalogo") ? "/catalogo" : "/servicos";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
  args: ["--no-sandbox"],
});

try {
  const page = await browser.newPage({ baseURL, viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const go = async path => {
    const response = await page.goto(withBase(path));
    assert.equal(response?.status(), 200, path);
    await page.evaluate(() => document.fonts.ready);
  };

  if (process.env.SCREENSHOT_DIR) {
    mkdirSync(process.env.SCREENSHOT_DIR, { recursive: true });
    await go("/");
    await page.screenshot({ path: join(process.env.SCREENSHOT_DIR, "desktop.png"), fullPage: true, animations: "disabled" });
    await page.setViewportSize({ width: 375, height: 800 });
    await page.screenshot({ path: join(process.env.SCREENSHOT_DIR, "mobile.png"), fullPage: true, animations: "disabled" });
    await page.setViewportSize({ width: 1440, height: 900 });
  }
  await go(route);
  const count = await page.locator("article").count();
  assert(count >= 2, "expected business-specific offers");
  const detailPaths = await page.locator("article a.text-link").evaluateAll(links => links.map(link => link.getAttribute("href")));
  assert.equal(new Set(detailPaths).size, count);
  const paths = ["/", route, "/sobre", "/contato", ...detailPaths];
  const targets = new Set();
  for (const path of paths) {
    await go(path);
    assert.equal(await page.locator("h1").count(), 1, path);
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex, nofollow/);
    for (const href of await page.locator('a[href^="/"]').evaluateAll(links => links.map(link => link.getAttribute("href")))) targets.add(href);
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 850 });
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(resolve)));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert(overflow <= 1, path + " horizontal overflow at " + width + "px: " + overflow);
    }
    console.log("PAGE OK", path);
  }
  for (const target of targets) assert.equal((await page.request.get(withBase(target))).status(), 200, target);
  assert.match(await (await page.request.get(withBase("/robots.txt"))).text(), /Disallow: \//);
  assert(!(await (await page.request.get(withBase("/sitemap.xml"))).text()).includes("<loc>"));
  await page.setViewportSize({ width: 375, height: 800 });
  await go("/");
  await page.locator(".toggle").click();
  assert(await page.locator("#nav").isVisible());
  await page.keyboard.press("Escape");
  assert(!(await page.locator("#nav").isVisible()));
  await page.locator(".toggle").click();
  await page.locator('#nav a[href="' + withBase(route) + '"]').click();
  await page.waitForURL("**" + withBase(route));
  await page.locator('input[type="search"]').fill("zzznothing");
  await page.getByText("Nenhuma opção encontrada").waitFor();
  await page.getByRole("button", { name: "Mostrar todas" }).click();
  await page.waitForFunction(n => document.querySelectorAll("article").length === n, count);
  const firstCategory = await page.locator("select option").nth(1).getAttribute("value") || await page.locator("select option").nth(1).innerText();
  await page.locator("select").selectOption(firstCategory);
  await page.waitForFunction(() => document.querySelectorAll("article").length > 0);
  assert(await page.locator("article").count() <= count);
  await page.getByRole("button", { name: "Limpar filtros" }).click();
  await page.waitForFunction(n => document.querySelectorAll("article").length === n, count);
  await page.locator("article a.text-link").first().click();
  await page.waitForURL("**" + withBase(detailPaths[0]));
  const cta = page.locator(".detail button[data-href]");
  const href = await cta.getAttribute("data-href");
  assert(href.startsWith("tel:+55") || href.startsWith("https://wa.me/55"));
  if (href.startsWith("https:")) assert(new URL(href).searchParams.get("text").includes(await page.locator("h1").innerText()));
  let confirmed = false;
  page.once("dialog", async dialog => { confirmed = dialog.type() === "confirm"; await dialog.dismiss(); });
  await cta.click();
  assert(confirmed);
  await go("/contato");
  await page.locator("#request-option").selectOption({ index: 1 });
  const contact = page.locator(".request-box button[data-href]");
  assert(await contact.isVisible());
  if ((await contact.getAttribute("data-href")).startsWith("https:")) assert((await contact.getAttribute("data-href")).includes("text="));
  await page.locator("summary").first().click();
  assert(await page.locator("details[open] p").first().isVisible());
  assert.deepEqual(errors, [], "browser JS errors");
  console.log("PASS", paths.length, "páginas ·", targets.size, "links internos · 5 larguras · filtros · menu · contato cancelado · FAQ");
} finally {
  await browser.close();
}
