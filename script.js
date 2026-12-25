// Hero Fact Cycler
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

// 01 Product E2E Module Flow
const modules = {
  erp: {
    scope: "SCOPE: LIVE + DEMO",
    steps: [
      { code: "01. PURCHASE", name: "PR -> PO -> GRN", out: "Vendor & inward receipt", c: "#22c55e", detail: "Purchase Requests convert into approved POs and warehouse inward receipts with lot tracking." },
      { code: "02. ALLOCATE", name: "FEFO Lot Engine", out: "Net available vs packed", c: "var(--accent)", detail: "Auto-allocates raw and packing materials by FEFO while excluding packed unissued quantities." },
      { code: "03. PRODUCE", name: "Batch Execution", out: "Stage & planning Gantt", c: "#f59e0b", detail: "Tracks multi-stage API batches, planned dates, and QC retest/expiry propagation." },
      { code: "04. DISPATCH", name: "ZPL / HTML Labels", out: "COA & release", c: "#a855f7", detail: "Generates lot labels (ZPL and network-ready HTML) alongside final release records." }
    ]
  },
  lims: {
    scope: "ISO 17025 LIMS",
    steps: [
      { code: "01. RECEIVE", name: "Sample Inward", out: "Group & parameters", c: "#22c55e", detail: "Registers samples with parameter sets, test methods, and acceptable/permissible limits." },
      { code: "02. VERIFY", name: "Asset Hub", out: "Calibration & daily checks", c: "var(--accent)", detail: "Blocks unverified or uncalibrated instruments from planning and logs sample usage automatically." },
      { code: "03. ANALYZE", name: "Calc Sheets & UNC", out: "Guard band decision rules", c: "#f59e0b", detail: "Runs calculation sheet formulas, measurement uncertainty, and ISO 17025 pass/fail rules." },
      { code: "04. AUTHORIZE", name: "E-Sign & COA", out: "Signed analysis report", c: "#a855f7", detail: "Captures authorized signatory e-signatures and outputs the final Analysis Report." }
    ]
  },
  hrms: {
    scope: "ACCESS & STAFF",
    steps: [
      { code: "01. PROFILE", name: "Employee Master", out: "Roles & departments", c: "#22c55e", detail: "Maintains active staff directory and links analyst roles to laboratory operations." },
      { code: "02. TRAIN", name: "Assessments", out: "Question groups & quizzes", c: "var(--accent)", detail: "Assigns training courses and evaluations tied directly to operational skills." },
      { code: "03. MATRIX", name: "Competency Matrix", out: "Live skill authorization", c: "#f59e0b", detail: "Updates staff authorization matrices automatically when training records complete." },
      { code: "04. ACCESS", name: "RBAC Permissions", out: "Least-privilege scopes", c: "#a855f7", detail: "Controls module, action, and sub-object permissions per operational role." }
    ]
  }
};

const modFlow = document.getElementById("mod-flow");
const modInspector = document.getElementById("mod-inspector");
const modScope = document.getElementById("mod-scope");
const modTabs = document.querySelectorAll("[data-module]");

function renderModule(key) {
  const mod = modules[key];
  if (!mod || !modFlow || !modInspector) return;
  if (modScope) modScope.textContent = mod.scope;

  modFlow.innerHTML = mod.steps.map((s, i) => `
    <button type="button" class="wf-node ${i === 0 ? "active" : ""}" style="--c:${s.c}" data-mstep="${i}">
      <span class="n-code">${s.code}</span>
      <span class="n-name">${s.name}</span>
      <span class="n-out">${s.out}</span>
    </button>
  `).join("");

  const showStep = (i) => {
    const s = mod.steps[i];
    modFlow.querySelectorAll(".wf-node").forEach((n, idx) => n.classList.toggle("active", idx === i));
    modInspector.innerHTML = `<span class="mono-id">${s.code} &bull; ${s.name.toUpperCase()}</span><p>${s.detail}</p>`;
  };
  showStep(0);
  modFlow.querySelectorAll(".wf-node").forEach((btn) => {
    btn.addEventListener("click", () => showStep(Number(btn.dataset.mstep)));
  });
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
const wfNodesData = [
  { code: "IN-01 • CAPTURE", text: "Voice dictation (Wispr Flow), raw call notes, or browser QA screenshots enter Atlas with exact screen paths and record IDs." },
  { code: "CORE-02 • SHAPE", text: "Atlas applies reusable PO skills to turn messy notes into Tanvi-style stories, acceptance criteria, and BUG-01 cards." },
  { code: "MCP-A • SPRINT0", text: "After your confirmation, clean HTML stories and bug batches are pushed directly to Sprint0 via MCP." },
  { code: "MCP-B • NOTION & SLACK", text: "Updates your Daily Logs database in Notion and drafts crisp, respectful Slack/email follow-ups." },
  { code: "SYNC-04 • GIT + OBSIDIAN", text: "Redacts secrets, exports session transcripts to Git, and keeps your Obsidian project graph synced across PCs." }
];
const wfLinks = [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4]];
const wfMap = document.getElementById("wf-map");
const wfPaths = document.getElementById("wf-paths");
const wfToken = document.getElementById("wf-token");
const wfNodeEls = Array.from(document.querySelectorAll("#wf-map .wf-node"));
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

// 03 Infra Interactive Route Tracer
const netData = [
  { code: "HOP-01 • CLOUDFLARE EDGE", text: "Exposes local services over HTTPS using cloudflared tunnels without opening raw router ports." },
  { code: "HOP-02 • LINUX HOST + DOCKER", text: "Runs Linux OS services, systemd units, and containerized workloads cleanly across homelab machines." },
  { code: "HOP-03A • AWS CLOUD", text: "Hands-on experience with AWS compute, IAM permissions, and cloud environment setup." },
  { code: "HOP-03B • LAN & IP ROUTING", text: "Practical understanding of IP addressing, subnetting, ports, SSH, and local LAN file/app routing." }
];
const netNodes = Array.from(document.querySelectorAll("[data-net]"));
const netInspector = document.getElementById("net-inspector");
const netStatus = document.getElementById("net-status");
const netPingBtn = document.getElementById("net-ping-btn");
const netResetBtn = document.getElementById("net-reset-btn");

function selectNet(idx) {
  const item = netData[idx];
  if (!item || !netInspector) return;
  netNodes.forEach((n, i) => n.classList.toggle("active", i === idx));
  netInspector.innerHTML = `<span class="mono-id">${item.code}</span><p>${item.text}</p>`;
}
netNodes.forEach((n) => n.addEventListener("click", () => selectNet(Number(n.dataset.net))));

if (netPingBtn) {
  netPingBtn.addEventListener("click", async () => {
    for (let i = 0; i < netData.length; i++) {
      selectNet(i);
      if (netStatus) netStatus.textContent = `TRACING • ${netData[i].code}`;
      await new Promise((r) => setTimeout(r, 500));
    }
    if (netStatus) netStatus.textContent = "REACHABLE • route verified";
  });
}
if (netResetBtn) {
  netResetBtn.addEventListener("click", () => {
    selectNet(0);
    if (netStatus) netStatus.textContent = "IDLE • select a node or Trace Route";
  });
}

// 04 Security Ledger Inspector
const secData = [
  { code: "SIM-01 • TATA GROUP CYBERSECURITY", text: "Completed the Tata Group Cybersecurity Analyst Job Simulation covering IAM fundamentals, security analysis, and clear risk documentation." },
  { code: "SIM-02 • DELOITTE DATA ANALYTICS", text: "Completed the Deloitte Australia Data Analytics simulation focused on anomaly detection, data accuracy, and structured reporting." },
  { code: "CTRL-03 • RBAC & PERMISSIONS", text: "Audits role-permission matrices across enterprise apps to ensure users only access actions and sub-objects required for their role." },
  { code: "LOG-04 • AUDIT & ERROR TRIAGE", text: "Inspects server logs, e-signature records, and failed transactions to isolate root causes without guessing." }
];
const secNodes = Array.from(document.querySelectorAll("[data-sec]"));
const secInspector = document.getElementById("sec-inspector");
secNodes.forEach((n) => {
  n.addEventListener("click", () => {
    const idx = Number(n.dataset.sec);
    secNodes.forEach((el, i) => el.classList.toggle("active", i === idx));
    if (secInspector) secInspector.innerHTML = `<span class="mono-id">${secData[idx].code}</span><p>${secData[idx].text}</p>`;
  });
});

// 06 Sprint0 Mobile 4-Screen Specimen Inspector
const specData = [
  { code: "01. FOCUS & QUICK TRIAGE", text: "Shows stories waiting for review, AI approval badges, overdue alerts, and a 1-tap bottom sheet to change status or post comments." },
  { code: "02. KPI & PIPELINE DASHBOARD", text: "Displays completion ring, weighted Success KPI grade, status mix bar, Story/Bug counts, and overdue risk buckets." },
  { code: "03. MOBILE KANBAN BOARD", text: "Swipe-friendly status columns (To Do, In Progress, In Review, Done) with horizontal edge snapping and instant MCP cache invalidation." },
  { code: "04. STORIES EXPLORER & CREATE", text: "Race-safe live search, multi-facet filters, project profiles, and a bottom-sheet form to draft new Stories or Bugs on the go." }
];
const specNodes = Array.from(document.querySelectorAll("[data-spec]"));
const specInspector = document.getElementById("spec-inspector");
specNodes.forEach((n) => {
  n.addEventListener("click", () => {
    const idx = Number(n.dataset.spec);
    specNodes.forEach((el, i) => el.classList.toggle("active", i === idx));
    if (specInspector) specInspector.innerHTML = `<span class="mono-id">${specData[idx].code}</span><p>${specData[idx].text}</p>`;
  });
});
