import fs from "node:fs";
import path from "node:path";

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    if (/\.(tsx|css)$/.test(entry.name)) return [full];
    return [];
  });
}

const re = /\b(?:bg|text|border|from|to|via|fill|stroke|divide|ring|placeholder|decoration|shadow|outline|accent|caret)-[a-zA-Z0-9#\[\]().,%_-]+?\/(\d{1,3})\b/g;
const byMod = new Map();

for (const file of [...walk("app"), ...walk("components"), ...walk("lib")]) {
  const src = fs.readFileSync(file, "utf8");
  for (const match of src.matchAll(re)) {
    const mod = Number(match[1]);
    if (mod % 5 === 0 && mod <= 100) continue;
    const list = byMod.get(mod) ?? [];
    list.push(`${path.basename(file)}:${match[0]}`);
    byMod.set(mod, list);
  }
}

for (const [mod, items] of [...byMod.entries()].sort((a, b) => a[0] - b[0])) {
  console.log(`/${mod} (${items.length})`);
  for (const item of [...new Set(items)].slice(0, 20)) console.log("  " + item);
}
