import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { createSeed } from "../src/data/seed";
import { join } from "node:path";
const s = createSeed();
const paths = new Set<string>();
for (const d of s.designs) {
  paths.add(d.image);
  d.gallery.forEach((src) => paths.add(src));
}
for (const v of s.vendors) {
  paths.add(v.logo);
  paths.add(v.cover);
  paths.add(`/images/vendors/portrait-${v.id.slice(1)}.webp`);
}
s.categories.forEach((c) => paths.add(c.image));
s.banners.forEach((b) => paths.add(b.image));
const missing = [...paths].filter((p) => !existsSync("public" + p));
if (missing.length) {
  console.error("Missing assets:", missing);
  process.exit(1);
}
function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const photos = walk("public/images").filter((p) => p.endsWith(".webp"));
console.log(
  `All ${paths.size} referenced image paths exist. ${photos.length} local WebP files; seed records and portrait paths checked.`,
);
