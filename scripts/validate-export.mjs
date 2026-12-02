import { readdirSync, statSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";
const root = path.resolve("out");
function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = path.join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const html = walk(root).filter((p) => p.endsWith(".html"));
const missing = new Set();
const targets = new Set();
for (const f of html) {
  const txt = readFileSync(f, "utf8");
  for (const m of txt.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    const href = m[1].replaceAll("&amp;", "&");
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const pathname = new URL(href, "http://local").pathname;
    targets.add(pathname);
    let p = path.join(root, decodeURIComponent(pathname));
    if (existsSync(p) && statSync(p).isDirectory())
      p = path.join(p, "index.html");
    if (!existsSync(p))
      missing.add(`${pathname} (from ${path.relative(root, f)})`);
  }
}
if (missing.size) {
  console.error([...missing].join("\n"));
  process.exit(1);
}
console.log(
  `Validated ${html.length} exported HTML pages and ${targets.size} unique internal asset/navigation targets. No broken local paths.`,
);
