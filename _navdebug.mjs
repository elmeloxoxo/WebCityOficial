import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.addInitScript(() => localStorage.setItem("webcity-theme", "light"));
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(600);
await page.evaluate(() => {
  document.documentElement.style.scrollBehavior = "auto";
  const el = document.querySelector("#proyectos");
  window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + 536);
});
await page.waitForTimeout(1000);

const info = await page.evaluate(() => {
  const header = document.querySelector("header");
  const nav = header.querySelector("nav");
  const logoWord = header.querySelector(".font-display");
  const cs = getComputedStyle(nav);
  return {
    htmlClass: document.documentElement.className,
    panelVar: cs.getPropertyValue("--panel-rgb"),
    fgVar: cs.getPropertyValue("--fg-rgb"),
    navBg: cs.backgroundColor,
    navBorder: cs.borderColor,
    logoColor: getComputedStyle(logoWord).color,
    htmlPanelVar: getComputedStyle(document.documentElement).getPropertyValue("--panel-rgb"),
    navClass: nav.className,
  };
});
console.log(JSON.stringify(info, null, 2));
await page.screenshot({ path: process.env.TEMP + "\\opencode\\webcity-theme\\navbar-debug.png", clip: { x: 0, y: 0, width: 1440, height: 120 } });
await browser.close();
