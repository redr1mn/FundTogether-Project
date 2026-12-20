# research - models, simulations, and findings

One job: run the reproducible analytical models, simulations, and pilot analysis, and record conclusions in `FINDINGS.md`.

Factory vs. product:
- Factory (stable, rerun as-is): `model.py`, `sim.py`, `run.py`, `appeal_model.py`, `funding_model.py`, `sensitivity.py`, `attack_cost.py`, `design_space.py`, `test_*.py`, `pilot/analyze.py`, `pilot/test_analyze.py`.
- Product (generated, never hand-edited): `results/` (CSV + `TABLES.md`), `pilot/results/`.
- Product (handwritten synthesis): `FINDINGS.md`.

## Inputs
- Reference (every run): `../docs/RESEARCH.md`
- Reference (every run): `../docs/SPEC.md`
- Reference (every run): [Judge court shelf index](../research_notes/judge-court-limits/_index.md)
- Working (this run): `model.py`, `sim.py`, `run.py`, `FINDINGS.md`

Do NOT load: `contracts/src/`, `app/`, or full notes in `research_notes/` unless checking a specific citation.

## Process
Run from the workspace root:
1. Run `python research/run.py` to regenerate `results/`; verify figures match `FINDINGS.md`.
2. Run `python -m unittest discover -s research -p "test_*.py"` to confirm simulations match closed forms and models stay self-consistent.
3. Run `python research/sensitivity.py`, `python research/attack_cost.py`, and `python research/design_space.py` for the grid-robustness claims cited in SPEC section 7.
4. For the in-group pilot (once `ket-qua-*.json` files are placed in `pilot/results/`), run `python research/pilot/analyze.py`.
5. Record new conclusions in `FINDINGS.md` with the model name and parameter values; mark any unmeasured input explicitly as an assumption. Add source evidence under `../research_notes/`.

## Outputs
- `results/` (generated CSVs and `TABLES.md`)
- `pilot/results/` (raw pilot JSON files)
- `FINDINGS.md` (handwritten synthesis)

## Check
All verification commands above exit 0, and a reader of `FINDINGS.md` can identify the exact model, parameter values, and command that reproduce every figure. No `check.md` is written here because verification is direct command execution.
