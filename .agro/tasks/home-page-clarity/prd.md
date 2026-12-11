# PRD: Home page clarity

Status: DRAFT

## User Stories

### US-001: Home copy helpers

**Description:** As a home page visitor, I want the Console card price and the meta description built from the pricing constants. Then each number stays in step with `/pricing`.

**Acceptance Criteria:**

- [ ] `src/config/pricing-copy.ts` exports `homeConsoleCard(monthlyPlans)` that returns `{ summary, price }` and `homeMetaDescription(monthlyPlans)`, built from the `redesign.md` §6 symbols, with no number literal.
- [ ] `homeConsoleCard(false)` returns summary "Mifune runs your dedicated VM. Start with 12 one-time free hours, no card." and price "Then Pay-As-You-Go from $10, nodes from $0.0301/hr."
- [ ] `homeConsoleCard(true).price` equals "Then plans from $20/mo or Pay-As-You-Go from $10, nodes from $0.0301/hr."
- [ ] `homeMetaDescription(false)` equals the `redesign.md` §8 meta description. `homeMetaDescription(true)` replaces "Pay-As-You-Go from $10" with "plans from $20/mo or Pay-As-You-Go from $10".
- [ ] `src/config/pricing-copy.test.ts` asserts the exact strings for both flag states, and `allCopy()` includes both new helpers.
- [ ] `npm test` and `npm run check:pricing-drift` exit 0.

### US-002: Home page sections, order and metadata

**Description:** As a home page visitor, I want a 100-word hero with the managed and self-hosted paths side by side. Then I choose a path without reading 1,023 words.

**Acceptance Criteria:**

- [ ] The `redesign.md` §4, §5 and §9 edits are in place. The page order is hero, agents, value, open source, FAQ, contact.
- [ ] `git grep` finds no `homeHeroSummary`, `homePricingSummary`, `consoleOfferingPricingBullets`, `PricingSection` or `OpenSourceSignalSection` in `src/`, and `src/config/pricing.ts` does not exist.
- [ ] `src/app/page.tsx` exports `metadata` with the `redesign.md` §8 title and description, and `openGraph` and `twitter` repeat the root fields of `src/app/layout.tsx`.
- [ ] `src/data/faqs.ts` changes only the two answers of `redesign.md` §5.4.
- [ ] `src/config/monthly-plans-guard.test.ts` no longer lists `src/sections/PricingSection.tsx`.
- [ ] The worker adds no explanatory comment to tracked code.
- [ ] `npm test`, `npm run lint`, `npm run check:pricing-drift` and `npm run check:docs-drift` exit 0 on the hand.
- [ ] Verify in browser using agent-browser skill.

### US-003: Manual review on the hand agro-sbx-dev-001

**Description:** As the operator, I want measured checks and screenshots from a production render on the hand, so that I approve the merge on evidence.

**Acceptance Criteria:**

- [ ] Checks S1 to S11 of `redesign.md` §11 pass, and `evidence/manual-review.md` records each measured value, the S3 fold at 390x844 included.
- [ ] Annotated screenshots of the hero and the full page exist at 1280 and 390, in light and dark.
- [ ] The server uses a port other than 3005 and 8766, and the port is free before the boot.
- [ ] US-003 removes the hand server, the forward, the hand worktree and the bundle after the capture.
- [ ] Verify in browser using agent-browser skill.

## Summary

The home page has 1,023 words and a 167-word hero. The visitor must read the options section to find the free and paid paths. `redesign.md` in this task folder is the design input. It converged under `/grade` with rubric v1: rounds 0 to 2, final mean 0.923 at `5d059d5`. The operator approved the recommendations D1 to D17 of `redesign.md` §12. No visitor data exists: the question order in `redesign.md` §2 is an inference. The PR records this as an open limitation.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/config/pricing-copy.ts` | `homeConsoleCard`, `homeMetaDescription`; delete `homeHeroSummary`, `homePricingSummary`, `consoleOfferingPricingBullets` | Build the card and meta strings |
| `src/config/pricing-copy.test.ts` | `allCopy`, plans-off and plans-on tests | Pin the strings |
| `src/config/offerings.ts`, `src/config/pricing.ts` | Keep `OFFERING_URLS`; delete L24-104 and `pricing.ts` | Remove dead offering data |
| `src/sections/HeroSection.tsx` | Hero L86-280; keep `InstallCommand` | Two-card hero |
| `src/sections/AgentPickerSection.tsx`, `AgroValueSection.tsx`, `OpenSourceShowcase.tsx`, `OpenSourceSection.tsx`, `CTASection.tsx` | Section bodies | Shortened sections |
| `src/sections/PricingSection.tsx`, `OpenSourceSignalSection.tsx` | Whole file | Deleted |
| `src/data/faqs.ts` | L61, L76 | Two FAQ answers |
| `src/app/page.tsx` | Section order, `metadata` | Order and search metadata |
| `src/config/monthly-plans-guard.test.ts` | `PRICING_SOURCES` L24 | Drop the deleted file |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `/` hero | Modified | Eyebrow, H1, subline, Console card and self-hosted card |
| `/` sections | Modified | Options section removed; open-source sections merged; order D7 |
| `/` metadata | Modified | Home title and meta description (D9, D10) |
| `/pricing` contact section | Modified | Shared `CTASection` shortened (D8) |

## Storage

N/A: the change is static page copy and layout.

## Architectural Decisions

- `@mifunedev/pricing` through `src/config/cloud-pricing.ts` stays the only source of each number.
- Removed detail goes to the destinations of `redesign.md` §7.
- Decisions D1 to D17 follow the recommendations of `redesign.md` §12.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/config/pricing-copy.test.ts` | Exact `homeConsoleCard` and `homeMetaDescription` strings, both flag states; `allCopy` guard | US-001 strings |
| `src/config/monthly-plans-guard.test.ts` | Existing cases without `PricingSection.tsx` | No monthly plan copy with plans off |
| `src/data/faqs.test.ts` | Unchanged | FAQ answers keep the guarded facts |
| `scripts/check-pricing-drift.mjs` | `npm run check:pricing-drift` | No unknown `$` literal |

## Design Principles

- Each word answers a visitor question (`redesign.md` §2).
- No number literal in page code.
- No explanatory comments in tracked code.
- No `next build` or `next dev` on the brain. Tests, the build and the screenshots run on the hand.

## Out of Scope

Rates, packs, the cap and the free tier. The `/pricing` page, except the shared contact section (D8). The `llm.txt` generator, the nav and the footer. The support page, which gets its own task.

## Open Questions

- Open limitation: no visitor data exists. The question order in `redesign.md` §2 is an inference.
- PR #141 also edits `allCopy()` in `src/config/pricing-copy.test.ts`. The second PR to merge rebases on the first.

## Acceptance Criteria

- [ ] On the hand render, the hero has 100 words or fewer at 1280 and 390. `main` has 300 words or fewer at 1280.
- [ ] At 390x844 the H1, the subline and "Request Free Beta" are above the fold.
- [ ] CI passes on the PR.
- [ ] The operator approves the merge to master.

## Lessons
