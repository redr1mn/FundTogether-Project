# docs - rules and decision log

One job: maintain the canonical system specification, append-only decision log, and research plan.

## Inputs
- Working (this run): `../research/FINDINGS.md` and relevant shelf notes in `../research_notes/` (via `_index.md`)
- Reference (every run): `SPEC.md`
- Reference (every run): `DECISIONS.md`
- Reference (every run): `RESEARCH.md`
- Reference (every run): `../contracts/script/Deploy.s.sol` (to cross-check section 3 parameters)

Do NOT load: `app/`, `contracts/src/`, or full notes under `research_notes/` (read `_index.md` first).

## Process
1. **Update `SPEC.md`:** bump the version in the title (e.g., `v1.7` → `v1.8`). Assign new sequential rule numbers; never reuse a rule number for a different meaning. Cite the source model or note for every new figure, and record unresolved trade-offs in section 7 (known limits).
2. **Append to `DECISIONS.md`:** add one row only, numbered sequentially; never edit prior rows. Answer why the rule has its shape in the reason column, citing the model or report. Anything absent here is out of scope.
3. **Keep `RESEARCH.md` stable:** edit only when the core research question changes.

## Outputs
- `SPEC.md` (versioned rulebook)
- `DECISIONS.md` (append-only decision log)
- `RESEARCH.md` (research plan)

## Check
A human reviewer confirms: every number in `SPEC.md` cites a source, every parameter in section 3 matches `contracts/script/Deploy.s.sol`, every SPEC bump has exactly one matching row starting with `SPEC v1.x:` in `DECISIONS.md`, row numbers increase without gaps, and no historical row was rewritten.
