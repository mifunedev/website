Closes #152

## Stories

- [x] US-001: Pricing data, copy helpers and drift pins
- [x] US-002: Pricing, compare and FAQ copy
- [x] US-003: Home factory section, services and structured data
- [x] US-004: Docs section and llm.txt lines
- [x] US-005: Manual review on the hand agro-sbx-dev-001
- [x] GRADE-R1: Grade round 1 fixes
- [x] FACTORY-POS: Software-factory positioning
- [x] FACTORY-OPS: How the software factory runs
- [x] FACTORY-VOICE: Voice steering as a secondary detail
- [x] FACTORY-BYO: Bring your own subscription or API key
- [x] FACTORY-JOURNEY: A typical software-factory journey
- [x] FACTORY-APPS: Apps and custom domains as the last mile
- [x] FLAGS-ON: Present flagged Console features as shipped
- [x] FACTORY-NEST: Brains compose into nested factories
- [x] LAUNCH-COPY: Launch-state copy without hedges
- [x] CONVERT-R1: Free-hours next step and spend alerts
- [x] FRICTION: Frictionless start path

## What the issue asked for

Build the two stories of the approved message spec (`.agro/tasks/message-architecture/message-spec.md` §7–§9, merged in #151) on the site: budget control (auto-pause, wake on request, the auto top-up limit, a worked dollar example) and the software factory (a brain plans, hands do the work, you review). Mifune cannot yet win on price alone, so the pages frame the 12 one-time free hours as "try before you buy" and carry "No per-seat fee: invite your whole team free, one shared wallet". The operator approved decisions D1–D11 as recommended. The table below lists each one. The operator also approved L9: no copy repeats "the n8 node keeps running at the ceiling" without agro-console proof. agro-console `51b0738` has no such proof: `cappedUsageCharge` only clamps the charge. The operator chose to remove the claim (L9 option A, `688de18`).

## Decisions applied

| ID | Decision (approved as recommended) | Where |
| --- | --- | --- |
| D1 | New home section after `AgroValueSection` | `src/sections/ConsoleFactorySection.tsx`, `src/app/page.tsx` |
| D2 | `autoPausedBrainExample()`; its figures in `knownFigures` | `src/config/pricing-copy.ts`, `scripts/check-pricing-drift.mjs` |
| D3 | Estimator "Auto-paused" brain counts 610 paused hours | `src/components/pricing/fleet-estimate.ts` |
| D4 | `MEMBER_REVIEW_FOOTNOTE` "Each member joins through a short access review." under the `/pricing` seat bullet and the compare seat win; the team example has no footnote (divergence 16) | `src/config/pricing-copy.ts`, `src/app/pricing/page.tsx`, `src/data/competitors.ts` |
| D5 | Team example on `/pricing/compare` only | `src/data/competitors.ts` |
| D6 | No cold price in new copy | S6 grep: only lines that already held "$0.05 cold" on `master` |
| D7 | Keep "one-time free hours" and the pinned "one-time starter hours" | no test change |
| D8 | §7.5 docs copy | `content/docs/console/nodes.md` "Brain and hands" |
| D9 | Home description from §8 | `src/config/pricing-copy.ts` |
| D10 | The operator decision apps-domains = C supersedes D10: the pages show Apps and Custom Domains as shipped | Operator decisions, item 5 |
| D11 | No dogfood line on home | `ConsoleFactorySection.tsx` |

## What was built

- **Config (US-001):** `src/config/cloud-pricing.ts` exports `AUTO_PAUSE_DEFAULT_IDLE_MINUTES` (30), `PAID_IDLE_MINUTES_MIN` (5), `PAID_IDLE_MINUTES_MAX` (1,440), `PAUSED_NODE_CAP_PER_ORG` (3). `src/config/pricing-copy.ts` updates the home console card ("Try it on your own work first: 12 one-time free hours, no card."), the home and `/pricing` descriptions, the Free Beta summary ("Try before you buy: prove the value on your own work. No card needed."), the PAYG seat bullet, the D4 footnote `MEMBER_REVIEW_FOOTNOTE` ("Each member joins through a short access review."), three new budget terms (Auto-pause, Wake on request, Auto top-up limit) and `autoPausedBrainExample()`: a 4 GB brain costs $35.19 always on and $8.36 with auto-pause and 120 running hours ($5.78 running plus $2.58 paused disk). The figures come from `estimate()`, and the drift check knows them. The estimator's brain now counts its idle hours as paused, so "Auto-paused" shows $8.36 (D3).
- **`/pricing` and `/pricing/compare` (US-002):** the subline adds "Idle nodes pause, and compute stops."; the three terms and the example render after the limits; docs proof links go to the node lifecycle, auto top-up, free tier and member invite pages. The compare wins add one seat win: "No fixed monthly fee and no per-seat fee: invite your whole team free, one shared wallet." (divergence 14). They add the D5 team example. Three teammates pay $42.42 for 880 h on Mifune Console. Three boat seats cost at least $60 for 1,665 h. The comparison code computes it from `src/data/competitors.v1.json`. The D4 footnote shows under the seat win only (divergence 16). The wins also add "Idle auto-pause: a paused node stops compute and keeps its disk." FAQ F-1 (home) and F-2, F-3 (`/pricing`) are added and pinned in `src/data/faqs.test.ts`.
- **Home, `/services`, schema (US-003):** a new server-rendered section after the AGRO value section: "Mifune Console" / "One brain plans. Hands do the work." with Brain, Hands and You items and links to the brain-and-hands docs and the budget controls (68 words). `/services` "Deployment planning" reads "Plan your brain, hands, node sizes, and auto-pause settings for your workflow and budget." and links to the brain-and-hands docs (F2) and the node lifecycle docs (A2). The cloud service JSON-LD uses the spec §8 description. The home GB sizes derive from the plan config, and unit tests pin the home, compare, `/services` and schema copy (`src/config/pricing-copy.test.ts`, `src/data/competitors.test.ts`).
- **Docs and `llm.txt` (US-004):** `content/docs/console/nodes.md` adds "Brain and hands" after Create, with three steps on the brain: `agro hands create --spec n4`, `agro hands exec <hand> -- <command>`, `agro hands destroy <hand> --yes`. `public/llm.txt` adds the two §8 lines, built from the constants.
- **Evidence (US-005):** a production build on the hand, S1–S11, 88 annotated screenshots at `5365068`. See Manual review.
- **Grade fixes (GRADE-R1, `eff9a4f`, `688de18`):** tested helpers now hold the home factory copy and the compare wins: `homeFactoryCopy()`, `teamExample()`, `mifuneWins()`. `/services` links the brain-and-hands and node lifecycle docs. The seat win carries the D4 footnote. `688de18` applies L9 option A.
- **Software-factory positioning (FACTORY-POS `4d1100f`, FACTORY-OPS `32babf9`, FACTORY-VOICE `cba7bd1`):** the operator added this positioning after the spec. The home section leads with "A lights-out software factory in the cloud." It says that hands keep heavy work off the brain and keep your projects. It also says that you can pause, resume or fork a hand. The docs "Brain and hands" section adds projects at `~/projects/<owner>/<repo>`, laptop control with `--operator`, team sharing, and the pause, resume and fork commands. Its "How the factory runs" subsection shows one Herdr workspace, a supervisor, `advisor-*` and `dev-*` tabs, and bounded monitors. The supervisor directs a compaction at a clean seam. One sentence adds that you can even steer the brain by voice over Tailscale. `public/llm.txt` gets one line for the factory.
- **Bring your own subscription or API key (FACTORY-BYO `1a9dbf4`):** the operator made BYO a primary differentiator for both stories, subscription first. `/pricing/compare` adds the win "Bring your own subscription or API key: no token markup, no model lock-in." The home Brain item adds "Run Claude Code, Codex, Pi, or another agent on your own subscription or API key." The docs and `public/llm.txt` say the same and link the AGRO harness overview.
- **A typical journey (FACTORY-JOURNEY `46c1089`):** the docs "Brain and hands" section adds numbered steps (seven after FACTORY-APPS). You build an MVP on a hand and use that hand as the dev environment. `agro hands fork` makes a prod hand. You set up CI/CD and move parts to managed services after light traction. The copy names no vendor.
- **Apps and Custom Domains as the last mile (FACTORY-APPS `a357fa0`, FLAGS-ON `4aa5efe`, FLAGS-ON-SSH `01b94ab`):** operator decision 5 applies. The journey serves the MVP as an app on the dev hand and forks the hand. Then it promotes the app to the prod hand, publishes it, and attaches a custom domain. The home "You" item adds "Publish its app on your own custom domain.", and `/services` plans apps and custom domains. The docs drop the 11 "Preview: not yet available in production Console" banners. `connect.md` describes the SSH flow that the SSH resolver uses.
- **Launch-state copy (LAUNCH-COPY `a4d5a82`):** the copy drops each hedge on a launch feature (operator decision 6).
- **Free-hours next step and spend alerts (CONVERT-R1 `d79b6bd`, `1cf31f5`):** `ConsoleStartButton` adds "Start free" on home, the factory section and `/pricing`. The plan is now "Free tier". Home adds the VPS and hosted-agent sentence. "Spend alerts" joins the budget terms (operator decisions 7 and 8).
- **Funnel friction (FRICTION `36ac0e5`, `9f55675`):** the start path note describes the review. A secondary "Add a payment method and buy credit from $10" link shows on the PAYG card, the estimator result and the compare table end. `/pricing/compare` and `/services` end with "Start free" (operator decision 9).

### Sources for the software-factory copy

AH is the AGRO harness at `a0f1ad4b1cc2f26cf90516fac81960e300713857` (rubric v2 evidence). AH `origin/development` at `bdb06b6` holds the same text for each row. AC is agro-console at `51b0738`.

| Claim | Source |
| --- | --- |
| A hand holds many projects at `~/projects/<owner>/<repo>` | AH `docs/lifecycle-commands.md` L60, L478-483, L502-509 |
| Hands keep heavy work off the brain | AH `.agro/skills/hands/SKILL.md` L24; AC `CHANGELOG.md` L223 |
| Control hands from a laptop | AH `docs/lifecycle-commands.md` L432-436, L513-520 |
| Hands belong to the org; the team shares them | AC `docs/access-control.md` L140, L194-203 |
| Brain on the Console works after you close your laptop | AC `docs/use-cases/brain-and-hands.md` L8-9; AC `CHANGELOG.md` L223 |
| Pause, resume, fork | AH `docs/lifecycle-commands.md` L60, L496-497, L615-619; AC `CHANGELOG.md` L223-228 |
| Brain reaches hands over the tailnet | AH `docs/lifecycle-commands.md` L532-533, L541 |
| Supervisor, `advisor-*` and `dev-*` tabs, escalation through the supervisor | AH `.agro/skills/supervisor/SKILL.md` L50, L132-146 |
| Bounded monitors; compaction at a clean seam; re-anchor from the task files | AH `.agro/skills/supervisor/SKILL.md` L324-353, L432-437, L454-470 |
| Private phone access over Tailscale | AH `docs/connecting.md` L161 |
| Bring your own subscription (first) or API key | AH `docs/harnesses/overview.md` L118-128; `claude-code.md` L39; `codex.md` L50, L58-61; `pi.md` L33 |
| Your choice of harness and interface; no lock-in | AH `AGENTS.md` L33-36; `docs/harnesses/overview.md` L7, L11, L81-93; `docs/connecting.md` L8-19 |
| A fork copies the whole disk and leaves the source running; a disposable hand cannot fork | AC `CHANGELOG.md` L228; AC `docs/api-tokens.md` L216-223 |
| The hand is the dev environment; CI/CD; managed services after light traction; one machine beats freemium hosted services for an MVP | Operator statement only |
| An app gets its own app URL; publish and unpublish | AC `docs/browser-gateway-runbook.md` L490-514, L633-635; AC `docs/api-tokens.md` L52-56, L67-68 |
| Promote the app from the dev hand to the forked prod hand | AC `CHANGELOG.md` L9; AC `apps/web/components/promote-app-dialog.tsx` L83-148 |
| Attach a custom domain to an app | AC `docs/browser-gateway-runbook.md` L619-643; AC `docs/environment-variables.md` L447-468 |
| These features are on in production | Operator direction only (decision 5). The flags are `false` at AC `51b0738`. |
| No model tokens in the Mifune bill | AC `docs/cost.md` L385-392; AC `apps/web/lib/pricing-inclusions.ts` L6. "No token markup" follows from this: Mifune does not bill AI usage. |
| One brain can act as the operator for the supervisor of another brain | Operator statement (`.agro/tasks/story-pages/operator-positioning.md`). Supporting evidence: AH `.agro/skills/supervisor/SKILL.md` L527 "A supervisor supervises no supervisor. The chain ends at the operator." |
| "A lights-out software factory in the cloud"; "always-on" framing; one main Herdr workspace; you talk only to the supervisor; voice steering | Operator statement only (`.agro/tasks/story-pages/operator-positioning.md`). No AGRO or agro-console source. The copy names no voice product and claims no integration. |

## Where it diverged

1. **Docs steps use `agro hands`, not `agro node`.** Spec §7.5 copied `agro node create` / `agro node delete` from agro-console `docs/use-cases/brain-and-hands.md` at `51b0738`. AGRO removed `agro node` in 0.40.0 (`CHANGELOG.md`). `/code-review` found it; fixed in `b07d3f2`. The spec step 1 `agro auth login` is also removed (`d96fc72`): on a brain, `agro hands` uses the brain token first, and the login would leave operator credentials on a node where agents run (AGRO `docs/lifecycle-commands.md` L512-527).
2. **The home and `/services` F2 links target `#brain-and-hands`, not `#create`.** The spec named `#create` before the D8 section existed; fixed in `a07da26` and `eff9a4f`.
3. **S5 `/pricing` word budget: 96 words against a budget of 90.** The hand run at `5365068` counts 96 words for the three original terms and the example. With the Spend alerts term from operator decision 8, it counts 126. The copy wins over the budget.
4. **The team example links to the compare table heading (`#compare-heading`), not to its row.** `CompareTable` is a client component with no anchor for each row. The component is outside this change.
5. **The estimator counts every unrun brain hour as paused,** not only for the "Auto-paused" button, and keeps a brain at 0 running hours (`565e4a5`). A brain node exists all month, so a 500 h brain now also shows paused disk for its 230 idle hours, after the 3 free paused days.
6. **S6 prints 13 lines.** The L9 edit (`688de18`) rewrites three lines that already held the "$0.05 cold" storage rate on `master`: `public/llm.txt` and two test pins. The diff re-adds those lines, so the grep matches them. The change adds no new cold-price copy (D6). Five lines hold "custom domain". Operator decision 5 supersedes D10, so the copy presents custom domains as shipped. Five lines hold "spend alert" from operator decision 8. The S6 pattern predates both decisions.
7. **The factory copy is over the spec word budgets.** The hand run at `5365068` counts 196 words in the home section against a budget of 80. It counts 524 words in the docs "Brain and hands" section against 120, with the "A typical journey" and "How the factory runs" subsections. The operator positioning came after the spec and adds these claims. For the same reason, the `public/llm.txt` "Brain and hands:" line extends the spec template, so S7 line 2 no longer equals spec §8. The line keeps every clause of the spec template. S7 line 1 replaces "The monthly budget field sends no alert." with the "Spend alerts" sentence from operator decision 8.
8. **FAQ F-1 now says that a hand "keeps your projects"**, to match the positioning.
9. **The copy omits "restart".** AH at `a0f1ad4` has no `agro hands restart`. The copy uses pause, resume and fork.
10. **The operating-model copy states no monitor interval and no compaction percentage.** The operator described 10-minute monitors and a compaction from 50%. AH `origin/development` at `bdb06b6` sets a 10-minute monitor default (harness PR #1741), but the rubric v2 evidence `a0f1ad4` says 15 minutes. The supervisor skill watches from 50% and directs a compaction from 70%. The copy says "bounded monitors" and "when the context of an advisor fills" until the operator decides the percentage.
11. **The monthly-plan guard allows "own subscription".** `MONTHLY_PLAN_COPY` matched every "subscription", so the BYO copy failed its tests. A lookbehind now skips "own subscription". Tests confirm that the guard still catches "Subscribe to Pro", "a monthly subscription" and "Subscription plans".
12. **The home section grows to 196 words** with the BYO, custom domain, VPS and hosted-agent sentences, the "Start free" label and the start path note. Without the button and the note, it counts 160 words. BYO is a primary differentiator, and operator decision 9 adds the button and the note, so the copy wins over the budget.
13. **The Auto top-up limit term drops "and admins get an email".** The term reads "Set a monthly limit. At the limit, top-ups stop." The email moves to the Spend alerts term, which names both alert emails in one place (operator decision 8, `1cf31f5`).
14. **The compare seat win merges two spec wins.** Spec §7.3 has "No fixed monthly fee." and "No per-seat fee: invite your whole team free, one shared wallet." as two wins. The code has one win: "No fixed monthly fee and no per-seat fee: invite your whole team free, one shared wallet." The merge keeps both claims and removes a win with no detail (LAUNCH-COPY `a4d5a82`).
15. **The home meta description says "start free, then prepaid Pay-As-You-Go credit from $10"**, not "Free Beta, then Pay-As-You-Go from $10". The plan is now "Free tier", and launch-state copy drops "Beta" (operator decisions 6 and 7, `1cf31f5`).
16. **The team example has no D4 footnote.** Spec §7.3 puts the footnote under the seat win and the team example. The code shows it once, under the seat win, because the two items are adjacent and one footnote covers both (`a4d5a82`).

## Manual review

Round 4: production build on the hand `agro-sbx-dev-001` (node v22.23.5, `next start` on port 3010) at `5365068`. The site code last changed in `36ac0e5`. The evidence commit is `5f7f9f2`. Earlier runs: `a4b9439`, `169d592`, `827f5bb`, `d1add80` and `a9f4c04`. Full transcript: `.agro/tasks/story-pages/evidence/manual-review.md`. Screenshots: `.agro/tasks/story-pages/evidence/screenshots/` (22 changed areas × 1280/390 px × light/dark, 88 annotated shots).

| ID | Check | Result |
| --- | --- | --- |
| S1 | `/` holds "One brain plans. Hands do the work." and "12 one-time free hours" | PASS |
| S2 | `/pricing` holds "Wake on request", "invite your whole team free", "$8.36", "Try before you buy" | PASS |
| S3 | `/pricing/compare` has "$42.42" and "$60" in one list item | PASS |
| S4 | `/services` holds "auto-pause settings" | PASS |
| S5 | Home section ≤ 80; docs section ≤ 120; `/pricing` terms plus example ≤ 90 | Over budget: home 196 (divergences 7 and 12), docs 524 (divergence 7), `/pricing` 126 with Spend alerts and 96 without (divergence 3, operator decision 8) |
| S6 | Banned-phrase grep on `src` and `public` | 13 lines (divergence 6): 3 "$0.05" lines from `master`; 5 "custom domain" lines (operator decision 5); 5 "spend alert" lines (operator decision 8) |
| S7 | `public/llm.txt` holds both §8 lines | Line 1 has the Spend alerts sentence (operator decision 8); line 2 is the extended factory line (divergence 7) |
| S8 | JSON-LD on `/` and `/pricing` parses; FAQPage holds F-1, F-2, F-3 | PASS; F-1 says "keeps your projects" (divergence 8); F-2 names Spend alerts (operator decision 8) |
| S9 | Estimator "Auto-paused" brain shows $8.36 | PASS (browser and `fleet-estimate.test.ts`) |
| S10 | No sideways scroll at 1280 and 390 px | PASS (28/28) |
| S11 | `npm test` (194), `lint`, `check:pricing-drift`, `check:docs-drift`, `check:ste`, `build` | PASS (all exit 0) |

Each of the 17 new links returns HTTP 200, and its anchor id exists. Added checks (a) to (o):

- (a), (c) to (j): PASS.
- (b): the review note now reads "a short access review" and shows once, in the seat win.
- (k): the S5 word counts above.
- (l) Funnel: each page has one solid primary action, "Start free" to the Console. It repeats 3 times on `/`, 2 on `/pricing` and 2 on `/pricing/compare`.
- (m) Start path note: PASS on `/` (2), `/pricing` (1) and `/pricing/compare` (1).
- (n) Buy-credit link: PASS on `/pricing`. On `/pricing/compare`, the table-end link has no `src` and `scenario` query.
- (o) Page ends: `/`, `/pricing` and `/pricing/compare` end with "Start free". "Spend alerts" sits next to "Ceiling". `/services` FAIL at `5365068`.

Round 4 found that `/services` ended with the contact form only. `9f55675` adds the free-hours box with "Start free" and makes the hero link an outline, so `/services` has one solid primary action. The advisor verified this by a code read and on the port 3000 server at `d1e38a3`, where "Start free" renders.

Accepted divergences:

- "Start free" repeats as the same primary action on `/` (3), `/pricing` (2) and `/pricing/compare` (2).
- The compare table-end buy-credit link goes to the plain Console URL without the tracking query.
- S5, S6 and S7 diverge as divergences 3, 6, 7 and 12 and operator decision 8 state.

Visual observations (cosmetic, not fixed): at 390 px on `/docs/console/connect`, the fenced code blocks scroll inside their own box. On `/pricing/compare` at `5365068`, the table "Start free" and the start path note sit above the table rows. `fc97467` moves them after the rows and adds an outcome line to the page header. It also makes the page-end "Start free" and the nav "Open Console" outline buttons. The table "Start free" is now the one solid action on the page.

## What remains unverified

- Resonance with real visitors: no visitor data exists. The copy answers the audience objections that spec §2 infers from source.
- Spec L4: auto-pause (A2) and wake on request (A5) are not observed on a live Console. The spec asks this PR to confirm them before launch. The check needs a billable node, which this run must not create.

## Operator decisions

1. **L4, open, operator check before merge:** this run did not confirm A2 and A5. Each needs a live Console node, and a node is a billable resource. Operator check: create one `n2` node in the Console with auto-pause on and the default 30 min idle time, and turn on "Wake on request" in its lifecycle card. Leave it with no SSH session and no agent process for 35 min, and confirm that the node page shows `paused`. Then open `/nodes/<id>/wake` signed in as `operator`, click "Wake and connect", and confirm that the node reaches `running` and the terminal opens within 90 seconds (agro-console `docs/architecture.md` L2508-2546). Delete the node after the check. Recommendation: do this check before merge, because the budget story rests on these two behaviors.
2. **L9:** done. The operator chose option A. `688de18` removes "the node keeps running" at the $56 ceiling from 8 surfaces: three strings in `src/config/pricing-copy.ts` (with the FAQ answer they feed), `FleetCalculator.tsx`, `content/docs/console/billing.md`, `content/docs/console/nodes.md`, `posts/run-agro-on-mifune-console.md` and `public/llm.txt`. The copy keeps "running charges stop at $56 per UTC month". `src/data/faqs.test.ts` asserts that the phrase is absent.
3. **The agro-console page `docs/use-cases/brain-and-hands.md` still shows `agro node`.** That page is outside this repository. Recommendation: raise the fix on `mifunedev/agro-console`, because the spec copied the removed command from that page.
4. **Lesson 10, the $8.36 example:** Recommendation: keep it as approved in D2; it states "120 running hours".
5. **apps-domains = C (done):** the operator directed that every agro-console feature flag counts as on in production. The pages show these features as shipped: Apps, Custom Domains, app promotion, aliases, multiple apps, restricted access, the SSH resolver and the desktop tailnet policy. This decision supersedes D10. This rests on the operator's direction only. The config does not show it: agro-console `51b0738` `config.yaml` L7-14 and `deploy/config.yaml` L8-9 set `appAliases`, `publicApps`, `customDomains`, `appPromotion`, `sshResolver`, `restrictedAccess`, `desktopTailnetPolicy` and `multiApps` to `false`. `v1.28.0-rc.25` also sets them to `false`, and the release `v1.27.0` has no such flags. `deploy/README.md` L240-247 says that only `config.yaml` turns a flag on. Each feature the copy names is built at `51b0738` (see the source table). Before merge, the operator turns these flags on in production `config.yaml`.
6. **Launch-state copy (done):** the operator directed copy for the launch state: payments on in production and every flag on, with no "coming soon" hedge on a launch feature. The sweep in `a4d5a82` found no rendered hedge on a launch feature.
7. **Onboarding at launch = B (final):** free and paid share one path. Each page uses one sign-up entry point. Everyone passes a short closed-beta review and can use the 12 free hours. When the free hours run out, the user adds a payment method and buys at least $10 credit. Adding a payment method stops free-hour use, and removing it returns the user to the free hours left. During evaluation, admins grant extra credit and nodes on request. The D4 footnote says that each member joins through the same short review. No copy says that paid sign-up skips the review. The review gate matches agro-console `51b0738` `docs/access-control.md` L74-84 and `betaAccessFor` in `apps/web/server/services/beta-access.service.ts`. The payment-method and admin-grant rules rest on the operator statement. This decision replaces the earlier closed-beta-at-launch = C, which opened paid sign-up with no review.
8. **Spend alerts:** the operator stated that spend alerts exist. The budget-control copy names them next to the monthly cap. agro-console `51b0738` sources two alert emails to each org admin and each verified billing account manager: the low-balance email (`docs/cost.md` L572-577) and the auto top-up monthly-limit email (`docs/cost.md` L562). The monthly budget field there is display only and sends no message (`apps/web/components/billing-budget-field.tsx` L16), so the copy claims no alert from the budget field. If the operator means a budget-threshold alert, that alert rests on the operator statement, and agro-console must build it before launch.
9. **Funnel design rule (done):** the operator directed a frictionless funnel inside the one path. Each page has one primary call to action, the Console sign-up entry. The copy says what the review is before sign-up: "a closed-beta application about how you plan to use the Console" (agro-console `51b0738` `apps/web/app/apply/page.tsx` L18-20). The copy shows the 12 free hours and the $10 next step before the visitor reaches them. No page ends without a next step. The plans, the estimator and the compare table each show a secondary "Add a payment method and buy credit from $10" link (`36ac0e5`). Rubric v9 grades friction as C12.
10. **Review time, open:** agro-console states a time for the access review. agro-console `51b0738` `apps/web/lib/beta-application-copy.ts` L6 sets `BETA_REVIEW_TIME = "usually within 1–2 business days"`. The `/apply/status` pending body uses it at L33. Option A: the start path note states "usually within 1–2 business days" and cites agro-console. Option B: the copy states no time. Recommendation: A, because a stated time removes the largest unknown before sign-up. The site copy follows B until the operator answers.
11. **Home H1, open:** the home H1 leads with open-source AGRO, not the Console outcome. Six of ten round 1 graders named this gap. Option A: keep the AGRO H1, because the open-source project is the trust anchor. Option B: lead with the Console outcome, and move AGRO to the subline. Recommendation: B, because the north star is conversion to paid. The H1 does not change until the operator decides.
12. **Free-tier capacity, open:** `content/docs/console/free-tier.md` L29 says "Some applicants join a waitlist." and quotes the message "Free-tier enrollment is full." (agro-console `51b0738` `packages/shared/src/models/free-tier.ts` L104). The funnel copy does not name capacity. Option A: name limited seats in the start path note. Option B: keep capacity in the docs only. Recommendation: B until the operator confirms capacity at launch.

## Verification

- Brain, per story and at the integrated head: `npm test` (194 pass, 0 fail), `npm run check:pricing-drift`, `npm run check:docs-drift`, `npm run check:ste`, `npx eslint` on the changed files: all exit 0. The S6 banned-phrase grep on the site diff prints 13 lines, as the round 4 manual review records (divergence 6). The L9 edit re-adds 3 "$0.05 cold" lines from `master`. The other lines are 5 "custom domain" lines and 5 "spend alert" lines.
- Hand: the S11 commands and `npm run build` (88/88 pages) exit 0.
- CI "Test, lint, check, and build": green.
- `/code-review` high: 2 findings, both fixed (divergences 1 and 2). `/code-review` medium: 3 findings; 2 fixed (the estimator dropped a fully paused brain; the operator sign-in step), 1 dropped (Lesson 10). `/code-review` low at `e0651d6`: no findings. `/simplify`: one local docs-link component on `/pricing`; the re-shot screenshots are byte-identical.

## Grade

Pending: the `/grade` result for this PR goes here.

## Lessons

1. The spec copied a removed command from a stale source page: fixed in this PR (`b07d3f2`); the agro-console page is an operator decision.
2. The home link pointed at the wrong anchor: fixed in this PR (`a07da26`).
3. The spec's `/pricing` word budget is smaller than its own copy: dropped; the approved copy stays word for word.
4. A worker brief left out the spec proof links: fixed in this PR (`119e5a4`).
5. The estimator adds paused hours to every brain schedule: fixed in this PR (`7b904aa`), as D3 intends.
6. The drift check does not scan `/pricing/compare`: dropped; the page has no literal figure.
7. Minor visual items: dropped; cosmetic.
8. The estimator dropped a fully paused brain: fixed in this PR (`565e4a5`).
9. The docs told users to sign in as operator on the brain: fixed in this PR (`d96fc72`).
10. A reviewer read the $8.36 example as misleading, because a brain that runs its agent never idles: dropped. The example states "120 running hours", the Auto-pause term says "An agent process keeps a node awake", and the operator approved the copy as D2. Operator: say if you want the example reworded.
11. No visitor data: dropped; recorded as a limitation.
12. The L9 phrase also lived in `posts/`, outside the spec's surface list: fixed in this PR (`688de18`).
13. A worker used a Python heredoc for one source edit against the brief rule: dropped; the advisor reviewed the diff and accepted it.
14. Spec §7.5 cites agro-console `docs/nodes.md`, which does not exist at `51b0738`: dropped; the claims use other AC and AH sources.
15. The operator added the software-factory positioning after the spec and the baseline grade: fixed in this PR. Rubric v2 to v4 and a re-graded baseline for each version cover it.
16. A second worker (FACTORY-NEST) edited source with a Python script against the brief rule: fixed in this PR. The worker reverted the edit and redid it with the Edit tool.
17. Removing the preview banners showed that `connect.md` described SSH with the SSH resolver off: fixed in this PR (`01b94ab`).
18. The operator's flag direction differs from the agro-console config, where every flag is `false`: dropped. Operator decision 5 records it with the evidence.

## Checklist

- [x] Title is `FROM <source-branch> TO <target-branch>`
- [x] Base branch is the repository's integration branch
- [x] Closing keyword links every issue this PR completes
- [x] Every acceptance criterion in the linked issue is met (S5 `/pricing` budget: see divergence 3)
- [x] Tests written **before** implementation (TDD)
- [x] The repository's lint, typecheck, test, and build commands pass
- [x] No new dependencies, or each one is justified above
- [x] Changelog and user-facing documentation updated, or this is a pure chore (no CHANGELOG.md in this repository; docs updated)
