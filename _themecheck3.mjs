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
  await page.waitForTimeout(800);
  return page;
}

async function jump(page, id, offset = 104) {
  await page.evaluate(
    ([anchor, off]) => {
      document.documentElement.style.scrollBehavior = "auto";
      const el = document.querySelector(`#${anchor}`);
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - off);
    },
    [id, offset],
  );
  await page.waitForTimeout(700);
}

const light = await newPage({ width: 1440, height: 1000 }, "light");
for (const id of ["tecnologias", "blog", "soluciones"]) {
  await jump(light, id);
  await light.screenshot({ path: path.join(dir, `f-light-${id}.png`) });
}

const dark = await newPage({ width: 1440, height: 1000 }, "dark");
for (const id of ["soluciones", "proyectos", "tecnologias", "blog"]) {
  await jump(dark, id);
  await dark.screenshot({ path: path.join(dir, `f-dark-${id}.png`) });
}

const mobile = await newPage({ width: 390, height: 844 }, "dark");
for (const id of ["servicios", "soluciones", "proyectos", "contacto"]) {
  await jump(mobile, id, 96);
  await mobile.screenshot({ path: path.join(dir, `f-mdark-${id}.png`) });
}
await mobile.evaluate(() => window.scrollTo(0, 0));
await mobile.getByRole("button", { name: "Abrir menú" }).click();
await mobile.waitForTimeout(600);
await mobile.screenshot({ path: path.join(dir, "f-mdark-menu.png") });

console.log(JSON.stringify({ errors }, null, 2));
await browser.close();
