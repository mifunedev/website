# PRD: Mifune Website Pricing, Closed-Beta Copy, and Console Docs Sync

Status: DRAFT

## Scope Revision (operator walkthrough, final)

The operator revised the plan lineup during the live walkthrough. This section supersedes the 3-tier Pro (`$20/mo`) / Team (`$50/mo`) and quiet PAYG strip wording in the user stories below.

- Monthly plans are Plus (`$20/mo`), Pro (`$50/mo`, recommended), and Max (`$100/mo`) for solo developers, behind `features.monthlyPlans` in `src/config/features.ts`, default `false`.
- With the default, the site shows only Free Beta and a recommended Pay-As-You-Go card (`$10`–`$500` packs) as the paid path for solo developers, small teams, agencies, and organizations. `src/config/pricing-copy.ts` and `buildFaqs`/`buildPricingFaqs` derive pricing, home, offerings, billing facts, FAQs, FAQ JSON-LD, and `public/llm.txt` from the flag.
- Docs and the walkthrough post describe Pay-As-You-Go only. `src/config/monthly-plans-guard.test.ts` fails when the flag and docs disagree.
- Turn monthly plans on: set `features.monthlyPlans` to `true`, run `git checkout 57b53db -- content/docs/console/billing.md content/docs/console/free-tier.md content/docs/console/nodes.md content/docs/index.md posts/run-agro-on-mifune-console.md`, run `node scripts/generate-llm-txt.mjs`, and commit.

## User Stories

### US-001: Update cloud-pricing.ts to 20%-net rates, 7 PAYG packs, and Brain+Hands helpers

**Description:** As an operator, I want `cloud-pricing.ts` to hold locked 20%-net rates, 7 PAYG packs, and Brain plus Hands helpers.

**Acceptance Criteria:**

- [ ] `src/config/cloud-pricing.ts` sets all-in running rates: `n2` `$0.0301`, `n4` `$0.0482`, `n8` `$0.0754`, `n16` `$0.1958`, `n32` `$0.3776`, and `n64` `$0.4683`. Included disks stay `20 GB` (`n2`) and `25 GB` (`n4`–`n64`).
- [ ] `src/config/cloud-pricing.ts` keeps `EXTRA_DISK_USD_PER_GB_MONTH` and `PAUSED_DISK_USD_PER_GB_MONTH` at `0.14` and exports `COLD_PAUSED_DISK_USD_PER_GB_MONTH = 0.05`.
- [ ] `src/config/cloud-pricing.ts` sets `TOP_UP_AMOUNTS_USD` to `[10, 25, 50, 75, 100, 250, 500]`, exports `PRO_PLAN_MONTHLY_USD = 20`, `TEAM_PLAN_MONTHLY_USD = 50`, `PLAN_FREE_PAUSED_DAYS = 7`, and `FREE_TIER_STARTER_HOURS = 12`.
- [ ] `src/config/cloud-pricing.ts` exports Brain plus Hands presets anchored on `1 x 4 GB` always-on brain (`$35.19/mo`) plus `4 GB` hand hours (`$0.0482/hr`). Presets cover `$35.19`, `$37.60`, `$42.42`, `$49.65`, and auto-paused brain (`$5.78/mo`).
- [ ] `src/config/cloud-pricing.test.ts` covers all six rung rates, all seven PAYG packs, and all Brain plus Hands presets. `package.json` wires the test into `npm test`, and `npm test` exits 0.

### US-002: Repair factual drift in Console docs (free-tier.md, nodes.md, billing.md, index.md)

**Description:** As a site visitor, I want Console documentation free of leaked notes and stale invoicing rules so that docs match production.

**Acceptance Criteria:**

- [ ] `content/docs/console/free-tier.md` removes the leaked deferral note at line `73` and internal key `platform.pause.freeRetentionDays`. It states the 50-seat closed beta, one-time 12-hour starter allowance, no calendar expiration, `$0` paused storage up to `7` days, and 2-60m idle auto-pause.
- [ ] `content/docs/console/nodes.md` lists `n2` (`20 GB`) and `n4`–`n64` (`25 GB`) with 20%-net all-in running rates. It aligns free-node specs (`n2` or `n4`) and paused disk rules (`$0.14/GB-mo` warm, `$0.05/GB-mo` cold R2).
- [ ] `content/docs/console/billing.md` and `content/docs/index.md` replace legacy whole-hour post-paid invoicing with Pro (`$20/mo`), Team (`$50/mo`), and quiet PAYG packs (`$10`–`$500`). They document two-bucket plan-first drain, non-expiring wallet funds, per-second compute, and 7 vs 3 free paused days.
- [ ] `npm run check:ste && npm run check:docs-drift && npm test` exits 0.

### US-003: Ship 3-tier plus quiet PAYG /pricing, Hero, Brain+Hands FleetCalculator, Offerings, and FAQs

**Description:** As a developer evaluating Mifune Console, I want three clear plan tiers and a Brain plus Hands calculator on `/pricing`.

**Acceptance Criteria:**

- [ ] `src/app/pricing/page.tsx` shows three cards: `Free Beta` (`$0`, 50 seats, 12 starter hours), `Pro` (primary, `$20/mo`), and `Team` (`$50/mo`). Pro and Team include 7 free paused days and manual snapshots.
- [ ] `src/app/pricing/page.tsx` adds a quiet Pay-As-You-Go strip (`from $10`, `$10`–`$500`, 3 free paused days). It hides separate storage lines at minimum disk.
- [ ] `src/components/pricing/FleetCalculator.tsx` centers estimates on `1 x 4 GB` always-on brain (`$35.19/mo`) plus `4 GB` hand hours (`$0.0482/hr`). Presets cover `$35.19`, `$37.60`, `$42.42`, `$49.65`, and auto-paused brain (`$5.78/mo`).
- [ ] `src/sections/HeroSection.tsx`, `src/sections/PricingSection.tsx`, `src/config/offerings.ts`, and `src/data/faqs.ts` publish `$0.0301/hr` entry pricing, 50-seat reviewed closed-beta access, optional SSH keys for browser free nodes, and paid-only manual snapshots.
- [ ] `npm run lint && npm run check:docs-drift && npm test && npm run build` exits 0.
- [ ] Verify in browser using agent-browser skill.

### US-004: Sync remaining Console docs, blog walkthrough, and regenerate public/llm.txt

**Description:** As a developer reading docs or `public/llm.txt`, I want getting-started, snapshots, connect, and blog pages aligned with closed-beta rules.

**Acceptance Criteria:**

- [ ] `content/docs/console/getting-started.md`, `content/docs/console/snapshots.md`, and `content/docs/console/connect.md` state closed-beta review and paid-only manual snapshots. They mark SSH keys optional for browser free nodes and required for direct SSH or CLI.
- [ ] `posts/run-agro-on-mifune-console.md` replaces stale `public beta`, `24 running hours`, `14 days`, and `$25/$50/$100` claims. It states 50-seat closed beta, 12-hour starter allowance, 7-day retention, Pro, Team, and `$10`–`$500` packs.
- [ ] `scripts/generate-llm-txt.mjs` exports updated closed-beta, Pro/Team, 7-pack PAYG, and 20%-net rates, and `node scripts/generate-llm-txt.mjs` updates `public/llm.txt`.
- [ ] `npm run check:ste && npm run check:docs-drift && npm run lint && npm test && npm run build` exits 0.

### US-005: Run full website verification suite and capture browser manual review evidence

**Description:** As an advisor, I want all automated checks and annotated browser screenshots recorded so that the pull request reaches ready status.

**Acceptance Criteria:**

- [ ] `npm ci && npm test && npm run lint && npm run check:docs-drift && npm run check:ste && npm run build` exits 0 in an isolated worktree.
- [ ] `.agro/tasks/free-tier-closed-beta/evidence/manual-review.md` records command transcripts from fresh state with inline env vars plus annotated agent-browser screenshots of `/`, `/pricing`, `/docs/console/free-tier`, and `/docs/console/billing`.
- [ ] The pull request body states the mandatory cutover sequence: `agro-console` production cutover completes before merging the website closed-beta pull request into `master`.
- [ ] Verify in browser using agent-browser skill.

## Summary

This plan specifies `projects/mifunedev/website` updates for Epic E5 across pricing, Brain plus Hands estimates, closed-beta copy, Console docs, the walkthrough blog post, and `public/llm.txt`. Grounding matches `master` (`ceeed307285e`). Because `master` deploys to Vercel production, `agro-console` production cutover must precede merging the closed-beta website pull request into `master`. This plan stops at a ready pull request on green CI with lean pass, code review, and `## Lessons`.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/config/cloud-pricing.ts` | `cloudNodePlans`, `TOP_UP_AMOUNTS_USD`, `monthlyHourPresets` | Single source of truth for rates, packs, and presets |
| `src/app/pricing/page.tsx` | `PricingPage`, `billingFacts` | Renders 3-tier cards, quiet PAYG strip, and pricing FAQ |
| `src/components/pricing/FleetCalculator.tsx` | `FleetCalculator` | Computes 4 GB always-on brain plus 4 GB hand hour estimates |
| `src/sections/HeroSection.tsx` | `HeroSection` | Displays closed-beta CTA and browser keyless microcopy |
| `src/sections/PricingSection.tsx` | `PricingSection` | Displays `$0.0301/hr` entry price and Console offering |
| `src/config/offerings.ts` | `offeringPaths`, `OFFERING_URLS` | Defines Cloud card bullets and Console links |
| `src/data/faqs.ts` | `faqs`, `pricingFaqs` | Publishes billing, closed-beta, SSH, and snapshot answers |
| `scripts/generate-llm-txt.mjs` | `generateLlmTxt` | Regenerates `public/llm.txt` during `prebuild` |
| `content/docs/console/free-tier.md` | Console free-tier guide | Removes line `73` deferral leak and aligns closed-beta rules |
| `content/docs/console/billing.md` | Console billing guide | Replaces legacy post-paid docs with Pro, Team, and PAYG |
| `content/docs/console/nodes.md` | Console nodes guide | Fixes spec disk table and paused storage rules |
| `posts/run-agro-on-mifune-console.md` | Walkthrough blog post | Removes stale 24h, 14d, and public-beta claims |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `/` | Modify | Updates Hero CTA copy and entry hourly price (`$0.0301/hr`) |
| `/pricing` | Modify | Ships Free Beta, Pro `$20/mo`, Team `$50/mo`, quiet PAYG, Brain+Hands calculator |
| `/docs/console/*` | Modify | Repairs factual drift and removes leaked deferral note |
| `/blog/run-agro-on-mifune-console` | Modify | Aligns walkthrough post with closed-beta 12h/7d and 7 PAYG packs |
| `/llm.txt` (`public/llm.txt`) | Modify | Regenerates machine-readable pricing and policy index |

## Storage

N/A. `projects/mifunedev/website` is a static and server-rendered Next.js site with no database schema or persistent application storage.

## Architectural Decisions

- Keep `src/config/cloud-pricing.ts` as the single source of truth imported by pages, FAQs, offerings, `FleetCalculator`, and `scripts/generate-llm-txt.mjs`.
- Run all edits in an isolated `.worktrees/` branch (`WT-F`) after running `npm ci`, because the main checkout root holds no `node_modules/`.
- Preserve strict cross-repo cutover ordering: keep the closed-beta website pull request unmerged until `agro-console` production cutover completes, preventing a live promise gap on Vercel.
- Run `npm run check:ste` against every modified markdown doc and post and `npm run check:docs-drift` against all docs, posts, and source files.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/config/cloud-pricing.test.ts` | 6-rung rates, `[10..500]` packs, Brain+Hands presets | Pricing math and single source of truth |
| `scripts/check-docs-drift.test.mjs` | Zero retired tokens across `content/docs/`, `posts/`, `src/` | Docs drift guard |
| `scripts/check-ste.test.mjs` | Zero STE findings across 30 markdown docs and posts | STE compliance |
| `scripts/prebuild.test.mjs` | `public/llm.txt` regeneration matches `cloud-pricing.ts` | Prebuild pipeline |

## Design Principles

- Keep `src/config/cloud-pricing.ts` aligned byte-for-byte with `agro-console` `provider-catalog.yaml`.
- Publish zero internal deferral notes, config keys, or unshipped promises on public pages.
- Add zero explanatory comments to tracked code; express intent through names, types, and tests.
- Gate every pull request on `npm test`, `npm run lint`, `npm run check:docs-drift`, `npm run check:ste`, `npm run build`, lean pass, code review, and green CI.

## Out of Scope

- Merging the website pull request to `master` or triggering a Vercel production deploy before `agro-console` production cutover.
- Modifying `content/docs/agro/` (auto-synced from upstream `mifunedev/agro` during `prebuild`).
- Changing `agro-console` backend, database, or Stripe integration code.
- Adding a `CHANGELOG.md` file (the repository uses GitHub PR history).

## Open Questions

None. All Epic E0 decisions hold operator approval. Tracking issue: `#119`.

## Acceptance Criteria

- [ ] All 5 user stories (`US-001` through `US-005`) pass with advisor-executed verification evidence recorded in `prd.json`.
- [ ] `npm test && npm run lint && npm run check:docs-drift && npm run check:ste && npm run build` exits 0.
- [ ] Zero matches remain for the leaked deferral note at `content/docs/console/free-tier.md:73` or stale `24 running hours` / `14 days` / post-paid invoicing claims.
- [ ] Lean pass, `/delegate` code review (`"review": true`), `## Lessons`, sequencing notice, and `/ci-status PASS` complete on a ready pull request targeting `master` (unmerged pending `agro-console` prod cutover).

## Lessons

- **Next.js webpack build OOM on 3.8 GiB / 0B swap brain VM**: Local `npm run build` exited 137 (`Killed`) during webpack compilation; offloading `npm run build` and headless `agent-browser` captures to hand `agro-sbx-dev-001` (4 GiB swap, 6.7 GiB free disk) succeeded in 26.1s (`85/85` static pages). Outcome: dropped (environment/tooling constraint, no repo code change required).
- **STE compliance in Console docs and walkthrough post**: Two passive-voice sentences in `getting-started.md` and `connect.md` plus long sentences in `posts/run-agro-on-mifune-console.md` were flagged during US-004 verification and rewritten to active voice under the 25-word cap (`npm run check:ste` exited 0 with 0 findings across 31 files). Outcome: fixed in this PR.
- **Lean & code review pass on `64f37882ae215b492a8a6aa035710c96b1dbe5ad`**: Diff audit confirmed single source of truth in `src/config/cloud-pricing.ts`, zero explanatory comments in tracked code, zero personal names, zero stale `24 running hours` / `14 days` / `platform.pause.freeRetentionDays` / post-paid invoicing references, and CI green (`1m36s`). Outcome: dropped (no defects found).
- **Operator plan reframe (Plus, Pro, Max) during the live walkthrough**: Pro `$20/mo` / Team `$50/mo` became Plus `$20/mo`, Pro `$50/mo`, and Max `$100/mo`, and Pay-As-You-Go became a first-class card. Evidence: `ad46860`, CI run `46950481930` success. Outcome: fixed in this PR.
- **Pricing copy too dense for plan comparison**: card summaries, bullets, billing facts, and pricing FAQ answers were shortened (pricing FAQs 685 → 457 words) and Bucket jargon left the page. Evidence: `57b53db`. Outcome: fixed in this PR.
- **Monthly plans behind `features.monthlyPlans` (default off)**: the operator chose a slow rollout with Pay-As-You-Go as the only default paid path. Evidence: `0c56fa1`, CI success, sbx rendered-text check with 0 plan matches. Outcome: fixed in this PR.
- **Review pass on `6bc8667..27b94dc` — docs not flag-gated**: flipping the flag would advertise plans on the site while docs say PAYG only. Evidence: `monthly-plans-guard.test.ts` fails with the restore command when the flag is `true`. Outcome: fixed in this PR (`c33524d`).
- **Review pass — `llm.txt` untested and generator copy duplicated**: plan and PAYG wording moved to `llmTxtBillingCopy` in `pricing-copy.ts`; `generate-llm-txt.test.mjs` checks the committed file equals the generator output. Outcome: fixed in this PR (`c33524d`).
- **Review pass — pages could hard-code plan copy**: a source-scan test blocks plan constants and plan names in the pricing page, home sections, offerings, and calculator. Outcome: fixed in this PR (`c33524d`).
- **Review pass — grace window trigger stated as zero and negative balance**: docs and `llm.txt` now say a negative balance starts the 24-hour grace window, matching the console and legal drafts. Outcome: fixed in this PR (`c33524d`).
- **Review pass — test-only parameter in `monthlyPlansEnabled`**: removed. Outcome: fixed in this PR (`c33524d`).
- **Review pass — duplicated plan grid branches in `pricing/page.tsx`**: the two branches differ in layout and PAYG placement. Outcome: dropped (merging adds conditional classes without improving clarity).
