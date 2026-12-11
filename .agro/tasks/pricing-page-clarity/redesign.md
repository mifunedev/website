# Pricing page clarity redesign: hero and How billing works

Evidence: `mifunedev/website` at `54a8df5`. `src/config/cloud-pricing.ts` loads `RATES_V1` from `@mifunedev/pricing@1.28.0-rc.23` (`package.json:L23`). `pkg:Ln` is a secondary citation of that package's uncommitted `dist/rates.v1.json`. Monthly plans are off (`src/config/features.ts:L5-7`). Copy is plans-off; plans-on variants are noted.

## 1. Goal and scope

**Goal:** give the most decision-relevant information for the least reading, so the target audience can choose Mifune Console quickly.

- **In scope:** hero copy and layout, How billing works copy and format, section order (D1), and the copy helpers and tests that serve them.
- **Non-goals:** no change to rates, packs, the cap or the free tier. No calculator math or preset change. No change to the FAQ text, the plan or PAYG cards, `llm.txt`, metadata or JSON-LD.

## 2. Audience and decision path

**Audience:** developers who run Claude Code, Codex, Pi or another harness and want a persistent workspace, "isolated, and still working after you disconnect" (`src/sections/HeroSection.tsx:L89-95`). They range from a solo developer to a team, agency or org (`src/config/pricing-copy.ts:L131`, `L190-193`).

Each objection is an FAQ question, the record of what visitors ask. That it stops the visitor there is inference.

| # | Question | Recorded objection (`src/data/faqs.ts`) | Element that answers it |
| --- | --- | --- | --- |
| Q1 | What do I get? | Home FAQ only: "How do the Mifune Console and open source differ?" (L74) | Hero subline "dedicated VM"; self-host section |
| Q2 | Can I try it without risk? | "Do I need a card to start?" (L132); "What happens when my free hours run out?" (L146) | Hero stat `$0`; Free Beta card |
| Q3 | What does a real month cost? | "What does a node cost?" (L122); "How does billing work?" (L118) | Hero stat `$35.19/mo`; calculator |
| Q4 | Can the bill surprise me? Do I pay twice for AI? | "Is there a monthly ceiling?" (L111); "Is AI usage included?" (L127) | Billing Ceiling row; hero subline "no token markup" |
| Q5 | How do I pay, and does it scale? | "How does Pay-As-You-Go credit work?" (L140-142); "How many nodes can I run?" (L155) | Hero stat `$10`; PAYG card |
| Q6 | What next? | "How do I start?" (L84) | CTA "Request Free Beta" |

**Order (inference):** a funnel. Each step matters only after the previous one passes.

## 3. Current state

| Claim | Source |
| --- | --- |
| Words per section at 1280: hero 105 (712 px), plans 194, How billing works 358 in 8 cards (1114 px), calculator 165, self-host 76, FAQ 73 collapsed, CTA 116, main 1,087 | agent-browser, 2026-12-11, whitespace word count of `innerText` per `main > section` |
| The hero has a 54-word subline and no monthly figure | `src/app/pricing/page.tsx:L283-330` |
| The only hero price is in the summary, at `text-xs` (12 px) below 640 px and `text-sm` (14 px) above | `src/app/pricing/page.tsx:L326-328`; `src/config/pricing-copy.ts:L135-140` |
| How billing works has 8 cards from `billingFacts`, with 10 px titles | `src/app/pricing/page.tsx:L79-105`, `L386-400`, `L392` |
| Order: hero, plans, billing, calculator, self-host, FAQ, CTA | `src/app/pricing/page.tsx:L283`, `L332`, `L369`, `L404`, `L446`, `L515`, `L523` |
| The calculator opens on brain + hands (730 h + 150 h) = $42.42 | `src/components/pricing/FleetCalculator.tsx:L139`; `src/components/pricing/fleet-estimate.ts:L37-41`; `src/components/pricing/fleet-estimate.test.ts:L75-77` |
| FAQ panels stay in the DOM with `hidden`. Triggers are buttons with `aria-expanded`. The section has `id="faq"` | `src/sections/FAQSection.tsx:L23-28`, `L40-46`, `L72` |

## 4. Hero redesign

```
[eyebrow]  Mifune Console pricing
[h1]       Pay for the time your node runs.
[p]        A dedicated VM for your coding agents. Bring your own AI account; no token markup.
[dl]       $0         Free Beta, 12 one-time hours, no card
           $35.19/mo  4 GB node, 730 hours
           $10        Prepaid credit, never expires
[CTA 1]    Request Free Beta     (external; sr-only "(opens in a new tab)")
[CTA 2]    Estimate your month   (link to #node-pricing-heading; ArrowDown icon)
```

Plans on: the third stat becomes `$20/mo` · "Plus plan credit" (`PLUS_PLAN_MONTHLY_USD`).

**Counting rule** (hero and billing): whitespace split of the section's `innerText`, as in the live measurement. `$0.0301/hr` is 1 word. SVG arrows add none. sr-only text counts.

**Budget ≤ 55. Proposed: 55** (current 105): eyebrow 3, H1 7, subline 15, stats 19, CTAs 6, sr-only 5.

| Breakpoint | Layout |
| --- | --- |
| 1280 | Centered `max-w-4xl`. Change `pt-32` to `pt-24`. Mono `text-xs` eyebrow. H1 `lg:text-6xl`. The subline is one `text-lg` line. The stats are a 3-column `dl`, `text-4xl` value over a `text-sm` label, between rules. The CTAs sit in one row |
| 768 | H1 `md:text-5xl` (`src/app/pricing/page.tsx:L293`). Subline `text-lg`. The 3-column `dl` starts at `md:`. The CTAs sit in one row from `sm:` (`L304`) |
| 390 | H1 `text-4xl`. Subline `text-base`. The stats are 3 rows, a `text-2xl` value to the left of a `text-sm` label. The CTAs stack, each `min-h-11` |

**Mobile fold:** at 390×844 with no scroll, the `$35.19/mo` stat and CTA 1 end above y = 844. Estimate: 96 + 28 + 120 + 90 + 110 + 68 ≈ 512 px (top, eyebrow, H1, subline, stats, CTA). S3 measures it on a local production render on the hand `agro-sbx-dev-001` (no build runs on the brain).

| Current hero item (`src/app/pricing/page.tsx`) | Outcome | Reason |
| --- | --- | --- |
| Brand bar (L288-292) | Cut. A text eyebrow replaces it (D2) | Takes height and answers no question |
| H1 (L294) | Keep | States the model in 7 words |
| "A node is a dedicated cloud VM running your AGRO workspace." (L297) | Shorten | Answers Q1 |
| "Compute bills per second … started hour while the node runs." (L298-299) | Move to the meter | Serves Q4, after the price |
| "AI usage is separate: sign in to Claude Code, Codex, or Hermes …" (L299-301) | Shorten to "Bring your own AI account" | Harness list: §8 |
| "Mifune holds no model credential." (L301) | Replace with "no token markup" (D12) | Credential fact: §8 |
| CTA "Open the Console" (L311) | Relabel (D6) | Name the next step |
| 10-node mailto (L315-323) | Cut (D3) | An edge case in the second CTA slot |
| `pricingHeroSummary` (L327) | Replace with the stats (D5) | Small text; §8 |

## 5. How billing works redesign

Keep the `h2`. Drop the eyebrow (D8). Use an `ol` meter (a row from `md:`, a column below; term, value, at most one note), a 3-item `dl` of limits (3 columns from `lg:`, as the cards at `src/app/pricing/page.tsx:L386`), and one link.

```
[ol] 1  Queued, building, failed   $0
     2  Running                    from $0.0301/hr
        Compute per second, 60s minimum. Included disk per started hour.
     3  Paused                     3 free days (Free Beta: 7)
        Running charge stops; disk kept. Per paid node each UTC month, then $0.14/GB-month warm, $0.05 cold.
[dl] Ceiling      Persistent 8 GB: running charges stop at $56 per UTC month; node keeps running.
     Low balance  Admins and billing managers emailed below 24h of balance. Below zero: 24h grace, then paid nodes pause.
     Extra disk   $0.14/GB-month, 10 GB steps to 500 GB.
[a]  Rules and worked examples   (→ #faq)
```

- Plans on: the step 3 value becomes "7 free days on plans, 3 on Pay-As-You-Go (Free Beta: 7)".
- The Ceiling row renders only when `cappedPlans` is non-empty (`src/config/cloud-pricing.ts:L165-167`, `src/config/billing-cap.ts:L1`).

**Budget ≤ 90. Proposed: 90** (current 358), by the hero counting rule. The `h2` counts. `ol` step numbers are CSS markers outside `innerText` and do not count.

| Element | Words |
| --- | --- |
| h2 "How billing works" | 3 |
| Step 1 term + value | 3 + 1 |
| Step 2 term + value + note | 1 + 2 + 10 |
| Step 3 term + value + note | 1 + 6 + 16 |
| Ceiling | 1 + 14 |
| Low balance | 2 + 17 |
| Extra disk | 2 + 7 |
| Link | 4 |
| **Total** | **90** |

| # | Current card (`src/app/pricing/page.tsx`) | Outcome | Q |
| --- | --- | --- | --- |
| 1 | A dedicated VM (L80-84) | Cut. The hero subline covers it | Q1 |
| 2 | Per-second compute (L85-88) | Becomes step 2; rest: §8 | Q3, Q4 |
| 3 | Included and extra disk (L89-92) | Extra disk becomes a limit; included GB: §8 | Q4 |
| 4 | Continuous-use estimates (L93-96) | Cut; §8 | Q3 |
| 5 | 8 GB ceiling (L97) | Becomes the Ceiling limit | Q4 |
| 6 | PAYG wallet (L98) | Becomes the Low balance limit; "never expires" to the hero; rest: §8 | Q4, Q5 |
| 7 | Queued/failed free (L99-103) | Becomes step 1 | Q4 |
| 8 | Pause, snapshots, destroy (L104) | Becomes step 3; warm list, snapshots, destroy: §8 | Q4 |

## 6. Section order

Hero, plans, **calculator, How billing works**, self-host, FAQ, CTA (D1).

## 7. Fact sources

§4 and §5 show rendered values. Helpers compute each at runtime from the symbols below; the code has no number literal.

| Fact | Source at `54a8df5` | Value |
| --- | --- | --- |
| $0, no card | `freeBetaCard`, `src/config/pricing-copy.ts:L213`, `L215` | `$0` |
| 12 one-time hours | `FREE_TIER_STARTER_HOURS`, `src/config/cloud-pricing.ts:L68`; "one-time" `src/config/pricing-copy.ts:L139` | 12 |
| $35.19/mo, 4 GB | `formatUsdTotal(nodeMonthUsd(planBySpec(BRAIN_PRESET_SPEC), HOURS_PER_MONTH))`, `src/config/cloud-pricing.ts:L227-231`, `L207-213`, `L146`, `L143`. n4 0.0412 + 0.007 via `RATES_V1.specs` (`src/config/cloud-pricing.ts:L36-52`), pinned by `src/config/cloud-pricing.test.ts:L49-56`, `L136-153` (pkg:L22-23); 730 h = `HOURS_PER_MONTH` (pkg:L4) | 35.186 → $35.19 |
| $10, never expires | `TOP_UP_AMOUNTS_USD[0]`, `src/config/cloud-pricing.ts:L71` (pkg:L86); pinned `src/config/cloud-pricing.test.ts:L114`; `src/config/pricing-copy.ts:L312` | 10 |
| Dedicated VM | `src/data/faqs.ts:L123`; `src/config/pricing-copy.ts:L132` | — |
| Own AI account, no markup | `src/data/faqs.ts:L129` | — |
| Queued, building, failed $0 | `src/app/pricing/page.tsx:L100-102`; `src/data/faqs.ts:L119` | — |
| from $0.0301/hr | `formatHourlyUsd(fullHourUsd(entryPlan))`, `src/config/cloud-pricing.ts:L134-141`. n2 0.0241 + 0.006 via `src/config/cloud-pricing.ts:L36-52`, pinned by `src/config/cloud-pricing.test.ts:L41-48`, `L103-104` (pkg:L12-13) | $0.0301 |
| 60s, per started hour | `MINIMUM_BILLED_SECONDS`, `src/config/cloud-pricing.ts:L54` (pkg:L5); `METERING_SENTENCE`, `src/config/pricing-copy.ts:L45` | 60 |
| 3 paused days per paid node per UTC month (plans: 7); Free Beta 7 | `FREE_PAUSED_DAYS`, `PLAN_FREE_PAUSED_DAYS`, `src/config/cloud-pricing.ts:L61-62` (pkg:L72); pinned `src/config/cloud-pricing.test.ts:L123-124`; `FREE_TIER_PAUSED_RETENTION_DAYS`, `L70`, `src/data/faqs.ts:L133`, `L147` | 3 (7); 7 |
| Pause stops the charge, disk kept | `src/config/pricing-copy.ts:L349` | — |
| $0.14 warm, $0.05 cold | `src/config/cloud-pricing.ts:L55-56` (pkg:L70-71); pinned `src/config/cloud-pricing.test.ts:L107-111` | 0.14, 0.05 |
| Persistent 8 GB, $56 per UTC month, keeps running | `monthlyRunningCapUsd`, `src/config/cloud-pricing.ts:L36-52`, `L158-163` (pkg:L34); pinned `src/config/billing-examples.test.ts:L62`, `L75`; wording `src/config/pricing-copy.ts:L91`, `L105`, `L112` | 56 |
| Admins and billing managers emailed below 24h | `LOW_BALANCE_WARNING_HOURS`, `src/config/cloud-pricing.ts:L72`; recipients `src/data/faqs.ts:L143` | 24 |
| Below zero: 24h grace, then pause | `GRACE_WINDOW_HOURS`, `src/config/cloud-pricing.ts:L73`; `src/config/pricing-copy.ts:L324` | 24 |
| Extra disk $0.14, 10 GB steps, 500 GB | `src/config/cloud-pricing.ts:L57-59` | 0.14, 10, 500 |

## 8. Removed detail destinations

| Fact | Destination | Pinned by (file, test) | Stays true because |
| --- | --- | --- | --- |
| Short-session example ($0.0184) | FAQ (`src/data/faqs.ts:L119`); `llm.txt` (`scripts/generate-llm-txt.mjs:L100`) | `src/config/pricing-copy.test.ts` "the short-session example follows the ledger rounding…"; `scripts/generate-llm-txt.test.mjs` "committed llm.txt matches the generator output" | Helper unchanged |
| 8 GB month $55.04 / $56.00 | FAQ (`src/data/faqs.ts:L123`); calculator | `src/config/pricing-copy.test.ts` "the 8 GB estimate names $55.04…"; `src/config/billing-examples.test.ts` "the published figures stay at their launch values" | `eightGbMonthEstimate` unchanged |
| Full ceiling terms ($0.0754/hr, outside-cap charges) | FAQ (`src/data/faqs.ts:L108-113`); PAYG bullet and cap note (`src/config/pricing-copy.ts:L299`, `L314`) | `src/data/faqs.test.ts` "the pricing FAQ states the n8 monthly ceiling terms"; `src/config/pricing-copy.test.ts` "the monthly ceiling terms…" | `monthlyCapTerms` and `monthlyCapBullets` unchanged |
| Included 20/25 GB | FAQ `hourlyRateSentence` (`src/data/faqs.ts:L92-97`) | `src/config/cloud-pricing.test.ts` "all six node rungs…" | Deleting the card also removes its hard-coded "20 GB"/"25 GB" (`src/app/pricing/page.tsx:L91`) |
| Warm list ($2.80, $3.50) | FAQ (`src/data/faqs.ts:L119`); `llm.txt` | `scripts/check-pricing-drift.mjs` (`pausedMonthlyUsd`, L67) | `formatPausedMonthlyList` unchanged |
| Snapshots | FAQ (`src/data/faqs.ts:L136-138`) | — | FAQ unchanged |
| Destroying deletes the node | `llm.txt` (`scripts/generate-llm-txt.mjs:L100`) | As the short-session `llm.txt` test | Generator unchanged (D7) |
| Wallet spend order, banner | FAQ PAYG answer (`src/data/faqs.ts:L139-144`) | — | FAQ unchanged |
| AI harness list, no model credential | FAQ (`src/data/faqs.ts:L127-129`) | — | FAQ unchanged |
| 10-node mailto | FAQ with the email (`src/data/faqs.ts:L156`); PAYG limit without the email (`src/app/pricing/page.tsx:L234`); `llm.txt` (`scripts/generate-llm-txt.mjs:L108`) | — | See D3 |
| "Reviewed access" | Free Beta card (`src/config/pricing-copy.ts:L211`, `L214`) | `src/config/pricing-copy.test.ts` "with monthly plans off…" (allCopy guard) | Card unchanged |
| `pricingHeroSummary` | Hero stats, cards, meter | `src/config/pricing-copy.test.ts` L61, L89-92, L107-110 | Delete the helper and these assertions (D5) |

## 9. Implementation surfaces and tests

- **`src/config/pricing-copy.ts`:**
  - Add `pricingHeroStats(monthlyPlans)`, `billingMeter(monthlyPlans)` and `billingLimits()`. Build them from the §7 symbols. Build the Ceiling row from `cappedPlanTerms()`.
  - Delete `pricingHeroSummary`, `walletBillingFact`, `pauseBillingFact` and `monthlyCapBillingFacts`. Only the page and the test use them (`git grep`).
- **`src/app/pricing/page.tsx`:** replace the hero (L283-330) and the billing section (L369-402). Delete `billingFacts` (L79-105) and the unused imports. Reorder the sections (D1).
- **`src/config/pricing-copy.test.ts`:**
  - Point `allCopy()` (L58-79) at the new helpers, so that the `MONTHLY_PLAN_COPY` guard covers them.
  - Assert the exact `pricingHeroStats(false)` strings.
  - Move the `/7 per node … 3 on PAYG/` check (L128-131) to `billingMeter(true)`.
  - Replace L53-55 with a check of the `billingLimits()` Ceiling row.
  - Delete L127 (`walletBillingFact(true).title`). The title goes with the card.
- **No edits:** `src/config/monthly-plans-guard.test.ts` (L52-61) still guards the page. `scripts/check-pricing-drift.mjs` scans the page and `src/config/pricing-copy.ts` (L38-45) for unknown `$` literals (L108-133). The new code has none.
- **Run:** `npm test` (`package.json:L18`) and `npm run check:pricing-drift` (`L16`).

## 10. Accessibility and SEO

- Icons are `aria-hidden`. The external CTA keeps its sr-only new-tab text.
- No new disclosure. The FAQ accordion stays keyboard-operable (`src/sections/FAQSection.tsx:L23-28`).
- Minimum text size is 12 px. The 10 px titles (`src/app/pricing/page.tsx:L392`) go.
- SEO: the H1, `pricingPageDescription` (`src/app/pricing/page.tsx:L54`) and the four JSON-LD blocks (`L266-274`) are unchanged. Removed detail stays crawlable in the `hidden` FAQ panels and the `FAQPage` JSON-LD.

## 11. Success checks (local production render)

| ID | Pass when |
| --- | --- |
| S1 | Hero `innerText` has ≤ 55 words at 1280 |
| S2 | How billing works `innerText` has ≤ 90 words at 1280 |
| S3 | At 390×844, `scrollY = 0`: the `$35.19/mo` stat and CTA 1 have `getBoundingClientRect().bottom` < 844 |
| S4 | At 1280×800: the hero `dl` and both CTAs have bottom < 800 |
| S5 | No hero or billing text has a computed `font-size` < 12 px |
| S6 | axe reports 0 `color-contrast` violations in the hero and billing sections, in light and dark |
| S7 | Keyboard: Tab reaches CTA 1, then CTA 2. Enter on CTA 2 moves to `#node-pricing-heading` |
| S8 | The `FAQPage` JSON-LD still has 10 questions: the 9 `pricingFaqs` entries (`src/data/faqs.ts:L118-158`) plus the conditional ceiling entry (L111) |
| S9 | "$0.0184 in total", "$55.04", "20 GB SSD included", "$2.80", "support@mifune.dev" and "mark up tokens" are each in the FAQ panel DOM |
| S10 | `npm test` and `npm run check:pricing-drift` exit 0 |

## 12. Open operator decisions

| ID | Decision | Recommendation | Trade-off |
| --- | --- | --- | --- |
| D1 | Move the calculator above How billing works | Yes | Q3 comes before Q4. The rules come after a long interactive block |
| D2 | Replace the brand bar with a text eyebrow | Yes | Saves height above the H1. Less consistency with `/pricing/compare` and `/services` |
| D3 | Remove the 10-node mailto from the hero | Yes | Large teams lose a one-click path above the fold. The FAQ keeps the email (§8) |
| D4 | Hero anchor: `$35.19/mo` (brain only) or `$42.42/mo` (the calculator default) | `$35.19/mo` | A simpler one-node claim. It does not match the first calculator figure |
| D5 | Delete `pricingHeroSummary` | Yes | Less code. The one-line summary of all paths goes |
| D6 | CTA label: "Request Free Beta", "Open the Console" or "Start free" | "Request Free Beta" | Honest about reviewed access, but paid users see a beta label. "Start free" implies instant access |
| D7 | A "Destroyed" meter step | Omit | `scripts/generate-llm-txt.mjs:L100` states it (§8), but 2 more words exceed the 90 budget. "How do I stop paying?" stays implicit |
| D8 | Drop the "Billing mechanic" eyebrow | Yes | 2 fewer words. Less consistency across sections |
| D9 | Hero budget of 55 words, above the designer's 40 | Yes | "No token markup" and sr-only text answer real needs |
| D10 | CTA 2 label "Estimate your month" | Yes | Names the Q3 task. Hides that the target also lists hourly rates |
| D11 | Drop "reviewed access" from the `$0` stat | Yes | CTA 1 (D6) and the card (§8) carry it. The stat alone can read as instant access |
| D12 | "No model credential" → "no token markup" | Yes | Markup is the Q4 cost objection. The credential fact moves to the FAQ (§8) |
