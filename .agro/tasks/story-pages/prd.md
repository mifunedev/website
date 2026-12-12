# PRD: Build the budget-control and software-factory story pages

Status: DRAFT

## User Stories

### US-001: Pricing data, copy helpers and drift pins

**Description:** As a site visitor, I want each new figure and term to come from one config source. Then the pages, `llm.txt` and the drift check agree.

**Acceptance Criteria:**

- [ ] `src/config/cloud-pricing.ts` exports `AUTO_PAUSE_DEFAULT_IDLE_MINUTES = 30`, `PAID_IDLE_MINUTES_MAX = 1440` and `PAUSED_NODE_CAP_PER_ORG = 3` (spec §8; agro-console `config.yaml:L81`, `L90`, `L111` at `51b0738`).
- [ ] `src/config/pricing-copy.ts` changes the copy that spec §7.1, §7.2 and §8 give. The changed parts are `homeConsoleCard`, `homeMetaDescription` (D9), the pricing meta description (`L135`), the Free Beta summary (`L287`) and the PAYG bullet (`L383`). It adds the D4 footnote "Each member joins through closed-beta review."
- [ ] `billingLimits()` adds the three terms "Auto-pause", "Wake on request" and "Auto top-up limit" with the spec §7.2 copy, built from the new constants.
- [ ] A helper `autoPausedBrainExample()` (D2) returns the §7.2 example figures ($35.19, $8.36, $5.78, $2.58), and `knownFigures` in `scripts/check-pricing-drift.mjs` includes them.
- [ ] The estimator "Auto-paused" brain in `src/components/pricing/fleet-estimate.ts` passes `pausedHours = 610` (D3) and shows $8.36.
- [ ] `npm test` and `npm run check:pricing-drift` exit 0. New cases are in `src/config/pricing-copy.test.ts`, `src/components/pricing/fleet-estimate.test.ts` and `scripts/check-pricing-drift.test.mjs`.

### US-002: Pricing, compare and FAQ copy

**Description:** As a buyer who compares costs, I want the pricing pages to show auto-pause, wake on request, the seat line and a team example. Then I see how Mifune keeps spend down.

**Acceptance Criteria:**

- [ ] `src/app/pricing/page.tsx` adds "Idle nodes pause, and compute stops." to the subline and renders the D2 example after the limits.
- [ ] `/pricing` server HTML holds "Wake on request", "invite your whole team free", "$8.36" and "Try before you buy" (S2). `/pricing/compare` holds "$42.42" and "$60" in one list item (S3).
- [ ] `src/data/faqs.ts` adds F-1 to the home FAQ and F-2 and F-3 to the pricing FAQ with the spec §8 text, and `src/data/faqs.test.ts` pins them.
- [ ] `src/app/pricing/compare/page.tsx` adds the §7.3 seat win, team example, D4 footnote and auto-pause win, and appends "No per-seat fee." to its description.
- [ ] Verify in browser using agent-browser skill.

### US-003: Home factory section, services and structured data

**Description:** As a visitor on the home page, I want a short brain-and-hands section. Then I see how Mifune runs agent work as one system.

**Acceptance Criteria:**

- [ ] A new section after `AgroValueSection` in `src/app/page.tsx` (D1) renders the §7.1 block: eyebrow "Mifune Console", heading "One brain plans. Hands do the work.", three list items and two links, in 80 words or fewer (S5).
- [ ] `src/app/services/page.tsx` "Deployment planning" text reads "Plan your brain, hands, node sizes, and auto-pause settings for your workflow and budget." (S4).
- [ ] `cloudServiceSchema()` in `src/lib/schema.ts` uses the spec §8 description, and the JSON-LD on `/` and `/pricing` parses (S8).
- [ ] `/` server HTML holds "One brain plans. Hands do the work." and "12 one-time free hours" (S1).
- [ ] Verify in browser using agent-browser skill.

### US-004: Docs section and llm.txt lines

**Description:** As an agent or a docs reader, I want the brain-and-hands steps and the auto-pause facts in the docs and in `llm.txt`. Then answers about Mifune cite one source.

**Acceptance Criteria:**

- [ ] `content/docs/console/nodes.md` adds the D8 "Brain and hands" section after "Create" with the spec §7.5 copy. The section has 120 words or fewer and no citation markers.
- [ ] `scripts/generate-llm-txt.mjs` inserts the two §8 lines after the paragraph at `L101`, built from the US-001 constants, and `public/llm.txt` holds both lines after regeneration (S7). `scripts/generate-llm-txt.test.mjs` pins them.
- [ ] `npm run check:docs-drift` and `npm run check:ste` exit 0.

### US-005: Manual review on the hand agro-sbx-dev-001

**Description:** As the operator, I want screenshots and build checks from a production render on the hand so that I approve the merge on evidence.

**Acceptance Criteria:**

- [ ] `npm test`, `npm run lint`, `npm run check:pricing-drift`, `npm run check:docs-drift`, `npm run check:ste` and `npm run build` exit 0 on the hand (S11).
- [ ] `evidence/manual-review.md` records S1 to S9 with the command and the output for each check.
- [ ] Annotated screenshots of each changed area exist for `/`, `/pricing`, `/pricing/compare`, `/services` and `/docs/console/nodes`. Each area has shots at 1280 and 390 px, in light and dark, with no sideways scroll (S10).
- [ ] The server uses a free port other than 3005 and 8766. Before the boot, the story checks that the port is free.
- [ ] The story removes the hand server, the hand worktree, the browser session and the bundles after the capture.

## Summary

PR #151 merged the message spec at `.agro/tasks/message-architecture/message-spec.md`. The operator approved D1 to D11 as recommended. The operator also approved L9: no copy repeats "the `n8` node keeps running at the ceiling" without agro-console proof. Spec §1 calls for one later PR that builds §7. The build checks S1 to S11 span all pages, so this task builds every page in one PR. Spec line numbers refer to `8db8e26`. Since then, `origin/master` (`0b1cd3b`) changes only `src/components/pricing/CompareTable.tsx`.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/config/cloud-pricing.ts` | new constants | Single source of the auto-pause figures |
| `src/config/pricing-copy.ts` | `homeConsoleCard`, `homeMetaDescription`, `billingLimits`, `freeBetaCard`, PAYG bullets | Copy for home and pricing |
| `src/components/pricing/fleet-estimate.ts` | "Auto-paused" preset (`L22`, `L69`) | D3 estimator figure |
| `scripts/check-pricing-drift.mjs` | `knownFigures` (`L54`) | D2 drift pin |
| `src/app/pricing/page.tsx` | subline (`L259-260`), limits | `/pricing` copy |
| `src/app/pricing/compare/page.tsx` | wins (`L69-73`), description | `/pricing/compare` copy |
| `src/data/faqs.ts` | `buildFaqs`, `buildPricingFaqs` | F-1 to F-3 |
| `src/app/page.tsx`, `src/sections/` | new section after `AgroValueSection` (`L54`) | Home factory section |
| `src/app/services/page.tsx` | "Deployment planning" (`L20-24`) | `/services` copy |
| `src/lib/schema.ts` | `cloudServiceSchema()` (`L79-80`) | JSON-LD |
| `content/docs/console/nodes.md` | after `## Create` (`L74`) | D8 docs section |
| `scripts/generate-llm-txt.mjs` | paragraph at `L101` | `llm.txt` lines |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `/` | copy, new section, FAQ, meta | Console card, factory section, F-1, D9 description |
| `/pricing` | copy, limits, example, FAQ | Subline, three terms, D2 example, F-2, F-3, seat line, footnote |
| `/pricing/compare` | copy | Seat win, team example, footnote, auto-pause win |
| `/services` | copy | Deployment planning text |
| `/docs/console/nodes` | docs | Brain and hands section |
| `public/llm.txt` | generated text | Two lines |

## Storage

N/A: the change is static copy and config; it stores no data.

## Architectural Decisions

- Each figure comes from `src/config` constants or `@mifunedev/pricing`, never a literal in a page.
- Each story copies the spec text word for word. If a test or a word budget forces a change, the worker reports the change in the story notes.
- `content/docs/console/` is site-owned; `check-docs-drift` skips only `content/docs/agro`.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/config/pricing-copy.test.ts` | new billing terms, seat line, footnote, console card, descriptions | US-001 copy |
| `src/components/pricing/fleet-estimate.test.ts` | auto-paused preset total $8.36 | D3 |
| `scripts/check-pricing-drift.test.mjs` | example figures in `knownFigures` | D2 |
| `src/data/faqs.test.ts` | F-1, F-2, F-3 present | US-002 |
| `scripts/generate-llm-txt.test.mjs` | two new lines with constants | US-004 |

## Design Principles

- No claim without a spec proof; no flagged or unshipped feature; L9 holds.
- No explanatory comments in tracked code.
- Simplified Technical English in docs (`check:ste`).

## Out of Scope

- Rate changes, agro-console changes, title changes, cold-price copy (D6), app or domain copy (D10), the dogfood line (D11).

## Open Questions

None.

## Acceptance Criteria

- [ ] Spec build checks S1 to S11 pass.
- [ ] CI on the PR head passes.
- [ ] The PR body holds the `/grade` result for the built pages and the hand screenshots.

## Lessons

1. **The spec copied a removed command.** Claim: spec §7.5 gives `agro node create` and `agro node delete`. Evidence: agro-console `docs/use-cases/brain-and-hands.md:L43-48` at `51b0738` uses them, but the AGRO `CHANGELOG.md` 0.40.0 says "Remove `agro node`". `/code-review` found it. Outcome: fixed in this PR (`b07d3f2`). The docs steps now use `agro hands create`, `agro hands exec` and `agro hands destroy`. The agro-console source page is still stale. That page is outside this PR, so the operator decides whether to open an issue on `mifunedev/agro-console`.
2. **The home link pointed at the wrong anchor.** Claim: the spec anchor list gives `/docs/console/nodes#create` for the brain-and-hands link. Evidence: this PR adds `## Brain and hands` (`#brain-and-hands`), and `/code-review` flagged the link. Outcome: fixed in this PR (`a07da26`).
3. **The spec budget for `/pricing` is smaller than its own copy.** Claim: S5 allows 90 words for the three budget terms plus the example. Evidence: the approved §7.2 copy, used word for word, counts 94 words without labels and 101 with labels (`evidence/manual-review.md` § S5 detail). Outcome: dropped. The copy stays word for word, because the operator approved the text and the spec miscounted the budget.
4. **A brief left out the spec proof links.** Claim: the US-002 brief carried the plan criteria. The brief did not carry the spec §7.2 and §7.3 "Proof links" lines. Evidence: the first US-002 commit had no docs links. Outcome: fixed in this PR (`119e5a4`, repair round 1). The team example links to `#compare-heading` because `CompareTable` has no anchor for each row.
5. **The estimator adds paused hours to every brain schedule.** Claim: `brainNode()` sets `pausedHours = 730 − running` for each brain-hours value, not only for the "Auto-paused" button. Evidence: `src/components/pricing/fleet-estimate.ts`. A brain node exists all month, so this applies D3 as intended. Outcome: fixed in this PR (`7b904aa`).
6. **The drift check does not scan `/pricing/compare`.** Claim: the pricing drift check (`check:pricing-drift`) does not read the compare page. Evidence: the US-002 worker report. Outcome: dropped. The compare figures come from the comparison code and the competitor data file. The compare page holds no literal figure.
7. **Minor visual items.** Claim: the inline code `--spec n2` wraps at 390 px, and two short leads stand next to each other on `/pricing/compare`. Evidence: `evidence/manual-review.md` § Visual observations. Outcome: dropped. The items are cosmetic and not defects.
8. **The estimator dropped a fully paused brain.** Claim: `fleetEstimateConfig` kept only nodes with running hours, so a brain at 0 h lost its paused disk. Evidence: `src/components/pricing/fleet-estimate.ts`, found by `/code-review` pass 2. Outcome: fixed in this PR (US-001 repair).
9. **The docs told users to sign in as operator on the brain.** Claim: step 1 `agro auth login` stores operator credentials on the brain. Evidence: AGRO `docs/lifecycle-commands.md:L512-527`: without `--operator`, `agro hands` uses the brain token first. `/code-review` pass 2 found it. Outcome: fixed in this PR (US-004 repair round 2). The spec copied the step from the same stale agro-console page as Lesson 1.
10. **A reviewer read the $8.36 example as misleading.** Claim: a brain that runs its orchestrator agent never goes idle, so $8.36 overstates the saving. Evidence: the example states "120 running hours", and the Auto-pause term in the same list states "An agent process keeps a node awake". The operator approved the example as D2. Outcome: dropped. The copy states its condition, and a change to approved copy is the operator's decision.
11. **No visitor data exists.** Claim: the resonance judgement uses the audience and objections that the spec infers from source. Evidence: spec §11. Outcome: dropped. The PR body records the gap as an open limitation.
