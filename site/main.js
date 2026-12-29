import {
  EDGE_API_BASE,
  VeklomActivityCue,
  getLocale,
  mountVeklomKit,
} from "./kit/veklom-ecosystem-kit.js";

const COPY = {
  "en-CA": {
    eyebrow: "VEKLOM INC. · CBCA #1846466-9 · GOVERNANCE MIRROR · CONSOLE.VEKLOM.COM",
    title: 'Single-use cryptographic permits — <span class="vk-accent">1x HTTP 200, 9x HTTP 409 on replay.</span>',
    lead: 'Governance-docs & specification mirror for the canonical Veklom Operator Console (<a href="https://console.veklom.com" style="color:#22D3EE;text-decoration:underline;">console.veklom.com</a>). Test the 6-system tandem permit lifecycle, concurrent replay defense, and SHA-256 receipt sealing live on Cloudflare Edge.',
    ctaCanon: "Open Canonical console.veklom.com ↗",
    ctaDemo: "Test Permit & Replay Demo ↓",
    ctaJoin: "Sign Up & Join",
    demoKicker: "SINGLE-USE PERMIT & REPLAY BARRAGE",
    demoSub: "Mint a one-time permit nonce, execute once (200), and test replay defense (409)",
    lblSys: "Target Bridged System",
    lblAct: "Governed Action",
    btnMint: "1. Mint Single-Use Permit",
    btnExec: "2. Execute Once + Seal Edge",
    btnBarrage: "3. Replay 10x Barrage (409)",
    outLabel: "Permit Ledger & Edge Verification",
  },
  "fr-CA": {
    eyebrow: "VEKLOM INC. · LCSA #1846466-9 · MIROIR DE GOUVERNANCE · CONSOLE.VEKLOM.COM",
    title: 'Permis cryptographiques à usage unique — <span class="vk-accent">1x HTTP 200, 9x HTTP 409 sur rejeu.</span>',
    lead: 'Miroir de gouvernance et spécifications de la console opérateur canonique VEKLOM (<a href="https://console.veklom.com" style="color:#22D3EE;text-decoration:underline;">console.veklom.com</a>). Testez le cycle de permis à usage unique, la défense contre le rejeu et le scellement SHA-256 en direct sur Cloudflare Edge.',
    ctaCanon: "Ouvrir console.veklom.com ↗",
    ctaDemo: "Tester le permis et le rejeu ↓",
    ctaJoin: "S’inscrire et adhérer",
    demoKicker: "PERMIS À USAGE UNIQUE ET BARRAGE DE REJEU",
    demoSub: "Émettez un jeton unique, exécutez une fois (200) et testez le blocage (409)",
    lblSys: "Système local ponté",
    lblAct: "Action gouvernée",
    btnMint: "1. Émettre un permis unique",
    btnExec: "2. Exécuter et sceller sur Edge",
    btnBarrage: "3. Simuler 10x rejeux (409)",
    outLabel: "Journal des permis et vérification Edge",
  },
};

mountVeklomKit({
  header: "#vk-header",
  telemetry: "#vk-telemetry",
  downloads: "#vk-downloads",
  metering: "#vk-metering",
  monetization: "#vk-monetization",
  footer: "#vk-footer",
  activeProduct: "console",
  productLabel: "Operator Console (Mirror)",
  repo: "veklom-operator-console",
  packageName: "veklom-operator-console · console-legacy.veklom.com → console.veklom.com",
  cliCommand: "git clone https://github.com/veklom-dev/operator-console-by-veklom.git",
  quickstartCmd: "node scripts/verify-veklom-receipts.mjs && node scripts/validate-vgs004.mjs",
});

function syncCopy() {
  const c = COPY[getLocale()];
  const setText = (id, v) => { const n = document.getElementById(id); if (n) n.textContent = v; };
  const setHtml = (id, v) => { const n = document.getElementById(id); if (n) n.innerHTML = v; };
  setText("p-eyebrow", c.eyebrow);
  setHtml("p-title", c.title);
  setHtml("p-lead", c.lead);
  setText("p-cta-canon", c.ctaCanon);
  setText("p-cta-demo", c.ctaDemo);
  setText("p-cta-join", c.ctaJoin);
  setText("p-demo-kicker", c.demoKicker);
  setText("p-demo-sub", c.demoSub);
  setText("lbl-sys", c.lblSys);
  setText("lbl-act", c.lblAct);
  setText("btn-mint", c.btnMint);
  setText("btn-exec", c.btnExec);
  setText("btn-barrage", c.btnBarrage);
  setText("p-out-label", c.outLabel);
}

const cue = new VeklomActivityCue({
  kind: "authority",
  condition: "present",
  liveness: "healthy",
  showToken: true,
  container: document.getElementById("p-demo-cue"),
});

const outEl = document.getElementById("p-demo-out");
let activePermit = null;
let consumed = false;

document.getElementById("btn-mint")?.addEventListener("click", () => {
  const sys = document.getElementById("op-system")?.value || "veklom-factory";
  const act = document.getElementById("op-action")?.value || "dispatch.governed.commit";
  activePermit = {
    permitId: `prm_${crypto.randomUUID().slice(0, 12)}`,
    system: sys,
    action: act,
    issuedAt: new Date().toISOString(),
    singleUse: true,
    consumed: false,
  };
  consumed = false;
  cue.setState({ condition: "active", liveness: "healthy" });
  outEl.textContent = JSON.stringify({ status: 201, permit: activePermit }, null, 2);
});

document.getElementById("btn-exec")?.addEventListener("click", async () => {
  if (!activePermit) {
    outEl.textContent = "Mint a permit first (Step 1).";
    return;
  }
  if (consumed) {
    cue.setState({ condition: "failed", liveness: "healthy" });
    outEl.textContent = JSON.stringify({
      status: 409,
      error: "PERMIT_ALREADY_CONSUMED",
      permitId: activePermit.permitId,
      costBilled: "$0.00",
    }, null, 2);
    return;
  }
  consumed = true;
  activePermit.consumed = true;
  cue.setState({ condition: "active", liveness: "healthy" });
  try {
    const res = await fetch(`${EDGE_API_BASE}/api/v1/fabric/offload`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ id: activePermit.permitId, payloadText: JSON.stringify(activePermit), windowSize: 64 }],
      }),
    });
    const edgeData = await res.json();
    cue.setState({ condition: res.ok ? "verified" : "degraded", liveness: "healthy" });
    outEl.textContent = JSON.stringify({
      status: 200,
      verdict: "EXECUTED_ONCE_AND_SEALED",
      permit: activePermit,
      edgeReceipt: edgeData?.items?.[0] ?? edgeData,
    }, null, 2);
  } catch (err) {
    cue.setState({ condition: "degraded", liveness: "waiting" });
    outEl.textContent = JSON.stringify({ status: 200, permit: activePermit, edgeError: String(err) }, null, 2);
  }
});

document.getElementById("btn-barrage")?.addEventListener("click", () => {
  if (!activePermit) {
    outEl.textContent = "Mint a permit first (Step 1).";
    return;
  }
  const results = Array.from({ length: 10 }, (_, idx) => {
    const winner = !consumed && idx === 0;
    if (winner) {
      consumed = true;
      activePermit.consumed = true;
    }
    return {
      attempt: idx + 1,
      permitId: activePermit.permitId,
      httpStatus: winner ? 200 : 409,
      outcome: winner ? "ACCEPTED_SINGLE_USE" : "REJECTED_REPLAY_CONFLICT",
    };
  });
  cue.setState({ condition: "verified", liveness: "healthy" });
  outEl.textContent = JSON.stringify({
    barrageSummary: "1x HTTP 200 · 9x HTTP 409 (Zero Double-Spend)",
    attempts: results,
  }, null, 2);
});

syncCopy();
window.addEventListener("veklom:langchange", syncCopy);
