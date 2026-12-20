# FundTogether

Milestone-based funding with decentralized verification: funds stay in escrow and are released per milestone only after a randomly selected Judge court records three PASS votes with no overturning appeal. Deliverables leaving this workspace: SPEC-compliant contracts, a chain-direct UI, reports, and reproducible research data.

## Where things live

| Folder | What it holds |
| --- | --- |
| `docs/` | `SPEC.md` (single source of truth; version on line 1) · `DECISIONS.md` (decision log) · `RESEARCH.md` (research plan) |
| `contracts/` | `CampaignEscrow.sol`, `JudgeCourt.sol`, `MockUSDC.sol`; tests: one test per SPEC rule plus invariants; deploy scripts |
| `app/` | React + viem UI reading directly from chain; `scripts/seed.mjs` is the end-to-end sample scenario |
| `research/` | Factory: closed-form models, simulations, tests. Product: `results/`, `FINDINGS.md`, `pilot/` |
| `reports/` | Deliverables: NCKH draft report, Judge court limitations report, `DEMO.md` (7-minute demo script), overview PDF |
| `research_notes/` | Evidence shelves: sources and reasoning behind the figures cited in SPEC section 7 |
| `dev/` | `start.mjs` (one-command local launch) · `deploy.mjs` (Arc testnet) · `test.mjs` |
| `_tools/` | `links.py` (link and contract input checker) · `index.py` (catalog generator) |

## Where to go

| Task | Go to |
| --- | --- |
| Current task, loop state | Root [`CONTEXT.md`](CONTEXT.md) |
| System rules | [`docs/SPEC.md`](docs/SPEC.md) (contract drift from SPEC is a bug) |
| Why a rule has its shape | [`docs/DECISIONS.md`](docs/DECISIONS.md) |
| Figures to cite | [`research/CONTEXT.md`](research/CONTEXT.md), then [`research_notes/CONTEXT.md`](research_notes/CONTEXT.md) |
| Read/write reports, demo | [`reports/CONTEXT.md`](reports/CONTEXT.md) (demo script: [`reports/DEMO.md`](reports/DEMO.md)) |
| Change the UI (screens, components, chain reads) | [`app/CONTEXT.md`](app/CONTEXT.md) |
| UI design system and tokens | [`DESIGN.md`](DESIGN.md) (logo: `app/public/fundtogether-logo.svg`) |
| Run the system | [`README.md`](README.md) (Node 20+, Foundry via WSL on Windows) |

## The one rule

Every rule change requires a new SPEC version plus one new row in `docs/DECISIONS.md`.
There is no "pending review" state: anything not recorded in `docs/DECISIONS.md` is out of scope.
