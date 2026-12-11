# Compare page clarity redesign: pick a workload, see the price, see where Mifune wins

Evidence: `mifunedev/website` at `47e0f03` (`origin/master`). Monthly plans are off (`src/config/features.ts:L5-7`). Short names: `page.tsx` = `src/app/pricing/compare/page.tsx`; `CompareTable.tsx` = `src/components/pricing/CompareTable.tsx`; `v1.json` = `src/data/competitors.v1.json`. `competitors.ts` and its test are in `src/data/`; `pricing-copy.ts` and `cloud-pricing.ts` are in `src/config/`.

Live measurement: agent-browser on `https://mifune.dev/pricing/compare`, 2026-12-11, read-only, at 1280×800 and 390×844. Words: whitespace split of `innerText` per `main > section`. Positions: `getBoundingClientRect()` plus `scrollY`. The live title and description equal `page.tsx:L14-17`, so production serves `47e0f03`. Shots (scratchpad): `fold-1280.png`, `fold-390.png`, `full-390.png`.

## 1. Goal and scope

**Goal:** the most decision-relevant information for the least reading. On the first screen, a visitor picks a workload and sees the Mifune Console price and how many alternatives cost less. Next, the visitor sees where Mifune wins, where it costs more or fits worse, and one way to start: Free Beta, then Pay-As-You-Go. The comparison stays fair and sourced. Search and answer-engine coverage stays or improves.

- **In scope:** `page.tsx:L14-120` (metadata, JSON-LD, both sections) and all of `CompareTable.tsx`. Also: the five scenario labels (`src/config/billing-scenarios.ts:L30-58`), three helpers in `competitors.ts`, one helper in `pricing-copy.ts`, their tests, one guard list and two `llm.txt` links.
- **Order change:** hero; cost tool (selector, verdict, start, table, notes); wins and losses; other fits with full terms in a closed `<details>`.
- **Non-goals:** no rate, pack or free-tier change. No `v1.json` change (no provider, figure, term or date). No change to `buildComparison` or `scenarioCost` (`competitors.ts:L151-270`). No `/pricing`, home or `/services` change. No new analytics event (`src/lib/analytics-events.ts:L10-14`).

## 2. Audience and decision path

**Audience:** developers who run Claude Code, Codex, Pi or another harness (`src/sections/HeroSection.tsx:L88-89`), from solo developers to teams, agencies and orgs (`pricing-copy.ts:L389`, `L417`). They price an always-on brain and short hands (`billing-scenarios.ts:L30-58`). They arrive from the `/pricing` link (`src/app/pricing/page.tsx:L356-362`) or from search (`src/app/sitemap.ts:L23-28`). The rows suggest three groups (inference). Console prospects: `v1.json:L72`. Hosted sandbox or VM buyers: `L65`, `L112`, `L144`, `L206`. Self-hosted AGRO users: `L151`, `L172`.

The operator supplied no visitor data. This page sends the only custom events (`CompareTable.tsx:L87`, `L92`, `L176`), after consent (`src/lib/analytics-events.ts:L54`). The order and the hesitations are **inference**.

**Order check after launch:** compare `scenario_select` and `checkout_start` per `comparison_view` (`src/lib/analytics-events.ts:L10-14`), 28 days before and after. If a rate falls, review the order.

| # | Question | Hesitation | Defect today | Answer after |
| --- | --- | --- | --- | --- |
| Q1 | Which workload matches mine? | "Is my setup listed?" | Selector top at y 1,059 (390), 791 (1280) | Selector on the first screen, short labels |
| Q2 | What does Mifune charge for it? | "Which row is Mifune?" | Row 2 of 6 (`v1.json:L70-87`); at 390 only two columns show | Verdict line; Mifune row first |
| Q3 | What do the figures mean? | "Why $10 for $2.41 of use?" | 46-word paragraph before the selector (`page.tsx:L99-105`) | Column note; "metered" line in the cell |
| Q4 | Where does Mifune win or lose? | "Mifune looks expensive." | No statement; 450 words of fit cards (`CompareTable.tsx:L248-285`) | Verdict; §5.2 |
| Q5 | Can I trust the figures? | "Does a vendor page hide the rivals?" | Dates sit in a 1,152 px table (`CompareTable.tsx:L209`) | Source link per row; date and scope line |
| Q6 | Does another provider fit better? | "Is this the wrong tool?" | `betterFit` inside six tall cards | §5.3, one line each |
| Q7 | How do I start; what does paid cost? | "Do I need a card?" | "Start on Mifune" names no free path or price (`CompareTable.tsx:L183`) | "Request Free Beta" and path line |
| Q8 | I self-host AGRO. Why pay? | "DigitalOcean plus AGRO is cheaper." | Two fit cards touch it, inside 450 words (`v1.json:L86`, `L175`) | §5.2: managed workspace, way back to self-hosted |

**Free-to-paid path:** "Request Free Beta", then Pay-As-You-Go (§5.1 path line). The button keeps `checkoutUrl` with `src=compare` and the scenario id (`CompareTable.tsx:L81`; `analytics-events.ts:L61-68`).

## 3. Current state

| Claim | Source |
| --- | --- |
| `main` 1,157 words: hero 82, cost section 1,075. Height 4,676 px (1280), 7,852 px (390) | Live |
| Hero: brand bar 5, H1 7, subline 37, fact line 33 | Live; `page.tsx:L62-80` |
| Cost section: eyebrow, H2, definitions 53 (`page.tsx:L90-105`). Selector 40, assumption 8, cost table 89, CTA 7, estimates 52 (`CompareTable.tsx:L97-201`). Terms 361 (`L204-246`), fit cards 450 (`L248-285`), footer 14 (`page.tsx:L110-118`) | Live |
| 1280×800: H1 bottom 306; selector 791 to 958; cost table 1,019 to 1,472; CTA bottom 1,541 | Live |
| 390×844: H1 bottom 319; first chip bottom 1,160; cost table top 1,564; CTA bottom 2,101 | Live |
| At 390 the cost table is 640 px (`min-w-[40rem]`, `CompareTable.tsx:L128`) in a 306 px box: Provider and part of Credit show. Terms table 1,152 px (`L209`) | Live |
| 38 text leaves render below 12 px | Live; `CompareTable.tsx:L28`, `L35`, `L99`, `L273` |
| JSON-LD: Organization, WebSite (`src/app/layout.tsx:L104-105`), BreadcrumbList (`page.tsx:L44-50`) | Live |
| Server HTML holds the default scenario only (`CompareTable.tsx:L13`, `L73-79`): `$35.19` yes; `$248.02`, `$2.41` no; the RSC payload holds raw cents | `curl` of the live page |
| `llm.txt` has no compare link | `scripts/generate-llm-txt.mjs:L97-98`, `L130-136` |

## 4. Hero redesign

```
[p eyebrow]  Workload cost comparison
[h1]         Compare Mifune Console by workload.
[p]          Pick a workload to see this month's cost on Mifune Console and five alternatives.
```

`countWord(data.providers.length - 1)` gives "five" (`cloud-pricing.ts:L77-81`; `v1.json:L35-211`). The selector under the hero is the first action.

**Counting rule** (all sections): whitespace split of rendered `innerText`. `$35.19`, `+` and hyphen compounds are one word. sr-only text counts. `aria-hidden` icons and closed `<details>` content add none.

**Budget ≤ 30; proposed 22:** eyebrow 3, H1 5, subline 14.

| Breakpoint | Layout |
| --- | --- |
| 1280 | Left-aligned in `max-w-6xl`, the table edge (D19). H1 `md:text-5xl`, one line. Subline `text-lg`, `max-w-3xl`. `pt-28 pb-6` |
| 768 | Same; H1 two lines |
| 390 | Left-aligned, `px-4`. H1 `text-4xl`, three lines. Subline `text-base` |

**Fold at 390×844, no scroll (estimate):** 112 top + 28 eyebrow + 117 H1 + 16 + 78 subline + 24 = 375. Legend 32 and five chips 252 (5 × 44 + 4 × 8) end ≈ 659. Assumption ends ≈ 711; verdict ≈ 805 (3 lines; 4 lines ≈ 836). Chips `min-h-11 px-4 py-2.5 text-sm` are 44 px (today ≈ 52, `CompareTable.tsx:L111`). The button (≈ 865) and the table fall below.

**Fold at 1280×800 (estimate):** H1 ≈ 188, subline ≈ 262, chips ≈ 418. Verdict and button ≈ 520, Mifune row ≈ 650.

**Hero items today:** grid (`page.tsx:L60`) goes: no fact (D1). Brand bar (`L62-66`) goes: the eyebrow says it (D1). H1 (`L67-69`): no product name (D2). Subline sentences 1-2 (`L71-72`) merge into the new subline. Sentence 3 (`L72-74`) and fact line (`L76-80`) answer Q5, not Q1, so they move below the table (§7).

## 5. Below the hero

| Element (live words) | Outcome | Q | New words |
| --- | --- | --- | --- |
| Eyebrow, H2, definitions (53) | Eyebrow cut; sr-only H2; column note | Q3 | 3 + 36 |
| Selector (40), assumption (8) | Keep; short labels (D4) | Q1 | 34 + 8 |
| — | Verdict line (D5, D24) | Q2, Q4 | 22 |
| CTA (7) | Button and path line beside the verdict (D8) | Q7 | 25 |
| Cost table (89) | Two figure columns, Mifune first (D6, D7, D21) | Q2, Q5 | 66 |
| Hero fact line (33) | Scope line | Q5 | 19 |
| Estimates (52) | Closed `<details>` (D11) | Q5 | 3 |
| Terms (361), fit cards (450) | §5.2, §5.3, closed `<details>` (D10, D22) | Q4, Q6, Q8 | 275 |
| Footer link (14) | Path line link (D23) | Q7 | 0 |

**Page total: 1,157 → 513** (default scenario): hero 22, cost tool 216, §5.2 132, §5.3 143.

### 5.1 Cost tool (`CompareTable.tsx`)

```
[h2 sr-only]  Cost by workload
[legend]      Your workload
[chips]       4 GB hand, 50 h, deleted after use | 4 GB brain, always on | 4 GB brain + 150 h of hands |
              8 GB node, 730 h month | 8 GB node, 31-day month
[p]           {workload.assumption}
[p verdict]   Mifune Console: {newCash} this month, no fixed fee. {k} of {n} alternatives cost less, estimates included; none is a managed AGRO workspace.
[a primary]   Request Free Beta   (sr: "(opens in a new tab)")
[p]           Reviewed closed beta, no card: 12 one-time starter hours. Then Pay-As-You-Go, top-ups from $10. See Console pricing →
[table]       sr caption: Monthly cost by provider for: {label}
              Provider | New cash | Fixed monthly fee
              Mifune Console ↗ | $35.19 | $0.00    (highlighted)
              other rows by new cash, lowest first; second line when it differs: "metered $13.14" (boat) or "not metered"
[p]           New cash: what you pay this month, with any minimum pack, seat or plan fee, and no one-time credits. Fixed monthly fee: what you pay at zero use. Metered: the usage value. "est." marks an estimate.
[p]           {data.scope} Sources verified {data.reviewedOn}.
[details]     How we estimate → "{provider}: {cost.estimate}" per estimated row
```

- **Verdict:** new helper `mifuneVerdict(scenario)` returns the Mifune `newCashCents` and `k`, the count of rows with lower `newCashCents`. If `k = 0`: "No alternative costs less this month." k by scenario: 3, 4, 4, 4, 4.
- **Plans on:** "Then a monthly plan or Pay-As-You-Go, top-ups from $10." (+4 words).
- **390:** chips in one column, `gap-2`. Table `table-fixed w-full`, no `min-w`, columns 46/28/26 %, names wrap, no sideways scroll. Card padding `p-0 sm:p-6`.
- **768:** chips in two columns; verdict and button stack; table as at 390.
- **1280:** chips in three columns. Verdict (`max-w-2xl`) and button share one flex row. Table `max-w-4xl`.
- **Words:** 3 + 2 + 32 + 8 + 22 + 8 + 17 + 66 + 36 + 19 + 3 = 216. Table: caption 10, headers 6, names 14, sr "(source, new tab)" 18, figures 12, "est." 2, second lines 4.

### 5.2 Wins and losses (new section)

```
[h2]  Where Mifune Console wins, and where it costs more
[h3]  Choose Mifune Console for
[ul]  A managed AGRO workspace: Mifune operates it, and you operate your agents and repositories.
      No fixed monthly fee and no per-seat fee: org members share one prepaid wallet.
      Prepaid credit that never expires.
      A dedicated VM for each node, with 20 to 25 GB of disk.
      A way out: move the workspace to self-hosted AGRO.
[h3]  Look elsewhere for
[ul]  The lowest cash cost: {cheaperEverywhere} cost less for every workload above.
      A short job under $10: the smallest prepaid pack is $10; unused credit stays in your wallet.
      More disk: {largerDisk} include more than 25 GB.
      A published CPU class: Mifune does not publish one.
```

Two columns at `lg`, one below. Words (names joined "A, B and C"): 9 + 4 + 55 + 3 + 61 = 132. No sign-up line: `v1.json` has no rival sign-up terms.

### 5.3 Other fits

```
[h2]       When another provider fits better
[ul]       {provider.name}: {provider.betterFit}     (5 rows, no Mifune row, data order)
[details]  Published terms, sources, and pause rules
             one <dl> per provider: source link, verifiedOn, 9 terms, operator, capacity, pause
```

Words: 5 + 12 + 120 + 6 = 143; `betterFit` 24, 21, 25, 25, 25 in data order (`v1.json:L68-209`). Open, the `<details>` data values add 507: Mifune 84, others 104, 72, 103, 78, 66. The `<dl>` grid has 1 column at 390, 2 at `md`, 3 at `xl`: no sideways scroll.

## 6. Fact sources and fairness

| Fact | Source |
| --- | --- |
| Every price cell | `scenarioCost`, `buildComparison` (`competitors.ts:L151-270`); pinned `competitors.test.ts:L32-73` |
| Mifune new cash ≥ $10 | `TOP_UP_AMOUNTS_USD[0]` (`competitors.ts:L182`) |
| Labels, assumptions | `billing-scenarios.ts:L30-58` (D4); `v1.json:L9-32` |
| Scope, verified dates | `v1.json:L3-4`; `verifiedOn` per provider |
| Estimate reasons | `competitors.ts:L174`, `L184-186`, `L199-200`, `L217` |
| Who operates what | Mifune `v1.json:L83`; others `L65`, `L112`, `L144`, `L172`, `L206` |
| No fixed or seat fee, shared wallet | `commitmentCents: 0` (`competitors.ts:L183`); `v1.json:L79` |
| Credit never expires | `competitors.ts:L246` |
| Dedicated VM; 20 to 25 GB disk | `v1.json:L78`; `planBySpec` (`competitors.ts:L240-245`); `public/llm.txt:L35-37` |
| Move to self-hosted AGRO | `v1.json:L86` |
| `{cheaperEverywhere}`: Agent 37 Cloud, DigitalOcean Basic with self-hosted AGRO | New helper `cheaperInEveryWorkload`; values in `competitors.test.ts:L32-73` |
| `{largerDisk}`: exe.dev Personal, boat, DigitalOcean Basic with self-hosted AGRO | New helper `largerDiskAt4Gb` over `v1.json:L49`, `L96`, `L128`, `L157`, `L190`; estimated sizes excluded |
| No published CPU class | `v1.json:L77` |
| Reviewed closed beta, no card, 12 hours | `freeBetaCard` (`pricing-copy.ts:L281-297`); `FREE_TIER_STARTER_HOURS` (`cloud-pricing.ts:L68`) |
| Top-ups from $10 | `minTopUpUsd` (`pricing-copy.ts:L43`); `cloud-pricing.ts:L71` |

New helper `compareStartPath(monthlyPlans)` in `pricing-copy.ts` builds the path line. The page holds no `$` digit literal.

**Fairness:** Mifune needs more new cash than 3 or 4 of 5 alternatives in every scenario; the verdict says so on the first screen. §5.2 names the cheaper providers, the $10 minimum, the smaller disk and the unknown CPU class; the path line names the reviewed access. §5.3 keeps each rival's `betterFit`. Each row links its source. The sort is code; the data gets no score or rank (`competitors.test.ts:L208-210`).

## 7. Removed detail destinations

| Fact | Destination |
| --- | --- |
| "different guarantees, disk sizes, and operators" (`page.tsx:L72-74`) | Scope line; §5.2; `<details>` |
| "unknown" legend (`page.tsx:L78-79`) | `<details>` cells show "unknown" |
| Credit consumed column (`CompareTable.tsx:L135`, `L149-154`) | "metered" second line when it differs |
| "Start on Mifune" (`CompareTable.tsx:L183`) | "Request Free Beta", same URL and event |
| Terms table (`L204-246`), fit card `dl` (`L264-281`) | §5.3 `<details>` |
| Mifune `betterFit` (`v1.json:L86`) | §5.2 first list (D16) |

**Pinned facts:**

- `competitors.test.ts:L21-28`, `L103-106` pin the row order of `buildComparison`. The sort lives in `CompareTable.tsx` only.
- `competitors.test.ts:L125-128` pins every cell. No data or formula changes.
- `competitors.test.ts:L179-206` require each term and fit text. Mifune `betterFit` moves to §5.2; others stay in `<details>`.
- `competitors.test.ts:L208-210` forbid score or rank in data. The verdict is code.
- `scripts/check-pricing-drift.mjs:L135-155` checks Mifune cells. No change.
- `src/lib/analytics-events.test.ts:L64-75` pins `checkoutUrl`. No change.
- `src/config/pricing-copy.test.ts:L91-111`, `L129-130` guard plans-off copy. Add `compareStartPath`.
- `scripts/generate-llm-txt.test.mjs:L10-16` syncs `llm.txt`. Regenerate after D15.

## 8. Search and AI-engine optimization

| Surface | Today | Effect |
| --- | --- | --- |
| Title | "Compare Mifune Console by workload \| Mifune" (`page.tsx:L14`; `src/app/layout.tsx:L24`) | Unchanged |
| Description (meta, OG, Twitter) | `page.tsx:L16-17`, `L25-35` | Same text in all three (`L27`, `L34`). D13: "Monthly cost of one coding-agent workload on Mifune Console, Agent 37, exe.dev, boat, DigitalOcean, and Daytona, with new cash, fixed fees, sources, and dates." (159 characters) |
| H1 | `page.tsx:L67-69` | "Compare Mifune Console by workload." (D2) |
| JSON-LD | Three blocks (§3) | Add `cloudServiceSchema()` (`src/lib/schema.ts:L71-89`), as `/pricing` does (`src/app/pricing/page.tsx:L230`) (D14) |
| `llm.txt` | No link (§3) | "- Workload comparison: https://mifune.dev/pricing/compare" after `generate-llm-txt.mjs:L98` and `L133` (D15) |
| Sitemap, OG image | `sitemap.ts:L23-28`; `src/app/opengraph-image.png` | Unchanged |
| Crawlable figures | Default scenario only | All five tables render on the server; four carry `hidden` (D12) |

`llm.txt` gets a link, not figures: `check-pricing-drift.mjs:L44` scans it, and rival figures are not in `knownFigures` (`L54-90`).

## 9. Implementation surfaces and tests

- **`page.tsx`:** hero, description, Service JSON-LD, §5.2, §5.3; delete `L84-118` copy; drop unused imports.
- **`CompareTable.tsx`:** §5.1; all-scenario render; §5.3 `<details>`; delete the terms table and fit cards; text ≥ 12 px.
- **`billing-scenarios.ts:L30-58`:** five labels.
- **`competitors.ts`, `competitors.test.ts`:** add `mifuneVerdict`, `cheaperInEveryWorkload`, `largerDiskAt4Gb`. Assert k = 3, 4, 4, 4, 4, the two cheaper ids and the three larger-disk ids.
- **`pricing-copy.ts`, `pricing-copy.test.ts`:** add `compareStartPath`; assert both strings.
- **`src/config/monthly-plans-guard.test.ts:L21-26`:** add `page.tsx` and `CompareTable.tsx` to `PRICING_SOURCES` (D17).
- **`generate-llm-txt.mjs`, `public/llm.txt`:** D15.
- **Run** S14 (`package.json:L13-18`) on hand `agro-sbx-dev-001`, not the brain host (operator rule), then a production render for §11.

## 10. Accessibility

Chips stay native buttons with `aria-pressed` and `ring-oh-focus`. The table keeps `caption` and `th scope`. The Mifune highlight adds weight and a border, not color only. Screen readers skip `hidden` tables.

## 11. Success checks (local production render)

| ID | Pass when |
| --- | --- |
| S1 | First `main > section` `innerText` ≤ 30 words at 1280 and 390 |
| S2 | `main` `innerText` ≤ 560 words at 1280, default scenario |
| S3 | At 390×844, `scrollY = 0`: H1, subline, five chips and verdict have `getBoundingClientRect().bottom` < 844 |
| S4 | At 1280×800: "Request Free Beta" and the Mifune row have bottom < 800 |
| S5 | At 390: each visible table has `scrollWidth` ≤ its parent `clientWidth`; `documentElement.scrollWidth` = 390 |
| S6 | Server HTML contains `$248.02`, `$2.41`, `$147.63` and "Agent 37 Cloud" |
| S7 | For each chip, the verdict matches §5.1 with k = 3, 4, 4, 4, 4 |
| S8 | Title and `meta[name=description]` equal §8; one `h1` |
| S9 | JSON-LD parses as Organization, WebSite, Service, BreadcrumbList |
| S10 | axe: 0 `color-contrast` violations in `main`, light and dark |
| S11 | Keyboard: Tab reaches each chip, "Request Free Beta", each table source link and each `<summary>`, with a visible ring. Space on a chip changes the verdict. Enter on a `<summary>` opens it |
| S12 | No `main` text has `font-size` < 12 px |
| S13 | `main` has one link that starts with "Request Free Beta" |
| S14 | `npm test`, `check:pricing-drift`, `check:docs-drift`, `check:ste`, `lint` exit 0 |

## 12. Open operator decisions

| ID | Recommended decision (alternative) | Trade-off |
| --- | --- | --- |
| D1 | Cut brand bar and grid; text eyebrow (keep both) | Selector moves up ≈ 80 px. Less brand rhythm |
| D2 | H1 "Compare Mifune Console by workload." (keep today's) | Matches the title and search intent |
| D3 | Selector right under the hero; sr-only H2 (keep eyebrow, H2, definitions first) | Q1 on the first screen. No visible tool heading |
| D4 | Short scenario labels (keep labels) | One-line chips at 390. "standard node" goes; the assumption keeps detail |
| D5 | Computed verdict "k of n cost less" (no verdict) | Answers Q2 and Q4 and admits the gap |
| D6 | Mifune row first, others by new cash (data order) | Mifune is easy to find. Order changes per workload |
| D7 | Two figure columns, "metered" line (keep three and scroll) | No scroll at 390. "Credit consumed" stops being a column |
| D8 | "Request Free Beta" and path line beside the verdict (keep "Start on Mifune" under the table) | Names the free path and paid price. Paid buyers see a beta label |
| D9 | §5.2 wins and losses (none) | Fair and fast. Nine lines to keep true; helpers pin two |
| D10 | Terms, operator, capacity, pause in one closed `<details>` (keep table and cards open) | 811 fewer words in view. One click to full terms |
| D11 | Estimate reasons in `<details>` (keep open) | 52 fewer words. "est." stays beside each figure |
| D12 | Server-render all five tables, four `hidden` (default only) | Every figure crawlable. About 4 KB more HTML |
| D13 | §8 description; "Agent 37", as rivals drop plan words (keep today's) | Matches rival-name queries. 159 characters; "Agent 37 Cloud" makes 165 |
| D14 | Add `cloudServiceSchema()` (no block) | Ties the page to the Console entity. One more block |
| D15 | Compare link in `llm.txt` (no link) | Answer engines find the page. No figures, no drift risk |
| D16 | Hide the Mifune `betterFit`; keep the field (show it) | No repeat of §5.2. The field has no reader here |
| D17 | Add both files to `PRICING_SOURCES` (leave out) | Plans-off guard covers the new copy. Two more files scanned |
| D18 | Raise sub-12 px text to 12 px (keep sizes) | Readable labels. Taller headers |
| D19 | Left-aligned hero (keep centered) | One reading edge with the table. Differs from `/services` |
| D20 | List "no published CPU class" (omit) | Honest about an unknown. A weak negative |
| D21 | Rename to "New cash", "Fixed monthly fee" (keep `CompareTable.tsx:L136-137`) | Fits 390. Old terms go |
| D22 | §5.3 heading "When another provider fits better" (keep `L250`) | True without a Mifune row. One more string |
| D23 | Footer link into the path line (keep `page.tsx:L110-118`) | One link. Drops "included disk, and pause billing" |
| D24 | k counts estimates; verdict says so (published figures only) | k matches the table. Else Agent 37 Cloud, always an estimate (`competitors.ts:L174`), drops out |
