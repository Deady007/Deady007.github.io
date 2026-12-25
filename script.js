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

const wfSteps = [
  {
    input: "Voice dictation (Wispr Flow), raw call notes, or browser QA screenshots.",
    action: "Extracts exact screen paths, record IDs, and project context automatically."
  },
  {
    input: "Messy bug notes or meeting transcripts across ERP & ISO 17025 LIMS.",
    action: "Shapes them into Tanvi-style BUG-01 cards and clean HTML stories for devs."
  },
  {
    input: "Confirmed stories, follow-up pings, and daily progress.",
    action: "Routes updates via MCP to Sprint0, Slack, Gmail, and Notion Daily Logs."
  },
  {
    input: "End-of-day workspace state across Linux machines.",
    action: "Redacts secrets, exports sessions to Git, and updates the Obsidian graph."
  }
];

let wfIndex = 0;
const wfStage = document.getElementById("wf-stage");
const wfBtns = document.querySelectorAll(".wf-step");
const wfNext = document.getElementById("wf-next-btn");

function renderWf(idx) {
  wfIndex = idx;
  const item = wfSteps[idx];
  if (!wfStage || !item) return;

  wfBtns.forEach((b, i) => b.classList.toggle("active", i === idx));
  wfStage.innerHTML = `
    <div class="wf-io">
      <span class="mono-id">INPUT</span>
      <p>${item.input}</p>
    </div>
    <div class="wf-io wf-out">
      <span class="mono-id">ATLAS ACTION</span>
      <p>${item.action}</p>
    </div>
  `;
}

wfBtns.forEach((btn) => {
  btn.addEventListener("click", () => renderWf(Number(btn.dataset.wf)));
});

if (wfNext) {
  wfNext.addEventListener("click", () => renderWf((wfIndex + 1) % wfSteps.length));
}
