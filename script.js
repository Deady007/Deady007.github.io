// Hero Fact Cycler
const facts = [
  "Currently shaping AI ERP, ISO 17025 compliance & HRMS automation at Fiscal Ox.",
  "Built Atlas Copilot on Linux connecting Sprint0, Notion, Slack, Gmail & Obsidian.",
  "Shipped API & QA Sentinel v2.1.0 — local MV3 network profiler, page scraper & QA reporter.",
  "Hands-on with AWS, Cloudflare tunnels, Docker, homelab OSes & IP networking.",
  "Completed Tata Group Cybersecurity Analyst & Deloitte Data Analytics simulations.",
  "BCA graduate from MSU Baroda (2022–2025) with Laravel, Python & TypeScript roots."
];
let factIndex = 0;
const factEl = document.getElementById("fact-display");
const cycleBtn = document.getElementById("cycle-fact-btn");
if (cycleBtn && factEl) {
  cycleBtn.addEventListener("click", () => {
    factIndex = (factIndex + 1) % facts.length;
    factEl.textContent = facts[factIndex];
  });
}

// 01 Product Vector Diagrams (minimal text, pure vector graphics)
const productVectors = {
  erp: `
    <svg class="vector-svg" viewBox="0 0 420 210" role="img" aria-label="AI ERP Vector Diagram">
      <path class="vec-flow" d="M 110 60 L 170 60" />
      <path class="vec-flow" d="M 250 60 L 310 60" />
      <path class="vec-flow" d="M 210 100 L 210 135" />
      <rect class="vec-box vec-accent" x="20" y="25" width="90" height="70" rx="12" />
      <circle class="vec-pulse" cx="65" cy="52" r="7" />
      <text class="vec-lbl" x="65" y="78">AI PLANNER</text>

      <rect class="vec-box" x="170" y="25" width="80" height="70" rx="12" />
      <rect class="vec-inner" x="192" y="42" width="36" height="18" rx="4" />
      <text class="vec-lbl" x="210" y="78">P2P AGENTS</text>

      <rect class="vec-box" x="310" y="25" width="90" height="70" rx="12" />
      <text class="vec-lbl" x="355" y="64">DOC CTRL</text>

      <rect class="vec-box" x="140" y="135" width="140" height="52" rx="12" />
      <text class="vec-lbl" x="210" y="165">FORMAT DESIGNER</text>
    </svg>
  `,
  iso: `
    <svg class="vector-svg" viewBox="0 0 420 210" role="img" aria-label="ISO 17025 Vector Diagram">
      <circle class="vec-ring-dash" cx="210" cy="105" r="76" />
      <path class="vec-shield" d="M 210 62 L 246 78 V 110 C 246 132 230 148 210 155 C 190 148 174 132 174 110 V 78 Z" />
      <text class="vec-lbl" x="210" y="112">ISO 17025</text>
      <circle class="vec-node" cx="110" cy="105" r="6" />
      <text class="vec-tag" x="68" y="109">AUDIT TRAIL</text>
      <circle class="vec-node" cx="310" cy="105" r="6" />
      <text class="vec-tag" x="356" y="109">COMPLIANCE</text>
    </svg>
  `,
  hrms: `
    <svg class="vector-svg" viewBox="0 0 420 210" role="img" aria-label="HRMS Vector Diagram">
      <line class="vec-flow" x1="35" y1="160" x2="385" y2="160" />
      <rect class="vec-bar" x="55" y="95" width="48" height="65" rx="6" />
      <text class="vec-tag" x="79" y="182">PAYROLL</text>

      <rect class="vec-bar" x="140" y="55" width="48" height="105" rx="6" />
      <text class="vec-tag" x="164" y="182">KPI</text>

      <rect class="vec-bar" x="225" y="80" width="48" height="80" rx="6" />
      <text class="vec-tag" x="249" y="182">SHIFTS</text>

      <rect class="vec-bar" x="310" y="42" width="48" height="118" rx="6" />
      <text class="vec-tag" x="334" y="182">LEAVE AI</text>
    </svg>
  `
};

const modVector = document.getElementById("mod-vector");
const modTabs = document.querySelectorAll("[data-module]");

function renderModule(key) {
  if (modVector && productVectors[key]) {
    modVector.innerHTML = productVectors[key];
  }
}

modTabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    modTabs.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderModule(btn.dataset.module);
  });
});
renderModule("erp");

// 02 Atlas Interactive SVG Node-Flow
const wfLinks = [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4]];
const wfMap = document.getElementById("wf-map");
const wfPaths = document.getElementById("wf-paths");
const wfToken = document.getElementById("wf-token");
const wfNodeEls = Array.from(document.querySelectorAll("#wf-map .wf-node"));
const wfStatus = document.getElementById("wf-status");
const wfRunBtn = document.getElementById("wf-run-btn");
const wfResetBtn = document.getElementById("wf-reset-btn");

let pathEls = [];
let running = false;

function drawEdges() {
  if (!wfMap || !wfPaths || wfNodeEls.length < 5) return;
  const mr = wfMap.getBoundingClientRect();
  wfPaths.innerHTML = "";
  pathEls = wfLinks.map(([aIdx, bIdx]) => {
    const a = wfNodeEls[aIdx].getBoundingClientRect();
    const b = wfNodeEls[bIdx].getBoundingClientRect();
    const x1 = a.left - mr.left + a.width / 2;
    const y1 = a.bottom - mr.top;
    const x2 = b.left - mr.left + b.width / 2;
    const y2 = b.top - mr.top;
    const dy = Math.max(18, (y2 - y1) * 0.5);
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`);
    wfPaths.appendChild(p);
    return p;
  });
}

function selectWfNode(idx) {
  wfNodeEls.forEach((el, i) => el.classList.toggle("active", i === idx));
}

wfNodeEls.forEach((el) => {
  el.addEventListener("click", () => { if (!running) selectWfNode(Number(el.dataset.wf)); });
});

function animateEdge(pathEl, ms = 420) {
  return new Promise((resolve) => {
    if (!pathEl || !wfToken) return resolve();
    pathEl.classList.add("lit");
    wfToken.classList.add("show");
    const len = pathEl.getTotalLength();
    const start = performance.now();
    function frame(now) {
      if (!running) return resolve();
      const t = Math.min(1, (now - start) / ms);
      const pt = pathEl.getPointAtLength(len * t);
      wfToken.setAttribute("cx", pt.x);
      wfToken.setAttribute("cy", pt.y);
      if (t < 1) requestAnimationFrame(frame);
      else resolve();
    }
    requestAnimationFrame(frame);
  });
}

const wfLabels = ["CAPTURE", "ATLAS", "SPRINT0", "NOTION/SLACK", "GIT+OBSIDIAN"];

async function runFlow() {
  if (running) return;
  running = true;
  drawEdges();
  pathEls.forEach((p) => p.classList.remove("lit"));
  const order = [0, 1, 2, 3, 4];
  const edgeMap = [null, 0, 1, 2, 3];
  for (let s = 0; s < order.length; s++) {
    if (!running) break;
    const idx = order[s];
    if (edgeMap[s] !== null) await animateEdge(pathEls[edgeMap[s]]);
    if (idx === 4 && pathEls[4]) pathEls[4].classList.add("lit");
    selectWfNode(idx);
    if (wfStatus) wfStatus.textContent = `RUNNING • ${wfLabels[idx]}`;
    await new Promise((r) => setTimeout(r, 380));
  }
  if (wfToken) wfToken.classList.remove("show");
  if (wfStatus && running) wfStatus.textContent = "SYNCED";
  running = false;
}

if (wfRunBtn) wfRunBtn.addEventListener("click", runFlow);
if (wfResetBtn) {
  wfResetBtn.addEventListener("click", () => {
    running = false;
    pathEls.forEach((p) => p.classList.remove("lit"));
    if (wfToken) wfToken.classList.remove("show");
    selectWfNode(0);
    if (wfStatus) wfStatus.textContent = "IDLE";
  });
}
window.addEventListener("resize", drawEdges);
window.addEventListener("load", drawEdges);
drawEdges();

// Keyboard Section Expedition (Enter / ArrowDown -> Next, ArrowUp -> Prev) & Live Glowing Scroll Rail
// Gamified Chapter HUD, Smooth Custom Scroll, Slow Storyteller Typewriter & Pixel Pet Companion
const sections = Array.from(document.querySelectorAll("main > section"));
const railDots = Array.from(document.querySelectorAll(".rail-dot"));
const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
const railFill = document.getElementById("rail-fill");
const hudLabel = document.getElementById("hud-label");
const hudFill = document.getElementById("hud-fill");
const companion = document.getElementById("companion");

const visited = new Set([0]);
const typedDone = new Set([0]); // Cover (0) is already unlocked
let unlockedUpTo = 1; // Intro (1) starts unlocked
let typingTimer = null;
let autoScrolling = false;
let activeTypingIdx = null;

function smoothScrollTo(targetY, duration = 1050, onDone) {
  autoScrolling = true;
  const startY = window.scrollY;
  const diff = targetY - startY;
  const startT = performance.now();
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }
  function frame(now) {
    const t = Math.min(1, (now - startT) / duration);
    window.scrollTo({ top: Math.round(startY + diff * easeInOutCubic(t)), behavior: "instant" });
    if (t < 1) requestAnimationFrame(frame);
    else {
      autoScrolling = false;
      if (onDone) onDone();
    }
  }
  requestAnimationFrame(frame);
}

function scrollToSection(idx, onDone) {
  const sec = sections[idx];
  if (!sec || idx > unlockedUpTo) return;
  const top = Math.max(0, sec.offsetTop - 68);
  smoothScrollTo(top, 1050, () => {
    sec.classList.add("revealed");
    updateHud(idx);
    if (onDone) onDone();
    else if (idx >= 1 && !typedDone.has(idx)) typeChapter(idx);
  });
}

function updateHud(activeIdx) {
  if (activeIdx <= unlockedUpTo) visited.add(activeIdx);
  railDots.forEach((d, i) => {
    d.classList.toggle("active", i === activeIdx);
    d.classList.toggle("visited", visited.has(i));
    d.classList.toggle("locked", i > unlockedUpTo);
  });
  // Update top nav lock states (nav indices map to sections 2..7)
  navLinks.forEach((a) => {
    const targetId = a.getAttribute("href")?.slice(1);
    const sIdx = sections.findIndex((s) => s.id === targetId);
    if (sIdx >= 0) a.classList.toggle("locked", sIdx > unlockedUpTo);
  });

  const count = visited.size - 1;
  const total = sections.length - 1;
  if (hudLabel) {
    hudLabel.textContent =
      count >= total && typedDone.size >= sections.length
        ? `COMPLETE ${total}/${total} ✓`
        : `CHAPTER ${String(Math.max(0, count)).padStart(2, "0")}/${String(total).padStart(2, "0")}`;
  }
  if (hudFill) {
    hudFill.style.width = `${Math.max(8, (visited.size / sections.length) * 100)}%`;
  }
}

function applyLocks() {
  sections.forEach((sec, i) => {
    if (i === 0) return;
    if (i <= unlockedUpTo) {
      sec.classList.remove("chapter-locked");
      sec.classList.add("chapter-unlocked");
    } else {
      sec.classList.add("chapter-locked");
      sec.classList.remove("chapter-unlocked");
    }
  });
  updateHud(getCurrentSectionIndex());
}

document.querySelectorAll(".story-line").forEach((p) => {
  const wrapChars = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const wWrap = document.createElement("span");
          wWrap.className = "word-wrap";
          for (const ch of part) {
            const sp = document.createElement("span");
            sp.className = "c";
            sp.textContent = ch;
            wWrap.appendChild(sp);
          }
          frag.appendChild(wWrap);
        }
      });
      node.replaceWith(frag);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(wrapChars);
    }
  };
  Array.from(p.childNodes).forEach(wrapChars);
});

// 60+ FPS VSync Storyteller & Companion Spring Loop
// 60+ FPS VSync Storyteller, Pixel Pets, Glitter Canvas & Config Flyout
let petX = window.innerWidth * 0.5;
let petY = window.innerHeight * 0.4;
let targetPetDocX = petX;
let targetPetDocY = petY;
let petActive = false;
let petReturning = false;
let lastFrameT = performance.now();

let speedScale = 1;
const fx = { glow: true, glitter: true, trail: false };

const companionSprites = {
  fox: `
    <rect x="3" y="1" width="2" height="3" fill="currentColor"/>
    <rect x="11" y="1" width="2" height="3" fill="currentColor"/>
    <rect x="3" y="4" width="10" height="7" fill="currentColor"/>
    <rect x="4" y="11" width="8" height="3" fill="currentColor"/>
    <rect x="5" y="6" width="2" height="2" fill="#090808"/>
    <rect x="9" y="6" width="2" height="2" fill="#090808"/>
    <rect x="4" y="8" width="1" height="1" fill="#f4f4f6"/>
    <rect x="11" y="8" width="1" height="1" fill="#f4f4f6"/>
    <rect x="1" y="9" width="2" height="2" fill="currentColor"/>
    <rect x="4" y="14" width="2" height="2" fill="currentColor"/>
    <rect x="10" y="14" width="2" height="2" fill="currentColor"/>
  `,
  ghost: `
    <rect x="4" y="2" width="8" height="2" fill="currentColor"/>
    <rect x="3" y="4" width="10" height="8" fill="currentColor"/>
    <rect x="3" y="12" width="2" height="2" fill="currentColor"/>
    <rect x="7" y="12" width="2" height="2" fill="currentColor"/>
    <rect x="11" y="12" width="2" height="2" fill="currentColor"/>
    <rect x="5" y="6" width="2" height="2" fill="#090808"/>
    <rect x="9" y="6" width="2" height="2" fill="#090808"/>
  `,
  spark: `
    <rect x="7" y="1" width="2" height="14" fill="currentColor"/>
    <rect x="1" y="7" width="14" height="2" fill="currentColor"/>
    <rect x="4" y="4" width="8" height="8" fill="currentColor"/>
    <rect x="6" y="6" width="4" height="4" fill="#f4f4f6"/>
  `,
  pen: `
    <rect x="11" y="1" width="3" height="3" fill="currentColor"/>
    <rect x="9" y="3" width="3" height="3" fill="currentColor"/>
    <rect x="7" y="5" width="3" height="3" fill="currentColor"/>
    <rect x="5" y="7" width="3" height="3" fill="currentColor"/>
    <rect x="3" y="9" width="3" height="3" fill="currentColor"/>
    <rect x="2" y="12" width="2" height="2" fill="#f4f4f6"/>
  `
};

// Glitter Sparkle Canvas Particle System
const fxCanvas = document.getElementById("fx-canvas");
const fxCtx = fxCanvas ? fxCanvas.getContext("2d") : null;
const particles = [];

function resizeFx() {
  if (!fxCanvas) return;
  fxCanvas.width = window.innerWidth;
  fxCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeFx);
resizeFx();

function spawnGlitter(x, y, count = 3) {
  if (!fx.glitter || !fxCtx) return;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: x + (Math.random() - 0.5) * 14,
      y: y + (Math.random() - 0.5) * 14,
      vx: (Math.random() - 0.5) * 55,
      vy: -20 - Math.random() * 45,
      life: 0.55 + Math.random() * 0.35,
      maxLife: 0.9,
      size: 2 + Math.floor(Math.random() * 3)
    });
  }
}

document.body.classList.add("fx-glow");

function setCompanionTarget(el, isStartOfLine = false) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  targetPetDocX = Math.max(8, Math.min(window.innerWidth - 52, isStartOfLine ? r.left - 18 : r.right + 6));
  targetPetDocY = r.top + window.scrollY - 16;
  if (!autoScrolling && (r.top < 84 || r.bottom > window.innerHeight - 64)) {
    const targetY = Math.max(0, Math.min(getMaxAllowedY(), window.scrollY + r.top - window.innerHeight * 0.42));
    smoothScrollTo(targetY, 550);
  }
  if (!isStartOfLine) spawnGlitter(r.right + 4, r.top + 8, 2);
}

function getCharDelay(ch) {
  let base = 54;
  if (/[.!?—]/.test(ch)) base = 310;
  else if (/[,;:]/.test(ch)) base = 185;
  return base * speedScale;
}

function petLoop(now) {
  const dt = Math.min(0.05, (now - lastFrameT) / 1000);
  lastFrameT = now;

  if (companion && petActive) {
    const targetViewY = targetPetDocY - window.scrollY;
    const rate = petReturning ? 7.5 : 16;
    const ease = 1 - Math.exp(-rate * dt);
    petX += (targetPetDocX - petX) * ease;
    petY += (targetViewY - petY) * ease;
    companion.style.transform = `translate3d(${petX.toFixed(1)}px, ${petY.toFixed(1)}px, 0)`;
  }

  if (fxCtx && fxCanvas) {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      fxCtx.globalAlpha = Math.max(0, p.life / p.maxLife);
      fxCtx.fillStyle = p.size > 3 ? "#f4f4f6" : "#60a5fa";
      fxCtx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    }
    fxCtx.globalAlpha = 1;
  }

  requestAnimationFrame(petLoop);
}
requestAnimationFrame(petLoop);

// Studio Flyout Controls (Speed, Companion Sprite, FX Toggles, Skip Chapter / All)
const studioTrigger = document.getElementById("studio-trigger");
const studioFlyout = document.getElementById("studio-flyout");
const studioClose = document.getElementById("studio-close");
const companionSvg = document.getElementById("companion-svg");

if (studioTrigger && studioFlyout) {
  studioTrigger.addEventListener("click", () => {
    const hidden = studioFlyout.classList.toggle("hidden");
    studioTrigger.setAttribute("aria-expanded", String(!hidden));
  });
}
if (studioClose && studioFlyout && studioTrigger) {
  studioClose.addEventListener("click", () => {
    studioFlyout.classList.add("hidden");
    studioTrigger.setAttribute("aria-expanded", "false");
  });
}

document.querySelectorAll("#speed-btns .tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#speed-btns .tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    speedScale = Number(btn.dataset.speed) || 1;
  });
});

document.querySelectorAll("#pet-btns .tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#pet-btns .tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const sprite = companionSprites[btn.dataset.pet];
    if (companionSvg && sprite) companionSvg.innerHTML = sprite;
  });
});

document.querySelectorAll("#fx-btns .tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.fx;
    fx[key] = !fx[key];
    btn.classList.toggle("active", fx[key]);
    document.body.classList.toggle("fx-glow", fx.glow);
    document.body.classList.toggle("fx-soft", fx.trail);
    if (companion) companion.classList.toggle("no-glow", !fx.glow);
  });
});

function skipCurrentChapter() {
  const cur = getCurrentSectionIndex();
  const targetIdx = activeTypingIdx ?? Math.min(cur, unlockedUpTo);
  const sec = sections[targetIdx];
  if (!sec || targetIdx === 0) return;

  activeTypingIdx = null;
  typedDone.add(targetIdx);
  sec.querySelectorAll(".story-line .c").forEach((c) => c.classList.add("on"));
  sec.querySelectorAll(".story-line mark.hl .word-wrap").forEach((w) => w.classList.add("lit"));
  unlockedUpTo = Math.max(unlockedUpTo, targetIdx + 1);
  applyLocks();
if (hasSeenStory()) {
  skipAllChapters();
}
  if (targetIdx + 1 < sections.length) {
    flyCompanionToSection(targetIdx + 1, () => typeChapter(targetIdx + 1));
  } else {
    petActive = false;
    if (companion) companion.classList.remove("active");
  }
}

const skipLineBtn = document.getElementById("skip-line-btn");
if (skipLineBtn) skipLineBtn.addEventListener("click", skipCurrentChapter);
const unlockAllBtn = document.getElementById("unlock-all-btn");
if (unlockAllBtn) unlockAllBtn.addEventListener("click", skipAllChapters);

function flyCompanionToSection(nextIdx, callback) {
  const sec = sections[nextIdx];
  const firstChar = sec?.querySelector(".story-line .c");
  if (!sec || !companion || !firstChar) {
    scrollToSection(nextIdx, callback);
    return;
  }
  petActive = true;
  petReturning = true;
  companion.classList.add("active");

  const r = firstChar.getBoundingClientRect();
  targetPetDocX = r.left - 24;
  targetPetDocY = r.top + window.scrollY - 16;

  scrollToSection(nextIdx, () => {
    petReturning = false;
    if (callback) callback();
  });
}

const STORY_SEEN_KEY = "vp_companion_seen_v1";
const markStorySeen = () => { try { localStorage.setItem(STORY_SEEN_KEY, "1"); } catch {} };
const hasSeenStory = () => { try { return localStorage.getItem(STORY_SEEN_KEY) === "1"; } catch { return false; } };

function typeChapter(secIdx) {
  const sec = sections[secIdx];
  if (!sec || typedDone.has(secIdx) || activeTypingIdx === secIdx) return;
  markStorySeen();
  activeTypingIdx = secIdx;

  const chars = Array.from(sec.querySelectorAll(".story-line .c"));
  if (chars.length === 0) {
    typedDone.add(secIdx);
    activeTypingIdx = null;
    unlockedUpTo = Math.max(unlockedUpTo, secIdx + 1);
    applyLocks();
if (hasSeenStory()) {
  skipAllChapters();
}
    return;
  }

  let cIdx = 0;
  let lastCharY = chars[0].getBoundingClientRect().top + window.scrollY;
  let pausedForReturn = false;
  let nextAt = performance.now() + (autoScrolling ? 450 : 250);
  petActive = true;
  petReturning = false;
  if (companion) {
    const firstRect = chars[0].getBoundingClientRect();
    if (!companion.classList.contains("active")) {
      petX = firstRect.left - 24;
      petY = firstRect.top - 16;
      companion.classList.add("active");
    }
  }

  function frame(now) {
    if (activeTypingIdx !== secIdx) return;
    if (now >= nextAt) {
      if (cIdx >= chars.length) {
        typedDone.add(secIdx);
        activeTypingIdx = null;
        unlockedUpTo = Math.max(unlockedUpTo, secIdx + 1);
        applyLocks();
if (hasSeenStory()) {
  skipAllChapters();
}
        if (secIdx + 1 < sections.length) {
          setTimeout(() => {
            flyCompanionToSection(secIdx + 1, () => typeChapter(secIdx + 1));
          }, 850);
        } else {
          setTimeout(() => {
            petActive = false;
            if (companion) companion.classList.remove("active");
          }, 600);
        }
        return;
      }

      const chEl = chars[cIdx];
      const chRect = chEl.getBoundingClientRect();
      const chDocY = chRect.top + window.scrollY;

      // Detect line wrap: glide smoothly back to start of next line before typing it
      if (!pausedForReturn && cIdx > 0 && chDocY > lastCharY + 14) {
        pausedForReturn = true;
        petReturning = true;
        setCompanionTarget(chEl, true);
        nextAt = now + 420 * Math.max(0.3, speedScale);
        requestAnimationFrame(frame);
        return;
      }

      pausedForReturn = false;
      petReturning = false;
      lastCharY = chDocY;

      chEl.classList.add("on");
      const wordParent = chEl.closest(".word-wrap");
      if (wordParent && wordParent.parentElement?.classList.contains("hl") && chEl === wordParent.lastElementChild) {
        wordParent.classList.add("lit");
      }
      setCompanionTarget(chEl, false);
      nextAt = now + getCharDelay(chEl.textContent);
      cIdx++;
    }
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

function getMaxAllowedY() {
  if (unlockedUpTo >= sections.length - 1) {
    return document.documentElement.scrollHeight - window.innerHeight;
  }
  return Math.max(0, sections[unlockedUpTo].offsetTop - 68);
}

function clampScroll() {
  if (autoScrolling) return;
  const maxAllowedY = getMaxAllowedY();
  if (window.scrollY > maxAllowedY + 4) {
    window.scrollTo({ top: maxAllowedY, behavior: "instant" });
  }
}

window.addEventListener("wheel", (e) => {
  if (e.deltaY > 0 && window.scrollY >= getMaxAllowedY() - 2) {
    e.preventDefault();
  }
}, { passive: false });

window.addEventListener("scroll", () => {
  clampScroll();
  updateScrollRail();
}, { passive: true });

// Intercept link clicks for Cover CTA, Right Rail, and Top Nav
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href")?.slice(1);
    const targetIdx = sections.findIndex((s) => s.id === id);
    if (targetIdx >= 0) {
      e.preventDefault();
      scrollToSection(Math.min(targetIdx, unlockedUpTo));
    }
  });
});

applyLocks();
if (hasSeenStory()) {
  skipAllChapters();
}

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const idx = sections.indexOf(entry.target);
      if (idx > unlockedUpTo) return;
      entry.target.classList.add("revealed");
      if (idx >= 0) updateHud(idx);
      if (idx >= 1 && !typedDone.has(idx) && !autoScrolling) typeChapter(idx);
    }
  });
}, { threshold: 0.25 });

sections.forEach((sec) => revealObs.observe(sec));

function getCurrentSectionIndex() {
  const mid = window.scrollY + window.innerHeight * 0.4;
  let idx = 0;
  for (let i = 0; i < sections.length; i++) {
    if (sections[i].offsetTop <= mid) idx = i;
  }
  return idx;
}

function updateScrollRail() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
  if (railFill) railFill.style.height = `${pct}%`;

  const activeIdx = getCurrentSectionIndex();
  updateHud(activeIdx);
}

window.addEventListener("load", updateScrollRail);
updateScrollRail();

function skipAllChapters() {
  markStorySeen();
  activeTypingIdx = null;
  petActive = false;
  petReturning = false;
  autoScrolling = false;
  if (companion) companion.classList.remove("active");

  unlockedUpTo = sections.length - 1;
  sections.forEach((sec, i) => {
    visited.add(i);
    typedDone.add(i);
    sec.classList.remove("chapter-locked");
    sec.classList.add("chapter-unlocked", "revealed");
  });

  document.querySelectorAll(".story-line .c").forEach((c) => c.classList.add("on"));
  document.querySelectorAll(".story-line mark.hl .word-wrap").forEach((w) => w.classList.add("lit"));

  const skipBtn = document.getElementById("skip-all-btn");
  if (skipBtn) skipBtn.style.display = "none";
  updateHud(getCurrentSectionIndex());
}

const skipBtn = document.getElementById("skip-all-btn");
if (skipBtn) skipBtn.addEventListener("click", skipAllChapters);

const replayBtn = document.getElementById("replay-story-btn");
if (replayBtn) {
  replayBtn.addEventListener("click", () => {
    activeTypingIdx = null;
    petActive = false;
    petReturning = false;
    if (companion) companion.classList.remove("active");
    visited.clear();
    visited.add(0);
    typedDone.clear();
    typedDone.add(0);
    unlockedUpTo = 1;
    document.querySelectorAll(".story-line .c").forEach((c) => c.classList.remove("on"));
    document.querySelectorAll(".story-line mark.hl .word-wrap").forEach((w) => w.classList.remove("lit"));
    if (skipBtn) skipBtn.style.display = "";
    applyLocks();
    if (studioFlyout && studioTrigger) {
      studioFlyout.classList.add("hidden");
      studioTrigger.setAttribute("aria-expanded", "false");
    }
    scrollToSection(1);
  });
}

document.addEventListener("keydown", (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    skipAllChapters();
    return;
  }

  if (e.key === "Enter" || e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
    if ((e.key === "Enter" || e.key === " ") && (tag === "BUTTON" || tag === "A")) return;
    e.preventDefault();
    const cur = getCurrentSectionIndex();
    const next = Math.min(unlockedUpTo, sections.length - 1, cur + 1);
    scrollToSection(next);
  } else if (e.key === "ArrowUp" || e.key === "PageUp") {
    e.preventDefault();
    const cur = getCurrentSectionIndex();
    const prev = Math.max(0, cur - 1);
    scrollToSection(prev);
  }
});
