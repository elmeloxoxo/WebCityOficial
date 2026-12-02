import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.env.TEMP, "opencode", "webcity-theme");
fs.mkdirSync(dir, { recursive: true });

const browser = await chromium.launch();
const errors = [];

async function newPage(viewport) {
  const page = await browser.newPage({ viewport });
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(700);
  return page;
}

async function jump(page, id, offset = 104) {
  await page.evaluate((anchor) => {
    document.documentElement.style.scrollBehavior = "auto";
    const el = document.querySelector(`#${anchor}`);
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 104);
  }, id);
  await page.waitForTimeout(900);
}

const page = await newPage({ width: 1440, height: 1000 });
await page.screenshot({ path: path.join(dir, "l-dark-hero.png") });

const toggle = page.getByRole("button", { name: /Cambiar a modo/ }).first();
await toggle.click();
await page.waitForTimeout(700);
await page.screenshot({ path: path.join(dir, "l-light-hero.png") });

const afterToggle = await page.evaluate(() => ({
  className: document.documentElement.className,
  colorScheme: document.documentElement.style.colorScheme,
  stored: localStorage.getItem("webcity-theme"),
  meta: document.querySelector('meta[name="theme-color"]')?.getAttribute("content"),
}));

await page.reload({ waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(700);
const afterReload = await page.evaluate(() => ({
  className: document.documentElement.className,
  stored: localStorage.getItem("webcity-theme"),
}));

for (const id of ["nosotros", "servicios", "soluciones", "proyectos", "tecnologias", "blog", "contacto"]) {
  await jump(page, id);
  await page.screenshot({ path: path.join(dir, `l-${id}.png`) });
}

await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(800);
await page.screenshot({ path: path.join(dir, "l-footer.png") });

await page.evaluate(() => window.scrollTo(0, 0));
await page.getByRole("button", { name: /Menú/ }).first().click();
await page.waitForTimeout(600);
await page.screenshot({ path: path.join(dir, "l-mega.png") });
await page.keyboard.press("Escape");

await page.locator("#inicio").getByRole("button", { name: /Solicitar una cotización/ }).click();
await page.waitForTimeout(800);
await page.screenshot({ path: path.join(dir, "l-quote-1.png") });
await page.getByRole("radio", { name: /Salón de belleza/ }).click();
await page.getByRole("button", { name: "Siguiente" }).click();
await page.waitForTimeout(500);
await page.getByRole("button", { name: /Sitio Web/ }).click();
await page.getByRole("button", { name: "Siguiente" }).click();
await page.waitForTimeout(500);
await page.getByRole("radio", { name: /1 a 2 meses/ }).click();
await page.getByRole("button", { name: "Siguiente" }).click();
await page.waitForTimeout(500);
await page.locator("#quote-name").fill("Camila");
await page.locator("#quote-business").fill("Nova Beauty");
await page.locator("#quote-whatsapp").fill("987654321");
await page.getByRole("button", { name: "Generar mi resumen" }).click();
await page.waitForTimeout(900);
await page.screenshot({ path: path.join(dir, "l-quote-success.png") });
await page.keyboard.press("Escape");

const mobile = await newPage({ width: 390, height: 844 });
await mobile.evaluate(() => {
  localStorage.setItem("webcity-theme", "light");
  document.documentElement.classList.add("light");
  document.documentElement.style.colorScheme = "light";
});
await mobile.reload({ waitUntil: "networkidle" });
await mobile.evaluate(() => document.fonts.ready);
await mobile.waitForTimeout(700);
await mobile.screenshot({ path: path.join(dir, "lm-hero.png") });
await jump(mobile, "servicios", 96);
await mobile.screenshot({ path: path.join(dir, "lm-servicios.png") });
await mobile.evaluate(() => window.scrollTo(0, 0));
await mobile.getByRole("button", { name: "Abrir menú" }).click();
await mobile.waitForTimeout(500);
await mobile.screenshot({ path: path.join(dir, "lm-menu.png") });
await mobile.locator("#mobile-menu").getByRole("button", { name: /Solicitar una cotización/ }).click();
await mobile.waitForTimeout(800);
await mobile.screenshot({ path: path.join(dir, "lm-quote.png") });

const overflow = await mobile.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}));

// Toggle back to dark and confirm
const desktop2 = await newPage({ width: 1440, height: 1000 });
await desktop2.getByRole("button", { name: /Cambiar a modo/ }).first().click();
await desktop2.waitForTimeout(500);
const backToDark = await desktop2.evaluate(() => ({
  className: document.documentElement.className,
  stored: localStorage.getItem("webcity-theme"),
}));

console.log(JSON.stringify({ afterToggle, afterReload, overflow, backToDark, errors }, null, 2));
await browser.close();
