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

const light = await newPage({ width: 1440, height: 1000 }, "light");
await light.locator("#inicio").getByRole("button", { name: /Solicitar una cotización/ }).click();
await light.waitForTimeout(1000);
await light.screenshot({ path: path.join(dir, "q1.png") });

await light.getByRole("radio", { name: /Salón de belleza/ }).click();
await light.getByRole("button", { name: "Siguiente" }).click();
await light.waitForTimeout(600);
await light.screenshot({ path: path.join(dir, "q2.png") });

await light.getByRole("button", { name: /Sitio Web/ }).click();
await light.getByRole("button", { name: "Siguiente" }).click();
await light.waitForTimeout(600);
await light.screenshot({ path: path.join(dir, "q3.png") });

await light.getByRole("radio", { name: /1 a 2 meses/ }).click();
await light.getByRole("button", { name: "Siguiente" }).click();
await light.waitForTimeout(600);
await light.screenshot({ path: path.join(dir, "q4.png") });

await light.locator("#quote-name").fill("Camila");
await light.locator("#quote-business").fill("Nova Beauty");
await light.locator("#quote-whatsapp").fill("987654321");
await light.locator("#quote-email").fill("camila@novabeauty.pe");
await light.getByRole("button", { name: "Generar mi resumen" }).click();
await light.waitForTimeout(900);
await light.screenshot({ path: path.join(dir, "q5.png") });
await light.keyboard.press("Escape");
await light.waitForTimeout(400);
const toDark = await light.evaluate(async () => {
  const btn = Array.from(document.querySelectorAll("button")).find((b) =>
    (b.getAttribute("aria-label") || "").includes("Cambiar a modo"),
  );
  btn?.click();
  await new Promise((r) => setTimeout(r, 500));
  return {
    className: document.documentElement.className,
    stored: localStorage.getItem("webcity-theme"),
    scheme: document.documentElement.style.colorScheme,
  };
});
await light.screenshot({ path: path.join(dir, "q-back-dark.png") });

const dark = await newPage({ width: 1024, height: 900 }, "dark");
for (const id of ["inicio", "servicios", "soluciones", "proyectos", "contacto"]) {
  await dark.evaluate((anchor) => {
    document.documentElement.style.scrollBehavior = "auto";
    const el = document.querySelector(`#${anchor}`);
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 104);
  }, id);
  await dark.waitForTimeout(700);
  await dark.screenshot({ path: path.join(dir, `d-${id}-1024.png`) });
}

const light1024 = await newPage({ width: 1024, height: 900 }, "light");
await light1024.evaluate(() => {
  document.documentElement.style.scrollBehavior = "auto";
  const el = document.querySelector("#soluciones");
  window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 104);
});
await light1024.waitForTimeout(800);
await light1024.screenshot({ path: path.join(dir, "l-soluciones-1024.png") });
await light1024.evaluate(() => window.scrollTo(0, 0));
await light1024.getByRole("button", { name: /Menú/ }).first().click();
await light1024.waitForTimeout(600);
await light1024.screenshot({ path: path.join(dir, "l-mega-1024.png") });

console.log(JSON.stringify({ toDark, errors }, null, 2));
await browser.close();
