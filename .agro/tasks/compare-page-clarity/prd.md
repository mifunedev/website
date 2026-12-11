# PRD: Compare page clarity

Status: DRAFT

## User Stories

### US-001: Compare helpers and start path

**Description:** As a compare page visitor, I want the verdict, the wins and the start path computed from the data. Then each claim stays true when a figure changes.

**Acceptance Criteria:**

- [ ] `src/data/competitors.ts` exports `mifuneVerdict`, `cheaperInEveryWorkload` and `largerDiskAt4Gb` as `redesign.md` §5.1, §5.2 and §9 name them. `buildComparison` and `scenarioCost` do not change.
- [ ] `src/data/competitors.test.ts` asserts k = 3, 4, 4, 4, 4 for the five scenarios, the two ids of `cheaperInEveryWorkload` and the three ids of `largerDiskAt4Gb`. Estimated rows count in k (D24).
- [ ] `src/config/pricing-copy.ts` exports `compareStartPath(monthlyPlans)`. The helper holds no number literal, and `src/config/pricing-copy.test.ts` asserts the exact string for both flag states and adds it to `allCopy()`.
- [ ] `npm test` and `npm run check:pricing-drift` exit 0 on the hand.

### US-002: Compare page hero, cost tool, sections and metadata

- [ ] `src/config/pricing-copy.ts` exports `compareStartPath(monthlyPlans)`. The helper holds no number literal. `src/config/pricing-copy.test.ts` asserts the exact string for both flag states and adds it to `allCopy()`.

**Acceptance Criteria:**

- [ ] `src/app/pricing/compare/page.tsx` renders the `redesign.md` §4 hero (eyebrow, H1, subline), §5.2 and §5.3 in the §1 order. The copy at `page.tsx:L84-118` and its unused imports are gone.
**Description:** As a compare page visitor, I want a short hero, a workload selector with a verdict, and the wins and losses. Then I decide on the first screen.
- [ ] The five labels in `src/config/billing-scenarios.ts:L30-58` equal §5.1 (D4).
- [ ] The description in `page.tsx` equals the §8 text in meta, OG and Twitter (D13). `page.tsx` adds `cloudServiceSchema()` (D14).
- [ ] `src/config/monthly-plans-guard.test.ts` lists `page.tsx` and `CompareTable.tsx` in `PRICING_SOURCES` (D17).
- [ ] `scripts/generate-llm-txt.mjs` and `public/llm.txt` add "- Workload comparison: https://mifune.dev/pricing/compare" (D15).
- [ ] `git grep -n 'text-\[1[01]px\]' -- src/app/pricing/compare src/components/pricing/CompareTable.tsx` prints nothing (D18).
- [ ] The worker adds no explanatory comment to tracked code.
- [ ] `npm test`, `npm run lint`, `npm run check:pricing-drift`, `npm run check:docs-drift` and `npm run check:ste` exit 0 on the hand (S14).
- [ ] Verify in browser using agent-browser skill.

### US-003: Manual review on the hand agro-sbx-dev-001

**Description:** As the operator, I want measured checks and screenshots from a production render on the hand, so that I approve the merge on evidence.

**Acceptance Criteria:**

- [ ] Checks S1 to S14 of `redesign.md` §11 pass, and `evidence/manual-review.md` records each measured value.
- [ ] Annotated screenshots of the hero and the full page exist at 1280 and 390, in light and dark.
- [ ] The server uses port 3146, not 3005 or 8766, and the port is free before the boot.
- [ ] US-003 removes the hand server, the forward, the hand worktree and the bundle after the capture.
- [ ] Verify in browser using agent-browser skill.

## Summary

The live `/pricing/compare` page has 1,157 words in `main` and an 82-word hero. At 390x844 the first workload chip ends at y 1,160, and the cost table is 640 px wide in a 306 px box. `redesign.md` in this task folder is the design input. It converged under `/grade` (rubric v1, rounds 0 to 3). The operator rule is "apply recommendations", so the plan applies D1 to D24 of `redesign.md` §12. The target is a 22-word hero and about 513 words in `main`.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/app/pricing/compare/page.tsx` | Metadata L14-35, JSON-LD L44-50, hero L62-80, sections L84-118 | Page copy, order and metadata |
| `src/components/pricing/CompareTable.tsx` | Whole file (L13-285) | Cost tool, tables, details |
| `src/config/billing-scenarios.ts` | Scenario labels L30-58 | Chip labels |
| `src/data/competitors.ts`, `competitors.test.ts` | New `mifuneVerdict`, `cheaperInEveryWorkload`, `largerDiskAt4Gb` | Computed verdict and wins |
| `src/config/pricing-copy.ts`, `pricing-copy.test.ts` | New `compareStartPath`; `allCopy` | Start path line |
| `src/config/monthly-plans-guard.test.ts` | `PRICING_SOURCES` L21-26 | Plans-off guard |
| `scripts/generate-llm-txt.mjs`, `public/llm.txt` | Link lists L97-98, L130-136 | Answer-engine link |
| `src/lib/schema.ts` | `cloudServiceSchema` L71-89; no edit | Service JSON-LD |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `/pricing/compare` hero | Modified | Eyebrow, H1, subline; left-aligned (D1, D2, D19) |
| `/pricing/compare` cost tool | Modified | Chips, verdict, start path, two-figure table, estimate notes (D3 to D8, D11, D12, D18, D21, D24) |
| `/pricing/compare` sections | Modified | Wins and losses; other fits and full terms in `<details>` (D9, D10, D16, D20, D22, D23) |
| Metadata, JSON-LD, `llm.txt` | Modified | Description, Service schema, compare link (D13 to D15) |

## Storage

N/A: the change is static page copy and layout.

## Architectural Decisions

- `src/data/competitors.v1.json` and `@mifunedev/pricing` stay the only sources of each figure. The page holds no `$` digit literal.
- The helpers compute k and the wins from the data, so a data change cannot leave a false claim in the copy.
- `compareStartPath` sits beside `supportStartPath` in `pricing-copy.ts`. The build keeps two helpers unless a shared form is shorter.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/data/competitors.test.ts` | k per scenario; cheaper ids; larger-disk ids | US-001 helpers |
| `src/config/pricing-copy.test.ts` | Exact `compareStartPath` strings, both flag states | US-001 string |
| `src/config/monthly-plans-guard.test.ts` | `PRICING_SOURCES` includes both files | No monthly plan copy with plans off |
| `scripts/generate-llm-txt.test.mjs` | Unchanged | `llm.txt` stays in sync |
| Hand render, agent-browser | S1 to S14 of `redesign.md` §11 | Word budgets, fold, metadata, accessibility |

## Design Principles

- Each word answers a visitor question (`redesign.md` §2).
- No number literal in page code.
- No explanatory comments in tracked code.
- No `next build` or `next dev` on the brain. Tests, the build and the screenshots run on the hand.

## Out of Scope

Rates, packs and the free tier. Any `v1.json` change. `buildComparison` and `scenarioCost`. The `/pricing`, home and `/services` pages. New analytics events. The repository has no `CHANGELOG.md`, so no story edits a changelog.

## Open Questions

- Open limitation: the operator supplied no visitor data. The question order in `redesign.md` §2 is an inference. The PR records this limitation.

## Acceptance Criteria

- [ ] On the hand render, the hero has 30 words or fewer at 1280 and 390 (S1). `main` has 560 words or fewer at 1280 (S2).
- [ ] At 390x844 the H1, the subline, the five chips and the verdict are above the fold (S3).
- [ ] CI passes on the PR.
- [ ] The operator approves the merge to master.

## Lessons

- L1. The first hand render failed S10 in light: the Mifune row fee cell was 4.22:1, because `bodyCell` carried `text-muted-foreground` and it overrode the cell's `text-foreground` in CSS order. Evidence: axe on 3146, `evidence/manual-review.md`. Outcome: fixed in this PR (05a06e7, no cell carries two color utilities; 0 violations in 10 axe runs).
- L2. Code review: `mifuneVerdict` said "estimates included" with no check of the data and never marked a Mifune estimate. Today's strings were true, but a data change could make them false. Evidence: `src/data/competitors.ts` before b07c9ba. Outcome: fixed in this PR (b07c9ba; tests pin today's five strings and both new branches).
- L3. Code review: the short chip labels drop "standard node", and "deleted after use" can read as a disposable hand. Evidence: `src/config/billing-scenarios.ts:L30`. Outcome: dropped, because D4 approved the short labels with this trade-off, and the assumption line under the chips keeps the detail.
- L4. Code review: "Agent 37 Cloud ... cost less for every workload" counts estimated figures. Evidence: `cheaperInEveryWorkload`. Outcome: dropped, because D24 approved counting estimates, the table marks each estimate "est.", and the gap is large ($0.33 to $9.34 against $10.00 to $56.00).
- L5. `compareStartPath` and `supportStartPath` now share the private `starterHoursThenPaid` in `pricing-copy.ts`, so the hours and the top-up figure have one source. Evidence: a361687; support strings unchanged (tests pass). Outcome: fixed in this PR.
- L6. A worker chose two strings the spec does not fix: the k = 0 verdict "No alternative costs less this month." and the `<details>` field labels. Evidence: a361687, f1b7a8d. Outcome: dropped, because no current scenario has k = 0 and the labels repeat the old terms-table labels.
- L7. Open limitation: the operator supplied no visitor data, so the question order in `redesign.md` §2 is an inference. Outcome: dropped, because only post-launch events can test it (`redesign.md` §2).
- L8. Process: the supervisor refused a python heredoc edit of a source file. Standing rule: edit source files with the Edit tool. Outcome: dropped, because the rule is a process observation; every later brief carried the rule.
