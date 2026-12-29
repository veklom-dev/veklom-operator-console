> **Governance-Docs Mirror Notice:** This repository (`veklom-dev/veklom-operator-console`) is retained as a **governance-docs mirror**. The **canonical** Operator Console repository is [`https://github.com/veklom-dev/operator-console-by-veklom`](https://github.com/veklom-dev/operator-console-by-veklom).

<div align="center">

<img src="./assets/veklom-logo.svg" alt="VEKLOM" width="240">

# Veklom Operator Console

### Unified operations console, 6-system live bridge, and single-use permit authority plane for VEKLOM factories and local AI.

**A VEKLOM Technology Product**

[Website](https://veklom.com/) |
[Documentation](./docs/INDEX.md) |
[Releases](./RELEASES.md) |
[Security](./SECURITY.md) |
[Licensing](./LICENSE)

</div>

---

# 01. Corporate & Product Identity

| Field | Value |
|---|---|
| Legal Entity | Veklom Inc. |
| Jurisdiction | Canada (Ontario) |
| Corporate Statute | Canada Business Corporations Act (CBCA) |
| Product | Veklom Operator Console |
| Product ID | VKLM-OPCON-001 |
| Division | Control Plane & Fleet Governance |
| Repository Type | Source & Discovery |
| Product Version | 1.0.0-draft |
| Documentation Version | 1.0.0-draft |
| Development Status | IMPLEMENTED |
| Verification Status | VERIFIED (scoped software suite) / PENDING (independent audit & hardware) |
| Ownership Status | PENDING_VERIFICATION |
| License | See [LICENSE](./LICENSE) |
| Maintainer | veklom-dev |
| Last Reviewed | 2026-12-28 |

Corporate identity verification:
- Legal name: Veklom Inc.
- Incorporation number: NOT DISCLOSED / PENDING VERIFICATION
- Corporate record reference: INTERNAL REFERENCE PENDING
- Verification date: PENDING

Corporate identity does not establish ownership of every asset contained in this repository.

---

# 02. Executive Overview

## What is Veklom Operator Console?

Veklom Operator Console is the unified operations, inspection, and local authority surface for the VEKLOM software stack. It connects six local systems—`veklom-factory`, `veklom-rsi-factory`, `veklom-command-factory-bundle`, `uacpv4-control-plane`, `agent-in-a-box`, and local Ollama—behind a single-use cryptographic permit flow, strict JSON schema firewall, and append-only SHA-256 hash-chained receipt ledger.

## Who is it for?
- Platform & SRE engineers coordinating heterogeneous local AI models and autonomous build factories.
- Enterprise security evaluators inspecting permit/replay enforcement and tamper-evident execution receipts.
- Developers integrating **Agent In A Box** or IDE agents over stateless MCP (`VEKLOM-UNIFIED-SESSION-001`).

## Who is it not for?
- Deployments seeking hardware-certified safety controllers or third-party compliance certification today.

---

# 03. Problem, Solution & Differentiation

| Capability | VEKLOM Approach | Evidence |
|---|---|---|
| Single-Use Execution Permits | Intent -> Permit -> Authorize -> Execute -> Independent Readback -> SHA-256 Receipt | `scripts/verify-veklom-receipts.mjs` |
| Replay & Double-Spend Defense | Concurrent 10x barrage yields 1x HTTP 200 and 9x HTTP 409 | `SYSTEM_TRUTH_AND_LIMITS.md` |
| Dual-Surface Tandem Sync | Agent In A Box (`:3100`) and Operator Console (`:3000`) share one persisted ledger across restarts | `veklom-runtime/logs/five-tier-permit-ledger.ndjson` |
| Stateless Dual-Era MCP | `2026-07-28` + `2025-06-18` compatible 5-tool core with `structuredContent` | `src/factory/control-plane/unifiedSessionEngine.ts` |

No competitive superiority is implied without documented comparative testing.

---

# 04. Capabilities & Maturity

| ID | Capability | Status | Evidence |
|---|---|---|---|
| VKLM-CAP-001 | 6-System Live Bridge | VERIFIED | `server/liveFactoryBridge.ts` |
| VKLM-CAP-002 | Single-Use Permit & Replay Defense (`HTTP 409`) | VERIFIED | `src/factory/control-plane/fiveTierGovernedEngine.test.ts` |
| VKLM-CAP-003 | Persistent SHA-256 Receipt Chain + CLI Verifier | VERIFIED | `scripts/verify-veklom-receipts.mjs` |
| VKLM-CAP-004 | Stateless MCP (`VEKLOM-UNIFIED-SESSION-001`) | VERIFIED | `src/factory/control-plane/unifiedSessionEngine.test.ts` |
| VKLM-CAP-005 | Dual-Rail Stripe + x402 Billing API | IMPLEMENTED | `server/billingStripeX402.ts` |
| VKLM-CAP-006 | Tier 5 HP BCU / GNA 2.0 / Velopack Hardware Execution | PLANNED | `veklom-runtime/endpoint-optimization/` |

A `VERIFIED` designation does not automatically mean independent certification or production readiness.

---

# 05. System Architecture & Trust Boundaries

- **Public/Discovery**: `GET /.well-known/veklom-capabilities.json`, `GET /api/unified-session/tools`
- **M2M Bridge Door**: `POST /api/bridge/answer`, `GET /api/billing/status`, `GET /api/billing/x402/challenge`
- **Internal Operator Plane**: `/api/data-system/*`, `/api/factory/breed-chat`, `/api/five-tier/permit/*` (hard-blocked `HTTP 403` for M2M callers)

---

# 06. Product Boundaries & Limitations

| ID | Limitation | Impact | Mitigation |
|---|---|---|---|
| VKLM-LIM-001 | Single-process NDJSON permit store | Multi-instance writers can race | Use ACID DB before multi-node scale |
| VKLM-LIM-002 | Preview-mode local auth defaults | Must not expose publicly without secrets | Set all `.env` tokens before public hosting |
| VKLM-LIM-003 | Tier 5 hardware & trained CeRA pending | Software artifacts only | Keep explicitly labeled pending verification |

---

# 07. System Requirements

| Requirement | Specification |
|---|---|
| Operating System | Windows 10/11 x64 or Linux x64 |
| Runtime | Node.js 22+ |
| Memory | 8 GB minimum (16 GB recommended with local Ollama) |

---

# 08. Installation & Downloads

```bash
npm install
npm run lint
npm run build
npm run dev
```

---

# 09. Reproducibility & Evidence

```bash
node scripts/verify-veklom-receipts.mjs
node scripts/validate-vgs004.mjs
```

Independent third-party verification status: **PENDING**.

---

# 10. Security & Privacy

See [SECURITY.md](./SECURITY.md) and [docs/THREAT_MODEL.md](./docs/THREAT_MODEL.md). References to PIPEDA or Québec Law 25 do not constitute proof of compliance.

---

# 11. Intellectual Property & Ownership

Veklom Inc. identifies this repository as part of its technology portfolio. Ownership verification and chain-of-title review remain **PENDING**.

---

# 12. Licensing

See [LICENSE](./LICENSE). Public availability does not automatically mean open-source licensing.

---

# 13. Commercial Applications

See [BUSINESS_PLAN_STRIPE_X402.md](./BUSINESS_PLAN_STRIPE_X402.md). Commercial availability: **PREVIEW**.

---

# 14. Machine Discovery & Integration

- Manifest: [veklom.yaml](./veklom.yaml)
- JSON Schema: [schemas/veklom.schema.json](./schemas/veklom.schema.json)
- Compliance Validator: [scripts/validate-vgs004.mjs](./scripts/validate-vgs004.mjs)

---

# 15. Search & AI Discovery

Canonical Name: **Veklom Operator Console**  
Categories: AI Control Plane, Governed Execution, MCP Server, Audit Receipts.

---

# 16. Governance & Change Management

Material changes are recorded in [CHANGELOG.md](./CHANGELOG.md).

---

# 17. Roadmap

- **Released / Implemented**: 6/6 live bridge, permit/replay engine, persistent SHA-256 receipts, MCP `VEKLOM-UNIFIED-SESSION-001`, Stripe + x402 API.
- **In Progress**: Independent multi-node persistence and live Stripe/x402 settlement keys.
- **Planned**: HP ProBook G8 GNA 2.0 / BCU firmware validation, Velopack installer pipeline, independent third-party audit.

---

# 18. Support & Contributions

See [docs/INDEX.md](./docs/INDEX.md), [CONTRIBUTING.md](./CONTRIBUTING.md), and [SUPPORT.md](./SUPPORT.md).

---

# 19. Federal Incorporation Disclaimer

Federal incorporation under the Canada Business Corporations Act does not constitute Government of Canada endorsement, regulatory certification, patent protection, trademark registration, automatic transfer of intellectual property, or a guarantee of commercial or technical performance.

---

# 20. Legal Notices

Copyright © 2026 Veklom Inc. (ownership verification pending). All rights reserved except as expressly permitted by applicable licenses.

---

# 21. Corporate Footer

**VEKLOM**  
*Where Cloud Meets Its Private Side.*  
Canadian Technology · Governed Execution · Sovereign Infrastructure  
https://veklom.com  
Standard: `VGS-004` (`1.0.0-draft`) · Last Reviewed: `2026-12-28`
