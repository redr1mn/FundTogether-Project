pass

Run 2026-12-16:
- `npm test` — 4 test suites, 73 tests passed, 0 failed, 0 skipped (`DepositTest` 12, `FiveSeatsTest` 9, `ProtocolTest` 51, `InvariantTest` 1 with 4 invariants / 128 runs).
- `python research/run.py` — exit 0, `results/` unchanged.
- `python -m unittest discover -s research -p "test_*.py"` — 33 tests OK.
- `python research/sensitivity.py` · `research/attack_cost.py` · `research/design_space.py` — exit 0.
- `python -I _tools/index.py "research_notes/Khắc phục giới hạn tòa Judge"` — exit 0, `_index.md` unchanged (5 notes).
- `python -I _tools/links.py --skip lib` — 25 files, 27 links and inputs checked, 0 broken (skipping `contracts/lib/`).

Follow-up 2026-12-20 (after English conversion of ICM/repo files, kebab-case renames, `GEMINI.md`, and YAML frontmatter):
- `python research/run.py` — exit 0, regenerated English `research/results/TABLES.md`; CSV outputs unchanged.
- `python -m unittest discover -s research -p "test_*.py"` — 33 tests OK.
- `python -I _tools/index.py research_notes/judge-court-limits` — exit 0, wrote `_index.md` (5 notes with title, description, status).
- `python -I _tools/links.py --skip lib` — 26 files, 58 links and inputs checked, 0 broken (skipping `contracts/lib/`).

Follow-up 2026-12-20 (after `app/src/` was split into `pages/`, `components/`, `lib/`, `styles/`; `app/CONTEXT.md` was added and the routing files point to it; the app took the reference class names `input-usdc` and `pass-badge`; `contracts/` and `research/` untouched):
- `npm test` — 4 test suites, 73 tests passed, 0 failed, 0 skipped.
- `npm --prefix app run typecheck` (`tsc --noEmit`) — exit 0.
- `python -I _tools/index.py research_notes/judge-court-limits` — exit 0, `_index.md` unchanged (5 notes).
- `python -I _tools/links.py --skip lib` — 28 files, 79 links and inputs checked, 0 broken (skipping `contracts/lib/`).
- Not rerun: `npm run seed` (writes to the local chain; `app/scripts/seed.mjs` and `contracts/` are unchanged) and the research checks (`research/` is unchanged since the follow-up above).

Follow-up 2026-12-21 (after `1487c2b` ignoring `.impeccable/`, `02a3a23` inlining `fundtogether-logo.svg` via `virtual:fundtogether-logo`, and adding untracked `app/UX-CHECKLIST.md`; `contracts/`, `app/scripts/seed.mjs`, `research/`, and `research_notes/` untouched since `44e7913`):
- `npm --prefix app run typecheck` (`tsc --noEmit`) — exit 0.
- `npm --prefix app run build` (`tsc --noEmit && vite build`) — exit 0, 509 modules, built in 4.27s (Rollup warns `dist/assets/index-MVEF1ywp.js` is 613.26 kB > 500 kB).
- `python -I _tools/links.py --skip lib` — 29 files, 93 links and inputs checked, 0 broken (includes untracked `app/UX-CHECKLIST.md`; skipping `contracts/lib/`).
- Not rerun: `npm test`, `npm run seed`, `python -I _tools/index.py research_notes/judge-court-limits`, and the research checks (`contracts/`, `app/scripts/seed.mjs`, `research_notes/`, and `research/` are unchanged since the 2026-12-20 follow-ups above).

A loop passes when all checks above are green and `docs/SPEC.md`, `docs/DECISIONS.md`, and the contracts share the same version (line 1 of `docs/SPEC.md`).
