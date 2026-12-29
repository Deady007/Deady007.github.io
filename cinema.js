// 360-Frame Scroll-Driven Universe Diving Canvas Engine (High-Contrast Textures & Keynote Story)
const canvas = document.getElementById("cinema-canvas");
const ctx = canvas.getContext("2d");
const track = document.getElementById("scroll-track");
const scrubber = document.getElementById("scrubber");
const playBtn = document.getElementById("play-btn");
const frameCounter = document.getElementById("frame-counter");
const sceneBadge = document.getElementById("scene-badge");

const hudStory = document.getElementById("hud-story");
const storyKicker = document.getElementById("story-kicker");
const storyTitle = document.getElementById("story-title");
const storyCopy = document.getElementById("story-copy");
const storyTags = document.getElementById("story-tags");
const storyCta = document.getElementById("story-cta");
const tlSteps = Array.from(document.querySelectorAll(".tl-step"));

const TOTAL_FRAMES = 360;
let currentFrame = 0;
let targetFrame = 0;
let playing = false;
let lastT = performance.now();

const universes = [
  {
    start: 0,
    end: 60,
    badge: "UNIVERSE 00 // ORIGIN",
    kicker: "VADODARA, IN • PO / BA @ FISCAL OX",
    title: "VIRAL PARMAR",
    copy: `Turning complex enterprise workflows into clear, testable software — built on <mark>BCA MSU Baroda</mark>, <mark>Laravel roots</mark>, Linux, and security-first product ownership.`,
    stats: [
      { k: "CURRENT", v: "PO / BA @ Fiscal Ox (Jul '25–Now)" },
      { k: "INTERNSHIP", v: "Deepak Foundation (Dec '24–Mar '25)" },
      { k: "EDUCATION", v: "BCA • MSU Baroda (2022–2025)" }
    ],
    color: "#60a5fa",
    type: "wormhole"
  },
  {
    start: 60,
    end: 130,
    badge: "UNIVERSE 01 // PRODUCT",
    kicker: "01 / ENTERPRISE PRODUCT DELIVERY",
    title: "AI ERP, ISO & HRMS",
    copy: `Owning delivery across <mark>AI Planner</mark>, <mark>Procure-to-Pay AI Agents</mark>, <mark>Format Designer / Document Controller</mark>, <mark>ISO 17025 Audit Trails</mark>, and <mark>Payroll, KPI, Shifts &amp; Leave AI</mark>.`,
    stats: [
      { k: "ERP", v: "AI Planner & P2P Agents" },
      { k: "LABS", v: "ISO 17025 & Audit Trails" },
      { k: "HRMS", v: "Letters, Payroll & KPIs" }
    ],
    color: "#38bdf8",
    type: "product"
  },
  {
    start: 130,
    end: 200,
    badge: "UNIVERSE 02 // ATLAS_MCP",
    kicker: "02 / AI WORKFLOWS & TOOL ORCHESTRATION",
    title: "ATLAS COPILOT",
    copy: `Engineered an <mark>MCP workflow</mark> on Linux linking <mark>Sprint0</mark>, <mark>Notion</mark>, <mark>Slack</mark>, <mark>Gmail</mark>, and <mark>Obsidian</mark> — converting <mark>Wispr Flow</mark> dictation into dev-ready stories via Git sync.`,
    stats: [
      { k: "STACK", v: "Linux • MCP Servers • Skills" },
      { k: "VOICE", v: "Wispr Flow Dictation" },
      { k: "MEMORY", v: "Obsidian Graph & Git Sync" }
    ],
    color: "#818cf8",
    type: "constellation"
  },
  {
    start: 200,
    end: 270,
    badge: "UNIVERSE 03 // HOMELAB",
    kicker: "03 / CLOUD, SERVERS & NETWORKING",
    title: "TUNNELS & RACKS",
    copy: `Hands-on infrastructure across <mark>Linux homelab</mark> operating systems, <mark>Docker</mark> containers, <mark>IP subnetting &amp; LAN routing</mark>, exposed safely via <mark>Cloudflare Tunnels</mark> and <mark>AWS</mark>.`,
    stats: [
      { k: "EDGE", v: "Cloudflare DNS & cloudflared" },
      { k: "HOST", v: "Linux OS & Docker Containers" },
      { k: "CLOUD & NET", v: "AWS Basics & IP / LAN Routing" }
    ],
    color: "#34d399",
    type: "tunnels"
  },
  {
    start: 270,
    end: 325,
    badge: "UNIVERSE 04 // SECURITY",
    kicker: "04 / CYBERSECURITY & ANALYTICS",
    title: "DEFENSE & AUDIT",
    copy: `Completed <mark>Tata Group Cybersecurity</mark> and <mark>Deloitte Data Analytics</mark> simulations — applying anomaly detection, <mark>RBAC scope audits</mark>, and e-signature trace triage daily.`,
    stats: [
      { k: "SIMULATION 01", v: "Tata Group Cybersecurity" },
      { k: "SIMULATION 02", v: "Deloitte Australia Analytics" },
      { k: "APPLIED", v: "RBAC Matrix & Error Traces" }
    ],
    color: "#f472b6",
    type: "radar"
  },
  {
    start: 325,
    end: 361,
    badge: "UNIVERSE 05 // SHIPPED SYSTEMS",
    kicker: "05 / SPRINT0 MOBILE & API SENTINEL",
    title: "SHIPPED SYSTEMS",
    copy: `Built <mark>Sprint0 Mobile</mark> (Node.js OAuth 2.0 PKCE PWA, 11/11 E2E tests) and <mark>API &amp; QA Sentinel v2.1</mark> (local Chrome MV3 API profiler, CSV/JSON page scraper &amp; visual bug reporter, 7/7 tests).`,
    stats: [
      { k: "PWA BUILD", v: "Sprint0 Mobile (11/11 Tests)" },
      { k: "CHROME MV3", v: "API & QA Sentinel v2.1 (7/7 Tests)" },
      { k: "CORE STACK", v: "Python • TS • JS • PHP / Laravel" }
    ],
    color: "#60a5fa",
    type: "matrix",
    cta: true
  }
];

const stars = Array.from({ length: 260 }, (_, i) => {
  const s = (n) => Math.sin(i * 127.1 + n * 311.7) * 43758.5453 % 1;
  return {
    x: (Math.abs(s(1)) - 0.5) * 2.5,
    y: (Math.abs(s(2)) - 0.5) * 2.5,
    z: Math.abs(s(3)),
    r: 0.9 + Math.abs(s(4)) * 2.4
  };
});

function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resize);
resize();

let activeUnivIdx = -1;
function updateStoryOverlay(frame) {
  const idx = Math.max(0, universes.findIndex((u) => frame >= u.start && frame < u.end));
  const u = universes[idx];
  document.documentElement.style.setProperty("--accent", u.color);
  if (sceneBadge) sceneBadge.textContent = u.badge;
  if (frameCounter) frameCounter.textContent = `FRAME ${String(Math.round(frame)).padStart(3, "0")} / ${TOTAL_FRAMES}`;
  if (scrubber) scrubber.value = String(Math.round(frame));
  tlSteps.forEach((b, i) => b.classList.toggle("active", i === idx));

  const localT = (frame - u.start) / Math.max(1, u.end - u.start);
  const fadeIn = idx === 0 ? 1 : Math.min(1, localT * 7);
  const fadeOut = idx === universes.length - 1 ? 1 : Math.min(1, (1 - localT) * 7);
  const edgeFade = Math.min(fadeIn, fadeOut);
  const scale = 0.95 + Math.min(1, localT) * 0.05;
  if (hudStory) {
    hudStory.style.opacity = String(Math.max(0.25, Math.min(1, edgeFade)));
    hudStory.style.transform = `scale(${scale.toFixed(3)})`;
  }

  if (idx !== activeUnivIdx) {
    activeUnivIdx = idx;
    if (storyKicker) storyKicker.textContent = u.kicker;
    if (storyTitle) storyTitle.textContent = u.title;
    if (storyCopy) storyCopy.innerHTML = u.copy;
    if (storyTags) {
      storyTags.innerHTML = u.stats
        .map((st) => `<div class="stat"><span>${st.k}</span><strong>${st.v}</strong></div>`)
        .join("");
    }
    if (storyCta) storyCta.classList.toggle("hidden", !u.cta);
  }
}

function drawPerspectiveFloor(w, h, cx, cy, frame, color) {
  const horizon = cy + h * 0.14;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  // Vertical perspective spokes
  for (let i = -8; i <= 8; i++) {
    ctx.globalAlpha = 0.14;
    ctx.beginPath();
    ctx.moveTo(cx + i * 24, horizon);
    ctx.lineTo(cx + i * (w * 0.19), h);
    ctx.stroke();
  }
  // Scrolling horizon depth ribs
  for (let j = 0; j < 9; j++) {
    const t = ((j / 9) + (frame * 0.018)) % 1;
    const y = horizon + Math.pow(t, 2.2) * (h - horizon);
    ctx.globalAlpha = t * 0.25;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawFrame(frame) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const cx = w / 2;
  const cy = h / 2;
  const idx = Math.max(0, universes.findIndex((u) => frame >= u.start && frame < u.end));
  const u = universes[idx];
  const localT = (frame - u.start) / Math.max(1, u.end - u.start);

  ctx.clearRect(0, 0, w, h);

  // Volumetric Atmosphere Bloom behind focal point
  const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.55);
  grad.addColorStop(0, u.color + "26");
  grad.addColorStop(0.45, u.color + "0a");
  grad.addColorStop(1, "transparent");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // 3D Horizon Grid Texture
  drawPerspectiveFloor(w, h, cx, cy, frame, u.color);

  // 3D Z-Warp Stars synced directly to frame
  const warpSpeed = 0.016;
  for (const st of stars) {
    const z = ((st.z - frame * warpSpeed) % 1 + 1) % 1 || 0.001;
    const pz = ((st.z - (frame - 2) * warpSpeed) % 1 + 1) % 1 || 0.001;
    const sx = cx + (st.x / z) * cx;
    const sy = cy + (st.y / z) * cy;
    const px = cx + (st.x / pz) * cx;
    const py = cy + (st.y / pz) * cy;
    if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) continue;
    ctx.strokeStyle = u.color;
    ctx.globalAlpha = Math.min(0.9, (1 - z) * 0.95);
    ctx.lineWidth = Math.max(0.8, (1 - z) * st.r);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(sx, sy);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // High-contrast Concentric Portal Diving Rings
  const portalCount = 7;
  for (let i = 0; i < portalCount; i++) {
    const depth = ((i / portalCount) + localT * 1.4) % 1;
    const radius = Math.pow(depth, 1.75) * Math.max(w, h) * 0.85;
    ctx.strokeStyle = u.color;
    ctx.globalAlpha = (1 - depth) * 0.42;
    ctx.lineWidth = 1.2 + (1 - depth) * 2.2;
    ctx.beginPath();
    if (u.type === "wormhole" || u.type === "radar") {
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    } else if (u.type === "tunnels" || u.type === "matrix") {
      const rw = radius * 1.55;
      const rh = radius * 0.92;
      ctx.rect(cx - rw / 2, cy - rh / 2, rw, rh);
    } else {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(frame * 0.014 + i * 0.22);
      ctx.rect(-radius * 0.65, -radius * 0.65, radius * 1.3, radius * 1.3);
      ctx.restore();
    }
    ctx.stroke();
  }

  // Distinct Per-Universe Foreground Architecture
  ctx.strokeStyle = u.color;
  ctx.fillStyle = u.color;
  if (u.type === "wormhole") {
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 8]);
    ctx.beginPath();
    ctx.arc(cx, cy, Math.min(w, h) * 0.36, frame * 0.02, frame * 0.02 + Math.PI * 1.85);
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (u.type === "constellation") {
    const pts = Array.from({ length: 6 }, (_, i) => {
      const ang = (i / 6) * Math.PI * 2 + frame * 0.025;
      const rad = Math.min(w, h) * 0.38;
      return [cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad * 0.72];
    });
    ctx.lineWidth = 1.4;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        ctx.globalAlpha = 0.32;
        ctx.beginPath();
        ctx.moveTo(pts[i][0], pts[i][1]);
        ctx.lineTo(pts[j][0], pts[j][1]);
        ctx.stroke();
      }
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      ctx.arc(pts[i][0], pts[i][1], 5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (u.type === "radar") {
    const sweep = frame * 0.08;
    const rad = Math.min(w, h) * 0.4;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rad, sweep, sweep + 0.6);
    ctx.closePath();
    ctx.globalAlpha = 0.22;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function getMaxScroll() {
  return Math.max(1, track.scrollHeight - window.innerHeight);
}

window.addEventListener("scroll", () => {
  if (playing) return;
  const pct = Math.max(0, Math.min(1, window.scrollY / getMaxScroll()));
  targetFrame = pct * TOTAL_FRAMES;
}, { passive: true });

if (scrubber) {
  scrubber.addEventListener("input", () => {
    playing = false;
    if (playBtn) {
      playBtn.classList.remove("playing");
      playBtn.innerHTML = "&#9654; PLAY";
    }
    const f = Number(scrubber.value);
    targetFrame = f;
    window.scrollTo({ top: (f / TOTAL_FRAMES) * getMaxScroll(), behavior: "instant" });
  });
}

tlSteps.forEach((btn) => {
  btn.addEventListener("click", () => {
    playing = false;
    if (playBtn) {
      playBtn.classList.remove("playing");
      playBtn.innerHTML = "&#9654; PLAY";
    }
    const f = Number(btn.dataset.frame);
    targetFrame = f;
    window.scrollTo({ top: (f / TOTAL_FRAMES) * getMaxScroll(), behavior: "smooth" });
  });
});

if (playBtn) {
  playBtn.addEventListener("click", () => {
    playing = !playing;
    if (currentFrame >= TOTAL_FRAMES - 2) {
      currentFrame = 0;
      targetFrame = 0;
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    playBtn.classList.toggle("playing", playing);
    playBtn.innerHTML = playing ? "&#10074;&#10074; PAUSE" : "&#9654; PLAY";
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === " " && playBtn) {
    e.preventDefault();
    playBtn.click();
  }
});

function loop(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;

  if (playing) {
    targetFrame += dt * 16;
    if (targetFrame >= TOTAL_FRAMES) {
      targetFrame = TOTAL_FRAMES;
      playing = false;
      if (playBtn) {
        playBtn.classList.remove("playing");
        playBtn.innerHTML = "&#9654; REPLAY";
      }
    }
    window.scrollTo({ top: (targetFrame / TOTAL_FRAMES) * getMaxScroll(), behavior: "instant" });
  }

  currentFrame += (targetFrame - currentFrame) * (1 - Math.exp(-14 * dt));
  drawFrame(currentFrame);
  updateStoryOverlay(currentFrame);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
