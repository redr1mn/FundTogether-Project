# contracts - contracts, deploy scripts, and seed

One job: implement and test the current SPEC rules in Solidity contracts and the end-to-end seed script, and carry each rule change into the UI in the same change.

Note (deliberate ICM invariant exception): `dev/` has no separate `CONTEXT.md`; it shares this contract because its launch, test and deploy scripts change with the contracts. `app/` has its own contract, `../app/CONTEXT.md`.

## Inputs
- Reference (every run): `../docs/SPEC.md` (rules and section 3 parameters)
- Reference (every run): `../docs/DECISIONS.md` (read only the latest row for scope and rationale)
- Working (this run): `src/CampaignEscrow.sol`, `src/JudgeCourt.sol`, `script/Deploy.s.sol`, `script/DeployPublic.s.sol`
- Working (this run): `../app/scripts/seed.mjs` and the screens the rule changes under `../app/` (inputs and layout: `../app/CONTEXT.md`)

Do NOT load: `research/`, `research_notes/`, `reports/`, or `lib/`.

## Process
1. Update `src/CampaignEscrow.sol` and `src/JudgeCourt.sol` to match the new SPEC version (`src/MockUSDC.sol` is test/local only).
2. Keep deployment parameters in `script/Deploy.s.sol` and `script/DeployPublic.s.sol` aligned with SPEC section 3.
3. Add or update rule tests in `test/Protocol.t.sol` (one test per SPEC rule), `test/Invariant.t.sol`, and supporting suites (`test/Base.t.sol`, `test/Deposit.t.sol`, `test/FiveSeats.t.sol`).
4. Carry the rule into `../app/` in the same change, following `../app/CONTEXT.md`, and into `../app/scripts/seed.mjs` when the sample scenario shows it.
5. Run from repo root: `npm test` (runs `forge test` via WSL through `../dev/test.mjs`), then `npm --prefix app run typecheck` when `../app/` changed, then `npm run dev` and `npm run seed` to verify the local chain end to end.

## Outputs
- `src/` contracts and `script/` deployment scripts
- `test/` Forge test suites
- `../app/` UI and `../app/scripts/seed.mjs`

## Check
`npm test` exits 0 with all suites passing; every new SPEC rule has a clearly named test in `test/Protocol.t.sol`; `npm --prefix app run typecheck` exits 0; `npm run seed` runs to completion with zero errors.
