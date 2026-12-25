(function () {
  "use strict";

  const link = document.querySelector("link[data-dynamic-favicon]");
  const brand = document.querySelector(".brand");
  const mark = document.querySelector(".brand-mark");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const THEMES = [
    { name: "crimson", core: "#43101D", aura: "#FF3D4D", a: "#FF2F45", b: "#FF6B5F", c: "#F2B84B", r1: "#FF726B", r2: "#EF3D46", r3: "#9A1021", gem: "#F2B84B", spark: "#FF6B5F" },
    { name: "cyan", core: "#0C2D36", aura: "#42BED0", a: "#1199AA", b: "#42BED0", c: "#9AF7F0", r1: "#72E6F2", r2: "#26ACC0", r3: "#0A5A68", gem: "#9AF7F0", spark: "#72F2EB" },
    { name: "gold", core: "#38240A", aura: "#F2B84B", a: "#D97706", b: "#F2B84B", c: "#FFF0B3", r1: "#FFE08A", r2: "#F2B84B", r3: "#9A5B06", gem: "#FFFFFF", spark: "#FFD166" },
    { name: "violet", core: "#24113D", aura: "#9B74FF", a: "#7C3AED", b: "#B794FF", c: "#FF6B9D", r1: "#C4A7FF", r2: "#8B5CF6", r3: "#4C1D95", gem: "#FF6B9D", spark: "#C4A7FF" }
  ];

  let themeIdx = 0;
  let angle = 0;
  let pulse = 0;
  let lastFrame = 0;
  let rafId = null;

  function applyHeaderTheme() {
    if (!mark) return;
    const t = THEMES[themeIdx];
    mark.style.setProperty("--orb-aura", t.aura);
    mark.style.setProperty("--orb-a", t.a);
    mark.style.setProperty("--orb-b", t.b);
    mark.style.setProperty("--orb-c", t.c);
    mark.style.setProperty("--orb-gem", t.gem);
    mark.dataset.orbTheme = t.name;
  }

  function triggerPulse() {
    pulse = 1;
    if (mark && !reduceMotion.matches) {
      mark.classList.remove("is-pulsing");
      void mark.offsetWidth;
      mark.classList.add("is-pulsing");
    }
  }

  function scrollProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return 0.72;
    return Math.max(0.18, Math.min(1, window.scrollY / max));
  }

  function createCanvasFavicon() {
    if (!link) return null;
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    return { canvas, ctx: canvas.getContext("2d") };
  }

  const fav = createCanvasFavicon();

  function drawFavicon(now) {
    if (!fav || reduceMotion.matches) return;
    const { canvas, ctx } = fav;
    const t = THEMES[themeIdx];
    const hidden = document.hidden;
    const prog = scrollProgress();
    const dt = lastFrame ? Math.min(0.25, (now - lastFrame) / 1000) : 0.08;
    lastFrame = now;

    if (!hidden) {
      angle = (angle + dt * 1.15) % (Math.PI * 2);
      if (pulse > 0) pulse = Math.max(0, pulse - dt * 2.1);
    }

    ctx.clearRect(0, 0, 64, 64);

    // Full circular obsidian orb
    ctx.save();
    ctx.beginPath();
    ctx.arc(32, 32, 31.2, 0, Math.PI * 2);
    ctx.clip();

    const bg = ctx.createRadialGradient(32, 24, 3, 32, 32, 34);
    bg.addColorStop(0, hidden ? "#29231A" : t.core);
    bg.addColorStop(0.55, "#11080C");
    bg.addColorStop(1, "#050406");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 64, 64);

    const auraR = 26 + pulse * 10;
    const aura = ctx.createRadialGradient(32, 31, 1, 32, 31, auraR);
    aura.addColorStop(0, hidden ? "rgba(242,184,75,0.28)" : hexToRgba(t.aura, 0.45 + pulse * 0.35));
    aura.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, 64, 64);

    // Pulse shockwave ring on click / modal / theme switch
    if (pulse > 0) {
      ctx.beginPath();
      ctx.arc(32, 32, 10 + (1 - pulse) * 24, 0, Math.PI * 2);
      ctx.strokeStyle = hexToRgba(t.c, pulse * 0.85);
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }

    // Subtle telemetry dashed base ring
    ctx.save();
    ctx.beginPath();
    ctx.arc(32, 32, 25.6, 0, Math.PI * 2);
    ctx.setLineDash([2, 4]);
    ctx.strokeStyle = "rgba(255,255,255,0.2)";
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.restore();

    // Live scroll-progress glowing telemetry arc
    const startA = -Math.PI / 2;
    const span = hidden ? Math.PI * 2 * 0.35 : Math.max(Math.PI * 0.35, prog * Math.PI * 2);
    const arcGrad = ctx.createLinearGradient(8, 56, 56, 8);
    arcGrad.addColorStop(0, hidden ? "#8B7440" : t.a);
    arcGrad.addColorStop(0.5, hidden ? "#F2B84B" : t.b);
    arcGrad.addColorStop(1, hidden ? "#FFE49C" : t.c);
    ctx.beginPath();
    ctx.arc(32, 32, 25.6, startA, startA + span);
    ctx.strokeStyle = arcGrad;
    ctx.lineWidth = 3.2;
    ctx.lineCap = "round";
    ctx.shadowColor = hidden ? "#F2B84B" : t.aura;
    ctx.shadowBlur = 5;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Razor sculpted chrome-left & plasma-right M neural crest
    const lGrad = ctx.createLinearGradient(14, 18, 14, 46);
    lGrad.addColorStop(0, "#FFFFFF");
    lGrad.addColorStop(1, "#BFB1B7");
    ctx.fillStyle = lGrad;
    ctx.beginPath();
    ctx.moveTo(14.5, 44.5);
    ctx.lineTo(19.2, 19.8);
    ctx.lineTo(25.2, 19.8);
    ctx.lineTo(32, 33.4);
    ctx.lineTo(28.3, 40.2);
    ctx.lineTo(22.2, 28.4);
    ctx.lineTo(19.8, 44.5);
    ctx.closePath();
    ctx.fill();

    const rGrad = ctx.createLinearGradient(28, 19, 50, 46);
    rGrad.addColorStop(0, hidden ? "#FFD071" : t.r1);
    rGrad.addColorStop(0.55, hidden ? "#D99A26" : t.r2);
    rGrad.addColorStop(1, hidden ? "#7A5008" : t.r3);
    ctx.fillStyle = rGrad;
    ctx.beginPath();
    ctx.moveTo(28.3, 40.2);
    ctx.lineTo(39, 19.8);
    ctx.lineTo(45, 19.8);
    ctx.lineTo(49.5, 44.5);
    ctx.lineTo(44, 44.5);
    ctx.lineTo(41.8, 28.4);
    ctx.lineTo(32, 46.2);
    ctx.closePath();
    ctx.fill();

    // Suspended blazing diamond singularity above M valley
    const gemScale = 1 + (hidden ? 0 : pulse * 0.25);
    ctx.save();
    ctx.translate(32, 17.5);
    ctx.scale(gemScale, gemScale);
    ctx.fillStyle = hidden ? "#FFD071" : t.gem;
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.lineTo(3.8, 0);
    ctx.lineTo(0, 5);
    ctx.lineTo(-3.8, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#FFFBEA";
    ctx.beginPath();
    ctx.moveTo(0, -2.5);
    ctx.lineTo(1.8, 0);
    ctx.lineTo(0, 2.5);
    ctx.lineTo(-1.8, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Live orbiting data node traveling around the ring
    const nx = 32 + Math.cos(angle - Math.PI / 2) * 25.6;
    const ny = 32 + Math.sin(angle - Math.PI / 2) * 25.6;
    ctx.beginPath();
    ctx.arc(nx, ny, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = hidden ? "#F2B84B" : t.spark;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(nx, ny, 1.4, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();

    ctx.restore();
    if (link.type !== "image/png") link.type = "image/png";
    link.href = canvas.toDataURL("image/png");
  }

  function hexToRgba(hex, alpha) {
    const clean = hex.replace("#", "");
    const n = parseInt(clean, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
  }

  // Smooth ~10fps throttled loop (crisp tab motion, negligible CPU)
  let accum = 0;
  function tick(now) {
    if (document.hidden || reduceMotion.matches) {
      rafId = null;
      return;
    }
    if (now - accum >= 95) {
      accum = now;
      drawFavicon(now);
    }
    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (reduceMotion.matches || document.hidden || rafId !== null) return;
    rafId = requestAnimationFrame(tick);
  }

  // 3D Magnetic Tilt + Spotlight on Header .brand-mark
  if (brand && mark) {
    applyHeaderTheme();

    brand.addEventListener("pointermove", (e) => {
      if (reduceMotion.matches) return;
      const rect = mark.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      const rx = (0.5 - y) * 22;
      const ry = (x - 0.5) * 22;
      mark.style.setProperty("--tilt-x", `${rx.toFixed(1)}deg`);
      mark.style.setProperty("--tilt-y", `${ry.toFixed(1)}deg`);
      mark.style.setProperty("--spot-x", `${(x * 100).toFixed(1)}%`);
      mark.style.setProperty("--spot-y", `${(y * 100).toFixed(1)}%`);
    });

    brand.addEventListener("pointerleave", () => {
      mark.style.setProperty("--tilt-x", "0deg");
      mark.style.setProperty("--tilt-y", "0deg");
      mark.style.setProperty("--spot-x", "50%");
      mark.style.setProperty("--spot-y", "38%");
    });

    brand.addEventListener("click", triggerPulse);

    // Easter egg: double-click cycles live plasma theme on header orb + tab favicon
    brand.addEventListener("dblclick", (e) => {
      e.preventDefault();
      themeIdx = (themeIdx + 1) % THEMES.length;
      applyHeaderTheme();
      triggerPulse();
      drawFavicon(performance.now());
    });
  }

  // Trigger radial pulse when opening project modals or toggling theme
  const dialog = document.querySelector("#project-dialog");
  if (dialog) {
    new MutationObserver(() => triggerPulse()).observe(dialog, { attributes: true, attributeFilter: ["open"] });
  }
  const themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) themeToggle.addEventListener("click", triggerPulse);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      drawFavicon(performance.now());
    } else {
      triggerPulse();
      lastFrame = 0;
      startLoop();
    }
  });

  reduceMotion.addEventListener("change", (e) => {
    if (e.matches && link) {
      if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
      link.type = "image/svg+xml";
      link.href = "assets/brand-icon.svg";
    } else {
      startLoop();
    }
  });

  if (!reduceMotion.matches) {
    drawFavicon(performance.now());
    startLoop();
  }
})();
