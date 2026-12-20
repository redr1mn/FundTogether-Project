# app - the chain-direct UI

One job: show the protocol state read straight from the chain and let each role act on it, looking the way `../DESIGN.md` describes.

## Inputs
- Reference (every run): `../DESIGN.md` (tokens, components and class names; read its section for the part being changed, not the whole file)
- Reference (every run): `../docs/SPEC.md` (only the rules the changed screen shows; a rule change starts in `../contracts/CONTEXT.md`)
- Generated (never edited): `src/generated/` (`abi.json`, `deployment.json`), written by `../dev/start.mjs` or `../dev/deploy.mjs`
- Working (this run): the part of `src/` the task touches
  - `src/App.tsx` (the shell: topbar, chain bar, current screen, toast) and `src/lib/` — data.ts reads the protocol state, chain.ts talks to the chain, status.ts gives each status one label and tone, context.ts is what a screen needs plus the URL router; display.ts, hooks.ts and todo.ts are presentation helpers, browser hooks and the topbar's to-do list
  - `src/pages/` — one screen per file: campaign list, campaign ledger, creation form, Judge desk
  - `src/components/` — parts shared by screens: topbar, chain bar, chips, court, evidence, meters, toast
  - `src/styles/` — `src/styles/tokens.css` holds the `../DESIGN.md` tokens; base.css, components.css and pages.css build on it, and `src/styles/index.css` is the entry

`scripts/seed.mjs` (the end-to-end sample scenario) changes with the rules, so it is listed in `../contracts/CONTEXT.md`.

Do NOT load: `../contracts/src/`, `../contracts/test/`, `../research/`, `../research_notes/`, `../reports/`.

## Process
1. If `src/generated/` is missing, stop: Vite cannot compile without it. Run `npm run dev` (local chain) or `npm run deploy -- arc-testnet --use` (point at an existing deployment) first.
2. Read state in `src/lib/data.ts`, name it in `src/lib/status.ts`, show it on a page in `src/pages/`; every write goes through the shell's `run`, typed in `src/lib/context.ts`. No server, no index.
3. Build each part as `../DESIGN.md` describes and keep its class names; the reference HTML it was written from is kept by the project owner outside this repo. Where accessibility or real data forces a difference, keep it small and write it into `../DESIGN.md`.
4. Run from repo root: `npm --prefix app run typecheck`, then `npm run dev` and open the changed screen at `http://localhost:5173`.

## Outputs
- `src/` UI

## Check
`npm --prefix app run typecheck` exits 0; the changed screen opened in a browser shows the chain state it reads; the class names `../DESIGN.md` cites are the ones in `src/` (only the placeholder `.brand-mark` it says the logo replaces is absent).
