/* ==========================================================
   MECO Mundo Canino — Página principal
   Textos comerciales: assets/js/config.js
   Multimedia, bienestar y artículos: data/* → assets/js/content.js
   ========================================================== */
(function () {
  "use strict";
  const { C, $, $$, has, esc, icon, waUrl, waMsg, igUrl, waNumber, reveal, openDialog } = window.MECO;
  const K = window.MECO_CONTENT || { media: { items: [], brand: {} }, bienestar: [], articulos: [], fuentes: {}, mensajes: {} };
  const ITEMS = K.media.items || [];
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), C);
  const waLink = (text, cls, label, aria = "", withIcon = true) => {
    const u = waUrl(text);
    return `<a class="${cls}" ${u ? `href="${u}" target="_blank" rel="noopener"` : 'href="#contacto"'} ${aria ? `aria-label="${esc(aria)}"` : ""}>${withIcon ? icon("wa") + " " : ""}${label}</a>`;
  };
  const fmtDate = (iso) =>
    iso ? new Date(iso + "T12:00:00").toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" }) : "";

  /* Busca una imagen real importada desde Instagram (contentRef) */
  function refImage(ref, kind = "thumb") {
    if (!ref) return null;
    const it = ITEMS.find((x) => x.id === ref.id);
    if (!it || !it.available) return null;
    const m = it.media[ref.index || 0];
    if (!m) return null;
    if (m.type === "video") return kind === "full" ? m.poster || m.thumb : m.thumb || m.poster;
    return kind === "full" ? m.file : m.thumb || m.file;
  }
  const artCover = (iconId, tone, extra = "") =>
    `<div class="art-cover tone-${esc(tone || "royal")} ${extra}"><svg class="art-paw" viewBox="0 0 48 48" aria-hidden="true"><use href="#i-paw"/></svg>${icon(iconId || "paw", "art-ico")}</div>`;

  /* ---------------- Textos ---------------- */
  $$("[data-text]").forEach((el) => {
    const v = get(el.dataset.text);
    if (has(v)) el.textContent = v;
  });
  const heroTitle = $(".hero-title");
  if (heroTitle && /mejor amigo/i.test(heroTitle.textContent)) {
    heroTitle.innerHTML = esc(heroTitle.textContent).replace(/(mejor amigo)/i, '<span class="hl">$1</span>');
  }
  $$("[data-msg]").forEach((el) => { const m = K.mensajes[el.dataset.msg]; if (m?.texto) el.textContent = m.texto; });
  $$("[data-msg-sub]").forEach((el) => {
    const m = K.mensajes[el.dataset.msgSub];
    if (m?.sub) el.textContent = m.sub;
    else if (!el.textContent.trim()) el.remove();
  });


  /* ---------------- Hero ---------------- */
  const heroImg = has(C.hero?.image) ? C.hero.image : refImage(C.hero?.contentRef, "full");
  const mascots = C.hero?.mascots;
  if (mascots && has(mascots.front) && has(mascots.back)) {
    // Las mascotas ilustradas de MECO, en dos capas que se mueven por separado
    $(".hero-frame").innerHTML = `<span class="hero-ring" aria-hidden="true"></span>`;
    $(".hero-frame").classList.add("is-mascots");
    $(".hero-frame").insertAdjacentHTML(
      "afterend",
      `<div class="hero-mascots" role="img" aria-label="${esc(mascots.alt || C.brand?.name)}">
        <img class="m-back" src="${esc(mascots.back)}" alt="" fetchpriority="high" decoding="async">
        <img class="m-front" src="${esc(mascots.front)}" alt="" fetchpriority="high" decoding="async">
        <span class="m-float f1" aria-hidden="true">${icon("paw", "")}</span>
        <span class="m-float f2" aria-hidden="true">${icon("heart", "")}</span>
        <span class="m-float f3" aria-hidden="true">${icon("paw", "")}</span>
      </div>`
    );
  } else if (heroImg) {
    $(".hero-frame").innerHTML = `<img src="${esc(heroImg)}" alt="${esc(C.hero.imageAlt || C.brand?.name)}" fetchpriority="high" decoding="async">`;
  }

  /* ---------------- Promociones ---------------- */
  const d = new Date();
  const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const promos = (C.promotions || []).filter((p) => has(p.text) && (!p.until || p.until >= today));
  if (promos.length) {
    const bar = $("#promo");
    bar.innerHTML = promos
      .map((p) => {
        const url = waUrl(`Hola, MECO Mundo Canino. Quisiera información sobre la promoción: ${p.text}`);
        return `<span>🐾 <strong>Promoción:</strong> ${esc(p.text)}${url ? ` · <a href="${url}" target="_blank" rel="noopener">Pregunta por WhatsApp</a>` : ""}</span>`;
      })
      .join("<br>");
    bar.hidden = false;
  }

  /* ---------------- Nosotros ---------------- */
  const about = C.about || {};
  if (has(about.story)) {
    const st = $("#about-story");
    $("p", st).textContent = about.story;
    st.hidden = false;
  }
  const aboutImgs = (about.images || []).filter((i) => has(i.src || i));
  $("#about-media").innerHTML =
    aboutImgs
      .slice(0, 3)
      .map((i) => `<img src="${esc(i.src || i)}" alt="${esc(i.alt || "Instalaciones de MECO Mundo Canino")}" loading="lazy" decoding="async">`)
      .join("") +
    `<div class="about-quote">
      ${icon("paw", "")}
      <blockquote>“Porque educar a tu perro no se trata solamente de conseguir un «sentado» o un «quieto», se trata de darle herramientas para desenvolverse mejor en el mundo.”</blockquote>
      <cite>MECO · Mundo Canino</cite>
    </div>`;
  $("#differentiators").innerHTML = (about.differentiators || []).map((x) => `<li>${icon("check")}<span>${esc(x)}</span></li>`).join("");
  $("#values").innerHTML = (about.values || [])
    .map((v, i) => `<article class="value-card"><span class="num">0${i + 1}</span><h3>${esc(v.name)}</h3><p>${esc(v.text)}</p></article>`)
    .join("");
  $("#facilities").innerHTML = (C.facilities || [])
    .map((f) => `<div class="facility"><span class="f-ico">${icon(f.icon)}</span><div><strong>${esc(f.name)}</strong><span>${esc(f.text)}</span></div></div>`)
    .join("");
  const team = (C.team || []).filter((t) => has(t.name));
  if (!team.length) $("#team-wrap").hidden = true;
  $("#team").innerHTML = team
    .map((t) => {
      const initials = t.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
      const img = has(t.image) ? t.image : refImage(t.contentRef);
      const first = t.name.split(" ")[0];
      return `<article class="team-card">
        <div class="avatar">${img ? `<img src="${esc(img)}" alt="${esc(t.name)}" loading="lazy">` : esc(initials)}</div>
        <div>
          <h4>${esc(t.name)}</h4><span class="role">${esc(t.role)}</span>
          <p>${esc(t.bio)}</p>
          ${waNumber ? waLink(waMsg("team", { persona: first }), "team-wa", `Hablar con ${esc(first)}`) : ""}
        </div>
      </article>`;
    })
    .join("");

  /* ---------------- Servicios ---------------- */
  const services = C.services || [];
  $("#services-grid").innerHTML = services
    .map((s) => {
      const img = has(s.image) ? s.image : refImage(s.contentRef);
      const media = img
        ? `<img src="${esc(img)}" alt="${esc(s.name)} en MECO Mundo Canino" loading="lazy" decoding="async"${s.imagePos ? ` style="object-position:${esc(s.imagePos)}"` : ""}>`
        : `<span class="s-ico">${icon(s.icon || "paw")}</span>`;
      const price = has(s.price)
        ? `<p class="service-price">${esc(s.price)}${has(s.priceNote) ? ` <small>${esc(s.priceNote)}</small>` : ""}</p>`
        : `<p class="service-price is-pending">Precio a consultar</p>`;
      const name = s.name.toLowerCase();
      return `<article class="service-card${img ? " has-photo" : ""}" id="servicio-${esc(s.id)}">
        <div class="service-media">${s.featured ? '<span class="service-badge">Destacado</span>' : ""}${media}</div>
        <div class="service-body">
          <h3>${esc(s.name)}</h3>
          <p class="service-summary">${esc(s.summary)}</p>
          <p class="desc">${esc(s.description)}</p>
          <ul class="service-features">${(s.features || []).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
          ${price}
          <div class="service-actions">
            ${waLink(waMsg("serviceInfo", { servicio: name }), "btn btn-outline btn-sm", "Más información", `Más información sobre ${s.name}`, false)}
            ${waLink(waMsg("serviceAvailability", { servicio: name }), "btn btn-wa btn-sm", "Disponibilidad", `Consultar disponibilidad de ${s.name}`)}
          </div>
        </div>
      </article>`;
    })
    .join("");
  if (services.some((s) => has(s.price))) $("#price-note").textContent = "Precios sujetos a disponibilidad. Escríbenos para confirmar.";

  /* ---------------- Bienestar ---------------- */
  const FU = K.fuentes || {};
  const artBySlug = (slug) => K.articulos.find((a) => a.slug === slug);
  $("#wb-grid").innerHTML = (K.bienestar || [])
    .map((b, i) => {
      const img = has(b.image) ? `<div class="art-cover"><img src="${esc(b.image)}" alt="" loading="lazy"${b.imagePos ? ` style="object-position:${esc(b.imagePos)}"` : ""}></div>` : artCover(b.icon, b.tone);
      return `<article class="wb-card${i === 0 ? " wb-feature" : ""}">
        ${img}
        <div class="wb-body-card">
          <h3>${esc(b.titulo)}</h3>
          <p>${esc(b.descripcion)}</p>
          <ul class="wb-tags">${b.puntos.slice(0, 3).map((p) => `<li>${esc(p[0])}</li>`).join("")}</ul>
          <button class="btn btn-outline btn-sm" type="button" data-wb="${esc(b.id)}">Leer más ${icon("arrow")}</button>
        </div>
      </article>`;
    })
    .join("");
  const wbDialog = $("#wb-dialog");
  $("#wb-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-wb]");
    if (!btn) return;
    const b = K.bienestar.find((x) => x.id === btn.dataset.wb);
    $(".wb-body", wbDialog).innerHTML = `
      <p class="eyebrow">Mucho más que cuidarlos</p>
      <h2 id="wb-title">${esc(b.titulo)}</h2>
      <p class="section-lead">${esc(b.descripcion)}</p>
      <dl class="wb-points">${b.puntos.map((p) => `<div><dt>${esc(p[0])}</dt><dd>${esc(p[1])}</dd></div>`).join("")}</dl>
      ${b.articulos.length ? `<h3 class="wb-sub">Lee más en El Mundo Canino</h3><ul class="wb-links">${b.articulos
        .map(artBySlug)
        .filter(Boolean)
        .map((a) => `<li><a href="mundo-canino/${esc(a.slug)}/">${icon("book")} ${esc(a.titulo)}</a></li>`)
        .join("")}</ul>` : ""}
      <h3 class="wb-sub">Fuentes</h3>
      <ul class="wb-sources">${b.fuentes.map((k) => FU[k]).filter(Boolean).map((f) => `<li><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.org)} — ${esc(f.titulo)} ${icon("ext")}</a></li>`).join("")}</ul>
      <p class="disclaimer">${icon("alert")}<span>Información orientativa. No reemplaza la valoración de un médico veterinario.</span></p>
      <div class="wb-actions">${waLink(waMsg("wellness", { tema: b.titulo.toLowerCase() }), "btn btn-wa", "Consultar por WhatsApp")}</div>`;
    openDialog(wbDialog);
  });

  /* ---------------- Galería multimedia ---------------- */
  const FILTERS = [
    ["all", "Todo"],
    ["fotos", "Fotografías"],
    ["videos", "Videos"],
    ["servicios", "Servicios"],
    ["productos", "Productos"],
    ["comunidad", "Comunidad canina"],
    ["consejos", "Consejos y bienestar"],
  ].filter(([k]) => k === "all" || ITEMS.some((it) => it.filters.includes(k)));
  const filtersEl = $("#gallery-filters");
  filtersEl.innerHTML = FILTERS.map(([k, l], i) => `<button class="chip" type="button" data-cat="${k}" aria-pressed="${i === 0}">${l}</button>`).join("");
  const grid = $("#gallery-grid");
  const typeLabel = (it) => (it.type === "reel" ? "Reel" : it.type === "carousel" ? `${it.media.length} fotos` : "Foto");
  const typeIcon = (it) => (it.type === "reel" ? "play" : it.type === "carousel" ? "layers" : "ig");
  const tones = ["royal", "navy", "sky", "coral"];

  function thumbHtml(it, i) {
    const m = it.media[0];
    const src = it.available ? (m.type === "video" ? m.thumb || m.poster : m.thumb || m.file) : null;
    return src
      ? `<img src="${esc(src)}" alt="${esc(it.name)}" loading="lazy" decoding="async">`
      : `<span class="g-art tone-${tones[i % tones.length]}"><svg class="g-paw" viewBox="0 0 48 48" aria-hidden="true"><use href="#i-paw"/></svg></span>`;
  }
  function renderGallery(cat) {
    const list = ITEMS.filter((it) => cat === "all" || it.filters.includes(cat));
    grid.innerHTML = list
      .map((it) => `<button type="button" class="g-item${it.type === "reel" ? " is-reel" : ""}" data-id="${esc(it.id)}" aria-label="Abrir: ${esc(it.name)} (${typeLabel(it)})">
          ${thumbHtml(it, ITEMS.indexOf(it))}
          <span class="g-badge">${icon(typeIcon(it))} ${typeLabel(it)}</span>
          ${it.type === "reel" ? `<span class="g-play">${icon("play")}</span>` : ""}
          <span class="g-cap"><strong>${esc(it.name)}</strong><small>${fmtDate(it.date)}</small></span>
        </button>`)
      .join("");
    $$(".g-item", grid).forEach((el, i) => (el.style.transitionDelay = `${(i % 4) * 60}ms`));
    reveal(grid);
  }
  filtersEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    $$("[data-cat]", filtersEl).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    renderGallery(b.dataset.cat);
  });
  renderGallery("all");

  /* Visor: fotos, carruseles y videos (con controles, sin sonido automático) */
  const viewer = $("#media-viewer");
  const stage = $(".mv-media", viewer);
  let cur = null, idx = 0;
  function drawMedia() {
    const m = cur.media[idx];
    const many = cur.available && cur.media.length > 1;
    $$(".lb-nav", viewer).forEach((b) => (b.hidden = !many));
    if (!cur.available) {
      // Inserción oficial de Instagram mientras el archivo original no esté en el sitio
      const embed = `https://www.instagram.com/${cur.type === "reel" ? "reel" : "p"}/${cur.id}/embed/captioned/`;
      stage.innerHTML = `<div class="mv-embed"><iframe src="${embed}" title="Publicación de Instagram: ${esc(cur.name)}" loading="lazy" allowfullscreen scrolling="no"></iframe></div>`;
      return;
    }
    stage.innerHTML =
      m.type === "video"
        ? `<video src="${esc(m.file)}" ${m.poster ? `poster="${esc(m.poster)}"` : ""} controls playsinline preload="metadata"${m.width ? ` width="${m.width}" height="${m.height}"` : ""}></video>`
        : `<img src="${esc(m.file)}" alt="${esc(cur.name)}${many ? ` (${idx + 1} de ${cur.media.length})` : ""}"${m.width ? ` width="${m.width}" height="${m.height}"` : ""}>`;
    if (many) stage.insertAdjacentHTML("beforeend", `<span class="mv-count">${idx + 1} / ${cur.media.length}</span>`);
  }
  function openViewer(id) {
    cur = ITEMS.find((x) => x.id === id);
    if (!cur) return;
    idx = 0;
    drawMedia();
    $(".mv-meta", viewer).textContent = `${typeLabel(cur)} · ${fmtDate(cur.date)}`;
    $("#mv-title").textContent = cur.name;
    $(".mv-text", viewer).textContent = cur.text.replace(/\s*#\S+/g, "").trim();
    $(".mv-actions", viewer).innerHTML = `
      <a class="btn btn-ghost btn-sm" href="${esc(cur.source)}" target="_blank" rel="noopener">${icon("ig")} Ver en Instagram</a>
      ${waLink(waMsg("media", { tema: cur.name }), "btn btn-wa btn-sm", "Consultar por WhatsApp")}`;
    openDialog(viewer);
  }
  $(".lb-prev", viewer).addEventListener("click", () => { idx = (idx - 1 + cur.media.length) % cur.media.length; drawMedia(); });
  $(".lb-next", viewer).addEventListener("click", () => { idx = (idx + 1) % cur.media.length; drawMedia(); });
  document.addEventListener("keydown", (e) => {
    if (viewer.hidden || !cur?.available || cur.media.length < 2) return;
    if (e.key === "ArrowLeft") $(".lb-prev", viewer).click();
    if (e.key === "ArrowRight") $(".lb-next", viewer).click();
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-id]");
    if (b) openViewer(b.dataset.id);
  });

  /* ---------------- El Mundo Canino ---------------- */
  $("#art-grid").innerHTML = (K.articulos || [])
    .slice(0, 6)
    .map((a) => `<article class="art-card">
        <a href="mundo-canino/${esc(a.slug)}/" class="art-card-link">
          ${a.cover?.image ? `<div class="art-cover"><img src="${esc(a.cover.image)}" alt="" loading="lazy"${a.cover.pos ? ` style="object-position:${esc(a.cover.pos)}"` : ""}></div>` : artCover(a.cover?.icon, a.cover?.tone)}
          <div class="art-card-body">
            <span class="art-cat">${esc(a.categoria)} · ${a.lectura} min</span>
            <h3>${esc(a.titulo)}</h3>
            <p>${esc(a.resumen)}</p>
            <span class="art-more">Leer artículo ${icon("arrow")}</span>
          </div>
        </a>
      </article>`)
    .join("");

  /* ---------------- Comunidad ---------------- */
  const stories = ITEMS.filter((it) => it.filters.includes("comunidad"));
  $("#stories").innerHTML = stories
    .map((it, i) => `<article class="story">
        <button type="button" class="story-media" data-id="${esc(it.id)}" aria-label="Ver: ${esc(it.name)}">
          ${thumbHtml(it, i + 1)}
          ${it.type === "reel" ? `<span class="g-play">${icon("play")}</span>` : ""}
        </button>
        <div class="story-body">
          <span class="art-cat">${fmtDate(it.date)}</span>
          <h3>${esc(it.name)}</h3>
          <p>${esc(it.text.replace(/\s*#\S+/g, "").trim())}</p>
          <a class="story-link" href="${esc(it.source)}" target="_blank" rel="noopener">${icon("ig")} Ver publicación original</a>
        </div>
      </article>`)
    .join("");
  if (!stories.length) $("#comunidad").hidden = true;

  /* ---------------- Instagram ---------------- */
  $("#insta-bio").innerHTML = (K.media.brand?.bio || []).map((l) => `<li>${esc(l)}</li>`).join("");
  const feed = [...ITEMS].sort((a, b) => (b.date || "").localeCompare(a.date || "")).slice(0, 9);
  $("#insta-feed").innerHTML = feed
    .map((it, i) => `<a class="insta-tile" href="${esc(it.source)}" target="_blank" rel="noopener" aria-label="${esc(it.name)}: ver en Instagram">
        ${thumbHtml(it, i)}
        <span class="insta-type">${icon(typeIcon(it))}</span>
        <span class="insta-cap">${esc(it.name)}</span>
      </a>`)
    .join("");
  $("#insta-note").textContent = `Selección de publicaciones del perfil, actualizada el ${fmtDate(K.media._info?.recopilado || K.generado)}. Para ver lo más reciente, visita Instagram.`;

  /* ---------------- Fuentes ---------------- */
  const ORG_INFO = {
    ASPCA: "Seguridad, alimentación, aseo y cuidado general de perros.",
    AVMA: "Chequeos preventivos, vacunas, calor y esterilización.",
    RSPCA: "Comportamiento, lenguaje corporal y entorno del perro.",
    "Merck Veterinary Manual": "Referencia veterinaria: cuidado de rutina, cachorros y señales de dolor.",
    WSAVA: "Guías globales de nutrición, vacunación y manejo del dolor.",
    WOAH: "Bienestar animal y tenencia responsable de perros.",
    ICA: "Requisitos sanitarios para viajar con perros desde Colombia.",
    "Congreso de Colombia (Función Pública)": "Ley 1774 de 2016: los animales como seres sintientes.",
  };
  const byOrg = {};
  Object.values(FU).forEach((f) => (byOrg[f.org] = byOrg[f.org] || []).push(f));
  $("#org-grid").innerHTML = Object.entries(byOrg)
    .map(([org, list]) => `<article class="org-card">
        <h3>${esc(org)}</h3>
        <p>${esc(ORG_INFO[org] || "")}</p>
        <ul>${list.map((f) => `<li><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.titulo)} ${icon("ext")}</a></li>`).join("")}</ul>
      </article>`)
    .join("");

  /* ---------------- Testimonios ---------------- */
  const testis = (C.testimonials || []).filter((t) => has(t.text) && has(t.name));
  const stars = (n) =>
    `<div class="stars" role="img" aria-label="${n} de 5 estrellas">${[1, 2, 3, 4, 5].map((i) => icon("star", `ico${i > n ? " off" : ""}`)).join("")}</div>`;
  $("#testi-grid").innerHTML = testis.length
    ? testis
        .map(
          (t) => `<figure class="testi-card" style="margin:0">
            ${stars(Math.max(0, Math.min(5, Number(t.rating) || 5)))}
            <blockquote>“${esc(t.text)}”</blockquote>
            <figcaption class="testi-who">
              <span class="avatar">${has(t.image) ? `<img src="${esc(t.image)}" alt="" loading="lazy">` : esc(t.name[0])}</span>
              <span><strong>${esc(t.name)}</strong>${has(t.pet) || has(t.source) ? `<small>${[t.pet && `Familia de ${esc(t.pet)}`, t.source && esc(t.source)].filter(Boolean).join(" · ")}</small>` : ""}</span>
            </figcaption>
          </figure>`
        )
        .join("")
    : `<div class="testi-empty">
        <span class="t-ico" aria-hidden="true">${icon("heart")}</span>
        <div><h3>Muy pronto, las historias de nuestras familias</h3><p>¿Tu perro ya vivió la experiencia MECO? Nos encantaría conocer tu opinión.</p></div>
        <a class="btn btn-ghost" href="${igUrl || "#contacto"}" target="_blank" rel="noopener">${icon("ig")} Cuéntanos en Instagram</a>
      </div>`;

  /* ---------------- Contacto ---------------- */
  const ct = C.contact || {};
  const addr = ct.address || {};
  const addrText = [addr.street, addr.neighborhood, addr.city].filter(has).join(", ");
  const rows = [
    waNumber && { ic: "wa", label: "WhatsApp", html: `<a href="${waUrl(waMsg("general"))}" target="_blank" rel="noopener">${esc(ct.phoneDisplay || "+" + waNumber)}</a>` },
    has(ct.phone) && { ic: "phone", label: "Teléfono", html: `<a href="tel:${esc(ct.phone)}">${esc(ct.phoneDisplay || ct.phone)}</a>` },
    igUrl && { ic: "ig", label: "Instagram", html: `<a href="${igUrl}" target="_blank" rel="noopener">@${esc(ct.instagram.replace(/^@/, ""))}</a>` },
    has(ct.email) && { ic: "mail", label: "Correo", html: `<a href="mailto:${esc(ct.email)}">${esc(ct.email)}</a>` },
    has(addrText) && {
      ic: "pin",
      label: has(addr.street) ? "Dirección" : "Ubicación",
      html: has(ct.mapsLink) ? `<a href="${esc(ct.mapsLink)}" target="_blank" rel="noopener">${esc(addrText)}</a>` : `<span class="v">${esc(addrText)}</span>`,
    },
  ].filter(Boolean);
  $("#contact-list").innerHTML = rows.map((r) => `<li><span class="c-ico">${icon(r.ic)}</span><div><small>${r.label}</small>${r.html}</div></li>`).join("");
  const hours = (ct.hours || []).filter((h) => has(h.days));
  $("#hours").innerHTML = `<h3>${icon("clock")} Horarios de atención</h3>${
    hours.length
      ? `<dl>${hours.map((h) => `<dt>${esc(h.days)}</dt><dd>${esc(h.hours)}</dd>`).join("")}</dl>`
      : `<p>Escríbenos por WhatsApp para confirmar horarios de ingreso y recogida.</p>`
  }${has(ct.hoursNote) ? `<p>${esc(ct.hoursNote)}</p>` : ""}`;

  // Mapa: pin exacto (geo) y enlaces a Google Maps. El iframe se carga al acercarse.
  const geo = ct.geo && ct.geo.lat && ct.geo.lng ? `${ct.geo.lat},${ct.geo.lng}` : null;
  const mapQ = geo || ct.mapsQuery;
  const mapWrap = $("#map-wrap");
  if (has(mapQ)) {
    const openUrl = has(ct.mapsLink) ? ct.mapsLink : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQ)}`;
    const dirUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQ)}`;
    mapWrap.innerHTML = `
      <div class="map-frame" id="map-frame">
        <a class="map-fallback" href="${esc(openUrl)}" target="_blank" rel="noopener" aria-label="Abrir la ubicación en Google Maps">
          <span class="map-fallback-pin">${icon("pin")}</span>
          <strong>Ver la ubicación en Google Maps</strong>
          <span>${esc(addrText)}</span>
        </a>
      </div>
      <div class="container map-overlay">
        <div class="map-card">
          <p class="eyebrow">Ubicación</p>
          <h2 id="map-title">Encuéntranos en <em>La Reforma</em></h2>
          <p class="map-addr">${icon("pin")} <span>${esc(addrText)}</span></p>
          <div class="map-actions">
            <a class="btn btn-primary" href="${esc(openUrl)}" target="_blank" rel="noopener">${icon("ext")} Abrir en Google Maps</a>
            <a class="btn btn-ghost" href="${esc(dirUrl)}" target="_blank" rel="noopener">Cómo llegar</a>
          </div>
        </div>
      </div>`;
    const loadMap = () => {
      $("#map-frame").insertAdjacentHTML("beforeend", `<iframe title="Mapa: ubicación de MECO Mundo Canino" src="https://www.google.com/maps?q=${encodeURIComponent(
        mapQ
      )}&z=17&hl=es&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`);
    };
    if ("IntersectionObserver" in window) {
      const mo = new IntersectionObserver((en) => {
        if (en.some((e) => e.isIntersecting)) { mo.disconnect(); loadMap(); }
      }, { rootMargin: "800px" });
      mo.observe(mapWrap);
    } else loadMap();
  } else mapWrap.hidden = true;

  /* ---------------- Formulario ---------------- */
  const form = $("#contact-form");
  const sel = $("#f-type");
  (C.form?.inquiryTypes || []).forEach((t) => sel.insertAdjacentHTML("beforeend", `<option>${esc(t)}</option>`));
  const endpoint = C.form?.endpoint;
  const submitBtn = $("#f-submit");
  const statusEl = $("#form-status");
  $(".btn-label", submitBtn).textContent = has(endpoint) ? "Enviar solicitud" : waNumber ? "Enviar por WhatsApp" : "Enviar solicitud";
  $("#form-hint").textContent = has(endpoint)
    ? "Te responderemos lo antes posible."
    : waNumber
    ? "Se abrirá WhatsApp con tu mensaje listo; solo tienes que presionar enviar."
    : "";

  const rules = {
    name: (v) => (v.trim().length >= 2 ? "" : "Escribe tu nombre."),
    phone: (v) => {
      const dd = v.replace(/\D/g, "");
      return dd.length >= 7 && dd.length <= 15 ? "" : "Escribe un teléfono válido (7 a 15 dígitos).";
    },
    pet: (v) => (v.trim().length >= 1 ? "" : "¿Cómo se llama tu mascota?"),
    type: (v) => (v ? "" : "Selecciona el tipo de consulta."),
    message: (v) => (v.trim().length >= 10 ? "" : "Cuéntanos un poco más (mínimo 10 caracteres)."),
  };
  const errIds = { name: "e-name", phone: "e-phone", pet: "e-pet", type: "e-type", message: "e-msg" };
  function validateField(el) {
    const fn = rules[el.name];
    if (!fn) return true;
    const msg = fn(el.value);
    el.closest(".field").classList.toggle("has-error", !!msg);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    el.setAttribute("aria-describedby", errIds[el.name]);
    $("#" + errIds[el.name]).textContent = msg;
    return !msg;
  }
  form.addEventListener("blur", (e) => { if (e.target.name in rules) validateField(e.target); }, true);
  form.addEventListener("input", (e) => { if (e.target.closest(".field")?.classList.contains("has-error")) validateField(e.target); });
  function setStatus(type, html) {
    statusEl.className = `form-status field-full ${type}`;
    statusEl.innerHTML = html;
    statusEl.hidden = false;
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusEl.hidden = true;
    const fields = Object.keys(rules).map((n) => form.elements[n]);
    if (!fields.map(validateField).every(Boolean)) {
      fields.find((f) => f.getAttribute("aria-invalid") === "true")?.focus();
      return;
    }
    if (form.elements.website.value) return;
    const dd = Object.fromEntries(new FormData(form));
    delete dd.website;
    const text =
      `Hola, MECO Mundo Canino. Les escribo desde la página web.\n\n` +
      `• Nombre: ${dd.name.trim()}\n• Teléfono: ${dd.phone.trim()}\n• Mascota: ${dd.pet.trim()}\n• Consulta: ${dd.type}\n\n${dd.message.trim()}`;
    if (has(endpoint)) {
      submitBtn.classList.add("is-loading");
      submitBtn.disabled = true;
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...dd, _subject: `Nueva solicitud web: ${dd.type}` }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("ok", "¡Gracias! Recibimos tu solicitud y te contactaremos pronto. 🐾");
        form.reset();
      } catch (err) {
        const url = waUrl(text);
        setStatus("err", `No pudimos enviar tu solicitud en este momento.${url ? ` <a href="${url}" target="_blank" rel="noopener">Envíala por WhatsApp</a>.` : " Inténtalo de nuevo en unos minutos."}`);
      } finally {
        submitBtn.classList.remove("is-loading");
        submitBtn.disabled = false;
      }
      return;
    }
    const url = waUrl(text);
    if (!url) {
      setStatus("err", "El formulario aún no tiene un canal de envío configurado. Escríbenos por Instagram mientras tanto.");
      return;
    }
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    setStatus(
      "ok",
      `${win ? "Abrimos WhatsApp con tu mensaje listo." : "Tu mensaje está listo."} Si no se abrió, <a href="${url}" target="_blank" rel="noopener">toca aquí para enviarlo por WhatsApp</a>. Tu solicitud se envía cuando presionas «Enviar» en WhatsApp.`
    );
  });

  /* ---------------- Navegación activa ---------------- */
  const links = $$('.main-nav ul a[href^="#"]');
  const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }
  reveal();

  /* ---------------- SEO ---------------- */
  const siteUrl = (C.site?.url || "").replace(/\/$/, "");
  if (siteUrl) document.head.insertAdjacentHTML("beforeend", `<link rel="canonical" href="${esc(siteUrl)}/"><meta property="og:url" content="${esc(siteUrl)}/">`);
  const ogImg = has(C.site?.ogImage) ? C.site.ogImage : heroImg;
  if (ogImg && siteUrl) {
    const img = /^https?:/.test(ogImg) ? ogImg : `${siteUrl}/${ogImg}`;
    document.head.insertAdjacentHTML("beforeend", `<meta property="og:image" content="${esc(img)}"><meta name="twitter:image" content="${esc(img)}">`);
  }
  const ld = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: C.brand?.name,
    description: document.querySelector('meta[name="description"]').content,
    areaServed: { "@type": "City", name: addr.city || "Cali" },
    address: { "@type": "PostalAddress", ...(has(addr.street) && { streetAddress: addr.street }), addressLocality: addr.city, addressRegion: addr.region, addressCountry: addr.country },
    ...(ct.geo?.lat && { geo: { "@type": "GeoCoordinates", latitude: ct.geo.lat, longitude: ct.geo.lng } }),
    ...(has(ct.mapsLink) && { hasMap: ct.mapsLink }),
    ...(has(ct.phone) && { telephone: ct.phone }),
    ...(has(ct.email) && { email: ct.email }),
    ...(siteUrl && { url: siteUrl + "/" }),
    ...(igUrl && { sameAs: [igUrl] }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios",
      itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.description } })),
    },
  };
  const ldEl = document.createElement("script");
  ldEl.type = "application/ld+json";
  ldEl.textContent = JSON.stringify(ld);
  document.head.appendChild(ldEl);

  /* ---------------- Google Analytics (solo con ID real) ---------------- */
  const ga = C.analytics?.gaMeasurementId;
  if (has(ga) && /^G-[A-Z0-9]+$/i.test(ga)) {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", ga);
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href*="wa.me"]');
      if (a) window.gtag("event", "whatsapp_click", { location: a.dataset.wa || "contextual" });
    });
  }
})();
