import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.env.TEMP, "opencode", "webcity-theme");
fs.mkdirSync(dir, { recursive: true });

const browser = await chromium.launch();
const errors = [];

async function newPage(viewport, theme) {
  const page = await browser.newPage({ viewport });
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.addInitScript((value) => {
    if (value) localStorage.setItem("webcity-theme", value);
  }, theme);
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(700);
  return page;
}

async function scrollTo(page, id, extra = 0, offset = 104) {
  await page.evaluate(
    ([anchor, add, off]) => {
      document.documentElement.style.scrollBehavior = "auto";
      const el = document.querySelector(`#${anchor}`);
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - off + add);
    },
    [id, extra, offset],
  );
  await page.waitForTimeout(700);
}

const desktop = await newPage({ width: 1440, height: 1000 }, "light");
await scrollTo(desktop, "proyectos", 640);
await desktop.screenshot({ path: path.join(dir, "g-light-proyectos-lower.png") });
await scrollTo(desktop, "nosotros", 520);
await desktop.screenshot({ path: path.join(dir, "g-light-nosotros-lower.png") });
await scrollTo(desktop, "blog", 560);
await desktop.screenshot({ path: path.join(dir, "g-light-blog-lower.png") });

const mobile = await newPage({ width: 390, height: 844 }, "light");
for (const [id, extra] of [
  ["servicios", 700],
  ["soluciones", 640],
  ["proyectos", 600],
  ["contacto", 0],
]) {
  await scrollTo(mobile, id, extra, 96);
  await mobile.screenshot({ path: path.join(dir, `g-mlight-${id}.png`) });
}
await mobile.evaluate(() => window.scrollTo(0, 0));
await mobile.waitForTimeout(400);
await mobile.getByRole("button", { name: /Abrir menú/ }).click();
await mobile.waitForTimeout(500);
await mobile.locator("#mobile-menu").getByRole("button", { name: /Solicitar una cotización/ }).click();
await mobile.waitForTimeout(900);
await mobile.getByRole("radio", { name: /Restaurante/ }).click();
await mobile.getByRole("button", { name: "Siguiente" }).click();
await mobile.waitForTimeout(500);
await mobile.screenshot({ path: path.join(dir, "g-mlight-quote2.png") });

console.log(JSON.stringify({ errors }, null, 2));
await browser.close();
