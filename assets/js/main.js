/* ==========================================================
   MECO Mundo Canino — Lógica del sitio
   Todo el contenido comercial se lee de window.MECO_CONFIG
   (assets/js/config.js). No edites este archivo para cambiar
   textos, precios o fotos.
   ========================================================== */
(function () {
  "use strict";

  const C = window.MECO_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const has = (v) => v !== null && v !== undefined && String(v).trim() !== "";
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), C);
  const icon = (id, cls = "ico") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.documentElement.classList.add("js");

  /* ---------------- WhatsApp ---------------- */
  const waNumber = String(get("contact.whatsapp") || "").replace(/\D/g, "");
  function waUrl(text) {
    if (!waNumber) return null;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(text || C.whatsappMessages?.general || "")}`;
  }
  function waMsg(key, vars = {}) {
    const tpl = (C.whatsappMessages && C.whatsappMessages[key]) || C.whatsappMessages?.general || "Hola";
    return tpl.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
  }
  function bindWa(el, key, vars) {
    const url = waUrl(waMsg(key, vars));
    if (url) {
      el.href = url;
      el.target = "_blank";
      el.rel = "noopener";
    } else {
      // Sin número configurado: el botón lleva al formulario de contacto.
      el.href = "#contacto";
      el.removeAttribute("target");
    }
  }

  /* ---------------- Textos simples ---------------- */
  $$("[data-text]").forEach((el) => {
    const v = get(el.dataset.text);
    if (has(v)) el.textContent = v;
  });

  // Resalta "mejor amigo" en el título del hero
  const heroTitle = $(".hero-title");
  if (heroTitle && /mejor amigo/i.test(heroTitle.textContent)) {
    heroTitle.innerHTML = esc(heroTitle.textContent).replace(/(mejor amigo)/i, '<span class="hl">$1</span>');
  }

  /* ---------------- Logo ---------------- */
  if (has(C.brand?.logo)) {
    $$("[data-logo]").forEach((a) => {
      a.innerHTML = `<img class="brand-logo" src="${esc(C.brand.logo)}" alt="${esc(C.brand.name)}" width="160" height="48">`;
    });
  }

  /* ---------------- Hero ---------------- */
  if (has(C.hero?.image)) {
    const frame = $(".hero-frame");
    frame.innerHTML = `<img src="${esc(C.hero.image)}" alt="${esc(C.hero.imageAlt || C.brand?.name)}" fetchpriority="high" decoding="async">`;
  }

  /* ---------------- Promociones ---------------- */
  const today = new Date().toISOString().slice(0, 10);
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
  const media = $("#about-media");
  const aboutImgs = (about.images || []).filter((i) => has(i.src || i));
  media.innerHTML =
    aboutImgs
      .slice(0, 3)
      .map((i) => `<img src="${esc(i.src || i)}" alt="${esc(i.alt || "Instalaciones de MECO Mundo Canino")}" loading="lazy" decoding="async">`)
      .join("") +
    `<div class="about-quote">
      ${icon("paw", "")}
      <blockquote>“Porque educar a tu perro no se trata solamente de conseguir un «sentado» o un «quieto», se trata de darle herramientas para desenvolverse mejor en el mundo.”</blockquote>
      <cite>MECO · Mundo Canino</cite>
    </div>`;

  $("#differentiators").innerHTML = (about.differentiators || []).map((d) => `<li>${icon("check")}<span>${esc(d)}</span></li>`).join("");
  $("#values").innerHTML = (about.values || [])
    .map(
      (v, i) => `<article class="value-card"><span class="num">0${i + 1}</span><h3>${esc(v.name)}</h3><p>${esc(v.text)}</p></article>`
    )
    .join("");
  $("#facilities").innerHTML = (C.facilities || [])
    .map(
      (f) => `<div class="facility"><span class="f-ico">${icon(f.icon)}</span><div><strong>${esc(f.name)}</strong><span>${esc(f.text)}</span></div></div>`
    )
    .join("");

  const team = (C.team || []).filter((t) => has(t.name));
  if (!team.length) $("#team-wrap").hidden = true;
  $("#team").innerHTML = team
    .map((t) => {
      const initials = t.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
      const url = waUrl(waMsg("team", { persona: t.name.split(" ")[0] }));
      return `<article class="team-card">
        <div class="avatar">${has(t.image) ? `<img src="${esc(t.image)}" alt="${esc(t.name)}" loading="lazy">` : esc(initials)}</div>
        <div>
          <h4>${esc(t.name)}</h4><span class="role">${esc(t.role)}</span>
          <p>${esc(t.bio)}</p>
          ${url ? `<a href="${url}" target="_blank" rel="noopener">${icon("wa")} Hablar con ${esc(t.name.split(" ")[0])}</a>` : ""}
        </div>
      </article>`;
    })
    .join("");

  /* ---------------- Servicios ---------------- */
  const services = C.services || [];
  $("#services-grid").innerHTML = services
    .map((s) => {
      const media = has(s.image)
        ? `<img src="${esc(s.image)}" alt="${esc(s.name)} en MECO Mundo Canino" loading="lazy" decoding="async">`
        : `<span class="s-ico">${icon(s.icon || "paw")}</span>`;
      const price = has(s.price)
        ? `<p class="service-price">${esc(s.price)}${has(s.priceNote) ? ` <small>${esc(s.priceNote)}</small>` : ""}</p>`
        : `<p class="service-price is-pending">Precio a consultar</p>`;
      const info = waUrl(waMsg("serviceInfo", { servicio: s.name.toLowerCase() }));
      const avail = waUrl(waMsg("serviceAvailability", { servicio: s.name.toLowerCase() }));
      const target = (u) => (u ? `href="${u}" target="_blank" rel="noopener"` : `href="#contacto" data-prefill="${esc(s.name)}"`);
      return `<article class="service-card" id="servicio-${esc(s.id)}">
        <div class="service-media">${s.featured ? '<span class="service-badge">Destacado</span>' : ""}${media}</div>
        <div class="service-body">
          <h3>${esc(s.name)}</h3>
          <p class="service-summary">${esc(s.summary)}</p>
          <p class="desc">${esc(s.description)}</p>
          <ul class="service-features">${(s.features || []).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
          ${price}
          <div class="service-actions">
            <a class="btn btn-outline btn-sm" ${target(info)} aria-label="Consultar por ${esc(s.name)}">Consultar</a>
            <a class="btn btn-wa btn-sm" ${target(avail)} aria-label="Ver disponibilidad de ${esc(s.name)}">${icon("wa")} Disponibilidad</a>
          </div>
        </div>
      </article>`;
    })
    .join("");
  if (services.some((s) => has(s.price))) $("#price-note").textContent = "Precios sujetos a disponibilidad. Escríbenos para confirmar.";

  /* ---------------- Galería ---------------- */
  const gallery = C.gallery || [];
  const catNames = { mascotas: "Mascotas", trabajos: "Trabajos", instalaciones: "Instalaciones", productos: "Productos" };
  const cats = [...new Set(gallery.map((g) => g.category).filter(Boolean))];
  const filters = $("#gallery-filters");
  if (cats.length > 1) {
    filters.innerHTML =
      `<button class="chip" type="button" data-cat="all" aria-pressed="true">Todo</button>` +
      cats.map((c) => `<button class="chip" type="button" data-cat="${esc(c)}" aria-pressed="false">${esc(catNames[c] || c)}</button>`).join("");
  } else filters.hidden = true;

  const grid = $("#gallery-grid");
  function renderGallery(cat) {
    const items = gallery.map((g, i) => ({ ...g, i })).filter((g) => cat === "all" || g.category === cat);
    grid.innerHTML = items
      .map((g) => {
        const local = has(g.src);
        const thumb = g.type === "video" ? g.poster : g.src;
        const visual = has(thumb)
          ? `<img src="${esc(thumb)}" alt="${esc(g.caption || "Galería MECO")}" loading="lazy" decoding="async">`
          : `<svg class="g-paw" viewBox="0 0 48 48" aria-hidden="true"><use href="#i-paw"/></svg>`;
        const play = g.type === "video" ? `<span class="g-play">${icon("play")}</span>` : "";
        const sub = local ? (g.type === "video" ? "Ver video" : "Ampliar") : `${icon("ig")} Ver en Instagram`;
        const inner = `${visual}${play}<span class="g-cap"><strong>${esc(g.caption)}</strong><small>${sub}</small></span>`;
        if (local) return `<button type="button" class="g-item" data-index="${g.i}" aria-label="Abrir: ${esc(g.caption)}">${inner}</button>`;
        if (has(g.instagram)) return `<a class="g-item" href="${esc(g.instagram)}" target="_blank" rel="noopener" aria-label="${esc(g.caption)} (abre Instagram)">${inner}</a>`;
        return "";
      })
      .join("");
    observeGallery();
  }
  filters.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    $$("[data-cat]", filters).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    renderGallery(b.dataset.cat);
  });

  // Lightbox (solo para fotos/videos subidos al sitio)
  const lb = $("#lightbox");
  const lbMedia = $(".lb-media", lb);
  const lbCap = $("figcaption", lb);
  const localItems = () => gallery.map((g, i) => ({ ...g, i })).filter((g) => has(g.src));
  let lbIndex = 0;
  let lastFocus = null;
  function showLb(idx) {
    const list = localItems();
    if (!list.length) return;
    lbIndex = (idx + list.length) % list.length;
    const g = list[lbIndex];
    lbMedia.innerHTML =
      g.type === "video"
        ? `<video src="${esc(g.src)}" ${has(g.poster) ? `poster="${esc(g.poster)}"` : ""} controls playsinline autoplay></video>`
        : `<img src="${esc(g.src)}" alt="${esc(g.caption || "")}">`;
    lbCap.textContent = g.caption || "";
    $$(".lb-nav", lb).forEach((b) => (b.hidden = list.length < 2));
  }
  function openLb(galleryIndex) {
    lastFocus = document.activeElement;
    const pos = localItems().findIndex((g) => g.i === galleryIndex);
    showLb(Math.max(0, pos));
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $(".lb-close", lb).focus();
  }
  function closeLb() {
    lb.hidden = true;
    lbMedia.innerHTML = "";
    document.body.style.overflow = "";
    lastFocus && lastFocus.focus();
  }
  grid.addEventListener("click", (e) => {
    const b = e.target.closest("button.g-item");
    if (b) openLb(Number(b.dataset.index));
  });
  $(".lb-close", lb).addEventListener("click", closeLb);
  $(".lb-prev", lb).addEventListener("click", () => showLb(lbIndex - 1));
  $(".lb-next", lb).addEventListener("click", () => showLb(lbIndex + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showLb(lbIndex - 1);
    if (e.key === "ArrowRight") showLb(lbIndex + 1);
    if (e.key === "Tab") {
      const f = $$("button:not([hidden]), video", lb);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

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
        <span class="t-ico" aria-hidden="true">💬</span>
        <div><h3>Muy pronto, las historias de nuestras familias</h3><p>¿Tu perro ya vivió la experiencia MECO? Nos encantaría conocer tu opinión.</p></div>
        <a class="btn btn-ghost" data-instagram href="#" target="_blank" rel="noopener">${icon("ig")} Cuéntanos en Instagram</a>
      </div>`;

  /* ---------------- Contacto ---------------- */
  const ct = C.contact || {};
  const igUrl = has(ct.instagram) ? `https://www.instagram.com/${ct.instagram.replace(/^@/, "")}/` : null;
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
      html: has(ct.mapsLink)
        ? `<a href="${esc(ct.mapsLink)}" target="_blank" rel="noopener">${esc(addrText)}</a>`
        : `<span class="v">${esc(addrText)}</span>`,
    },
  ].filter(Boolean);
  $("#contact-list").innerHTML = rows
    .map((r) => `<li><span class="c-ico">${icon(r.ic)}</span><div><small>${r.label}</small>${r.html}</div></li>`)
    .join("");

  const hours = (ct.hours || []).filter((h) => has(h.days));
  $("#hours").innerHTML = `<h3>${icon("clock")} Horarios de atención</h3>${
    hours.length
      ? `<dl>${hours.map((h) => `<dt>${esc(h.days)}</dt><dd>${esc(h.hours)}</dd>`).join("")}</dl>`
      : `<p>Escríbenos por WhatsApp para confirmar horarios de ingreso y recogida.</p>`
  }${has(ct.hoursNote) ? `<p>${esc(ct.hoursNote)}</p>` : ""}`;

  // Mapa: se carga al hacer clic (no afecta la carga inicial)
  const mapBtn = $("#map-load");
  if (has(ct.mapsQuery)) {
    $("span", mapBtn).insertAdjacentHTML("afterend", `<small>${esc(addrText || ct.mapsQuery)}</small>`);
    mapBtn.addEventListener("click", () => {
      $("#map-wrap").innerHTML = `<iframe title="Mapa de ubicación de MECO Mundo Canino" src="https://www.google.com/maps?q=${encodeURIComponent(
        ct.mapsQuery
      )}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
    });
  } else $("#map-wrap").hidden = true;

  /* ---------------- Enlaces globales ---------------- */
  $$("[data-wa]").forEach((el) => bindWa(el, el.dataset.wa));
  $$("[data-instagram]").forEach((el) => {
    if (igUrl) el.href = igUrl;
    else el.hidden = true;
  });
  $("#year").textContent = new Date().getFullYear();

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

  // Prefill desde botones de servicio sin WhatsApp
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-prefill]");
    if (!a) return;
    const opt = [...sel.options].find((o) => o.text === a.dataset.prefill);
    if (opt) sel.value = opt.value;
  });

  const rules = {
    name: (v) => (v.trim().length >= 2 ? "" : "Escribe tu nombre."),
    phone: (v) => {
      const d = v.replace(/\D/g, "");
      return d.length >= 7 && d.length <= 15 ? "" : "Escribe un teléfono válido (7 a 15 dígitos).";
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
    const field = el.closest(".field");
    field.classList.toggle("has-error", !!msg);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    el.setAttribute("aria-describedby", errIds[el.name]);
    $("#" + errIds[el.name]).textContent = msg;
    return !msg;
  }
  form.addEventListener("blur", (e) => { if (e.target.name in rules) validateField(e.target); }, true);
  form.addEventListener("input", (e) => {
    if (e.target.closest(".field")?.classList.contains("has-error")) validateField(e.target);
  });

  function setStatus(type, html) {
    statusEl.className = `form-status field-full ${type}`;
    statusEl.innerHTML = html;
    statusEl.hidden = false;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusEl.hidden = true;
    const fields = Object.keys(rules).map((n) => form.elements[n]);
    const ok = fields.map(validateField).every(Boolean);
    if (!ok) {
      fields.find((f) => f.getAttribute("aria-invalid") === "true")?.focus();
      return;
    }
    if (form.elements.website.value) return; // spam

    const d = Object.fromEntries(new FormData(form));
    delete d.website;
    const text =
      `Hola, MECO Mundo Canino. Les escribo desde la página web.\n\n` +
      `• Nombre: ${d.name.trim()}\n• Teléfono: ${d.phone.trim()}\n• Mascota: ${d.pet.trim()}\n• Consulta: ${d.type}\n\n${d.message.trim()}`;

    if (has(endpoint)) {
      submitBtn.classList.add("is-loading");
      submitBtn.disabled = true;
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...d, _subject: `Nueva solicitud web: ${d.type}` }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("ok", "¡Gracias! Recibimos tu solicitud y te contactaremos pronto. 🐾");
        form.reset();
      } catch (err) {
        const url = waUrl(text);
        setStatus(
          "err",
          `No pudimos enviar tu solicitud en este momento.${url ? ` <a href="${url}" target="_blank" rel="noopener">Envíala por WhatsApp</a>.` : " Inténtalo de nuevo en unos minutos."}`
        );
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

  /* ---------------- Header y menú ---------------- */
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = $(".nav-toggle");
  const nav = $("#main-nav");
  const mq = window.matchMedia("(max-width: 960px)");
  function setMenu(open) {
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (open) $("a", nav).focus();
  }
  toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("nav-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a") && mq.matches) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("nav-open")) { setMenu(false); toggle.focus(); }
  });
  mq.addEventListener?.("change", () => setMenu(false));

  // Enlace activo según la sección visible
  const links = $$('.main-nav ul a[href^="#"]');
  const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------------- Animaciones al hacer scroll ---------------- */
  let io = null;
  if (!reduceMotion && "IntersectionObserver" in window) {
    io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    $$(".reveal, .reveal-group").forEach((el) => io.observe(el));
  } else {
    $$(".reveal, .reveal-group").forEach((el) => el.classList.add("is-in"));
  }
  function observeGallery() {
    $$(".g-item", grid).forEach((el, i) => {
      if (io) { el.style.transitionDelay = `${(i % 4) * 60}ms`; io.observe(el); }
      else el.classList.add("is-in");
    });
  }
  renderGallery("all");

  /* ---------------- SEO: datos estructurados y Open Graph ---------------- */
  const siteUrl = (C.site?.url || "").replace(/\/$/, "");
  if (siteUrl) {
    document.head.insertAdjacentHTML("beforeend", `<link rel="canonical" href="${esc(siteUrl)}/"><meta property="og:url" content="${esc(siteUrl)}/">`);
  }
  if (has(C.site?.ogImage)) {
    const img = /^https?:/.test(C.site.ogImage) ? C.site.ogImage : `${siteUrl}/${C.site.ogImage}`;
    document.head.insertAdjacentHTML("beforeend", `<meta property="og:image" content="${esc(img)}"><meta name="twitter:image" content="${esc(img)}">`);
  }
  const ld = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: C.brand?.name,
    description: document.querySelector('meta[name="description"]').content,
    areaServed: { "@type": "City", name: addr.city || "Cali" },
    address: {
      "@type": "PostalAddress",
      ...(has(addr.street) && { streetAddress: addr.street }),
      addressLocality: addr.city,
      addressRegion: addr.region,
      addressCountry: addr.country,
    },
    ...(has(ct.phone) && { telephone: ct.phone }),
    ...(has(ct.email) && { email: ct.email }),
    ...(siteUrl && { url: siteUrl + "/" }),
    ...(has(C.site?.ogImage) && { image: /^https?:/.test(C.site.ogImage) ? C.site.ogImage : `${siteUrl}/${C.site.ogImage}` }),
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

  /* ---------------- Google Analytics (solo si hay ID real) ---------------- */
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
    // Mide los clics de WhatsApp como conversión
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href*="wa.me"]');
      if (a) window.gtag("event", "whatsapp_click", { location: a.dataset.wa || "service" });
    });
  }
})();
