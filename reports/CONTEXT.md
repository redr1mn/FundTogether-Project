# reports - deliverables leaving the workspace

One job: hold the finished and draft reports, demo script, and overview PDF that leave this workspace.

## Inputs
- Reference (every run): `../docs/SPEC.md`
- Reference (every run): `../research/FINDINGS.md`
- Reference (every run): `../research/results/TABLES.md`
- Reference (every run): `../research_notes/CONTEXT.md`

Do NOT load: `contracts/src/`, `app/src/`, or entire `research_notes/` shelves at once (use `_index.md` to pull specific notes).

## Process
1. Keep the four deliverables here:
   - `nckh-draft.md` — draft research report (deadline March 2027; draft status date is `30/11/2026`). Edit in place and keep the status line near the top. Remaining work is marked `[CẦN BỔ SUNG]`.
   - `judge-court-limits.md` — topical report (`29/11/2026`), cited by SPEC section 7.
   - `DEMO.md` — 7-minute local presentation script (`npm run dev`, then `npm run seed`, open `http://localhost:5173`).
   - `FundTogether-Tong-quan-co-che-2026-11-30.pdf` — 7-page visual mechanism overview.
2. Ensure every cited figure can be reproduced by a command written directly inside the report (under its reproduction section).
3. Follow the citation convention at the top of `judge-court-limits.md`: bare link = read in full; `"(snippet)"` = search snippet only; `"Tự đo RPC"`; `"Subgraph, tự tính"`; `"Suy luận"`; `"Tính toán của dự án"`.

## Outputs
- `nckh-draft.md`
- `judge-court-limits.md`
- `DEMO.md`
- `FundTogether-Tong-quan-co-che-2026-11-30.pdf`

## Check
A reader can answer where every figure comes from and which command reproduces it without opening `research/`. `nckh-draft.md` is ready to submit only when zero `[CẦN BỔ SUNG]` markers remain.
