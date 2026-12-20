# contracts - contracts, UI, and seed

One job: implement and test the current SPEC rules in Solidity contracts, the React + viem UI, and the end-to-end seed script.

Note (deliberate ICM invariant exception): `app/` and `dev/` do not have separate `CONTEXT.md` files; they share this contract because all three directories change together for a single rule update.

## Inputs
- Reference (every run): `../docs/SPEC.md` (rules and section 3 parameters)
- Reference (every run): `../docs/DECISIONS.md` (read only the latest row for scope and rationale)
- Reference (every run): `../DESIGN.md` (visual design system, tokens, and logo usage for `../app/`)
- Working (this run): `src/CampaignEscrow.sol`, `src/JudgeCourt.sol`, `script/Deploy.s.sol`, `script/DeployPublic.s.sol`
- Working (this run): `../app/src/`, `../app/scripts/seed.mjs`

Do NOT load: `research/`, `research_notes/`, `reports/`, or `lib/`.

## Process
1. Update `src/CampaignEscrow.sol` and `src/JudgeCourt.sol` to match the new SPEC version (`src/MockUSDC.sol` is test/local only).
2. Keep deployment parameters in `script/Deploy.s.sol` and `script/DeployPublic.s.sol` aligned with SPEC section 3.
3. Add or update rule tests in `test/Protocol.t.sol` (one test per SPEC rule), `test/Invariant.t.sol`, and supporting suites (`test/Base.t.sol`, `test/Deposit.t.sol`, `test/FiveSeats.t.sol`).
4. Update `../app/src/` (direct on-chain reads via viem) and `../app/scripts/seed.mjs` in the same change.
5. Run from repo root: `npm test` (runs `forge test` via WSL through `../dev/test.mjs`), then `npm run dev` and `npm run seed` to verify the local chain end to end.

## Outputs
- `src/` contracts and `script/` deployment scripts
- `test/` Forge test suites
- `../app/src/` UI and `../app/scripts/seed.mjs`

## Check
`npm test` exits 0 with all suites passing; every new SPEC rule has a clearly named test in `test/Protocol.t.sol`; `npm run seed` runs to completion with zero errors.
