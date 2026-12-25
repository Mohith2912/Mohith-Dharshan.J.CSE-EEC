(function () {
  "use strict";

  const link = document.querySelector('link[data-dynamic-favicon]');
  if (!link) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduceMotion.matches) return;

  const PALETTES = {
    hero: { top: "#FF686F", mid: "#EF3D46", bot: "#BD1828", mTop: "#FFFFFF", mBot: "#EDE5E8" },
    work: { top: "#FF686F", mid: "#EF3D46", bot: "#BD1828", mTop: "#FFFFFF", mBot: "#EDE5E8" },
    academics: { top: "#F4586A", mid: "#D62D45", bot: "#A8162C", mTop: "#FFFFFF", mBot: "#EDE5E8" },
    highlights: { top: "#FFD071", mid: "#F2B84B", bot: "#C27E12", mTop: "#140F0A", mBot: "#24190E" },
    repositories: { top: "#72DCEB", mid: "#42BED0", bot: "#177F91", mTop: "#081214", mBot: "#102124" },
    about: { top: "#BBA0FF", mid: "#9B74FF", bot: "#643BD6", mTop: "#FFFFFF", mBot: "#EFEAFF" },
    contact: { top: "#FF686F", mid: "#EF3D46", bot: "#BD1828", mTop: "#FFFFFF", mBot: "#EDE5E8" },
    dialog: { top: "#78E6A5", mid: "#49CF87", bot: "#1B8F52", mTop: "#07140C", mBot: "#0F2417" },
    away: { top: "#746B6F", mid: "#574F53", bot: "#3B3538", mTop: "#CFC7CA", mBot: "#A79EA2" }
  };

  let activeKey = "hero";
  let lastRendered = "";

  function buildDataUri(p) {
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">` +
      `<defs>` +
      `<radialGradient id="b" cx="44%" cy="18%" r="86%"><stop offset="0%" stop-color="#22171D"/><stop offset="62%" stop-color="#0B080B"/><stop offset="100%" stop-color="#050405"/></radialGradient>` +
      `<linearGradient id="d" x1="8%" y1="0%" x2="92%" y2="100%"><stop offset="0%" stop-color="${p.top}"/><stop offset="48%" stop-color="${p.mid}"/><stop offset="100%" stop-color="${p.bot}"/></linearGradient>` +
      `<linearGradient id="m" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${p.mTop}"/><stop offset="100%" stop-color="${p.mBot}"/></linearGradient>` +
      `<linearGradient id="r" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFF" stop-opacity=".38"/><stop offset="45%" stop-color="#FFF" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".3"/></linearGradient>` +
      `</defs>` +
      `<rect width="100" height="100" rx="22" fill="url(#b)"/>` +
      `<path d="M21 20h29c19.2 0 31.5 11.8 31.5 30S69.2 80 50 80H21V20z" fill="url(#d)"/>` +
      `<path d="M21.8 20.8h28.1c18.6 0 30.8 11.3 30.8 29.2S68.5 79.2 49.9 79.2H21.8V20.8z" fill="none" stroke="url(#r)" stroke-width="1.4"/>` +
      `<path d="M29.8 68V32h8.6l8.3 16.4L55 32h8.6v36h-8.1V48.8l-6.3 12.2h-5l-6.3-12.2V68h-8.1z" fill="url(#m)"/>` +
      `</svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }

  function apply(key) {
    if (reduceMotion.matches) return;
    const resolved = PALETTES[key] ? key : "hero";
    if (resolved === lastRendered) return;
    lastRendered = resolved;
    link.href = buildDataUri(PALETTES[resolved]);
  }

  function detectSection() {
    const dialog = document.querySelector("#project-dialog");
    if (dialog && dialog.open) return "dialog";
    const sections = ["contact", "about", "repositories", "highlights", "academics", "work"];
    const trigger = window.scrollY + window.innerHeight * 0.35;
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && trigger >= el.offsetTop) return id;
    }
    return "hero";
  }

  function sync() {
    if (document.hidden) {
      apply("away");
      return;
    }
    activeKey = detectSection();
    apply(activeKey);
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking || document.hidden) return;
    ticking = true;
    requestAnimationFrame(() => {
      sync();
      ticking = false;
    });
  }, { passive: true });

  document.addEventListener("visibilitychange", sync);

  const dialog = document.querySelector("#project-dialog");
  if (dialog) {
    new MutationObserver(sync).observe(dialog, { attributes: true, attributeFilter: ["open"] });
  }

  const brand = document.querySelector(".brand");
  if (brand) {
    brand.addEventListener("mouseenter", () => {
      if (!document.hidden) apply("dialog");
    });
    brand.addEventListener("mouseleave", sync);
  }

  reduceMotion.addEventListener("change", (event) => {
    if (event.matches) {
      lastRendered = "";
      link.href = "assets/favicon.svg?v=3";
    } else {
      sync();
    }
  });
})();
