const facts = [
  "Currently owning ERP & ISO 17025 LIMS delivery at Fiscal Ox (Jul 2025–Present).",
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

const modules = {
  erp: {
    stamp: "SCOPE: LIVE + DEMO",
    id: "MOD-01",
    title: "Pharma API ERP & SCM",
    desc: "End-to-end flow from Purchase Request and GRN to FEFO lot allocation, batch execution, and thermal ZPL/HTML label printing.",
    tags: ["FEFO_LOTS", "BATCH_PLAN", "ZPL / HTML"]
  },
  lims: {
    stamp: "ISO 17025",
    id: "MOD-02",
    title: "ISO 17025 LIMS & Asset Hub",
    desc: "Sample-to-COA workflows, calculation sheets, measurement uncertainty, calibration records, daily verification, and competency matrices.",
    tags: ["COA_FLOW", "CALC_SHEETS", "CALIBRATION"]
  },
  hrms: {
    stamp: "ACCESS & STAFF",
    id: "MOD-03",
    title: "Enterprise HRMS",
    desc: "Employee records, role-based access control, training evaluations, and staff authorization workflows.",
    tags: ["RBAC_ROLES", "TRAINING", "AUTH_MATRIX"]
  }
};

const stage = document.getElementById("module-stage");
const tabBtns = document.querySelectorAll(".tab-btn");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mod = modules[btn.dataset.module];
    if (!mod || !stage) return;

    tabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    stage.innerHTML = `
      <div class="stage-top">
        <span class="rubber-stamp">${mod.stamp}</span>
        <span class="mono-id">${mod.id}</span>
      </div>
      <h3>${mod.title}</h3>
      <p>${mod.desc}</p>
      <div class="sticker-row">
        ${mod.tags.map((t, i) => `<span class="sticker ${i === 1 ? "tilt-r" : i === 2 ? "tilt-l" : ""}">${t}</span>`).join("")}
      </div>
    `;
  });
});

const wfNodesData = [
  {
    code: "IN-01 • CAPTURE",
    text: "Voice dictation (Wispr Flow), raw call notes, or browser QA screenshots enter Atlas with exact screen paths and record IDs."
  },
  {
    code: "CORE-02 • SHAPE",
    text: "Atlas applies reusable PO skills to turn messy notes into Tanvi-style stories, acceptance criteria, and BUG-01 cards."
  },
  {
    code: "MCP-A • SPRINT0",
    text: "After your confirmation, clean HTML stories and bug batches are pushed directly to Sprint0 via MCP."
  },
  {
    code: "MCP-B • NOTION & SLACK",
    text: "Updates your Daily Logs database in Notion and drafts crisp, respectful Slack/email follow-ups."
  },
  {
    code: "SYNC-04 • GIT + OBSIDIAN",
    text: "Redacts secrets, exports session transcripts to Git, and keeps your Obsidian project graph synced across PCs."
  }
];

const wfLinks = [
  [0, 1],
  [1, 2],
  [1, 3],
  [2, 4],
  [3, 4]
];

const wfMap = document.getElementById("wf-map");
const wfPaths = document.getElementById("wf-paths");
const wfToken = document.getElementById("wf-token");
const wfNodeEls = Array.from(document.querySelectorAll(".wf-node"));
const wfInspector = document.getElementById("wf-inspector");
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
  const item = wfNodesData[idx];
  if (!item || !wfInspector) return;
  wfNodeEls.forEach((el, i) => el.classList.toggle("active", i === idx));
  wfInspector.innerHTML = `<span class="mono-id">${item.code}</span><p>${item.text}</p>`;
}

wfNodeEls.forEach((el) => {
  el.addEventListener("click", () => {
    if (running) return;
    selectWfNode(Number(el.dataset.wf));
  });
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
    if (wfStatus) wfStatus.textContent = `RUNNING • ${wfNodesData[idx].code}`;
    await new Promise((r) => setTimeout(r, 420));
  }
  if (wfToken) wfToken.classList.remove("show");
  if (wfStatus && running) wfStatus.textContent = "SYNCED • all tools updated";
  running = false;
}

if (wfRunBtn) wfRunBtn.addEventListener("click", runFlow);
if (wfResetBtn) {
  wfResetBtn.addEventListener("click", () => {
    running = false;
    pathEls.forEach((p) => p.classList.remove("lit"));
    if (wfToken) wfToken.classList.remove("show");
    selectWfNode(0);
    if (wfStatus) wfStatus.textContent = "IDLE • click a node or Run Flow";
  });
}

window.addEventListener("resize", drawEdges);
window.addEventListener("load", drawEdges);
drawEdges();
