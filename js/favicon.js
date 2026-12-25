(function () {
  "use strict";

  const favLink = document.querySelector("link[data-dynamic-favicon]");
  const brand = document.querySelector(".brand");
  const mark = document.querySelector(".brand-mark");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Physical jewel material palettes (syncs header WebGL 3D orb + animated tab favicon)
  const MODES = [
    { name: "ruby", glass: [1.9, 0.035, 0.09], fil: [2.4, 0.04, 0.11], rim: [1.0, 0.75, 0.28], aura: "#FF2A42", arcA: "#E11D38", arcB: "#FF6B5F", arcC: "#F2B84B", filter: "none" },
    { name: "sapphire", glass: [0.06, 0.58, 1.9], fil: [0.08, 0.95, 2.4], rim: [0.58, 0.95, 1.0], aura: "#38BDF8", arcA: "#0284C7", arcB: "#38BDF8", arcC: "#9AF7FF", filter: "hue-rotate(196deg) saturate(1.2)" },
    { name: "citrine", glass: [1.95, 1.15, 0.08], fil: [2.5, 1.55, 0.12], rim: [1.0, 0.93, 0.65], aura: "#F59E0B", arcA: "#D97706", arcB: "#FBBF24", arcC: "#FFF3B0", filter: "hue-rotate(38deg) saturate(1.25) brightness(1.08)" },
    { name: "amethyst", glass: [1.15, 0.22, 1.95], fil: [1.65, 0.35, 2.4], rim: [1.0, 0.45, 0.72], aura: "#A855F7", arcA: "#7C3AED", arcB: "#C084FC", arcC: "#FF6BA0", filter: "hue-rotate(278deg) saturate(1.18)" }
  ];

  let modeIdx = 0;
  let pulse = 0;
  let hoverTarget = 0;
  let hoverLevel = 0;
  let targetMX = 0, targetMY = 0;
  let curMX = 0, curMY = 0;
  let spinAngle = 0;
  let favAngle = 0;
  let lastT = 0;
  let markVisible = true;

  function triggerPulse() {
    pulse = 1;
    if (mark && !reduceMotion.matches) {
      mark.classList.remove("is-pulsing");
      void mark.offsetWidth;
      mark.classList.add("is-pulsing");
    }
  }

  function applyMarkTheme() {
    if (!mark) return;
    const m = MODES[modeIdx];
    mark.dataset.orbTheme = m.name;
    mark.style.setProperty("--orb-aura", m.aura);
    mark.style.setProperty("--orb-b", m.arcB);
    mark.style.setProperty("--orb-c", m.arcC);
  }

  // ---- 1. Real-time WebGL PBR 3D Gyroscope M inside .brand-mark ----
  function initWebGLGyro() {
    if (!mark || reduceMotion.matches) return null;
    const canvas = document.createElement("canvas");
    canvas.className = "gyro-canvas";
    canvas.width = 112;
    canvas.height = 112;
    canvas.setAttribute("aria-hidden", "true");

    const gl = canvas.getContext("webgl", { alpha: false, antialias: true, powerPreference: "low-power" });
    if (!gl) return null;

    const VS = `attribute vec2 p; void main(){gl_Position=vec4(p,0.,1.);}`;
    const FS = `
precision mediump float;
uniform vec2 u_res;
uniform float u_spin;
uniform vec2 u_mouse;
uniform float u_hover;
uniform float u_pulse;
uniform vec3 u_glass;
uniform vec3 u_fil;
uniform vec3 u_rim;

mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float sdSeg2(vec2 p, vec2 a, vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}
float sdTorus(vec3 p, vec2 t){return length(vec2(length(p.xz)-t.x,p.y))-t.y;}

float sdM2(vec2 p){
  vec2 q = vec2(abs(p.x), p.y);
  float leg = sdSeg2(q, vec2(0.32, -0.25), vec2(0.28, 0.25)) - 0.068;
  float diag = sdSeg2(q, vec2(0.28, 0.25), vec2(0.0, -0.095)) - 0.060;
  return min(leg, diag);
}

vec2 map(vec3 p){
  vec3 p1 = p;
  p1.yz *= rot(0.58 + u_mouse.y * 0.35);
  p1.xy *= rot(-0.36 + u_spin * 0.72 + u_mouse.x * 0.3);
  float r1 = sdTorus(p1, vec2(0.86, 0.058));
  float r1g = sdTorus(p1, vec2(0.805, 0.020));
  vec3 pn = p1 - vec3(0.86 * cos(u_spin * 1.45 + 0.76), 0., 0.86 * sin(u_spin * 1.45 + 0.76));
  float node = length(pn) - (0.072 + u_hover * 0.018);

  vec3 p2 = p;
  p2.xz *= rot(0.46 - u_spin * 0.95);
  p2.yz *= rot(-0.68 + u_mouse.y * 0.28);
  float r2 = sdTorus(p2, vec2(0.68, 0.037));

  vec3 q = p;
  q.xz *= rot(0.12 + u_mouse.x * 0.42);
  q.yz *= rot(-0.06 + u_mouse.y * 0.34);
  float d2 = sdM2(q.xy);
  float dz = abs(q.z) - 0.105;
  float dM = max(max(d2, dz), (d2 + dz) * 0.7071 + 0.020);
  float matM = 4.0;
  if(q.x > 0.005 && sdSeg2(q.xy, vec2(0.0, -0.095), vec2(0.28, 0.25)) < 0.066) matM = 4.5;
  if(q.x > 0.02 && sdSeg2(q.xy, vec2(0.32, -0.25), vec2(0.28, 0.25)) < 0.074) matM = 4.5;

  vec2 res = vec2(r1, 1.);
  if(r1g < res.x) res = vec2(r1g, 2.);
  if(r2 < res.x) res = vec2(r2, 3.);
  if(dM < res.x) res = vec2(dM, matM);
  if(node < res.x) res = vec2(node, 5.);
  return res;
}

vec3 calcN(vec3 p){vec2 e=vec2(0.003,0.);return normalize(vec3(
  map(p+e.xyy).x-map(p-e.xyy).x,
  map(p+e.yxy).x-map(p-e.yxy).x,
  map(p+e.yyx).x-map(p-e.yyx).x));}

vec3 env(vec3 r){
  vec3 c = vec3(0.01, 0.008, 0.014);
  float sb1 = smoothstep(0.46, 0.90, dot(r, normalize(vec3(-0.48 + u_mouse.x*0.4, 0.84, 0.36))))
            * smoothstep(0.14, 0.46, 1.0 - abs(r.x*0.82 + r.z*0.3));
  c += vec3(4.3, 4.1, 4.35) * sb1;
  c += u_fil * 1.45 * smoothstep(0.56, 0.94, dot(r, normalize(vec3(0.92, -0.14, 0.36))));
  c += u_rim * 3.1 * smoothstep(0.72, 0.96, dot(r, normalize(vec3(0.55, 0.72, -0.40))));
  c += u_glass * 0.16 * smoothstep(-0.32, -0.95, r.y);
  c += vec3(0.80, 0.74, 0.78) * exp(-abs(r.y + 0.08)*26.) * 0.6;
  return c;
}

void main(){
  vec2 uv = (gl_FragCoord.xy*2.-u_res)/min(u_res.x,u_res.y);
  float r = length(uv);
  vec3 bg = vec3(0.004, 0.003, 0.006) + u_glass * (0.11 + u_hover*0.06 + u_pulse*0.18) * exp(-r*r*3.0);
  vec3 ro = vec3(0., 0., 2.68);
  vec3 rd = normalize(vec3(uv, -1.96));
  float t = 0.; vec2 h = vec2(1., 0.);
  for(int i=0;i<44;i++){
    h = map(ro + rd*t);
    if(h.x < 0.003 || t > 6.) break;
    t += h.x * 0.92;
  }
  vec3 col = bg;
  if(t < 6.){
    vec3 p = ro + rd*t;
    vec3 n = calcN(p);
    vec3 v = -rd;
    vec3 envC = env(reflect(-v, n));
    float ndv = max(dot(n, v), 0.);
    float F = 0.06 + 0.94 * pow(1. - ndv, 3.6);
    if(h.y < 1.5){
      col = envC * vec3(0.46, 0.43, 0.48) * (0.45 + 0.85*F);
    } else if(h.y < 2.5){
      col = u_fil * (1.0 + u_hover*0.45 + u_pulse*0.8) + envC * 0.35;
    } else if(h.y < 3.5){
      col = envC * u_rim * 1.55;
    } else if(h.y < 4.25){
      vec3 f0 = vec3(0.82, 0.80, 0.84);
      vec3 Fm = f0 + (vec3(1.) - f0) * pow(1. - ndv, 4.);
      col = envC * Fm * 1.32 + vec3(0.32, 0.30, 0.33) * (0.55 + 0.45*max(dot(n, normalize(vec3(-0.4,0.8,0.6))),0.));
    } else if(h.y < 4.75){
      float heat = exp(-length(p.xy - vec2(0.14, 0.04))*3.6);
      col = u_glass * (0.34 + heat*0.92 + u_hover*0.22 + u_pulse*0.35) * exp(-ndv*0.5);
      col = mix(col, envC * 1.4, F * 0.68);
    } else {
      col = mix(u_rim, vec3(1.), 0.55) * (2.6 + u_hover*0.8 + u_pulse*1.2);
    }
  }
  if(u_pulse > 0.01){
    float pr = 0.35 + (1. - u_pulse) * 0.9;
    col += u_rim * 1.6 * exp(-pow((r - pr)*14., 2.)) * u_pulse;
  }
  col += u_glass * 0.16 * exp(-r*r*9.5);
  col = clamp((col*(2.51*col+0.03))/(col*(2.43*col+0.59)+0.14), 0., 1.);
  col = pow(col, vec3(1./2.2));
  gl_FragColor = vec4(col, 1.);
}`;

    const vs = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vs, VS);
    gl.compileShader(vs);
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fs, FS);
    gl.compileShader(fs);
    if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uSpin = gl.getUniformLocation(prog, "u_spin");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uHover = gl.getUniformLocation(prog, "u_hover");
    const uPulse = gl.getUniformLocation(prog, "u_pulse");
    const uGlass = gl.getUniformLocation(prog, "u_glass");
    const uFil = gl.getUniformLocation(prog, "u_fil");
    const uRim = gl.getUniformLocation(prog, "u_rim");

    mark.appendChild(canvas);
    mark.classList.add("has-webgl");

    return () => {
      const m = MODES[modeIdx];
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uSpin, spinAngle);
      gl.uniform2f(uMouse, curMX, curMY);
      gl.uniform1f(uHover, hoverLevel);
      gl.uniform1f(uPulse, pulse);
      gl.uniform3f(uGlass, m.glass[0], m.glass[1], m.glass[2]);
      gl.uniform3f(uFil, m.fil[0], m.fil[1], m.fil[2]);
      gl.uniform3f(uRim, m.rim[0], m.rim[1], m.rim[2]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
  }

  // ---- 2. Live Animated Canvas Tab Favicon (built on top of crisp 3D Gyro M master) ----
  const favCanvas = favLink ? document.createElement("canvas") : null;
  const favCtx = favCanvas ? favCanvas.getContext("2d") : null;
  if (favCanvas) { favCanvas.width = 64; favCanvas.height = 64; }
  const favBase = new Image();
  let favBaseReady = false;
  favBase.onload = () => { favBaseReady = true; drawFavicon(); };
  favBase.src = "assets/gyro-m-96.png";

  function hexToRgba(hex, a) {
    const n = parseInt(hex.replace("#", ""), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }

  function scrollProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return max <= 0 ? 0.65 : Math.max(0.16, Math.min(1, window.scrollY / max));
  }

  function drawFavicon() {
    if (!favLink || !favCtx || !favBaseReady || reduceMotion.matches) return;
    const m = MODES[modeIdx];
    const hidden = document.hidden;
    favCtx.clearRect(0, 0, 64, 64);

    favCtx.save();
    favCtx.beginPath();
    favCtx.arc(32, 32, 31, 0, Math.PI * 2);
    favCtx.clip();

    // Tinted 3D Gyro M base render
    favCtx.filter = hidden ? "saturate(0.35) brightness(0.78)" : m.filter;
    favCtx.drawImage(favBase, 0, 0, 64, 64);
    favCtx.filter = "none";

    // Shockwave ring on click / modal / jewel mode switch
    if (pulse > 0.02) {
      favCtx.beginPath();
      favCtx.arc(32, 32, 8 + (1 - pulse) * 23, 0, Math.PI * 2);
      favCtx.strokeStyle = hexToRgba(m.arcC, pulse * 0.9);
      favCtx.lineWidth = 2.4;
      favCtx.stroke();
    }

    // Live outer scroll-progress telemetry arc
    const startA = -Math.PI / 2;
    const span = hidden ? Math.PI * 0.65 : scrollProgress() * Math.PI * 2;
    const grad = favCtx.createLinearGradient(0, 64, 64, 0);
    grad.addColorStop(0, hidden ? "#8A6D2F" : m.arcA);
    grad.addColorStop(0.5, hidden ? "#F2B84B" : m.arcB);
    grad.addColorStop(1, hidden ? "#FFE8A6" : m.arcC);
    favCtx.beginPath();
    favCtx.arc(32, 32, 29.2, startA, startA + span);
    favCtx.strokeStyle = grad;
    favCtx.lineWidth = 2.8;
    favCtx.lineCap = "round";
    favCtx.stroke();

    // Live orbiting plasma spark on rim
    const sx = 32 + Math.cos(favAngle - Math.PI / 2) * 29.2;
    const sy = 32 + Math.sin(favAngle - Math.PI / 2) * 29.2;
    favCtx.beginPath();
    favCtx.arc(sx, sy, 3.0, 0, Math.PI * 2);
    favCtx.fillStyle = hidden ? "#F2B84B" : m.arcC;
    favCtx.fill();
    favCtx.beginPath();
    favCtx.arc(sx, sy, 1.3, 0, Math.PI * 2);
    favCtx.fillStyle = "#FFFFFF";
    favCtx.fill();

    favCtx.restore();
    if (favLink.type !== "image/png") favLink.type = "image/png";
    favLink.href = favCanvas.toDataURL("image/png");
  }

  // ---- Interactions & Animation Loop ----
  applyMarkTheme();
  const drawWebGL = initWebGLGyro();

  if (brand && mark) {
    brand.addEventListener("pointerenter", () => { hoverTarget = 1; });
    brand.addEventListener("pointerleave", () => {
      hoverTarget = 0;
      targetMX = 0;
      targetMY = 0;
    });
    brand.addEventListener("pointermove", (e) => {
      if (reduceMotion.matches) return;
      const r = mark.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      targetMX = nx;
      targetMY = ny;
    });
    brand.addEventListener("click", triggerPulse);
    brand.addEventListener("dblclick", (e) => {
      e.preventDefault();
      modeIdx = (modeIdx + 1) % MODES.length;
      applyMarkTheme();
      triggerPulse();
      drawFavicon();
    });
  }

  const dialog = document.querySelector("#project-dialog");
  if (dialog) {
    new MutationObserver(() => triggerPulse()).observe(dialog, { attributes: true, attributeFilter: ["open"] });
  }
  const themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) themeToggle.addEventListener("click", triggerPulse);

  if (mark && "IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      markVisible = entries[0]?.isIntersecting ?? true;
    }).observe(mark);
  }

  let favAccum = 0;
  function loop(now) {
    if (reduceMotion.matches) return;
    const dt = lastT ? Math.min(0.06, (now - lastT) / 1000) : 0.016;
    lastT = now;

    if (!document.hidden) {
      hoverLevel += (hoverTarget - hoverLevel) * Math.min(1, dt * 7);
      curMX += (targetMX - curMX) * Math.min(1, dt * 8);
      curMY += (targetMY - curMY) * Math.min(1, dt * 8);
      const speed = 0.65 + hoverLevel * 2.1 + pulse * 1.4;
      spinAngle = (spinAngle + dt * speed) % (Math.PI * 20);
      favAngle = (favAngle + dt * (1.2 + hoverLevel * 2.0)) % (Math.PI * 2);
      if (pulse > 0) pulse = Math.max(0, pulse - dt * 1.9);

      if (drawWebGL && markVisible) drawWebGL();
      if (now - favAccum >= 110) {
        favAccum = now;
        drawFavicon();
      }
    }
    requestAnimationFrame(loop);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      drawFavicon();
    } else {
      triggerPulse();
      lastT = 0;
    }
  });

  if (!reduceMotion.matches) requestAnimationFrame(loop);
})();
