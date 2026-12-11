# PRD: Support page clarity

Status: DRAFT

## User Stories

### US-001: Support start-path helper

**Description:** As a support page visitor with no Console account, I want a start path from the pricing constants, so that each number matches `/pricing`.

**Acceptance Criteria:**

- [ ] `src/config/pricing-copy.ts` exports `supportStartPath(monthlyPlans)`. The helper reads `freeBetaCard.cta`, `FREE_TIER_STARTER_HOURS` and `minTopUpUsd` (`redesign.md` §6) and holds no number literal.
- [ ] `supportStartPath(false)` equals "No Console account? Request Free Beta (reviewed closed beta, no card): 12 one-time starter hours. Then Pay-As-You-Go, top-ups from $10."
- [ ] `supportStartPath(true)` equals "No Console account? Request Free Beta (reviewed closed beta, no card): 12 one-time starter hours. Then a monthly plan or Pay-As-You-Go, top-ups from $10."
- [ ] `allCopy()` in `src/config/pricing-copy.test.ts` includes `supportStartPath(monthlyPlans)`, and the test file asserts the exact string for both flag states.
- [ ] `npm test` and `npm run check:pricing-drift` exit 0.

### US-002: Support page hero, sections and metadata

**Description:** As a support page visitor, I want a 66-word hero with the buyer, the coverage and the start, so that I decide fast.

**Acceptance Criteria:**

- [ ] `src/app/services/page.tsx` renders the `redesign.md` §4 hero copy: eyebrow, H1, subline and three facts. The "Discuss your deployment" link goes to `#deploy`. The path line renders `supportStartPath(monthlyPlansEnabled())` and the "See Console pricing" link to `/pricing`.
- [ ] The page order is hero, coverage, engagement, contact. The coverage and engagement copy equals `redesign.md` §5.1 and §5.2, and the contact section is `<CTASection referrer="support-page-deployment-form" />`.
- [ ] `git grep -n -e AgroBrandBar -e OFFERING_URLS -e 'text-\[1[01]px\]' -- src/app/services/page.tsx` prints nothing.
- [ ] `src/sections/ServiceSection.tsx` and `src/config/bot.ts` do not exist, and `git grep -n -e ServiceSection -e botScript -- src scripts` prints nothing.
- [ ] `src/app/services/layout.tsx` sets `description` to the `redesign.md` §8 meta description, and the title and the keywords do not change.
- [ ] `src/app/services/opengraph-image.tsx` L41 reads "Mifune Console engineering support", and L53 reads the new H1.
- [ ] `OFFERING_URLS.supportContact` in `src/config/offerings.ts` has the subject `Discuss%20a%20Mifune%20Console%20deployment` (D12).
- [ ] At 390x844 on the hand render, the H1, the subline, "Discuss your deployment" and the path line end above y 844 (S3). If the H1 wraps and S3 fails, the worker shortens the hero copy within the `redesign.md` §4 budget and keeps each S5 phrase. The worker records the change and the measured values in `evidence/manual-review.md`.
- [ ] The worker adds no explanatory comment to tracked code.
- [ ] `npm test`, `npm run lint`, `npm run check:pricing-drift`, `npm run check:docs-drift` and `npm run check:ste` exit 0 on the hand.
- [ ] Verify in browser using agent-browser skill.

### US-003: Manual review on the hand agro-sbx-dev-001

**Description:** As the operator, I want measured checks and screenshots from a production render on the hand, so that I approve the merge on evidence.

**Acceptance Criteria:**

- [ ] Checks S1 to S12 of `redesign.md` §12 pass, and `evidence/manual-review.md` records each measured value, the S3 fold at 390x844 included.
- [ ] Annotated screenshots of the hero and the full page exist at 1280 and 390, in light and dark.
- [ ] The server uses a port other than 3005 and 8766, and the port is free before the boot.
- [ ] US-003 removes the hand server, the forward, the hand worktree and the bundle after the capture.
- [ ] Verify in browser using agent-browser skill.

## Summary

The live `/services` page has 474 words in `main` and a 135-word hero. At 390x844 the audience fact sits at y 809, below both CTAs, and the main CTA is a `mailto:` link. `redesign.md` in this task folder is the design input. It converged under `/grade` in rounds 0 to 3. The operator rule is "apply recommendations", so the plan applies the recommended decisions D1 to D24 of `redesign.md` §13. Support stays for Console customers only (D23). The page states no support price (D6) and no response time beyond the form (D7).

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/config/pricing-copy.ts` | New `supportStartPath`; reads `freeBetaCard.cta` (L223), `FREE_TIER_STARTER_HOURS` (L18), `minTopUpUsd` (L40) | Build the path line |
| `src/config/pricing-copy.test.ts` | `allCopy` (L58-79), plans-off guard (L86-88) | Pin the strings |
| `src/app/services/page.tsx` | Hero L99-246; coverage L21-55, L248-306; engagement L57-76, L416-449; delete L308-414, L451-472; imports L1-19 | Page copy and order |
| `src/app/services/layout.tsx` | `description` L4-5 | Meta, OG and Twitter description |
| `src/app/services/opengraph-image.tsx` | L41, L53 | Share card text |
| `src/sections/CTASection.tsx` | `referrer` prop, `id="deploy"` (L75); no edit | Contact form and CTA target |
| `src/config/offerings.ts` | `OFFERING_URLS.supportContact` L20-21 | Footer `mailto:` subject (D12) |
| `src/sections/ServiceSection.tsx`, `src/config/bot.ts` | Whole file, no importer | Deleted (D10) |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `/services` hero | Modified | Eyebrow, H1, subline, three facts, one CTA, path line (D1 to D3, D8, D13, D15, D17 to D20) |
| `/services` sections | Modified | Offering-fit section removed (D4); coverage and engagement shortened (D14, D21, D22); contact form (D5, D24) |
| `/services` metadata and OG image | Modified | Meta description (D9); OG eyebrow and headline (D2, D13) |
| Footer support link | Modified | `mailto:` subject names "Mifune Console" (D12) |

## Storage

N/A: the change is static page copy and layout.

## Architectural Decisions

- `@mifunedev/pricing` through `src/config/cloud-pricing.ts` stays the only source of each number. The page holds no `$` digit literal.
- Removed detail goes to the destinations of `redesign.md` §7.
- `CTASection` stays unchanged and shared with the home page and `/pricing` (D24).
- PR #143 also edits `src/config/offerings.ts` and `src/sections/CTASection.tsx`, and PR #141 also edits `src/config/pricing-copy.ts` and its test. The PR that merges later rebases on the earlier one. Both merge orders work (`redesign.md` §9).

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/config/pricing-copy.test.ts` | Exact `supportStartPath` strings, both flag states; `allCopy` plans-off guard | US-001 strings |
| `src/config/monthly-plans-guard.test.ts` | Unchanged; `PRICING_SOURCES` omits the page | No monthly plan copy with plans off |
| `scripts/check-pricing-drift.mjs` | `npm run check:pricing-drift` | No unknown `$` literal |
| `scripts/generate-llm-txt.test.mjs` | Unchanged | `llm.txt` stays in sync |
| Hand render, agent-browser | S1 to S12 of `redesign.md` §12 | Word budgets, fold, metadata, accessibility |

## Design Principles

- Each word answers a visitor question (`redesign.md` §2).
- No number literal in page code.
- No explanatory comments in tracked code.
- No `next build` or `next dev` on the brain. Tests, the build and the screenshots run on the hand.

## Out of Scope

Rates, packs, the cap and the free tier. A support price or a response-time promise (D6, D7). The home page (PR #143), the `/pricing` page (PR #141) and any `CTASection.tsx` edit. The `llm.txt` generator, JSON-LD, the nav and the footer layout. The repository has no `CHANGELOG.md`, so no story edits a changelog.

## Open Questions

- Open limitation: the operator supplied no visitor data. The question order in `redesign.md` §2 is an inference. The PR records this limitation.

## Acceptance Criteria

- [ ] On the hand render, the hero has 70 words or fewer at 1280 and 390. `main` has 210 words or fewer at 1280 with PR #143 merged, or 280 words or fewer without it.
- [ ] At 390x844 the H1, the subline, "Discuss your deployment" and the path line are above the fold.
- [ ] CI passes on the PR.
- [ ] The operator approves the merge to master.

## Lessons

- L1: `/code-review` medium on PR #145 at d92a608 reported no finding. Outcome: dropped, because there is nothing to fix.
- L2: CI fails only at `check:pricing-package`. The branch pins `@mifunedev/pricing` 1.28.0-rc.23, and the registry has rc.25. Test, lint, the drift checks and the build pass in the same run. Outcome: fixed in this PR with the rc.25 bump after the operator installs it, as for PR #141 and PR #143.
- L3: The H1 wraps to 4 lines at 390, as the graders predicted. The path line still ends at 767 px, above the 844 px fold. Outcome: dropped, because S3 passes and the hero needed no repair.
- L4: The operator supplied no visitor data. The visitor question order in `redesign.md` §2 is an inference, and the PR does not measure conversion. Outcome: dropped as an open limitation in the PR body.
- L5: PR #143 also edits `allCopy()` in `src/config/pricing-copy.test.ts`, `src/config/offerings.ts` and `faqs.ts`. Outcome: dropped; the second PR to merge rebases on the first.
