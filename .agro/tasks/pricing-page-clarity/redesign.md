# Pricing page clarity redesign: hero and How billing works

Evidence: `mifunedev/website` at `54a8df5`. Citations: `54a8df5:path:Lstart-Lend`. Rates come from `@mifunedev/pricing@1.28.0-rc.23` (`54a8df5:package.json:L23`), cited as `rates.v1.json:Ln`. Monthly plans are off on the live site (`54a8df5:src/config/features.ts:L5-7`). The copy below is the plans-off copy. Plans-on variants are noted where they differ.

## 1. Goal and scope

**Goal:** give the most decision-relevant information for the least reading, so that the target audience can choose Mifune Console quickly.

- **In scope:** hero copy and layout, How billing works copy and format, section order (D1), and the copy helpers and tests that serve them.
- **Non-goals:** no change to rates, packs, the cap or the free tier. No calculator math or preset change. No change to the FAQ text, the plan or PAYG cards, `llm.txt`, metadata or JSON-LD.

## 2. Audience and decision path

**Audience:** developers who run Claude Code, Codex, Pi or another harness and want a persistent workspace that "still working after you disconnect" (`54a8df5:src/sections/HeroSection.tsx:L89-95`). They range from a solo developer to a team, agency or org (`54a8df5:src/config/pricing-copy.ts:L131`, `L190-193`).

| # | Question | Objection | Element that answers it |
| --- | --- | --- | --- |
| Q1 | What do I get? | "A shared sandbox, or my laptop is enough." | Hero subline "dedicated VM"; self-host section |
| Q2 | Can I try it without risk? | "Card first, or a sales gate." | Hero stat `$0`; Free Beta card |
| Q3 | What does a real month cost? | "$0.0301/hr does not tell me my month." | Hero stat `$35.19/mo`; calculator |
| Q4 | Can the bill surprise me? Do I pay twice for AI? | "Metered billing is risky. Token markup." | Hero subline; billing meter; billing limits |
| Q5 | How do I pay, and does it scale? | "A commitment, or credit that expires." | Hero stat `$10`; PAYG card |
| Q6 | What next? | "I do not know what the button does." | CTA "Request Free Beta" |

## 3. Current state

| Claim | Source |
| --- | --- |
| Words per section at 1280: hero 105 (712 px), plans 194, How billing works 358 in 8 cards (1114 px), calculator 165, self-host 76, FAQ 73 collapsed, CTA 116, main 1,087 | agent-browser, 2026-12-11, whitespace word count of `innerText` per `main > section` |
| The hero has a brand bar, an H1, a 54-word subline, two CTAs and a summary line. It has no monthly figure | `54a8df5:src/app/pricing/page.tsx:L283-330` |
| The only hero price is in the summary, at `text-xs` (12 px) below 640 px and `text-sm` (14 px) above | `…/page.tsx:L326-328`; `pricing-copy.ts:L135-140` |
| How billing works has 8 cards from `billingFacts`, with 10 px titles | `…/page.tsx:L79-105`, `L386-400`, `L392` |
| Order: hero, plans, billing, calculator, self-host, FAQ, CTA | `…/page.tsx:L283`, `L332`, `L369`, `L404`, `L446`, `L515`, `L523` |
| The calculator opens on brain + hands (730 h + 150 h) = $42.42 | `FleetCalculator.tsx:L139`; `fleet-estimate.ts:L37-41`; `fleet-estimate.test.ts:L75-77` |
| FAQ panels stay in the DOM with `hidden`. Triggers are buttons with `aria-expanded`. The section has `id="faq"` | `54a8df5:src/sections/FAQSection.tsx:L23-28`, `L40-46`, `L72` |

## 4. Hero redesign

```
[eyebrow]  Mifune Console pricing
[h1]       Pay for the time your node runs.
[p]        A dedicated VM for your coding agents. Bring your own AI account; no token markup.
[dl]       $0         Free Beta, 12 hours, no card
           $35.19/mo  4 GB node, always on
           $10        Prepaid credit, never expires
[CTA 1]    Request Free Beta     (external; sr-only "(opens in a new tab)")
[CTA 2]    Estimate your month   (link to #node-pricing-heading; ArrowDown icon)
```

Plans on: the third stat becomes `$20/mo` · "Plus plan credit" (`PLUS_PLAN_MONTHLY_USD`).

**Counting rule** (hero and billing): split the section's `innerText` on whitespace, the same method as the live measurement. `$0.0301/hr` counts as 1 word. Arrows are SVG icons, so they add no words. sr-only text counts.

**Budget ≤ 55. Proposed: 54** (current 105): eyebrow 3, H1 7, subline 15, stats 18, CTAs 6, sr-only 5.

| Breakpoint | Layout |
| --- | --- |
| 1280 | Centered `max-w-4xl`. Change `pt-32` to `pt-24`. Mono `text-xs` eyebrow. H1 `lg:text-6xl`. The subline is one `text-lg` line. The stats are a 3-column `dl`, `text-4xl` value over a `text-sm` label, between rules. The CTAs sit in one row |
| 390 | H1 `text-4xl`. Subline `text-base`. The stats are 3 rows, a `text-2xl` value to the left of a `text-sm` label. The CTAs stack, each `min-h-11` |

**Mobile fold:** at 390×844 with no scroll, the `$35.19/mo` stat and "Request Free Beta" end above y = 844. Estimate: top 96 + eyebrow 28 + H1 120 + subline 90 + stats 110 + CTA 68 ≈ 512 px. Check S3 verifies this.

| Current hero item (`page.tsx`) | Outcome | Reason |
| --- | --- | --- |
| Brand bar (L288-292) | Cut. A text eyebrow replaces it (D2) | Takes height and answers no question |
| H1 (L294) | Keep | States the model in 7 words |
| "A node is a dedicated cloud VM running your AGRO workspace." (L297) | Shorten | Answers Q1 |
| "Compute bills per second … started hour while the node runs." (L298-299) | Move to the meter | Serves Q4, after the price |
| "AI usage is separate: sign in to Claude Code, Codex, or Hermes …" (L299-301) | Shorten to "Bring your own AI account" | The harness list is in the FAQ (`faqs.ts:L129`) |
| "Mifune holds no model credential." (L301) | Replace with "no token markup" | Markup is the cost objection. The credential fact stays in the FAQ |
| CTA "Open the Console" (L311) | Relabel (D6) | Name the next step |
| 10-node mailto (L315-323) | Cut (D3) | An edge case in the second CTA slot |
| `pricingHeroSummary` (L327) | Replace with the stats (D5) | Small text. Its facts move to the stats, the cards and the meter |

## 5. How billing works redesign

Keep the `h2`. Drop the "Billing mechanic" eyebrow (D8). The section has an `ol` meter (a row at 1280, a column at 390; each step has a term, a large value and at most one note), a 3-item `dl` of limits, and one link.

```
[ol] 1  Queued, building, failed   $0
     2  Running                    from $0.0301/hr
        Compute per second, 60 s minimum. Included disk per started hour.
     3  Paused                     3 free days
        Running charge stops; disk kept. Per node each UTC month, then $0.14/GB-month warm, $0.05 cold.
[dl] Ceiling      8 GB nodes: running charges stop at $56 per UTC month; node keeps running.
     Low balance  Admins emailed below 24 h of balance. Below zero: 24 h grace, then paid nodes pause.
     Extra disk   $0.14/GB-month, in 10 GB steps up to 500 GB.
[a]  Every rule, with a worked example   (→ #faq)
```

- Plans on: the step 3 value becomes "7 free days on plans, 3 on Pay-As-You-Go".
- The Ceiling row renders only when `cappedPlans` is non-empty (`cloud-pricing.ts:L165-167`, `billing-cap.ts:L1`).

**Budget ≤ 90. Proposed: 90** (current 358). There is no "Destroyed $0" step (D7).

| # | Current card (`page.tsx`) | Outcome | Q |
| --- | --- | --- | --- |
| 1 | A dedicated VM (L80-84) | Cut. The hero subline covers it | Q1 |
| 2 | Per-second compute (L85-88) | Becomes step 2. The estimate sentence and the short-session example go to the FAQ | Q3, Q4 |
| 3 | Included and extra disk (L89-92) | Extra disk becomes a limit. Included GB goes to the FAQ | Q4 |
| 4 | Continuous-use estimates (L93-96) | Cut. The calculator and the FAQ cover it | Q3 |
| 5 | 8 GB ceiling (L97) | Becomes the Ceiling limit | Q4 |
| 6 | PAYG wallet (L98) | Becomes the Low balance limit. "Never expires" moves to the hero | Q4, Q5 |
| 7 | Queued/failed free (L99-103) | Becomes step 1 | Q4 |
| 8 | Pause, snapshots, destroy (L104) | Becomes step 3. The per-size warm list goes to the FAQ. Snapshots are in the FAQ (`faqs.ts:L136-138`) | Q4 |

## 6. Section order

Hero, plans, **calculator, How billing works**, self-host, FAQ, CTA (D1). With this order, Q3 is answered before Q4.

## 7. Fact sources

The helpers build every number from these symbols. None is a source literal.

| Fact | Source at `54a8df5` | Value |
| --- | --- | --- |
| $0, no card | `freeBetaCard`, `pricing-copy.ts:L213`, `L215` | `$0` |
| 12 hours | `FREE_TIER_STARTER_HOURS`, `cloud-pricing.ts:L68` | 12 |
| $35.19/mo, 4 GB | `formatUsdTotal(nodeMonthUsd(planBySpec(BRAIN_PRESET_SPEC), HOURS_PER_MONTH))`, `cloud-pricing.ts:L227-231`, `L207-213`, `L146`, `L143`. n4 0.0412 + 0.007 (`rates.v1.json:L22-23`) × 730 h (`L4`) | 35.186 → $35.19 |
| $10, never expires | `TOP_UP_AMOUNTS_USD[0]`, `cloud-pricing.ts:L71`; `pricing-copy.ts:L312` | 10 |
| Dedicated VM | `faqs.ts:L123`; `pricing-copy.ts:L132` | — |
| Own AI account, no markup | `faqs.ts:L129` | — |
| Queued, building, failed $0 | `page.tsx:L100-102`; `faqs.ts:L119` | — |
| from $0.0301/hr | `formatHourlyUsd(fullHourUsd(entryPlan))`, `cloud-pricing.ts:L134-141`. n2 0.0241 + 0.006 (`rates.v1.json:L12-13`) | $0.0301 |
| 60 s, per started hour | `MINIMUM_BILLED_SECONDS`, `cloud-pricing.ts:L54`; `METERING_SENTENCE`, `pricing-copy.ts:L45` | 60 |
| 3 paused days per node per UTC month (plans: 7) | `FREE_PAUSED_DAYS`, `PLAN_FREE_PAUSED_DAYS`, `cloud-pricing.ts:L61-62` | 3 (7) |
| Pause stops the charge, disk kept | `pricing-copy.ts:L349` | — |
| $0.14 warm, $0.05 cold | `cloud-pricing.ts:L55-56` | 0.14, 0.05 |
| 8 GB, $56 per UTC month, keeps running | `monthlyRunningCapUsd`, `cloud-pricing.ts:L158-163` (`rates.v1.json:L34`); wording `pricing-copy.ts:L91`, `L112` | 56 |
| Admins emailed below 24 h | `LOW_BALANCE_WARNING_HOURS`, `cloud-pricing.ts:L72`; `pricing-copy.ts:L324` | 24 |
| Below zero: 24 h grace, then pause | `GRACE_WINDOW_HOURS`, `cloud-pricing.ts:L73`; `pricing-copy.ts:L324` | 24 |
| Extra disk $0.14, 10 GB steps, 500 GB | `cloud-pricing.ts:L57-59` | 0.14, 10, 500 |

## 8. Removed detail destinations

| Fact | Destination | Pinned by (file, test) | Stays true because |
| --- | --- | --- | --- |
| Short-session example ($0.0184) | FAQ (`faqs.ts:L119`); `llm.txt` (`generate-llm-txt.mjs:L100`) | `pricing-copy.test.ts` "the short-session example follows the ledger rounding…"; `generate-llm-txt.test.mjs` "committed llm.txt matches the generator output" | Helper unchanged; only the page import goes |
| 8 GB month $55.04 / $56.00 | FAQ (`faqs.ts:L123`); calculator | `pricing-copy.test.ts` "the 8 GB estimate names $55.04…"; `billing-examples.test.ts` "the published figures stay at their launch values" | `eightGbMonthEstimate` unchanged |
| Full ceiling terms ($0.0754/hr, outside-cap charges) | FAQ (`faqs.ts:L108-113`); PAYG bullet and cap note (`pricing-copy.ts:L299`, `L314`) | `faqs.test.ts` "the pricing FAQ states the n8 monthly ceiling terms"; `pricing-copy.test.ts` "the monthly ceiling terms…" | `monthlyCapTerms` and `monthlyCapBullets` unchanged |
| Included 20/25 GB | FAQ `hourlyRateSentence` (`faqs.ts:L92-97`) | `cloud-pricing.test.ts` "all six node rungs…" | Deleting the card also removes its hard-coded "20 GB"/"25 GB" (`page.tsx:L91`) |
| Warm list ($2.80, $3.50) | FAQ (`faqs.ts:L119`); `llm.txt` | `check-pricing-drift.mjs` (`pausedMonthlyUsd`, L67) | `formatPausedMonthlyList` unchanged |
| Wallet spend order, banner | FAQ PAYG answer (`faqs.ts:L139-144`) | — | FAQ unchanged |
| AI harness list, no model credential | FAQ (`faqs.ts:L127-129`) | — | FAQ unchanged |
| 10-node mailto | FAQ with the email (`faqs.ts:L156`); PAYG limit without the email (`page.tsx:L234`); `llm.txt` (`generate-llm-txt.mjs:L108`) | — | See D3 |
| "Reviewed access" | Free Beta card (`pricing-copy.ts:L211`, `L214`) | `pricing-copy.test.ts` "with monthly plans off…" (allCopy guard) | Card unchanged |
| `pricingHeroSummary` | Hero stats, cards, meter | `pricing-copy.test.ts` L61, L89-92, L107-110 | Delete the helper and these assertions (D5) |

## 9. Implementation surfaces and tests

- **`src/config/pricing-copy.ts`:**
  - Add `pricingHeroStats(monthlyPlans)`, `billingMeter(monthlyPlans)` and `billingLimits()`. Build them from the §7 symbols. Build the Ceiling row from `cappedPlanTerms()`.
  - Delete `pricingHeroSummary`, `walletBillingFact`, `pauseBillingFact` and `monthlyCapBillingFacts`. `git grep` shows that the page and the test are their only users.
- **`src/app/pricing/page.tsx`:** replace the hero (L283-330) and the billing section (L369-402). Delete `billingFacts` (L79-105) and the unused imports. Reorder the sections (D1).
- **`src/config/pricing-copy.test.ts`:**
  - Point `allCopy()` (L58-79) at the new helpers, so that the `MONTHLY_PLAN_COPY` guard covers them.
  - Assert the exact `pricingHeroStats(false)` strings.
  - Move the `/7 per node … 3 on PAYG/` check (L128-131) to `billingMeter(true)`.
  - Replace L53-55 with a check of the `billingLimits()` Ceiling row.
- **No edits:**
  - `monthly-plans-guard.test.ts` "pricing sources render plan copy only through pricing-copy helpers" (L52-61) still guards `page.tsx`.
  - `check-pricing-drift.mjs` scans `page.tsx` and `pricing-copy.ts` (L38-45) and flags any `$` literal that is not a known figure (L108-133). The new code has no such literal.
- **Run:** `npm test` (`package.json:L18`) and `npm run check:pricing-drift` (`L16`).

## 10. Accessibility and SEO

- Markup: `dl`/`dt`/`dd` for the stats and the limits, and `ol` for the meter. Icons are `aria-hidden`. The external CTA keeps its sr-only new-tab text.
- No new disclosure. The FAQ accordion stays keyboard-operable (`FAQSection.tsx:L23-28`).
- Minimum text size is 12 px. The 10 px titles (`page.tsx:L392`) go.
- Contrast: AA in light and dark (S6).
- SEO: the H1, `pricingPageDescription` (`page.tsx:L54`) and the four JSON-LD blocks (`L266-274`) are unchanged. Removed detail stays crawlable in the `hidden` FAQ panels and the `FAQPage` JSON-LD.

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
| S8 | The `FAQPage` JSON-LD still has 10 questions |
| S9 | "$0.0184 in total", "$55.04", "20 GB SSD included", "$2.80", "support@mifune.dev" and "mark up tokens" are each in the FAQ panel DOM |
| S10 | `npm test` and `npm run check:pricing-drift` exit 0 |

## 12. Open operator decisions

| ID | Decision | Recommendation | Trade-off |
| --- | --- | --- | --- |
| D1 | Move the calculator above How billing works | Yes | Q3 comes before Q4. The rules come after a long interactive block |
| D2 | Replace the brand bar with a text eyebrow | Yes | Saves height above the H1. Less consistency with `/pricing/compare` and `/services` |
| D3 | Remove the 10-node mailto from the hero | Yes; optionally link the email in the PAYG limit line (`page.tsx:L234`) | Large teams lose a one-click path above the fold |
| D4 | Hero anchor: `$35.19/mo` (brain only) or `$42.42/mo` (the calculator default) | `$35.19/mo` | A simpler one-node claim. It does not match the first calculator figure |
| D5 | Delete `pricingHeroSummary` | Yes | Less code. The one-line summary of all paths goes |
| D6 | CTA label: "Request Free Beta", "Open the Console" or "Start free" | "Request Free Beta" | Honest about reviewed access. Returning paid users see a beta label. "Start free" implies instant access |
| D7 | A "Destroyed" meter step | Omit until a source states the destroy cost | A shorter meter. "How do I stop paying?" stays implicit |
| D8 | Drop the "Billing mechanic" eyebrow | Yes | 2 fewer words. Less consistency across sections |
| D9 | Hero budget of 55 words, above the designer's 40 | Yes | "No token markup" and sr-only text cost words, but both answer real needs |
