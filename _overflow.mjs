import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.evaluate(() => {
  localStorage.setItem("webcity-theme", "light");
  document.documentElement.classList.add("light");
  document.documentElement.style.colorScheme = "light";
});
await page.reload({ waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);

const audit = await page.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const offenders = [];
  document.querySelectorAll("body *").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && (r.right > vw + 1 || r.left < -1)) {
      const style = getComputedStyle(el);
      if (style.position === "fixed" || style.visibility === "hidden") return;
      offenders.push({
        tag: el.tagName,
        cls: (el.className || "").toString().slice(0, 120),
        left: Math.round(r.left),
        right: Math.round(r.right),
        width: Math.round(r.width),
        text: (el.textContent || "").trim().slice(0, 40),
      });
    }
  });
  const card = document.querySelector("#servicios .glow-card");
  const cr = card.getBoundingClientRect();
  const preview = card.querySelector(".surface-dark");
  const pr = preview.getBoundingClientRect();
  return {
    vw,
    scrollWidth: document.documentElement.scrollWidth,
    card: { left: cr.left, right: cr.right, width: cr.width },
    preview: { left: pr.left, right: pr.right, width: pr.width },
    offenders: offenders.slice(0, 20),
    offenderCount: offenders.length,
  };
});
console.log(JSON.stringify(audit, null, 2));
await browser.close();
