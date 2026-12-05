#!/usr/bin/env node
/**
 * Genera los archivos derivados del contenido:
 *   - assets/js/content.js           (datos para la página principal)
 *   - mundo-canino/index.html        (centro de conocimiento)
 *   - mundo-canino/<slug>/index.html (una página por artículo)
 *   - sitemap.xml
 *
 * Uso:  node scripts/build.mjs
 * Sin dependencias. Ejecútalo después de editar data/*.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { ARTICULOS } from "../data/articulos.mjs";
import { BIENESTAR, MENSAJES } from "../data/bienestar.mjs";
import { FUENTES, FECHA_REVISION } from "../data/fuentes.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const media = JSON.parse(readFileSync(join(ROOT, "data/meco-content.json"), "utf8"));

// Lee config.js para el dominio y los datos de contacto
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(join(ROOT, "assets/js/config.js"), "utf8"), sandbox);
const CONFIG = sandbox.window.MECO_CONFIG;
// Dominio: config.js, o en Render la variable SITE_URL / RENDER_EXTERNAL_URL
const SITE = (CONFIG.site?.url || process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || "").replace(/\/$/, "");

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fechaLarga = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  return `${d} de ${meses[m - 1]} de ${y}`;
};

/* Validación: cada artículo y tema cita fuentes existentes */
const errores = [];
for (const a of ARTICULOS) {
  a.fuentes.forEach((f) => FUENTES[f] || errores.push(`${a.slug}: fuente desconocida ${f}`));
  a.relacionados.forEach((r) => ARTICULOS.some((x) => x.slug === r) || errores.push(`${a.slug}: relacionado inexistente ${r}`));
}
for (const b of BIENESTAR) {
  b.fuentes.forEach((f) => FUENTES[f] || errores.push(`${b.id}: fuente desconocida ${f}`));
  b.articulos.forEach((r) => ARTICULOS.some((x) => x.slug === r) || errores.push(`${b.id}: artículo inexistente ${r}`));
}
if (errores.length) {
  console.error(errores.join("\n"));
  process.exit(1);
}

/* Portada de artículo: usa la foto real indicada o, si no existe, arte de marca */
const coverHtml = (a, prefix, cls = "art-cover") => {
  const img = a.cover?.image && existsSync(join(ROOT, a.cover.image));
  return `<div class="${cls} tone-${esc(a.cover?.tone || "royal")}">${
    img
      ? `<img src="${prefix}${esc(a.cover.image)}" alt="" loading="lazy" decoding="async"${a.cover.pos ? ` style="object-position:${esc(a.cover.pos)}"` : ""}>`
      : `<svg class="art-paw" viewBox="0 0 48 48" aria-hidden="true"><use href="#i-paw"/></svg><svg class="art-ico" aria-hidden="true"><use href="#i-${esc(a.cover?.icon || "paw")}"/></svg>`
  }</div>`;
};

/* ---------- 1. assets/js/content.js ---------- */
const articulosIndex = ARTICULOS.map(({ slug, titulo, resumen, categoria, lectura, cover }) => ({ slug, titulo, resumen, categoria, lectura, cover }));
const content = {
  generado: FECHA_REVISION,
  media,
  bienestar: BIENESTAR,
  mensajes: MENSAJES,
  articulos: articulosIndex,
  fuentes: FUENTES,
};
writeFileSync(
  join(ROOT, "assets/js/content.js"),
  `/* Archivo generado por scripts/build.mjs — no editar a mano. Edita data/* y vuelve a ejecutar el script. */\nwindow.MECO_CONTENT = ${JSON.stringify(content)};\n`
);

/* ---------- Plantilla común ---------- */
const head = ({ title, description, prefix, canonical, jsonld }) => `<!DOCTYPE html>
<html lang="es-CO">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="theme-color" content="#0f1c4d" />
  ${SITE ? `<link rel="canonical" href="${esc(SITE + canonical)}" />\n  <meta property="og:url" content="${esc(SITE + canonical)}" />` : ""}
  <meta property="og:type" content="article" />
  <meta property="og:locale" content="es_CO" />
  <meta property="og:site_name" content="MECO Mundo Canino" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <link rel="icon" href="${prefix}assets/img/favicon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" />
  <link rel="stylesheet" href="${prefix}assets/css/styles.css" />
  ${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ""}
  <script src="${prefix}assets/js/config.js"></script>
  <script src="${prefix}assets/js/common.js" defer></script>
</head>`;

const header = (prefix) => `
  <a class="skip-link" href="#main">Saltar al contenido</a>
  <header class="site-header is-solid" id="top">
    <div class="container header-inner">
      <a class="brand" href="${prefix}" aria-label="MECO Mundo Canino, ir al inicio">
        <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48"><use href="#i-paw" /></svg></span>
        <span class="brand-text"><strong>MECO</strong><small>Mundo Canino</small></span>
      </a>
      <nav class="main-nav" id="main-nav" aria-label="Navegación principal">
        <ul>
          <li><a href="${prefix}">Inicio</a></li>
          <li><a href="${prefix}#servicios">Servicios</a></li>
          <li><a href="${prefix}#bienestar">Bienestar</a></li>
          <li><a href="${prefix}#galeria">Galería</a></li>
          <li><a href="${prefix}mundo-canino/" class="is-active" aria-current="page">Mundo Canino</a></li>
          <li><a href="${prefix}#contacto">Contacto</a></li>
        </ul>
        <a class="btn btn-wa btn-sm nav-wa" data-wa="header" href="${prefix}#contacto">
          <svg class="ico" aria-hidden="true"><use href="#i-wa" /></svg> Contactar por WhatsApp
        </a>
      </nav>
      <button class="nav-toggle" type="button" aria-controls="main-nav" aria-expanded="false" aria-label="Abrir menú"><span></span><span></span><span></span></button>
    </div>
  </header>`;

const footer = (prefix) => `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <a class="brand brand-light" href="${prefix}" aria-label="MECO Mundo Canino, ir al inicio">
          <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48"><use href="#i-paw" /></svg></span>
          <span class="brand-text"><strong>MECO</strong><small>Mundo Canino</small></span>
        </a>
        <p class="footer-tag">Educación · Adiestramiento · Bienestar canino</p>
      </div>
      <nav aria-label="Enlaces del pie de página">
        <ul class="footer-links">
          <li><a href="${prefix}#servicios">Servicios</a></li>
          <li><a href="${prefix}#bienestar">Bienestar</a></li>
          <li><a href="${prefix}mundo-canino/">El Mundo Canino</a></li>
          <li><a href="${prefix}#contacto">Contacto</a></li>
        </ul>
      </nav>
      <div class="footer-social">
        <a data-instagram href="#" target="_blank" rel="noopener" aria-label="Instagram de MECO Mundo Canino"><svg class="ico" aria-hidden="true"><use href="#i-ig" /></svg></a>
        <a data-wa="footer" href="${prefix}#contacto" aria-label="WhatsApp de MECO Mundo Canino"><svg class="ico" aria-hidden="true"><use href="#i-wa" /></svg></a>
      </div>
    </div>
    <div class="container footer-bottom">
      <p>© <span data-year></span> MECO Mundo Canino · Cali, Colombia</p>
      <a href="#top">Volver arriba ↑</a>
    </div>
  </footer>
  <a class="wa-float" data-wa="floating" href="${prefix}#contacto" aria-label="Escríbenos por WhatsApp">
    <svg class="ico" aria-hidden="true"><use href="#i-wa" /></svg><span class="wa-float-label">¿Hablamos?</span>
  </a>`;

const card = (a, prefix) => `
        <article class="art-card" data-cat="${esc(a.categoria)}">
          <a href="${prefix}mundo-canino/${esc(a.slug)}/" class="art-card-link">
            ${coverHtml(a, prefix)}
            <div class="art-card-body">
              <span class="art-cat">${esc(a.categoria)} · ${a.lectura} min</span>
              <h3>${esc(a.titulo)}</h3>
              <p>${esc(a.resumen)}</p>
              <span class="art-more">Leer artículo <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></span>
            </div>
          </a>
        </article>`;

const fuentesList = (keys) =>
  keys
    .map((k) => FUENTES[k])
    .map((f) => `<li><a href="${esc(f.url)}" target="_blank" rel="noopener"><strong>${esc(f.org)}</strong> — ${esc(f.titulo)} <svg class="ico" aria-hidden="true"><use href="#i-ext"/></svg></a></li>`)
    .join("");

const disclaimer = `<p class="disclaimer"><svg class="ico" aria-hidden="true"><use href="#i-alert"/></svg><span>Este contenido es informativo y no reemplaza la valoración de un médico veterinario. No es un diagnóstico ni una indicación de tratamiento. Ante cualquier síntoma, consulta a tu veterinario.</span></p>`;

/* ---------- 2. Páginas de artículos ---------- */
const outDir = join(ROOT, "mundo-canino");
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

ARTICULOS.forEach((a, i) => {
  const prefix = "../../";
  const prev = ARTICULOS[i - 1];
  const next = ARTICULOS[i + 1];
  const rel = a.relacionados.map((s) => ARTICULOS.find((x) => x.slug === s));
  const canonical = `/mundo-canino/${a.slug}/`;
  const waText = `Hola, MECO Mundo Canino. Leí el artículo «${a.titulo}» y quisiera más información.`;
  const jsonld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.titulo,
    description: a.resumen,
    inLanguage: "es-CO",
    dateModified: FECHA_REVISION,
    author: { "@type": "Organization", name: "MECO Mundo Canino" },
    publisher: { "@type": "Organization", name: "MECO Mundo Canino" },
    citation: a.fuentes.map((k) => FUENTES[k].url),
    ...(SITE && { mainEntityOfPage: SITE + canonical }),
  };
  const body = a.secciones
    .map(
      (s) => `
          <section>
            <h2>${esc(s.h)}</h2>
            ${s.p ? `<p>${esc(s.p)}</p>` : ""}
            ${s.lista ? `<ul class="dot-list">${s.lista.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>` : ""}
          </section>`
    )
    .join("");

  const html = `${head({ title: `${a.titulo} | El Mundo Canino · MECO`, description: a.resumen, prefix, canonical, jsonld })}
<body data-root="${prefix}">${header(prefix)}
  <main id="main" class="article-page">
    <header class="article-hero">
      <div class="container article-hero-grid">
        <div>
          <nav class="crumbs" aria-label="Ruta de navegación"><a href="${prefix}">Inicio</a><span aria-hidden="true">/</span><a href="${prefix}mundo-canino/">El Mundo Canino</a><span aria-hidden="true">/</span><span>${esc(a.categoria)}</span></nav>
          <p class="eyebrow">${esc(a.categoria)}</p>
          <h1>${esc(a.titulo)}</h1>
          <p class="article-lead">${esc(a.resumen)}</p>
          <p class="article-meta"><span>${a.lectura} min de lectura</span><span>Actualizado el <time datetime="${FECHA_REVISION}">${fechaLarga(FECHA_REVISION)}</time></span></p>
        </div>
        ${coverHtml(a, prefix, "art-cover art-cover-lg")}
      </div>
    </header>

    <div class="container article-layout">
      <article class="prose">
        <p class="intro">${esc(a.intro)}</p>
        ${body}
        <section class="tip-box">
          <h2><svg class="ico" aria-hidden="true"><use href="#i-check"/></svg> Recomendaciones prácticas</h2>
          <ul>${a.recomendaciones.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
        </section>
        ${a.advertencias?.length ? `<section class="warn-box"><h2><svg class="ico" aria-hidden="true"><use href="#i-alert"/></svg> Importante</h2><ul>${a.advertencias.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></section>` : ""}
        <section class="sources">
          <h2>Fuentes consultadas</h2>
          <ul>${fuentesList(a.fuentes)}</ul>
          <p class="sources-date">Fuentes revisadas el ${fechaLarga(FECHA_REVISION)}. Las organizaciones citadas no están afiliadas a MECO Mundo Canino.</p>
        </section>
        ${disclaimer}
      </article>

      <aside class="article-aside">
        <div class="aside-card">
          <p class="aside-kicker">¿Tienes dudas sobre tu perro?</p>
          <p>En MECO te acompañamos con educación, adiestramiento, guardería y hotel canino en Cali.</p>
          <a class="btn btn-wa" href="${prefix}#contacto" data-wa-text="${esc(waText)}"><svg class="ico" aria-hidden="true"><use href="#i-wa"/></svg> Consultar por WhatsApp</a>
          <a class="btn btn-ghost" href="${prefix}#servicios">Conoce nuestros servicios</a>
        </div>
      </aside>
    </div>

    <nav class="container article-pager" aria-label="Más artículos">
      ${prev ? `<a class="pager-link" href="${prefix}mundo-canino/${prev.slug}/"><small><svg class="ico" aria-hidden="true"><use href="#i-back"/></svg> Anterior</small><strong>${esc(prev.titulo)}</strong></a>` : "<span></span>"}
      ${next ? `<a class="pager-link next" href="${prefix}mundo-canino/${next.slug}/"><small>Siguiente <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></small><strong>${esc(next.titulo)}</strong></a>` : "<span></span>"}
    </nav>

    <section class="section related" aria-labelledby="rel-title">
      <div class="container">
        <h2 id="rel-title" class="related-title">También te puede interesar</h2>
        <div class="art-grid">${rel.map((r) => card(r, prefix)).join("")}</div>
        <p class="center"><a class="btn btn-ghost" href="${prefix}mundo-canino/">Ver todos los artículos</a></p>
      </div>
    </section>
  </main>${footer(prefix)}
  <script>document.addEventListener("DOMContentLoaded",function(){document.querySelectorAll("[data-wa-text]").forEach(function(a){window.MECO&&window.MECO.bindWa(a,a.dataset.waText)})});</script>
</body>
</html>
`;
  mkdirSync(join(outDir, a.slug), { recursive: true });
  writeFileSync(join(outDir, a.slug, "index.html"), html);
});

/* ---------- 3. Centro de conocimiento ---------- */
{
  const prefix = "../";
  const cats = [...new Set(ARTICULOS.map((a) => a.categoria))];
  const todas = [...new Set(ARTICULOS.flatMap((a) => a.fuentes))];
  const html = `${head({
    title: "El Mundo Canino | Consejos de bienestar para tu perro · MECO",
    description: "Artículos sobre comportamiento, alimentación, salud, cuidado y actividad para perros, con fuentes veterinarias confiables. Por MECO Mundo Canino, Cali.",
    prefix,
    canonical: "/mundo-canino/",
    jsonld: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "El Mundo Canino",
      inLanguage: "es-CO",
      hasPart: ARTICULOS.map((a) => ({ "@type": "Article", headline: a.titulo, ...(SITE && { url: `${SITE}/mundo-canino/${a.slug}/` }) })),
    },
  })}
<body data-root="${prefix}">${header(prefix)}
  <main id="main">
    <header class="hub-hero">
      <div class="container">
        <nav class="crumbs" aria-label="Ruta de navegación"><a href="${prefix}">Inicio</a><span aria-hidden="true">/</span><span>El Mundo Canino</span></nav>
        <p class="eyebrow">Centro de conocimiento</p>
        <h1>El Mundo Canino</h1>
        <p class="article-lead">Cada perro tiene una historia, una personalidad y unas necesidades únicas. Aquí compartimos lo que sabemos para cuidarlos mejor, con información de organizaciones veterinarias y de bienestar animal reconocidas.</p>
      </div>
    </header>
    <section class="section hub">
      <div class="container">
        <div class="hub-tools">
          <div class="gallery-filters" role="group" aria-label="Filtrar artículos">
            <button class="chip" type="button" data-hub="all" aria-pressed="true">Todos</button>
            ${cats.map((c) => `<button class="chip" type="button" data-hub="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("")}
          </div>
          <label class="hub-search"><svg class="ico" aria-hidden="true"><use href="#i-search"/></svg><span class="sr-only">Buscar artículos</span><input type="search" id="hub-q" placeholder="Buscar: dolor, cachorro, agua…" /></label>
        </div>
        <div class="art-grid" id="hub-grid">${ARTICULOS.map((a) => card(a, prefix)).join("")}</div>
        <p class="hub-empty" id="hub-empty" hidden>No encontramos artículos con esa búsqueda.</p>
        <div class="hub-sources">
          <h2>Fuentes que consultamos</h2>
          <ul>${fuentesList(todas)}</ul>
          ${disclaimer}
        </div>
      </div>
    </section>
  </main>${footer(prefix)}
  <script>
  (function(){var q=document.getElementById("hub-q"),cards=[].slice.call(document.querySelectorAll("#hub-grid .art-card")),chips=[].slice.call(document.querySelectorAll("[data-hub]")),cat="all";
  function norm(s){return s.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g,"")}
  function run(){var t=norm(q.value.trim()),n=0;cards.forEach(function(c){var ok=(cat==="all"||c.dataset.cat===cat)&&(!t||norm(c.textContent).indexOf(t)>-1);c.hidden=!ok;if(ok)n++});document.getElementById("hub-empty").hidden=n>0}
  chips.forEach(function(b){b.addEventListener("click",function(){cat=b.dataset.hub;chips.forEach(function(x){x.setAttribute("aria-pressed",String(x===b))});run()})});q.addEventListener("input",run)})();
  </script>
</body>
</html>
`;
  writeFileSync(join(outDir, "index.html"), html);
}

/* ---------- 4. sitemap.xml ---------- */
{
  const base = SITE || "https://TU-DOMINIO.com";
  const urls = ["/", "/mundo-canino/", ...ARTICULOS.map((a) => `/mundo-canino/${a.slug}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
${SITE ? "" : "<!-- PENDIENTE: define site.url en assets/js/config.js y vuelve a ejecutar node scripts/build.mjs -->\n"}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${base}${u}</loc><lastmod>${FECHA_REVISION}</lastmod></url>`).join("\n")}
</urlset>
`;
  writeFileSync(join(ROOT, "sitemap.xml"), xml);
  writeFileSync(
    join(ROOT, "robots.txt"),
    `User-agent: *\nAllow: /\n\n${SITE ? "" : "# PENDIENTE: define site.url en assets/js/config.js (o SITE_URL en Render)\n"}Sitemap: ${base}/sitemap.xml\n`
  );
}

console.log(`OK: ${ARTICULOS.length} artículos, ${BIENESTAR.length} temas de bienestar, ${media.items.length} publicaciones de Instagram.`);
