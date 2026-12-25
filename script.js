// Hero Fact Cycler
const facts = [
  "Currently shaping AI ERP, ISO 17025 compliance & HRMS automation at Fiscal Ox.",
  "Built Atlas Copilot on Linux connecting Sprint0, Notion, Slack, Gmail & Obsidian.",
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
const sections = Array.from(document.querySelectorAll("main > section"));
const railDots = Array.from(document.querySelectorAll(".rail-dot"));
const railFill = document.getElementById("rail-fill");
const hudLabel = document.getElementById("hud-label");
const hudFill = document.getElementById("hud-fill");
const visited = new Set([0]);

function updateHud(activeIdx) {
  visited.add(activeIdx);
  railDots.forEach((d, i) => {
    d.classList.toggle("active", i === activeIdx);
    d.classList.toggle("visited", visited.has(i));
  });
  const count = visited.size - 1; // chapters 01..07 after cover
  const total = sections.length - 1;
  if (hudLabel) {
    hudLabel.textContent = count >= total ? `COMPLETE ${total}/${total} ✓` : `CHAPTER ${String(count).padStart(2, "0")}/${String(total).padStart(2, "0")}`;
  }
  if (hudFill) {
    hudFill.style.width = `${Math.max(8, (visited.size / sections.length) * 100)}%`;
  }
}

// Word-by-word Slow Typewriter + Flying Companion + Sequential Chapter Unlock
const companion = document.getElementById("companion");
const typedDone = new Set([0]); // Cover (0) is already unlocked
let unlockedUpTo = 1; // Intro (1) starts unlocked
let typingTimer = null;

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
}

document.querySelectorAll(".story-line").forEach((p) => {
  const wrapWords = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const sp = document.createElement("span");
          sp.className = "w";
          sp.textContent = part;
          frag.appendChild(sp);
        }
      });
      node.replaceWith(frag);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(wrapWords);
    }
  };
  Array.from(p.childNodes).forEach(wrapWords);
});

function moveCompanionTo(el) {
  if (!companion || !el) return;
  const r = el.getBoundingClientRect();
  if (r.top < 0 || r.bottom > window.innerHeight) {
    window.scrollTo({ top: Math.max(0, window.scrollY + r.top - window.innerHeight * 0.45), behavior: "smooth" });
  }
  companion.classList.add("active");
  companion.style.transform = `translate3d(${Math.round(r.right + 6)}px, ${Math.round(r.top - 4)}px, 0)`;
}

function typeChapter(secIdx) {
  const sec = sections[secIdx];
  if (!sec || typedDone.has(secIdx)) return;
  const words = Array.from(sec.querySelectorAll(".story-line .w"));
  if (words.length === 0) {
    typedDone.add(secIdx);
    unlockedUpTo = Math.max(unlockedUpTo, secIdx + 1);
    applyLocks();
    return;
  }

  let wIdx = 0;
  clearInterval(typingTimer);
  typingTimer = setInterval(() => {
    if (wIdx >= words.length) {
      clearInterval(typingTimer);
      typedDone.add(secIdx);
      unlockedUpTo = Math.max(unlockedUpTo, secIdx + 1);
      applyLocks();
      if (companion) companion.classList.remove("active");
      // Smoothly advance to the newly unlocked next chapter after a brief pause
      if (secIdx + 1 < sections.length) {
        setTimeout(() => {
          sections[secIdx + 1].scrollIntoView({ behavior: "smooth" });
        }, 650);
      }
      return;
    }
    const w = words[wIdx];
    w.classList.add("on");
    moveCompanionTo(w);
    wIdx++;
  }, 165);
}

// Hard scroll-clamp so user cannot scroll past the active locked chapter
window.addEventListener("scroll", () => {
  if (unlockedUpTo < sections.length - 1) {
    const maxAllowedY = Math.max(0, sections[unlockedUpTo].offsetTop - 68);
    if (window.scrollY > maxAllowedY + 8) {
      window.scrollTo({ top: maxAllowedY, behavior: "instant" });
    }
  }
}, { passive: true });

applyLocks();

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const idx = sections.indexOf(entry.target);
      if (idx > unlockedUpTo) return;
      entry.target.classList.add("revealed");
      if (idx >= 0) updateHud(idx);
      if (idx >= 1 && !typedDone.has(idx)) typeChapter(idx);
    }
  });
}, { threshold: 0.28 });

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

window.addEventListener("scroll", updateScrollRail, { passive: true });
window.addEventListener("load", updateScrollRail);
updateScrollRail();

document.addEventListener("keydown", (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

  if (e.key === "Enter" || e.key === "ArrowDown" || e.key === "PageDown") {
    if (e.key === "Enter" && (tag === "BUTTON" || tag === "A")) return;
    e.preventDefault();
    const cur = getCurrentSectionIndex();
    const next = Math.min(unlockedUpTo, sections.length - 1, cur + 1);
    sections[next]?.scrollIntoView({ behavior: "smooth" });
  } else if (e.key === "ArrowUp" || e.key === "PageUp") {
    e.preventDefault();
    const cur = getCurrentSectionIndex();
    const prev = Math.max(0, cur - 1);
    sections[prev]?.scrollIntoView({ behavior: "smooth" });
  }
});
