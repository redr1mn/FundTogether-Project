# FundTogether - the loop

One loop: research evidence → one decision row → new SPEC version → contracts + tests → verified system. Each step ends at a check; no step advances until the previous check passes.

| Step | Job | Where | Check |
| --- | --- | --- | --- |
| 01_research | Model, simulate, measure | [`research/CONTEXT.md`](research/CONTEXT.md) · evidence in [`research_notes/CONTEXT.md`](research_notes/CONTEXT.md) | figures reproduce by command |
| 02_decide | Append one decision row | [`docs/DECISIONS.md`](docs/DECISIONS.md) | project owner reads the row |
| 03_spec | Bump SPEC version | [`docs/CONTEXT.md`](docs/CONTEXT.md) · new rule plus known limits | reader traces every figure to a source |
| 04_implement | Contracts + UI + seed | [`contracts/CONTEXT.md`](contracts/CONTEXT.md) · [`app/CONTEXT.md`](app/CONTEXT.md) · `dev/` | one test per SPEC rule in `contracts/test/Protocol.t.sol`, invariants in `Invariant.t.sol`; UI passes `npm --prefix app run typecheck` |
| 05_check | Verify the loop | [`check.md`](check.md) · `npm test` · `npm --prefix app run typecheck` · `python research/run.py` · `python -I _tools/links.py --skip lib` | `check.md` starts with `pass` |

Note on folder naming (deliberate ICM invariant exception): top-level folders use domain names (`research/`, `docs/`, `contracts/`, `app/`, `dev/`, `reports/`, `research_notes/`) rather than `NN_` prefixes so code imports, scripts, and tooling paths stay stable.

Status lives on disk: current SPEC version is on line 1 of `docs/SPEC.md`, the latest decision is the last row of `docs/DECISIONS.md`, remaining draft gaps are marked `[CẦN BỔ SUNG]` in `reports/nckh-draft.md`, and unstarted production steps are `P4–P7` in `README.md`.
