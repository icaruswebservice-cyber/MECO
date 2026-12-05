// Copia solo los archivos públicos del sitio a dist/ (lo que se publica en Render).
// Uso: node scripts/build.mjs && node scripts/dist.mjs
import { cpSync, rmSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "dist");
const PUBLICO = ["index.html", "404.html", "robots.txt", "sitemap.xml", "site.webmanifest", "assets", "mundo-canino", "public"];

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
for (const item of PUBLICO) {
  const src = join(ROOT, item);
  if (!existsSync(src)) continue;
  cpSync(src, join(OUT, item), {
    recursive: true,
    // Los originales de Instagram no se publican; .gitkeep tampoco
    filter: (f) => !f.includes(join("public", "assets", "meco", "instagram")) && !f.endsWith(".gitkeep"),
  });
}
console.log("dist/ listo para publicar.");
