# research_notes - evidence shelves

One job: store handwritten, source-cited topic notes backing the figures referenced in `docs/SPEC.md` section 7 and `research/FINDINGS.md`.

## Inputs
- Reference (every run): `../reports/CONTEXT.md`
- Reference (every run): [Judge court limitations report](../reports/judge-court-limits.md) (defines source labeling conventions: bare link = read in full, `"(snippet)"`, `"Tự đo RPC"`, `"Subgraph, tự tính"`, `"Suy luận"`, `"Tính toán của dự án"`)

Do NOT load: entire topic shelves at once (individual notes are 54–99 KB). Read the shelf's `_index.md` first and open only the note you need.

## Process
1. Place each new note inside its topic shelf (e.g., `judge-court-limits/`), with the topic title as the top `# ` heading and citations at the bottom.
2. After adding or renaming any note, regenerate the shelf catalog from the workspace root:
   `python -I _tools/index.py research_notes/judge-court-limits`
3. Never hand-edit `_index.md`.

## Outputs
- Handwritten evidence notes under each topic shelf
- Generated `_index.md` inside each topic shelf (e.g., [Judge court shelf index](judge-court-limits/_index.md))

## Check
`python -I _tools/index.py research_notes/judge-court-limits` runs cleanly without manual edits to `_index.md`, and `python -I _tools/links.py --skip lib` exits 0.
