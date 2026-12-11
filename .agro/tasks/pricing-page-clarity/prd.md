# PRD: Pricing page hero and How billing works clarity

Status: DRAFT

## User Stories

### US-001: Copy helpers for the hero stats, the billing meter and the billing limits

**Description:** As a pricing page visitor, I want short, computed facts in the hero and the billing section. Then I read the price, the risk and the rules in fewer words.

**Acceptance Criteria:**

- [ ] `src/config/pricing-copy.ts` exports `pricingHeroStats(monthlyPlans)`, `billingMeter(monthlyPlans)` and `billingLimits()` with the strings of `redesign.md` §4 and §5, built from the §7 symbols, with no number literal.
- [ ] `git grep` finds no use of `pricingHeroSummary`, `walletBillingFact`, `pauseBillingFact` or `monthlyCapBillingFacts`, because US-001 deletes them.
- [ ] `src/config/pricing-copy.test.ts` asserts the exact `pricingHeroStats(false)` strings, the `billingMeter(true)` step 3 value "7 free days (Pay-As-You-Go: 3)", and the `billingLimits()` Ceiling row, and `allCopy()` covers the new helpers.
- [ ] `npm test` and `npm run check:pricing-drift` exit 0.

### US-002: Pricing page hero, billing section and section order

**Description:** As a pricing page visitor, I want a 55-word hero with the price above the fold. I also want an 87-word billing section after the calculator. Then I decide faster.

**Acceptance Criteria:**

- [ ] `git diff master` shows no change to the JSON-LD blocks, the metadata, the FAQ data or `llm.txt`.
- [ ] The section order is hero, plans, calculator, How billing works, self-host, FAQ, CTA.
- [ ] The JSON-LD blocks, the metadata, the FAQ data and `llm.txt` have no diff.
- [ ] `npm test`, `npm run lint` and `npm run check:pricing-drift` exit 0.
- [ ] Verify in browser using agent-browser skill.

### US-003: Manual review on the hand agro-sbx-dev-001

**Description:** As the operator, I want screenshots and measured checks from a production render on the hand so that I approve the merge on evidence.

**Acceptance Criteria:**

**Description:** As the operator, I want screenshots and measured checks from a production render on the hand. Then I approve the merge on evidence.
- [ ] Checks S1 to S9 of `redesign.md` §11 pass and `evidence/manual-review.md` records each measured value.
- [ ] Annotated screenshots of the hero and the billing section exist at 1280 and 390, in light and dark.
- [ ] US-003 removes the hand server, the forward, the hand worktree and the bundle after the capture.
- [ ] Verify in browser using agent-browser skill.

## Summary

The pricing page asks for too much reading: the hero has 105 words and How billing works has 358 words in 8 cards. `redesign.md` in this task folder is the design input. It converged under `/grade` with rubric v1 (mean 0.926, rounds 0 to 3) and has one ungraded post-final correctness edit (c2eeb96). The operator approved the recommendations D1 to D12 of `redesign.md` §12. No visitor data exists: the visitor objections in `redesign.md` §2 come from the FAQ, and their order is an inference. The PR records this as an open limitation.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/config/pricing-copy.ts` | `pricingHeroStats`, `billingMeter`, `billingLimits`, `cappedPlanTerms` | Build the hero and billing strings |
| `src/config/pricing-copy.test.ts` | `allCopy`, plans-off and plans-on tests | Pin the strings and the monthly plan guard |
| `src/app/pricing/page.tsx` | Hero (L283-330), `billingFacts` (L79-105), billing section (L369-402) | Render the redesign and the section order |
| `src/config/cloud-pricing.ts` | `FREE_PAUSED_DAYS`, `PLAN_FREE_PAUSED_DAYS`, `HOURS_PER_MONTH`, `TOP_UP_AMOUNTS_USD` | Supply each number |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `/pricing` hero | Modified | Eyebrow, H1, 15-word subline, 3 stats, 2 CTAs |
| `/pricing` How billing works | Modified | 3-step meter, 3 limits, 1 link to `#faq` |
| `/pricing` section order | Modified | The calculator moves above How billing works |

## Storage

N/A: the change is static page copy and layout.

## Architectural Decisions

- `@mifunedev/pricing` through `src/config/cloud-pricing.ts` stays the only source of each number.
- The removed detail stays in the FAQ panels, the `FAQPage` JSON-LD and `llm.txt` (`redesign.md` §8).
- Decisions D1 to D12 follow the recommendations of `redesign.md` §12.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/config/pricing-copy.test.ts` | Exact hero stats; meter step 3 plans on; Ceiling row; `allCopy` guard | US-001 strings |
| `src/config/monthly-plans-guard.test.ts` | Unchanged | No monthly plan copy with plans off |
| `scripts/check-pricing-drift.mjs` | `npm run check:pricing-drift` | No unknown `$` literal |

## Design Principles

- Each word answers a visitor question (`redesign.md` §2).
- No number literal in page code.
- No explanatory comments in tracked code.
- No `next build` or `next dev` on the brain. The build and the screenshots run on the hand.

## Out of Scope

Rates, packs, the cap and the free tier. Calculator math. FAQ text, plan and PAYG cards, `llm.txt`, metadata and JSON-LD. The home page and the support page, which get their own tasks.

## Open Questions

- Open limitation: no visitor data exists. The objection order in `redesign.md` §2 is an inference from the FAQ.

## Acceptance Criteria

- [ ] The hero has 55 words or fewer and How billing works has 90 words or fewer at 1280 on the hand render.
- [ ] At 390x844 the `$35.19/mo` stat and CTA 1 are above the fold.
- [ ] CI passes on the PR.
- [ ] The operator approves the merge to master.

## Lessons

- L1: `/code-review` medium on PR #141 reported no finding. Outcome: dropped, because there is nothing to fix.
- L2: CI failed only at `check:pricing-package`, because the pin 1.28.0-rc.23 trailed the registry (rc.25). Test, lint and the build passed in the same run (48746921208). Outcome: fixed in this PR (56fe279, rc.25 pin). The tests that pin `$35.19`, `$0.0301` and `$0.0184` pass on rc.25, so the hand render stands.
- L3: At 390 px the `$35.19/mo` stat overflowed into its label. Evidence: the hand render of 6b1ea9c. Outcome: fixed in this PR (439ef12, `min-w-28 whitespace-nowrap`).
- L4: axe reports 10 light-theme `color-contrast` nodes in the Pay-As-You-Go card of the plans section. Evidence: `evidence/manual-review.md` S6. Outcome: dropped, because this PR does not change that card.
- L5: The operator supplied no visitor data. The visitor objections in `redesign.md` §2 are an inference from the FAQ. Outcome: dropped as an open limitation in the PR body.
- L6: PR #143 and PR #145 also edit `allCopy()` in `src/config/pricing-copy.test.ts`. Outcome: dropped; the second PR to merge rebases on the first.
