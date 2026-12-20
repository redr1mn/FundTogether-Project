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

A loop passes when all checks above are green and `docs/SPEC.md`, `docs/DECISIONS.md`, and the contracts share the same version (line 1 of `docs/SPEC.md`).
