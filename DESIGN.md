---
name: FundTogether
description: Milestone-based decentralized escrow UI built on a flat monochrome ledger with crisp semantic status chips and tabular figures.
colors:
  bg-paper: "#f6f7f9"
  bg-card: "#ffffff"
  bg-subtle: "#f9fafb"
  bg-dark: "#111111"
  bg-black: "#000000"
  bg-link-bar: "#1a1a1a"
  bg-primary-hover: "#262626"
  bg-link-bar-hover: "#333333"
  ink-primary: "#111111"
  ink-logo: "#121212"
  ink-body: "#4b5563"
  ink-muted: "#646b78"
  ink-meta: "#646b78"
  ink-on-dark-muted: "#aaaaaa"
  ink-on-dark-soft: "#b0b8c5"
  ink-on-dark: "#ffffff"
  rule-inner: "#e5e7eb"
  rule-overview: "#dce0e8"
  rule-band: "#dfe3ea"
  rule-evidence: "#d5dae3"
  rule-input: "#cbd2dc"
  rule-hover: "#bfc7d4"
  rule-hover-strong: "#b0b8c5"
  rule-dark: "#333333"
  chip-neutral-bg: "#eceef2"
  chip-neutral-border: "#dce0e8"
  tag-bg: "#eceef2"
  chip-cream-bg: "#fff9df"
  chip-mint-bg: "#e6f6ed"
  chip-mint-ink: "#256d4b"
  chip-rose-bg: "#fdeaea"
  chip-rose-ink: "#a13c3c"
  pass-bg: "#2e6b4f"
  pass-ink: "#ffffff"
  seg-paid: "#11b87b"
  seg-fee: "#6cc9a4"
  seg-appeal: "#f3d345"
  seg-yours: "#4f8ef0"
  seg-locked: "#f1f3f6"
  appeal-track: "#222222"
  appeal-fill: "#10b878"
typography:
  display:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: "34px"
    letterSpacing: "-0.56px"
  numeric-total:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: "34px"
    letterSpacing: "-0.7px"
    fontFeature: "'tnum' on"
  numeric-appeal:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: "28px"
    fontFeature: "'tnum' on"
  headline:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: "25px"
    letterSpacing: "-0.4px"
  title:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: "24px"
  brand:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: "21px"
    letterSpacing: "-0.3px"
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "21px"
  body-sm:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "19px"
  label:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "17px"
  eyebrow:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "15px"
    letterSpacing: "0.04em"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "17px"
rounded:
  card: "12px"
  btn: "10px"
  wallet: "8px"
  chip: "6px"
  tag: "5px"
  badge: "4px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  3xl: "28px"
  4xl: "32px"
  5xl: "36px"
  page-bottom: "48px"
components:
  button-primary:
    backgroundColor: "{colors.bg-dark}"
    textColor: "{colors.ink-on-dark}"
    typography: "{typography.body}"
    rounded: "{rounded.btn}"
    height: "44px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.bg-primary-hover}"
  button-secondary:
    backgroundColor: "{colors.bg-card}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.btn}"
    height: "44px"
    padding: "0 20px"
  button-secondary-hover:
    backgroundColor: "#fafafa"
  button-sm:
    height: "38px"
    padding: "0 14px"
  todo-button:
    backgroundColor: "{colors.bg-card}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.wallet}"
    height: "34px"
    padding: "0 12px"
  wallet-pill:
    backgroundColor: "{colors.bg-card}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.wallet}"
    height: "34px"
    padding: "0 14px"
  card-default:
    backgroundColor: "{colors.bg-card}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.card}"
    padding: "24px"
  card-dark:
    backgroundColor: "{colors.bg-dark}"
    textColor: "{colors.ink-on-dark}"
    rounded: "{rounded.card}"
    padding: "24px"
  chip-neutral:
    backgroundColor: "{colors.chip-neutral-bg}"
    border: "1px solid {colors.chip-neutral-border}"
    textColor: "{colors.ink-body}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "5px 10px"
  chip-cream:
    backgroundColor: "{colors.chip-cream-bg}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "5px 10px"
  chip-mint:
    backgroundColor: "{colors.chip-mint-bg}"
    textColor: "{colors.chip-mint-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "5px 10px"
  chip-rose:
    backgroundColor: "{colors.chip-rose-bg}"
    textColor: "{colors.chip-rose-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "5px 10px"
  badge-pass:
    backgroundColor: "{colors.pass-bg}"
    textColor: "{colors.pass-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "4px 10px"
  tag-evidence:
    backgroundColor: "{colors.tag-bg}"
    border: "1px solid {colors.chip-neutral-border}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.tag}"
    padding: "2px 7px"
  evidence-link-bar:
    backgroundColor: "{colors.bg-link-bar}"
    textColor: "{colors.ink-on-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.btn}"
    padding: "6px 12px"
  input-usdc:
    backgroundColor: "{colors.bg-card}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.wallet}"
    height: "38px"
    padding: "0 12px"
  toast:
    backgroundColor: "{colors.bg-dark}"
    textColor: "{colors.ink-on-dark}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.btn}"
    padding: "12px 16px"
---

# Design System: FundTogether

## Overview

**Creative North Star: "The Civic Audit Ledger"**

FundTogether looks like a printed audit sheet laid on Cool Zinc drafting paper: a quiet neutral canvas (`#f6f7f9`), crisp white ledger cards (`#ffffff`) framed by single-pixel hairlines (`#e5e7eb`), and one high-contrast carbon anchor card (`#111111`) that isolates the party accountable for the deliverable. Color never decorates the chrome; it is reserved strictly for financial state, verification verdicts, and live deadlines so a backer or Judge can scan escrow distribution and ruling risk in seconds.

Because this is an **Operate** surface dealing with escrowed funds, commit–reveal rulings, and appeal deadlines, clarity and restraint replace flash. Every numeric figure uses tabular numerals, every action uses plain black-or-white buttons, and there are zero drop shadows, glassmorphism blurs, or decorative gradients. Subtle entrance motion (`chipRise` 300ms, `segGrow` 350ms, appeal fill width 600ms, all using `cubic-bezier(0.2, 0.8, 0.2, 1)`) gives state changes quiet weight without delaying interaction, and everything shuts off cleanly under `prefers-reduced-motion: reduce`.

**Key Characteristics:**
- Flat hairline-bordered architecture on Cool Zinc paper (`#f6f7f9`) with zero `box-shadow`.
- Monochrome ink hierarchy paired with tightly scoped semantic tints (mint for PASS/funded, cream for active/in-progress, rose for appeal windows/urgent counts).
- Single sans family (`Inter`) with tabular numerals across all money, stake, percentage, countdown, and address readouts.
- Solid carbon (`#111111`) reserved for accountability anchors (Creator card, primary CTAs, toast); evidence link bars use the near-black charcoal `#1a1a1a`.
- Brand lockup served from `app/public/fundtogether-logo.svg` (`#121212`, `viewBox="0 0 755.76947 270.44971"`, ~2.79:1 aspect ratio).

## Colors

A disciplined monochrome palette where chromatic accents appear only to encode escrow state, verdicts, and countdown urgency.

### Neutral Surfaces & Rules
- **Drafting Paper (`bg-paper`, `#f6f7f9`)**: Global Cool Zinc page background creating crisp contrast behind white cards.
- **Ledger White (`bg-card`, `#ffffff`)**: Default card surface, wallet pill, todo button, secondary button, and inputs.
- **Recessed Note (`bg-subtle`, `#f9fafb`)**: Inline creator evidence quote box and expandable partial-appeal form.
- **Carbon Anchor (`bg-dark`, `#111111`)**: Creator accountability card, primary button fill, toast background, and active high-contrast controls.
- **Pure Black (`bg-black`, `#000000`)**: Reserved token in `:root` (currently unused in the reference HTML).
- **Evidence Action Charcoal (`bg-link-bar`, `#1a1a1a`)**: Compact dark link pills opening external evidence (`hover` shifts to `#333333`).
- **Primary Button Hover (`bg-primary-hover`, `#262626`)**: Subtle step lighter on `.btn-primary:hover`.
- **Link Bar Hover (`bg-link-bar-hover`, `#333333`)**: Hover surface of the evidence link bars; the reference HTML also hard-codes this value as the placeholder behind circular avatars before image load.
- **Inner Hairline (`rule-inner`, `#e5e7eb`)**: Default card border, checklist dividers, judge row dividers, key–value dividers, and escrow metric top rule.
- **Overview Hairline (`rule-overview`, `#dce0e8`)**: Topbar bottom border, eyebrow section rule, wallet/todo pill borders, and partial-form border.
- **Milestone Band Rule (`rule-band`, `#dfe3ea`)**: Top divider introducing each milestone section band.
- **Evidence Rule (`rule-evidence`, `#d5dae3`)**: Row divider inside submitted evidence lists.
- **Control Border (`rule-input`, `#cbd2dc`)**: Border for secondary buttons and USDC number inputs.
- **Hover Border (`rule-hover`, `#bfc7d4`)** & **Strong Hover Border (`rule-hover-strong`, `#b0b8c5`)**: Hover feedback on interactive pills, stepper cards, and secondary buttons.
- **Dark Rule (`rule-dark`, `#333333`)**: Divider inside the carbon Creator card above the commitment stake box.

### Ink
- **Ledger Ink (`ink-primary`, `#111111`)**: Titles, values, active nav links, primary labels, and text on light/cream chips.
- **Logo Ink (`ink-logo`, `#121212`)**: Canonical fill of `app/public/fundtogether-logo.svg`.
- **Body Gray (`ink-body`, `#4b5563`)**: Secondary copy, card subtitles, nav links at rest, quotes, and neutral chip text.
- **Muted Gray (`ink-muted`, `#646b78`)**: Uppercase section eyebrows, evidence type tags, stake metadata, and secondary labels.
- **Meta Gray (`ink-meta`, `#646b78`)**: Lowest-emphasis metadata (e.g., author/milestone tags beside card titles).
- **Production Grays:** The canonical Cool Zinc grays meet WCAG AA directly at 11–14px: `ink-body` (`#4b5563`) achieves 7.05:1 on `#f6f7f9` drafting paper and 6.50:1 on `#eceef2` neutral chips; `ink-muted` / `ink-meta` (`#646b78`) achieves 5.02:1 on `#f6f7f9` and 4.63:1 on `#eceef2`. This supersedes the earlier `#666666`/`#6e6e6e` override in `app/src/styles/tokens.css` (until `tokens.css` is synced).
- **On-Dark Muted (`ink-on-dark-muted`, `#aaaaaa`)** & **On-Dark Soft (`ink-on-dark-soft`, `#b0b8c5`)**: Role metadata, stake labels, footnotes, and body copy inside the carbon Creator card.
- **On-Dark White (`ink-on-dark`, `#ffffff`)**: Headings and labels on carbon, charcoal, and solid PASS surfaces.

### Semantic & Financial Segments
- **Neutral Chip Fill (`chip-neutral-bg`, `#eceef2`)**, **Neutral Chip Border (`chip-neutral-border`, `#dce0e8`)**, & **Evidence Tag Fill (`tag-bg`, `#eceef2`)**: Category badges, metadata chips, evidence type labels, and the high-contrast stake pill sitting inside the dark Creator card. Neutral chips and evidence tags pair `#eceef2` with a `1px solid #dce0e8` border so they stay clearly distinct on both `#f6f7f9` drafting paper and `#ffffff` cards.
- **In-Progress Cream (`chip-cream-bg`, `#fff9df`)**: Active campaign status chip paired with a `6px` dark status dot.
- **Mint Wash (`chip-mint-bg`, `#e6f6ed`)** & **Mint Ink (`chip-mint-ink`, `#256d4b`)**: Completed milestones, 100% funded status, passed criteria icons, vote number badges, and payout confirmations.
- **Rose Wash (`chip-rose-bg`, `#fdeaea`)** & **Rose Ink (`chip-rose-ink`, `#a13c3c`)**: Active appeal windows, urgent remaining-time chips, and actionable todo counts.
- **Solid Verdict Green (`pass-bg`, `#2e6b4f`)** & **White (`pass-ink`, `#ffffff`)**: Authoritative `PASS` / `PASS (3/3)` badge inside court results.
- **Escrow Paid Emerald (`seg-paid`, `#11b87b`)**: Paid milestone segment and live wallet indicator dot.
- **Escrow Fee Sage (`seg-fee`, `#6cc9a4`)**: Paid Judge fees segment in the escrow bar.
- **Escrow Appeal Amber (`seg-appeal`, `#f3d345`)**: Reserved token in `:root` for disputed/appealed funds (not rendered in the static reference state).
- **Escrow Your Share Blue (`seg-yours`, `#4f8ef0`)**: Current connected user's contribution segment.
- **Escrow Locked Chalk (`seg-locked`, `#f1f3f6`)**: Remaining locked balance and track background for the escrow bar.
- **Appeal Track (`appeal-track`, `#222222`)** & **Appeal Fill (`appeal-fill`, `#10b878`)**: Dark progress track and emerald fill inside the crowdfunded appeal bar.

### Named Rules
**The Status-Only Color Rule.** Never tint cards, headers, or primary buttons with emerald, blue, or rose. Chromatic fills belong exclusively to status chips, verdict badges, legend dots, and escrow/appeal progress bars.

**The Single Carbon Anchor Rule.** Keep dark card surfaces (`#111111`) rare—one accountability card per overview band—so the eye immediately distinguishes who holds performance risk from the neutral ledger records around it.

## Typography

**Primary Family:** `Inter, -apple-system, BlinkMacSystemFont, sans-serif` (Google Fonts loads weights `400`, `500`, `700`). Note that the reference CSS also sets `font-weight: 600` on `.judge-id`, `.appeal-rules strong`, and `.kv-val`; when implementing, either add weight `600` to the `Inter` import or normalize those rules to `500`/`700`.

**Monospace Family:** `ui-monospace, SFMono-Regular, Menlo, monospace` for URLs, hashes, and on-chain artifacts inside `.evidence-hash`.

### Hierarchy
- **Display** (`28px / 34px`, weight `700`, tracking `-0.56px`; drops to `22px / 28px` at `≤ 760px`): Campaign H1 title.
- **Numeric Total** (`28px / 34px`, weight `500`, tracking `-0.7px`, `tabular-nums`): Total escrowed USDC figure (secondary denominator renders at `16px`, weight `400`, `#646b78`).
- **Appeal Value** (`22px / 28px`, weight `500`, `tabular-nums`): Required and funded appeal bond amounts.
- **Headline** (`20px / 25px`, weight `700`, tracking `-0.4px`; `26px` line-height on `.milestone-title`): Card headings and milestone band titles.
- **Title** (`18px / 24px`, weight `700`): Creator display name on the dark accountability card.
- **Brand** (`15px / 21px`, weight `700`, tracking `-0.3px`): Topbar wordmark fallback when not rendering the full SVG lockup.
- **Body** (`14px / 21px`, weight `400`; `500` on buttons and step titles): Default page text, buttons, checklist items, and Judge IDs.
- **Body Small** (`13px / 19px`, weight `400`; `500` on wallet balance): Card subtitles, evidence notes, Judge quotes, key–value rows, wallet pill, and toast notifications.
- **Label** (`12px / 17px`, weight `500`; `700` on `.pass-badge`, `.appeal-bar-text`, `.todo-count`, `.step-index`): Nav links, chips, badges, metric labels, timestamps, and appeal rules.
- **Eyebrow** (`11px / 15px`, weight `500`, tracking `0.04em`, uppercase; `700` on `.evidence-tag` and `.vote-num`): Section headers, evidence type tags, and Judge vote indices.
- **Mono** (`12px / 17px`, weight `400`): Repository paths, tags, and `SHA-256` digests.

### Named Rules
**The Tabular Numerals Rule.** Apply `font-variant-numeric: tabular-nums` (`.tabular`) to every container displaying USDC amounts, stakes, percentages, countdowns, vote counts, or truncated addresses so numbers never jitter during state updates.

## Layout

- **Page Shell & Container:** Global horizontal padding `16px` (`12px` at `≤ 760px`), bottom padding `48px` (`36px` at `≤ 760px`). Content sits inside a centered `.container` capped at `1160px`.
- **Top Navigation Bar:** Fixed height `62px`, `space-between` flex layout, bottom `1px` rule (`#dce0e8`). Left cluster holds brand logo and nav links (`gap: 20px` between brand and nav, `16px` between links); right cluster holds todo button and wallet pill (`gap: 12px`). The bar has no surface of its own: it lies on the drafting paper inside the `.container`, so its rule spans the column, not the viewport.
- **Vertical Rhythm:** Campaign header `margin-top: 24px` (chip row `10px` below title); section eyebrow `margin-top: 28px`, `padding-top: 12px` with top hairline; overview grid `margin-top: 16px`; milestone stepper `margin-top: 32px`; each milestone section `margin-top: 36px`; milestone band `padding: 20px 0 16px`. The milestone in hand comes first and the finished and queued ones follow, as the reference sheet orders its bands.
- **Asymmetric Grids:**
  - Overview grid: `1.45fr 1fr`, `gap: 16px`, `align-items: stretch`.
  - Escrow metrics strip: `repeat(3, 1fr)`, `gap: 12px`.
  - Milestone stepper: `repeat(3, 1fr)`, `gap: 12px` (real app should scale cleanly across 1–8 milestones per SPEC v1.7, e.g., horizontal scroll or `auto-fit` grid; `app/src/` uses `repeat(auto-fill, minmax(min(100%, 22rem), 1fr))`, which fills the row with one to three cards as here and wraps the rest).
  - Active milestone & compact milestone grids: `1.75fr 1fr`, `gap: 16px`, `align-items: start`.
- **Sticky Action Rail:** The right-column appeal card uses `position: sticky; top: 16px` on desktop so the funding bar and buttons remain visible while reading evidence and Judge reasoning.
- **Breakpoints:**
  - `≤ 960px`: All multi-column grids (`.overview-grid`, `.ml2-grid`, `.compact-grid`, `.milestone-stepper`) stack to `1fr`; `.appeal-card` reverts to `position: static`. The topbar tightens here too, a range the reference HTML does not cover: logo, nav links and both pills stop fitting side by side just below this width, so `.todo-btn` becomes a `34px` icon button carrying its count as a badge, and the wallet pill keeps the balance but drops the address from the role switcher's options.
  - `≤ 760px`: Tighter page padding (`0 12px 36px`), `.campaign-title` reduces to `22px / 28px`, `.escrow-metrics` stacks to `1fr`. (Note: the static HTML hides `.nav-links`, `.todo-btn`, and `.wallet-pill` here—do **not** ship that omission in React; provide a compact mobile menu and wallet indicator. `app/src/` does so with a menu button that opens the nav links as a popover; the wallet pill drops the balance, which moves to the chain bar.)

## Elevation & Depth

This design system is **strictly flat**: there are zero `box-shadow` declarations in the reference HTML. Separation and hierarchy rely entirely on:
1. **Tonal surface stepping:** Drafting paper (`#f6f7f9`) → Ledger white (`#ffffff`) → Recessed note (`#f9fafb`) → Carbon anchor (`#111111`).
2. **Hairline framing:** `1px solid` rules (`#e5e7eb` on cards, `#dce0e8` on navigation/pills and neutral chips/tags, `#cbd2dc` on interactive outlined controls, `#111111` on active stepper card).
3. **Overlay stacking:** Only the transient bottom-right `.toast` (`position: fixed; right: 20px; bottom: 20px; z-index: 50`) floats above content, still styled with flat `#111111` and zero shadow.

## Shapes

Controlled, slightly softened industrial rectangles (`4px`–`12px` scale) paired with true circles only for identity avatars and status dots:
- **Cards (`12px`)**: All white ledger cards, dark Creator card, and milestone stepper cards.
- **Action Surfaces (`10px`)**: Primary/secondary buttons, evidence link bars, appeal progress track, expandable partial-form container, and toast.
- **Controls & Bars (`8px`)**: Topbar todo button, wallet pill, escrow stacked bar, recessed evidence note, and USDC input.
- **Status Chips (`6px`)**: Category, funding mode, court rule, passed/active/deadline chips.
- **Tags (`5px`)**: Evidence type labels (`GIT_TAG`, `DOCUMENT`) and the Creator stake pill.
- **Verdict Badges (`4px`)**: `PASS` badges and square `20×20` vote-index markers.
- **Circles (`50%` / `9999px`)**: `34×34` avatars, `8px` legend dots, `7px` wallet dot, `6px` status dot.

No oversized pill buttons, no chamfered corners, no nested card-inside-card bevels.

## Components

- **Brand Logo (`app/public/fundtogether-logo.svg`):** Monochrome `#121212` emblem + `"FundTogether"` lockup (`viewBox="0 0 755.76947 270.44971"`, aspect ratio ~`2.79:1`). Replaces the placeholder `.brand-mark` SVG and text in `.topbar` (recommended height `28px–32px`, `width: auto`). Note that the SVG wordmark is a live `<text>` node referencing `Inter Bold`, so `Inter` weight `700` must be loaded (or converted to outlined `<path>`s later) for consistent cross-OS rendering. Set in `Inter`, the wordmark is wider than the space the file allots it and its last letter would clip, so the `<text>` node carries `textLength="762" lengthAdjust="spacingAndGlyphs"` to fit it inside the `viewBox`; keep both attributes when editing or re-exporting the file.
- **Topbar Navigation Links (`.nav-link`):** `44px` hit height, `12px` medium gray ink, bottom `1px` dark underline that scales smoothly from left (`scaleX(0 → 1)`, `180ms ease`) on `:hover` and `.active`.
- **Todo Button (`.todo-btn`) & Wallet Pill (`.wallet-pill`):** `34px` high, white surface, `1px solid #dce0e8`, `8px` radius. Wallet pill pairs a `7px` emerald dot (`#11b87b`), truncated address, `1px × 14px` vertical divider, and balance in `#4b5563`. The todo button's clock icon and label close with the count in brackets, bold in rose ink (`(2)`), gray when there is nothing to do.
- **Card Head (`.card-head`) & Section Eyebrow (`.section-eyebrow`):** Every ledger card opens with a `20px` bold title, an optional `13px / 19px` body-gray subtitle (`card-sub`, `judge-meta`), and its status chip or verdict badge at the right. A section eyebrow is the `11px` uppercase label set `12px` under a full-width `#dce0e8` hairline, `28px` below what precedes it.
- **Campaign Header (`.title-row`, `.chip-row`) & Milestone Band (`.milestone-band`):** The `28px` campaign title shares its row with the category chip; `10px` below, a row of chips carries the campaign status (cream, with the `6px` dot), the funding mode and the first court's size, the last two with a `12px` outline icon. Each milestone opens with a `20px / 26px` band: a `16px` status mark and `Milestone n: title` on the left, the budget and deposit chip plus the status and countdown chips on the right. The mark is a tick in a circle once the milestone is paid, a clock while it is in hand, and an empty circle until then, in the ink of its status chip.
- **Buttons (`.btn`, `.btn-primary`, `.btn-secondary`):** `44px` height (`38px` for `.btn-sm`), `10px` radius, `0 20px` padding (`0 14px` small), `14px` medium text. Primary is `#111111` / `#ffffff` (hover `#262626`); secondary is `#ffffff` / `#111111` with `#cbd2dc` border (hover `#fafafa` / `#b0b8c5`). Active state presses `translateY(1px)` (`120ms ease`). Include visible `:focus-visible` and `:disabled` styling during implementation (e.g., muted opacity and `cursor: not-allowed` — the demo HTML only sets native `disabled` on `#fundRestBtn` once funded).
- **Chips & Verdict Badges:** Status chips use `5px 10px` padding, `6px` radius, `12px` medium text; optional leading `12px` Lucide-style outline icon (`stroke-width: 1.75` or `2`) or `6px` dot. Neutral chips (`#eceef2`) and evidence tags (`#eceef2`) add `1px solid #dce0e8` (`chip-neutral-border`) for clear separation on both `#f6f7f9` paper and `#ffffff` cards, while chromatic status chips (`cream`, `mint`, `rose`) remain borderless. Stagger entrance with `chipRise` (`300ms`, `80ms / 130ms / 180ms` delays). Authoritative court verdicts use solid `#2e6b4f` with white bold uppercase text (`4px` radius, `4px 10px` padding).
- **Escrow Card (`.escrow-total-row`, `.big-value`, `.escrow-actions`) & Balance Bar (`.escrow-bar`):** The card is titled "Quỹ Escrow" with a one-line subtitle and a mint `Đã góp đủ 100%` chip; `20px` below, the `28px / 34px` medium total over its denominator sits left and a neutral `Bạn đã góp` chip right, then the bar, and last a row pairing each withdrawal button with a `12px` note of what there is to withdraw. The bar is `40px` tall stacked horizontal bar (`8px` radius, `1px solid #e5e7eb`, track `#f1f3f6`) segmented into Paid (`#11b87b`), Fees (`#6cc9a4`), Your Share (`#4f8ef0`), optional Appeal (`#f3d345`), and Locked (`#f1f3f6`). Segments animate left-to-right via `segGrow` (`350ms`, staggered `90ms` apart). Each segment carries its own figure where it is wide enough for it (the locked one reads `n USDC khóa`), in carbon on the fills: white on the greens is 2.6:1. The key below is the `repeat(3, 1fr)` metrics strip (`.escrow-metrics`, `gap: 12px`, `padding-top: 16px`, top hairline): a `12px` label with its `8px` legend dot over a `15px` bold figure.
- **Creator Accountability Card (`.card-dark`):** Flat `#111111` card featuring a `34×34` circular avatar, white `18px` bold name, `#aaaaaa` role/address, `#b0b8c5` `14px / 21px` commitment summary, `#333333` divider, a `12px` label naming the deposit, an inverted light pill (`#eceef2` bg, `#111111` bold `15px` amount, `#646b78` `12px` share) showing the creator's 10% milestone deposit, and a `12px` foot line on when it returns and when it is lost.
- **Milestone Stepper (`.step-card`):** Linked card (`16px 18px` padding) showing icon + milestone index, USDC budget right-aligned in `13px` bold, short `14px / 20px` title, and status chip. Hover border `#bfc7d4`; active milestone border locks to `#111111`. A milestone nothing can act on yet takes two compact cards instead (`.compact-grid`, `1.75fr 1fr`): hairlined key–value rows (`13px`, body-gray label, medium figure, mint for money paid out), the public evidence as its type tags, and what unlocks it.
- **Checklist (`.checklist`) & Evidence Card (`.evidence-head`, `.evidence-note`, `.evidence-list`):** "Tiêu chí nghiệm thu" is its own card: a title, a chip with the count, and hairlined `14px` rows, each with a `14px` mark (a mint tick in a circle for a milestone that passed, a muted empty circle before that). The evidence the creator filed is a second card: a `34×34` avatar beside the title and a `12px` byline (`Creator · ML2`), the note quoted in the recessed `#f9fafb` box (`13px / 20px`, `1px solid #e5e7eb`), and rows divided by `#d5dae3`.
- **Evidence Row & Link Bar (`.evidence-row`, `.evidence-link-bar`):** Bordered flat rows separating type tag (`GIT_TAG`, `DOCUMENT`, etc.), label, URL / `SHA-256` monospace digest, and a compact `#1a1a1a` action link (`10px` radius, `6px 12px` padding). Hovering darkens/lightens to `#333333` and nudges the northeast arrow icon `translate(2px, -2px)`.
- **Judge Verdict List (`.judge-row`):** Hairline-separated entries with a `20×20` mint vote number badge (`4px` radius), Judge label/address, right-aligned stake + `PASS` badge, and indented (`padding-left: 28px`) verbatim reasoning quote committed on-chain. (Style `FAIL` / `VOID` / absent-reserve states using rose/neutral semantic tokens when building the full app.)
- **Appeal Crowdfund Card (`.appeal-card`):** Sticky `1fr` card pairing large tabular amounts (`22px`), a `38px` tall dark progress track (`#222222`) with animated emerald fill (`#10b878`, `600ms cubic-bezier(0.2, 0.8, 0.2, 1)`), concise upside/downside rule text, secondary `"Góp một phần"` button toggling a recessed `#f9fafb` numeric input form (`min` = `f_i`, `max` = remaining bond), and primary full-width `"Góp nốt … & mở kháng cáo"` button. Once fully funded, the deadline chip flips from rose to mint and partial input collapses. The figures on the bar sit in a small carbon pill: white on the emerald fill is 2.6:1.
- **USDC Input (`.input-usdc`):** `38px` tall, `8px` radius, `1px solid #cbd2dc`, white surface, `tabular-nums`.
- **Toast (`.toast`):** Flat `#111111` notification anchored `right: 20px; bottom: 20px`, white `13px` medium text, `12px 16px` padding, `10px` radius, rising `8px → 0` (`180ms ease`), auto-dismissed after `2.8s`.

## Do's and Don'ts

### Do:
- **Do** keep every card flat with `1px solid #e5e7eb` on `#f6f7f9` drafting paper—use surface contrast instead of shadows.
- **Do** apply `font-variant-numeric: tabular-nums` to all currency values, stakes, percentages, countdowns, and truncated wallet addresses.
- **Do** use `app/public/fundtogether-logo.svg` in the topbar and load `Inter` (`400`, `500`, `700`; add `600` or avoid `font-weight: 600` declarations).
- **Do** preserve `prefers-reduced-motion: reduce` overrides for every entrance and fill animation.
- **Do** wire all values, fee math, seat counts (3- or 5-seat first court; 5- or 7-seat appeal court), and funding modes (whole vs. staged) strictly from on-chain state via `viem`, per `docs/SPEC.md`.
- **Do** design explicit states missing from the static ML2 demo when coding React: mobile nav + wallet indicator (`≤ 760px`), local Anvil role switcher & time-warp bar, `FAIL` / `VOID` / reserve-Judge rows, `disabled` / `focus-visible` / loading / error states, and campaign lists/creation forms.

### Don't:
- **Don't** add drop shadows, gradients, blur glass effects, or rounded pill buttons outside status dots and avatars.
- **Don't** copy the static HTML's mock numbers, pre-checked `"3/3 đạt"` criterion flags, or fake toast actions into `app/src/`; per SPEC v1.7, Judge reasoning is free-text locked at commit, not a structured per-criterion bitmap.
- **Don't** lighten body, muted, or meta grays above `#4b5563` / `#646b78` (for example, back to `#777777`, `#888888`, or `#999999`, which fall below 4.5:1 at `11px–14px` on `#ffffff` and `#f6f7f9`), and don't put white text on `#11b87b` / `#10b878` (~2.6:1) or `#4f8ef0` (~3.3:1).
- **Don't** hide navigation, todo actions, or wallet status at `≤ 760px` without a mobile replacement.
- **Don't** introduce unrelated accent hues beyond the established mint, cream, rose, emerald, sage, amber, and blue semantic tokens.
