/* ==========================================================
   MECO Mundo Canino — Funciones comunes a todas las páginas
   (iconos, WhatsApp, menú, animaciones de scroll)
   ========================================================== */
(function () {
  "use strict";
  const C = window.MECO_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const has = (v) => v !== null && v !== undefined && String(v).trim() !== "";
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (id, cls = "ico") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.documentElement.classList.add("js");

  /* ---------- Sprite de iconos (compartido) ---------- */
  const S = (p) => `<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="${p}"/>`;
  const SPRITE = {
    paw: ['0 0 48 48', '<g fill="currentColor"><ellipse cx="24" cy="32" rx="10" ry="8.5"/><ellipse cx="11" cy="21" rx="4.2" ry="5.4" transform="rotate(-18 11 21)"/><ellipse cx="37" cy="21" rx="4.2" ry="5.4" transform="rotate(18 37 21)"/><ellipse cx="18.5" cy="12.5" rx="4.2" ry="5.6" transform="rotate(-6 18.5 12.5)"/><ellipse cx="29.5" cy="12.5" rx="4.2" ry="5.6" transform="rotate(6 29.5 12.5)"/></g>'],
    wa: ['0 0 24 24', '<path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z"/>'],
    ig: ['0 0 24 24', S("M7.5 2.75h9a4.75 4.75 0 0 1 4.75 4.75v9a4.75 4.75 0 0 1-4.75 4.75h-9A4.75 4.75 0 0 1 2.75 16.5v-9A4.75 4.75 0 0 1 7.5 2.75Z") + '<circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.15" fill="currentColor"/>'],
    arrow: ['0 0 24 24', S("M5 12h14m-6-6 6 6-6 6")],
    back: ['0 0 24 24', S("M19 12H5m6 6-6-6 6-6")],
    ext: ['0 0 24 24', S("M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5")],
    pin: ['0 0 24 24', S("M12 21s-7-6.1-7-11.5a7 7 0 1 1 14 0C19 14.9 12 21 12 21Z") + '<circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/>'],
    phone: ['0 0 24 24', S("M5 3.5h3.2l1.6 4-2 1.3a11 11 0 0 0 5.4 5.4l1.3-2 4 1.6V17a3 3 0 0 1-3 3A15.5 15.5 0 0 1 2 6.5a3 3 0 0 1 3-3Z")],
    mail: ['0 0 24 24', '<rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/>' + S("m4 7 8 6 8-6")],
    clock: ['0 0 24 24', '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/>' + S("M12 7.5V12l3 2")],
    play: ['0 0 24 24', '<path fill="currentColor" d="M8 5.5v13l10.5-6.5z"/>'],
    star: ['0 0 24 24', '<path fill="currentColor" d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'],
    check: ['0 0 24 24', '<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.2 4L19 7"/>'],
    alert: ['0 0 24 24', S("M12 3.5 2.5 20h19L12 3.5ZM12 10v4.5M12 17.2v.3")],
    book: ['0 0 24 24', S("M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15ZM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5")],
    layers: ['0 0 24 24', S("m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5")],
    search: ['0 0 24 24', '<circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/>' + S("m16 16 4.5 4.5")],
    close: ['0 0 24 24', S("M6 6l12 12M18 6 6 18")],
    hotel: ['0 0 24 24', S("M3.5 11 12 4l8.5 7v8.5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1ZM9.5 20.5V15a2.5 2.5 0 0 1 5 0v5.5")],
    home: ['0 0 24 24', S("M3.5 11 12 4l8.5 7v8.5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1ZM9 14.5c0-1.4 1.3-2.5 3-2.5s3 1.1 3 2.5S12 19 12 19s-3-3.1-3-4.5Z")],
    daycare: ['0 0 24 24', '<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/>' + S("M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6")],
    training: ['0 0 24 24', '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>'],
    behavior: ['0 0 24 24', S("M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z")],
    heart: ['0 0 24 24', S("M12 20.5s-8-4.7-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 5.9-8 10.6-8 10.6Z")],
    agility: ['0 0 24 24', S("M4 20V9m16 11V9M4 12h16M7 6.5 12 3l5 3.5")],
    patio: ['0 0 24 24', S("M12 3c3.5 2.3 5 5.2 5 8a5 5 0 0 1-10 0c0-2.8 1.5-5.7 5-8Zm0 13v5M8 21h8")],
    pool: ['0 0 24 24', S("M2.5 16c1.6 0 1.6 1.3 3.2 1.3S7.3 16 8.9 16s1.6 1.3 3.1 1.3S13.6 16 15.2 16s1.6 1.3 3.1 1.3S19.9 16 21.5 16M2.5 20c1.6 0 1.6 1.3 3.2 1.3S7.3 20 8.9 20s1.6 1.3 3.1 1.3S13.6 20 15.2 20s1.6 1.3 3.1 1.3S19.9 20 21.5 20M8 13V5a2 2 0 0 1 4 0m4 8V5a2 2 0 0 0-4 0M8 9h8")],
    gym: ['0 0 24 24', S("M6.5 7v10M4 9.5v5M17.5 7v10M20 9.5v5M6.5 12h11")],
    food: ['0 0 24 24', S("M3.5 11h17a8.5 8.5 0 0 1-17 0ZM7 7.5c0-1.5 1-2 1-3.5M11.5 7.5c0-1.5 1-2 1-3.5M16 7.5c0-1.5 1-2 1-3.5")],
    water: ['0 0 24 24', S("M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5ZM9 14.5a3 3 0 0 0 3 3")],
    health: ['0 0 24 24', S("M9 3.5h6v5.5h5.5v6H15v5.5H9V15H3.5V9H9Z")],
    shield: ['0 0 24 24', S("M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Zm-3.5 9 2.5 2.5 4.5-5")],
    brush: ['0 0 24 24', S("M14.5 4.5 19.5 9.5 11 18a3 3 0 0 1-4.2 0l-.8-.8a3 3 0 0 1 0-4.2l8.5-8.5ZM3.5 20.5 6 18M12 7l5 5")],
    puppy: ['0 0 24 24', S("M6 9.5 4 5l4.5 2M18 9.5 20 5l-4.5 2M6 9.5a6 6 0 0 0 12 0V12a6 6 0 0 1-12 0Z") + '<circle cx="9.7" cy="11" r=".9" fill="currentColor"/><circle cx="14.3" cy="11" r=".9" fill="currentColor"/>' + S("M11 14.2h2l-1 1.1z")],
    pulse: ['0 0 24 24', S("M2.5 12h4l2-5 3.5 10 2.5-7 1.5 2h5.5")],
    users: ['0 0 24 24', '<circle cx="9" cy="8" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/>' + S("M2.5 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.8c1.7.8 2.8 2.6 3 5.2")],
  };
  if (!document.getElementById("meco-sprite")) {
    const sprite = Object.entries(SPRITE)
      .map(([id, [vb, body]]) => `<symbol id="i-${id}" viewBox="${vb}">${body}</symbol>`)
      .join("");
    document.body.insertAdjacentHTML(
      "afterbegin",
      `<svg id="meco-sprite" width="0" height="0" style="position:absolute" aria-hidden="true">${sprite}</svg>`
    );
  }

  /* ---------- WhatsApp ---------- */
  const waNumber = String(C.contact?.whatsapp || "").replace(/\D/g, "");
  const waMsg = (key, vars = {}) => {
    const tpl = (C.whatsappMessages && C.whatsappMessages[key]) || C.whatsappMessages?.general || "Hola";
    return tpl.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
  };
  const waUrl = (text) => (waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent(text || waMsg("general"))}` : null);
  // Logotipo: si hay archivo configurado, reemplaza el monograma en cabecera y pie
  if (C.brand && C.brand.logo) {
    const root = document.body.dataset.root || "";
    document.querySelectorAll(".brand .brand-mark").forEach((m) => {
      m.classList.add("has-logo");
      m.innerHTML = `<img src="${root}${C.brand.logo}" alt="" width="48" height="48" decoding="async">`;
    });
  }
  const contactHref = document.body.dataset.root ? `${document.body.dataset.root}#contacto` : "#contacto";
  function bindWa(el, text) {
    const url = waUrl(text);
    if (url) {
      el.href = url;
      el.target = "_blank";
      el.rel = "noopener";
    } else {
      el.href = contactHref;
      el.removeAttribute("target");
    }
  }
  const igUrl = has(C.contact?.instagram) ? `https://www.instagram.com/${C.contact.instagram.replace(/^@/, "")}/` : null;

  $$("[data-wa]").forEach((el) => bindWa(el, waMsg(el.dataset.wa, { tema: el.dataset.waTema || "" })));
  $$("[data-instagram]").forEach((el) => {
    if (igUrl) el.href = igUrl;
    else el.hidden = true;
  });
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Header y menú ---------- */
  const header = $(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  const toggle = $(".nav-toggle");
  const nav = $("#main-nav");
  const mq = window.matchMedia("(max-width: 1100px)");
  function setMenu(open) {
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (open) $("a", nav).focus();
  }
  if (toggle && nav) {
    toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("nav-open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("a") && mq.matches) setMenu(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) { setMenu(false); toggle.focus(); }
    });
    mq.addEventListener?.("change", () => setMenu(false));
  }

  /* ---------- Animaciones al hacer scroll ---------- */
  let io = null;
  if (!reduceMotion && "IntersectionObserver" in window) {
    io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
  }
  function reveal(scope = document) {
    $$(".reveal, .reveal-group, .g-item", scope).forEach((el) => {
      if (el.classList.contains("is-in")) return;
      if (io) io.observe(el);
      else el.classList.add("is-in");
    });
  }

  /* ---------- Diálogo accesible reutilizable ---------- */
  let lastFocus = null;
  function openDialog(dlg) {
    lastFocus = document.activeElement;
    dlg.hidden = false;
    document.body.style.overflow = "hidden";
    ($("[data-autofocus]", dlg) || $("button", dlg))?.focus();
  }
  function closeDialog(dlg) {
    dlg.hidden = true;
    document.body.style.overflow = "";
    $$("video", dlg).forEach((v) => v.pause());
    lastFocus && lastFocus.focus();
  }
  document.addEventListener("keydown", (e) => {
    const dlg = $$(".dialog, .lightbox").find((d) => !d.hidden);
    if (!dlg) return;
    if (e.key === "Escape") closeDialog(dlg);
    if (e.key === "Tab") {
      const f = $$("a[href], button:not([hidden]), video, iframe, [tabindex='0']", dlg).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  document.addEventListener("click", (e) => {
    const dlg = e.target.closest(".dialog, .lightbox");
    if (dlg && (e.target === dlg || e.target.closest("[data-close]"))) closeDialog(dlg);
  });

  window.MECO = { C, $, $$, has, esc, icon, waUrl, waMsg, bindWa, igUrl, waNumber, reveal, openDialog, closeDialog, reduceMotion };
  reveal();
})();
