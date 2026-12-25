// 360-Frame Scroll-Driven Universe Diving Canvas Engine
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
    kicker: "VADODARA, IN • BCA MSU BARODA '25",
    title: "VIRAL PARMAR",
    copy: "PO / BA at Fiscal Ox • Full-Stack Laravel roots at Deepak Foundation • Scroll or press PLAY to dive.",
    tags: ["FISCAL OX", "MSU BARODA BCA", "LINUX", "CYBER"],
    color: "#60a5fa",
    type: "wormhole"
  },
  {
    start: 60,
    end: 130,
    badge: "UNIVERSE 01 // PRODUCT",
    kicker: "01 / PRODUCT & DELIVERY",
    title: "AI ERP, ISO & HRMS",
    copy: "AI Planner, Procure-to-Pay AI Agents, Format Designer, ISO 17025 Audit Trails, Letters & Payroll Automation, KPI, Shifts & Leave Forecasting.",
    tags: ["AI PLANNER", "P2P AGENTS", "ISO 17025", "AUDIT TRAILS", "PAYROLL & KPI"],
    color: "#38bdf8",
    type: "product"
  },
  {
    start: 130,
    end: 200,
    badge: "UNIVERSE 02 // ATLAS_MCP",
    kicker: "02 / AI WORKFLOWS & MCPs",
    title: "ATLAS COPILOT",
    copy: "Built on Linux connecting Sprint0, Notion, Slack, Gmail & Obsidian through MCPs — turning Wispr Flow voice notes into dev-ready tickets.",
    tags: ["SPRINT0 MCP", "NOTION", "SLACK", "WISPR FLOW", "OBSIDIAN"],
    color: "#818cf8",
    type: "constellation"
  },
  {
    start: 200,
    end: 270,
    badge: "UNIVERSE 03 // HOMELAB",
    kicker: "03 / CLOUD, HOMELAB & NETWORKING",
    title: "TUNNELS & RACKS",
    copy: "Setting up Linux homelab operating systems, Docker containers, IP addressing & LAN routing — exposed securely via Cloudflare Tunnels and AWS.",
    tags: ["CLOUDFLARE", "DOCKER", "LINUX OS", "AWS", "LAN / IP"],
    color: "#34d399",
    type: "tunnels"
  },
  {
    start: 270,
    end: 325,
    badge: "UNIVERSE 04 // SECURITY",
    kicker: "04 / CYBERSECURITY & ANALYTICS",
    title: "DEFENSE & AUDIT",
    copy: "Tata Group Cybersecurity Analyst & Deloitte Data Analytics simulations — applied daily in RBAC permission audits and e-sign trace debugging.",
    tags: ["TATA CYBER", "DELOITTE DA", "RBAC", "E-SIGN AUDIT"],
    color: "#f472b6",
    type: "radar"
  },
  {
    start: 325,
    end: 361,
    badge: "UNIVERSE 05 // SPRINT0 & STACK",
    kicker: "05 / STACK & SPRINT0 MOBILE",
    title: "SHIPPED SYSTEMS",
    copy: "Python, TypeScript, Laravel, React, Node.js, MySQL, MongoDB & Git — powering Sprint0 Mobile PWA (11/11 tests, credits: Fiscal Ox).",
    tags: ["PYTHON", "TYPESCRIPT", "LARAVEL", "NODE PKCE", "11/11 TESTS"],
    color: "#60a5fa",
    type: "matrix",
    cta: true
  }
];

// Deterministic 3D Starfield / Particle Universe
const stars = Array.from({ length: 220 }, (_, i) => {
  const s = (n) => Math.sin(i * 127.1 + n * 311.7) * 43758.5453 % 1;
  return {
    x: (Math.abs(s(1)) - 0.5) * 2.4,
    y: (Math.abs(s(2)) - 0.5) * 2.4,
    z: Math.abs(s(3)),
    r: 0.8 + Math.abs(s(4)) * 2.2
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
  const idx = universes.findIndex((u) => frame >= u.start && frame < u.end);
  const u = universes[Math.max(0, idx)];
  if (sceneBadge) sceneBadge.textContent = u.badge;
  if (frameCounter) frameCounter.textContent = `FRAME ${String(Math.round(frame)).padStart(3, "0")} / ${TOTAL_FRAMES}`;
  if (scrubber) scrubber.value = String(Math.round(frame));
  tlSteps.forEach((b, i) => b.classList.toggle("active", i === idx));

  // Local scene transition fade at boundaries
  const localT = (frame - u.start) / Math.max(1, u.end - u.start);
  const edgeFade = Math.min(1, localT * 6, (1 - localT) * 6 + (u === universes[universes.length - 1] ? 1 : 0));
  const scale = 0.94 + Math.min(1, localT) * 0.06;
  if (hudStory) {
    hudStory.style.opacity = String(Math.max(0.15, Math.min(1, edgeFade)));
    hudStory.style.transform = `scale(${scale.toFixed(3)})`;
  }

  if (idx !== activeUnivIdx) {
    activeUnivIdx = idx;
    if (storyKicker) storyKicker.textContent = u.kicker;
    if (storyTitle) storyTitle.textContent = u.title;
    if (storyCopy) storyCopy.textContent = u.copy;
    if (storyTags) storyTags.innerHTML = u.tags.map((t) => `<span>${t}</span>`).join("");
    if (storyCta) storyCta.classList.toggle("hidden", !u.cta);
  }
}

function drawFrame(frame) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const cx = w / 2;
  const cy = h / 2;
  const idx = Math.max(0, universes.findIndex((u) => frame >= u.start && frame < u.end));
  const u = universes[idx];
  const localT = (frame - u.start) / Math.max(1, u.end - u.start);

  ctx.fillStyle = "#050507";
  ctx.fillRect(0, 0, w, h);

  // Perspective 3D Z-Warp Stars synced directly to frame number (zero jitter backwards/forwards)
  const warpSpeed = 0.015;
  for (const st of stars) {
    const z = ((st.z - frame * warpSpeed) % 1 + 1) % 1 || 0.001;
    const pz = ((st.z - (frame - 1.5) * warpSpeed) % 1 + 1) % 1 || 0.001;
    const sx = cx + (st.x / z) * cx;
    const sy = cy + (st.y / z) * cy;
    const px = cx + (st.x / pz) * cx;
    const py = cy + (st.y / pz) * cy;
    if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) continue;
    const alpha = Math.min(0.85, (1 - z) * 0.9);
    ctx.strokeStyle = u.color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = Math.max(0.6, (1 - z) * st.r);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(sx, sy);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Concentric Portal Diving Rings (diving from Universe to Universe)
  const portalCount = 7;
  for (let i = 0; i < portalCount; i++) {
    const depth = ((i / portalCount) + localT * 1.4) % 1;
    const radius = Math.pow(depth, 1.8) * Math.max(w, h) * 0.85;
    ctx.strokeStyle = u.color;
    ctx.globalAlpha = (1 - depth) * 0.28;
    ctx.lineWidth = 1 + (1 - depth) * 2;
    ctx.beginPath();
    if (u.type === "wormhole" || u.type === "radar") {
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    } else if (u.type === "tunnels" || u.type === "matrix") {
      const rw = radius * 1.5;
      const rh = radius * 0.95;
      ctx.rect(cx - rw / 2, cy - rh / 2, rw, rh);
    } else {
      // Rotating Isometric Hex / Diamond Frame per Universe
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(frame * 0.012 + i * 0.2);
      ctx.rect(-radius * 0.65, -radius * 0.65, radius * 1.3, radius * 1.3);
      ctx.restore();
    }
    ctx.stroke();
  }

  // Scene-Specific Geometric Overlay
  ctx.globalAlpha = 0.22;
  ctx.strokeStyle = u.color;
  ctx.lineWidth = 1.5;
  if (u.type === "constellation") {
    // Rotating 3D MCP Neural Orbit Nodes
    const pts = Array.from({ length: 6 }, (_, i) => {
      const ang = (i / 6) * Math.PI * 2 + frame * 0.025;
      const rad = Math.min(w, h) * 0.34;
      return [cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad * 0.72];
    });
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        ctx.beginPath();
        ctx.moveTo(pts[i][0], pts[i][1]);
        ctx.lineTo(pts[j][0], pts[j][1]);
        ctx.stroke();
      }
      ctx.fillStyle = u.color;
      ctx.beginPath();
      ctx.arc(pts[i][0], pts[i][1], 5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (u.type === "radar") {
    // Scrub-driven Security Radar Sweep
    const sweep = frame * 0.08;
    const rad = Math.min(w, h) * 0.36;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rad, sweep, sweep + 0.55);
    ctx.closePath();
    ctx.fillStyle = u.color;
    ctx.globalAlpha = 0.14;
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
    targetFrame += dt * 16; // ~22.5s seamless 360-frame film dive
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

  // Smooth spring frame interpolation so even manual mouse-wheel steps glide at 60/120fps
  currentFrame += (targetFrame - currentFrame) * (1 - Math.exp(-14 * dt));
  drawFrame(currentFrame);
  updateStoryOverlay(currentFrame);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
