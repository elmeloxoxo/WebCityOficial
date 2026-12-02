import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.addInitScript(() => localStorage.setItem("webcity-theme", "light"));
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(500);

const info = await page.evaluate(() => {
  const found = new Set();
  const wanted = [
    "bg-panel\\/88",
    "bg-panel\\/45",
    "bg-panel\\/98",
    "bg-panel\\/95",
    "bg-panel\\/65",
    "bg-surface\\/65",
    "text-fg\\/35",
    "text-fg\\/45",
    "text-fg\\/65",
    "text-fg\\/85",
    "border-fg\\/12",
    "bg-fg\\/12",
    "text-fg\\/25",
    "border-fg\\/15",
  ];
  function scan(rules) {
    for (const rule of rules) {
      if (rule.cssRules) scan(rule.cssRules);
      if (rule.selectorText) {
        for (const w of wanted) if (rule.selectorText.includes(w.replace(/\\\\/g, "\\"))) found.add(w);
      }
    }
  }
  for (const sheet of document.styleSheets) {
    try {
      scan(sheet.cssRules);
    } catch {}
  }
  return [...found].sort();
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
