# PRD: Update website copy for reshaped free-tier policy

Status: DRAFT

## User Stories

### US-001: Update website pricing constants, pages, FAQs, and generated llm.txt

**Description:** As a site visitor, I want pricing, offerings, FAQs, and `public/llm.txt` to show the reshaped free-tier limits so that published terms match Console config.

**Acceptance Criteria:**

- [ ] `src/config/cloud-pricing.ts` sets `FREE_TIER_NODE_COUNT` to `2`, `FREE_TIER_RUNNING_HOURS_PER_MONTH` to `12`, `FREE_TIER_PAUSED_RETENTION_DAYS` to `7`, and exports `FREE_TIER_PAUSED_NODE_CAP = 1` and `FREE_TIER_ENROLLMENT_CAP = 50`.
- [ ] `src/app/pricing/page.tsx`, `src/config/offerings.ts`, `src/data/faqs.ts`, and `scripts/generate-llm-txt.mjs` list `50` seats, `2` live nodes, `1` paused node, `12` hours, and `7` retention days.
- [ ] Running `node scripts/generate-llm-txt.mjs` updates `public/llm.txt` so it matches `src/config/cloud-pricing.ts`.
- [ ] Paid-tier prices, credit top-up rules, and paid paused-disk prices remain unchanged.

### US-002: Update Console docs under content/docs/ to match reshaped free-tier limits

**Description:** As a Console user reading documentation, I want the Console docs pages to describe the current free-tier limits and deferred paused-volume change accurately.

**Acceptance Criteria:**

- [ ] `content/docs/console/free-tier.md`, `content/docs/console/getting-started.md`, and `content/docs/index.md` list `50` seats, `2` live nodes (`n2` or `n4`), `1` paused node, `12` hours, and `7` days.
- [ ] `content/docs/console/free-tier.md` removes stale limits (`three` nodes, `24` hours, `60` days). It states that turning off the paused OVH volume stays deferred pending code.
- [ ] `npm test`, `npm run lint`, `npm run check:docs-drift`, `npm run check:ste`, and `npm run build` exit 0.

### US-003: Capture manual review evidence for the website free-tier update

**Description:** As a reviewer, I want reproducible CLI verification output so that I can confirm tests, lint, drift, STE, and build pass.

**Acceptance Criteria:**

- [ ] `.agro/tasks/free-tier-policy-update/evidence/manual-review.md` records observed commands, trimmed output, and exit status `0` for `npm test`, `npm run lint`, `npm run check:docs-drift`, `npm run check:ste`, and `npm run build`.
- [ ] `.agro/tasks/free-tier-policy-update/evidence/manual-review.md` records a failure-path check showing `node scripts/check-docs-drift.mjs` or `node scripts/check-ste.mjs` rejecting a fresh temp invalid file, then deletes the temp file.

## Summary

This task updates `mifunedev/website` from `origin/master` (`d2f2d5c`) to align public pricing, offerings, FAQs, `public/llm.txt`, and Console docs with `mifunedev/agro-console#906`. The new limits give `50` enrolled seats, `2` live free nodes (`n2` or `n4`), `1` paused free node, `12` running hours per UTC month, and `7` days of paused retention. The docs also state that turning off the paused OVH volume stays deferred pending code.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/config/cloud-pricing.ts` | `FREE_TIER_*` constants | Single source of truth for pricing and free-tier numbers |
| `src/app/pricing/page.tsx` | `PricingPage` | Renders public pricing and free-tier summary |
| `src/config/offerings.ts` | `offerings` | Homepage offering cards referencing free-tier constants |
| `src/data/faqs.ts` | `faqs` | Pricing and free-tier FAQ answers |
| `scripts/generate-llm-txt.mjs` | `generateLlmTxt` | Regenerates `public/llm.txt` from `src/config/cloud-pricing.ts` |
| `content/docs/console/free-tier.md` | Free-tier reference doc | Documents free-tier eligibility, caps, pause behavior, and retention |
| `content/docs/console/getting-started.md` | Getting-started doc | Mentions free-node caps and monthly hours |
| `content/docs/index.md` | Docs index | Summarizes the free-tier doc link |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `/pricing` | Copy update | Shows `50`-seat cap, `2` live / `1` paused free nodes, `12` hours/month, `7`-day retention |
| `/docs/console/free-tier` | Copy update | Updates caps, hours, retention, and notes paused-volume removal stays deferred pending code |
| `/llm.txt` | Generated output update | Regenerated from `src/config/cloud-pricing.ts` |

## Storage

N/A. The website repository is a static Next.js application with no database.

## Architectural Decisions

1. **Single source of truth:** Keep all numeric free-tier limits exported from `src/config/cloud-pricing.ts` so `/pricing`, offerings, FAQs, and `public/llm.txt` stay synchronized.
2. **STE compliance:** Every edited Markdown file under `content/docs/` passes `npm run check:ste` and `npm run check:docs-drift`.

## Test Plan (TDD)

| Test File / Script | Case(s) | Validates |
|---|---|---|
| `npm test` | Existing unit and prebuild tests | Pricing helpers, prebuild, drift, and STE scripts pass |
| `npm run check:docs-drift` | Retired reference check | No retired names or stale pricing links enter docs or pages |
| `npm run check:ste` | STE prose check | Edited docs under `content/docs/` pass STE rules |
| `npm run lint` and `npm run build` | ESLint and Next.js production build | TypeScript, React components, and generated `public/llm.txt` build clean |

## Design Principles

- **Honest published terms:** Keep public website copy aligned with deployed Console configuration.
- **No paid-tier regressions:** Leave paid prices, credit top-up rules, and paid paused-disk rules unchanged.

## Out of Scope

- Changing paid-tier specs, prices, or credit top-up rules.
- Changing hero layout, visual styling, or unrelated blog posts.
- Touching `.env` files, `envctl`, or running dev servers.

## Open Questions

None.

## Acceptance Criteria

- [ ] `src/config/cloud-pricing.ts`, `src/app/pricing/page.tsx`, `src/config/offerings.ts`, `src/data/faqs.ts`, `scripts/generate-llm-txt.mjs`, and `public/llm.txt` reflect `50` seats, `2` live nodes, `1` paused node, `12` hours/month, and `7`-day retention.
- [ ] `content/docs/console/free-tier.md`, `content/docs/console/getting-started.md`, and `content/docs/index.md` reflect the new limits and state that paused-volume removal stays deferred pending code.
- [ ] `npm test`, `npm run lint`, `npm run check:docs-drift`, `npm run check:ste`, and `npm run build` exit 0.
- [ ] The task branch commits manual review evidence at `.agro/tasks/free-tier-policy-update/evidence/manual-review.md`.

## Lessons

- **Claim:** Additive wording ("two live nodes and one paused free node") implied three total free nodes instead of two total nodes including paused nodes. **Evidence:** Code Review Round 1 diff inspection against `agro-console` `hasFreeNodeCapacityIn` and `content/docs/console/free-tier.md`. **Outcome:** fixed in this PR (commit `b21bd065`).
- **Claim:** Running `next build` in parallel with another heavy worker hit transient container memory limits (exit 137) after TypeScript compile passed. **Evidence:** Local Close run vs isolated US-002 and US-003 `npm run build` runs (`84/84` static pages, exit 0). **Outcome:** dropped, transient local memory pressure; GitHub Actions CI verifies the production build cleanly.
