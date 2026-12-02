import { chromium } from "playwright";
import path from "node:path";

const dir = path.join(process.env.TEMP, "opencode", "webcity-theme");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.evaluate(() => {
  localStorage.setItem("webcity-theme", "light");
  document.documentElement.classList.add("light");
  document.documentElement.style.colorScheme = "light";
});
await page.reload({ waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
await page.locator("#inicio").getByRole("button", { name: /Solicitar una cotización/ }).click();
await page.waitForTimeout(1500);

const info = await page.evaluate(() => {
  const dialog = document.querySelector('[role="dialog"]');
  const cs = getComputedStyle(dialog);
  return {
    bg: cs.backgroundColor,
    opacity: cs.opacity,
    transform: cs.transform,
    panelVar: cs.getPropertyValue("--panel-rgb"),
    htmlVar: getComputedStyle(document.documentElement).getPropertyValue("--panel-rgb"),
  };
});
console.log(JSON.stringify(info, null, 2));

const dialog = page.locator('[role="dialog"]');
await dialog.screenshot({ path: path.join(dir, "crop-quote-light.png") });
await browser.close();
