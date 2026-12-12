# Completeness rubric — Built story pages: budget control and the software factory

Subject: PR #153 in `mifunedev/website`, branch `feat/152-story-pages`. The artifact is the site change at the pinned head commit: the diff `git diff 0b1cd3bbb <head> -- src scripts content public posts`, the PR body at `.agro/tasks/story-pages/pr-body.md`, and the manual review at `.agro/tasks/story-pages/evidence/manual-review.md` (with its screenshot index).
Evidence base: the approved message spec `.agro/tasks/message-architecture/message-spec.md` at website commit `0b1cd3bbb` (master; operator decisions D1–D11 approved as recommended, and L9: no copy says the n8 node keeps running at the ceiling), and `mifunedev/agro-console` at commit `51b073889ca93c69545477257cd8fa9511c8a636` for product facts. Also the operator positioning `.agro/tasks/story-pages/operator-positioning.md` (2026-12-12; read it at the rubric v9 commit; D10 is superseded by the operator decision apps-domains = C), and the AGRO harness repository at commit `a0f1ad4b1cc2f26cf90516fac81960e300713857` for AGRO facts (the `agro hands` verbs, hand layout).

Rubric version: 9. Change from v8: the operator added a funnel design rule (2026-12-12): conversion within the one onboarding path must be frictionless: one clear primary call to action per page, review expectations set up front, the 12 free hours and the $10 minimum next step shown before the user reaches them, no dead ends, and a visible path to add a payment method and buy credit from every pricing surface. The operator asked to grade friction explicitly. v9 adds C12 "Funnel friction" at 0.10 and lowers C1 to 0.07, C2 to 0.14, C3–C5 to 0.10, C6 to 0.06, C7 to 0.05 and C8 to 0.04. C11 stays the largest weight (0.20). Change from v7 to v8: the operator decided onboarding-gate = B (2026-12-12): free and paid share one path through a short closed-beta review and the 12 free hours, then a payment method and at least $10 credit; a payment method stops free-hour use, removing it returns to the free hours left, and admins grant extra credit and nodes on request during evaluation. This supersedes the open paid sign-up of decision C. v8 changes the Purpose, the C5 D4 footnote and the C11 1 anchor to match. The weights do not change. Change from v6 to v7: the operator clarified decision C (2026-12-12): onboarding is the same for a free and a paid start, so the pages use one sign-up entry point, and the copy explains its two outcomes (free hours through the free-tier review, or a payment method and credit to start paid). "Start free" and "Buy credit" are labels on that one path, not two funnels. v7 changes the Purpose and the C11 1 anchor to match. The weights do not change. Change from v5 to v6: the operator stated (2026-12-12) that spend alerts exist and belong in the budget-control copy next to the monthly cap. v6 replaces the C2 1-anchor ban on spend-alert copy with that requirement. The operator also decided closed-beta-at-launch = C (2026-12-12): access review stays for the free tier only, paid Pay-As-You-Go sign-up is open with no review, and the calls to action offer both "Start free" and "Buy credit". v6 adds this to the Purpose, replaces the C5 "D4 member-review footnote" with the footnote as updated by that decision, and adds the two calls to action to C11. The weights do not change. Change from v4 to v5: the operator set a north star (2026-12-12): the launch design maximizes the probability that target users convert to paid customers, and every rubric weights conversion to paid first. v5 adds C11 "Conversion to paid" with the largest weight (0.20) and lowers the other weights: C1 0.16 → 0.10, C3, C4 and C5 0.12 → 0.11, C6 0.09 → 0.07, C7 0.08 → 0.06, C8 0.08 → 0.05, C9 and C10 0.04 → 0.02; C2 stays 0.15 because a false claim destroys trust. The operator also directed launch-state copy: payments are on in production and every flag is on, so the copy hedges no launch feature as "coming soon". v5 adds that to the Purpose and to C2. Change from v3 to v4: the operator decided (apps-domains = C, 2026-12-12) that every agro-console feature flag counts as on, so Apps and Custom Domains are shipped and D10 is superseded. The operator also added a default journey (MVP on a hand, the hand as dev, fork to prod, CI/CD, Apps and Custom Domains as the last mile, managed services after traction). v4 lets the copy present Apps, Custom Domains and the other flagged agro-console features as available (C2, C4) and adds the journey to the C4 1 anchor. agro-console `51b0738` remains the source for what these features do; the flag values in its `config.yaml` do not count against the copy. Change from v2 to v3: the operator added BYO[Key|Sub] as a core differentiator (`operator-positioning.md`, last bullet). v3 adds it to the Purpose and to the 1 anchors of C4 and C5. The evidence base, the criteria and the weights do not change. Change from v1 to v2: the operator added software-factory positioning after the spec. v2 adds that positioning and the AGRO harness to the evidence base, and C1, C2 and C4 check it.

Purpose: the change builds the spec on the live site so the target audience decides to choose Mifune Console. North star: the pages maximize the probability that a target user converts to a paid customer: a clear path from the first visit to the free hours to a first credit purchase, each objection answered where the visitor meets it, and trust built. The other criteria serve that goal. The copy describes the launch state: payments on in production and every agro-console feature flag on, with no "coming soon" hedge on a launch feature. By operator decision (onboarding-gate = B), free and paid share one path: one sign-up entry point, a short closed-beta review for everyone, the 12 free hours, then a payment method and a first credit purchase of at least $10 when the free hours run out. Adding a payment method stops free-hour use, and removing it returns the user to the free hours left. During evaluation, admins grant extra credit and nodes on request. No copy says paid sign-up skips the review. Mifune cannot yet win on price alone, so the pages must carry two stories: (1) budget control: auto-pause, wake on request, the auto top-up limit and a worked example of how a lifecycle setting lowers a bill; (2) the software factory: a brain plans, hands do the work, the operator reviews, as one system. Operator positioning: the 12 one-time free hours are "try before you buy"; "No per-seat fee: invite your whole team free, one shared wallet", with a team example from public pricing math. Software-factory positioning (`operator-positioning.md`): a lights-out software factory in the cloud; hands keep the brain from being starved of resources; a hand holds many projects as `~/projects/<owner>/<repo>`; hands are controlled from local environments, shared across teams, or from a brain in the cloud for always-on hands; hands pause, restart or fork as needed. BYO[Key|Sub] is a core differentiator for both stories: users bring their own LLM key or subscription, on their preferred supported coding harness and interface, so the Mifune bill carries no marked-up model tokens and there is no lock-in to one model vendor or harness; the copy names only harnesses and providers that a source shows as supported. By operator direction, every agro-console feature flag counts as on: Apps, Custom Domains, app promotion, aliases and multiple apps are available. The pages never promise a feature that agro-console `51b0738` does not implement. No visitor data exists, so resonance is judged against the spec's inferred audience and objections.

## How to score

1. Score each criterion with any value from 0 to 1, with at most 3 decimals (for example 0.725). The 0, 0.5 and 1 anchors are reference points. Interpolate between them.
2. Artifact score = Σ (weight × criterion score), from 0 to 1, with at most 3 decimals.
3. Judge the copy a visitor sees from the source that renders it (JSX, config copy functions, docs Markdown, generated `llm.txt`), and judge render results only from the manual review evidence. A claim in the manual review counts only when it shows the command or the observation.
4. Score what the artifact contains. Do not credit intent that the artifact does not show.
5. Name the top 3 gaps, highest weight × missing score first.

Weights sum to 1.00.

| ID | Criterion | Weight |
| --- | --- | --- |
| C1 | Spec fidelity: copy and placement | 0.07 |
| C2 | Accuracy against source and no unshipped claims | 0.14 |
| C3 | Budget-control story as a visitor meets it | 0.10 |
| C4 | Software-factory story as a visitor meets it | 0.10 |
| C5 | Pricing competitiveness framing | 0.10 |
| C6 | One source of truth for figures | 0.06 |
| C7 | Search and AI-engine optimization | 0.05 |
| C8 | Build checks and screenshot evidence | 0.04 |
| C9 | Visual integration, links and accessibility | 0.02 |
| C10 | Open decisions and limitations | 0.02 |
| C11 | Conversion to paid | 0.20 |
| C12 | Funnel friction | 0.10 |

## Anchors

### C1 — Spec fidelity: copy and placement (0.07)

Compare each spec §7.1–§7.5 and §8 item with the diff.

- **1:** Every copy item in spec §7.1–§7.5 and §8 appears word for word on the surface and in the position the spec names (home console card, new home section after the value section, `/pricing` subline, Free Beta summary, PAYG seat bullet, D4 footnote, three budget terms, D2 example, `/pricing/compare` wins, team example and footnote, `/services` text, docs "Brain and hands" section, descriptions, F-1 to F-3, `llm.txt` lines), the word budgets hold, and the spec proof links are present. The operator positioning points appear in the software-factory copy; where they change spec text or a word budget, the PR body names the change. Each deviation is named in the PR body with its reason.
- **0.5:** Most items are present word for word, but one or two items are missing, moved, or reworded without a stated reason, or the proof links are missing.
- **0:** Three or more items are missing or reworded, or the placement contradicts the spec.

### C2 — Accuracy against source and no unshipped claims (0.14)

Spot-check at least 5 claims in the new copy against agro-console `51b0738` (for example `config.yaml` idle and pause limits, wake-on-request rules, auto top-up limit behavior, brain and hands docs), the AGRO harness at `a0f1ad4` for AGRO verbs, or the spec's cited proof. A claim from the operator positioning with no product source counts as sourced only when the PR body says it rests on the operator statement, and it never presents a planned or flagged capability as shipped.

- **1:** Every claim in the new copy matches the source. Claims about Apps and Custom Domains match what agro-console implements. Spend alerts appear in the budget-control copy next to the monthly cap, each described as agro-console implements it or traced to the operator statement in the PR body, and no copy says that no alert exists. No copy mentions monthly free hours, "cheapest" or "$0.05", and no copy says the n8 node keeps running at the ceiling (L9). Every limit or number in the copy matches the source value. No copy hedges a launch feature (payments, credit purchase, Apps, Custom Domains or another flagged agro-console feature) as "coming soon", "preview", "planned" or "not yet available".
- **0.5:** One claim overstates or misstates the source in a way a careful reader would notice, or one number differs from the source.
- **0:** Two or more claims are wrong, or the copy presents a feature that agro-console does not implement as available.

### C3 — Budget-control story as a visitor meets it (0.10)

- **1:** A visitor who reads `/pricing` and `/pricing/compare` in order learns that idle nodes pause and compute stops, what the auto-pause defaults and ranges are, that wake on request exists and who can use it, that an auto top-up limit stops top-ups and emails admins, and sees one worked example in dollars of how auto-pause lowers a monthly bill. The copy states outcomes the reader wants (spend stops when work stops) before mechanics, and answers the spec's cost-risk objection where the visitor meets it.
- **0.5:** The terms are present, but the worked example, the outcome framing, or the link from the objection to its answer is missing or hard to find.
- **0:** The budget-control story is absent from the pages or is only a list of terms with no outcome.

### C4 — Software-factory story as a visitor meets it (0.10)

- **1:** The home page shows the brain-and-hands flow as one system (a brain plans, hands do the work, the operator reviews) in short plain copy, links to the docs steps and to the budget controls, `/services` and the structured data use the same terms, and the docs section gives runnable steps. The copy carries the operator positioning: the lights-out factory pitch, why hands exist (the brain is not starved), many projects on a hand, where hands are controlled from, and pause, restart or fork tied to budget control. The story says that you bring your own LLM key or subscription and run your preferred supported harness and interface, with no lock-in to one model vendor or harness, and names only supported harnesses. A concrete default journey walks the visitor from an MVP on a hand (the dev environment) to a fork for prod, CI/CD, and Apps and Custom Domains as the last mile, with managed services after traction, and names no third-party vendor. The story says what is different from a single VPS or a hosted coding agent, or the spec's chosen placement carries that difference.
- **0.5:** The section exists, but the flow reads as a feature list, the links are missing, or the terms differ between home, `/services`, schema and docs.
- **0:** The software-factory story is absent or presents a feature that agro-console does not implement as available.

### C5 — Pricing competitiveness framing (0.10)

- **1:** The pages frame the 12 one-time free hours as "try before you buy" with no card, carry "No per-seat fee: invite your whole team free, one shared wallet" with the D4 footnote (each member joins through the same short review), show the team example ($42.42 for 880 h against at least $60 for 1,665 h for three seats) with honest included hours, frame BYO[Key|Sub] as a differentiator (your own LLM key or subscription, no marked-up model tokens in the Mifune bill, traced to the pricing source), and claim no price leadership. Each price traces to the pricing config, the estimate code, or the competitor data file.
- **0.5:** Two or three of these elements are present, or one number is untraced or framed so that it overclaims.
- **0:** Price framing is absent, overclaims price leadership, or a number contradicts its source.

### C6 — One source of truth for figures (0.06)

- **1:** Every new figure and limit in the copy comes from an exported constant, a copy function, the estimate code, or the competitor data file, with no dollar or minute literal in a page; tests pin the new copy, the FAQ entries, the estimator total and the `llm.txt` lines; and the pricing drift check knows the new example figures.
- **0.5:** Most figures come from one source, but at least one figure is a literal in a page or a new copy item has no test.
- **0:** Figures are literals across pages with no tests.

### C7 — Search and AI-engine optimization (0.05)

- **1:** The home, `/pricing` and `/pricing/compare` descriptions, the cloud service JSON-LD description, the FAQ entries (F-1 on home, F-2 and F-3 on pricing) and the two `llm.txt` lines match spec §8, use one set of terms ("auto-pause", "wake on request", "brain and hands", "no per-seat fee") across pages, keep titles and canonical URLs unchanged, and the JSON-LD parses in the manual review.
- **0.5:** Most items are present, but one metadata item is missing or the terms differ between surfaces.
- **0:** Metadata, FAQ, JSON-LD and `llm.txt` are unchanged or contradict the pages.

### C8 — Build checks and screenshot evidence (0.04)

- **1:** The manual review records S1 to S11 from spec §9, each with its command and trimmed output and a pass result, from a production build at the pinned head on a hand; it indexes annotated screenshots of each changed area at 1280 and 390 px in light and dark; and the PR body summarizes the results.
- **0.5:** Most checks are recorded, but some lack the command or output, or the screenshots miss a viewport, a theme, or a page.
- **0:** No manual review evidence, or the checks are claimed without commands.

### C9 — Visual integration, links and accessibility (0.02)

- **1:** The new section and lines reuse the surrounding components, spacing and theme tokens; headings keep a valid order; each new link has descriptive text and a target that resolves (recorded in the manual review); and the manual review reports no sideways scroll and no visual defect, or names each defect it found.
- **0.5:** The integration is mostly consistent, but a link target is unchecked, a heading level is off, or a defect is seen in the evidence and not named.
- **0:** The new parts ignore the page style, or a link is broken.

### C10 — Open decisions and limitations (0.02)

- **1:** The PR body lists the operator decisions this change applied (D1–D11, L9), each deviation from the spec, the limits of the evidence (no visitor data; checks that were reasoned and not executed), and each open question for the operator with a recommendation.
- **0.5:** Decisions or limitations are listed, but deviations or the limits of the evidence are missing.
- **0:** No decisions or limitations.

### C11 — Conversion to paid (0.20)

Read `/`, `/pricing` and `/pricing/compare` in order as a target visitor (a developer or a small team that runs coding agents) and follow the path from the first visit to a first credit purchase.

- **1:** Each page leads with the outcome the visitor wants and gives one clear primary next step, the single sign-up entry point, above the fold and again after the main content, with copy that states the path: a short review, the 12 free hours, then a payment method and credit from $10. The copy states plainly what happens after the free hours: how the visitor pays (prepaid credit, Pay-As-You-Go), from what amount, and that idle nodes stop compute. The top objections from the spec's inferred audience (cost risk, lock-in, "why not a VPS or a hosted agent", team cost, trust in a new product) each get an answer on the page where the visitor meets them, with a link to proof (docs, the estimator, the compare table). Trust signals are honest and checkable: real figures from the pricing source, open-source AGRO, no fake customers, testimonials or metrics. No launch feature is hedged, and no copy creates doubt about whether the visitor can pay or use what the page describes.
- **0.5:** A next step exists, but it competes with other calls to action, or the path after the free hours to a first purchase is unclear, or one or two top objections have no answer where the visitor meets them, or a hedge weakens a launch feature.
- **0:** No clear path from the visit to a purchase, the main objections go unanswered, or the pages undermine trust (an unsourced claim, a contradiction between pages, or invented social proof).

### C12 — Funnel friction (0.10)

Walk the one onboarding path (sign-up entry, short review, 12 free hours, then a payment method and credit from $10) on `/`, `/pricing`, `/pricing/compare` and the free-tier and getting-started docs. Count each point of friction: a competing primary action, a surprise, a dead end, or a missing next step.

- **1:** Each page has one primary call to action, the single sign-up entry point; it may repeat, and every other action is visibly secondary. The copy sets expectations for the short review before the visitor signs up: what it is and how long it takes, or a stated placeholder that the PR body lists as an operator question when no source gives the time. The 12 free hours and the $10 minimum next step appear before the visitor reaches them. Every page and every pricing section ends with a next step (no dead end). Every pricing surface (`/pricing` plans and estimator, `/pricing/compare`) shows a visible path to add a payment method and buy credit within the same single path.
- **0.5:** One or two friction points: a competing primary action, the review expectation missing, the $10 next step only after the free hours, a dead end, or a pricing surface with no visible path to buy credit.
- **0:** Three or more friction points, or two separate sign-up funnels.

## Grader output format

grader: <id>
score: <0.000–1.000>
C1: <0.000–1.000> — <one-line reason>
C2: <0.000–1.000> — <one-line reason>
C3: <0.000–1.000> — <one-line reason>
C4: <0.000–1.000> — <one-line reason>
C5: <0.000–1.000> — <one-line reason>
C6: <0.000–1.000> — <one-line reason>
C7: <0.000–1.000> — <one-line reason>
C8: <0.000–1.000> — <one-line reason>
C9: <0.000–1.000> — <one-line reason>
C10: <0.000–1.000> — <one-line reason>
C11: <0.000–1.000> — <one-line reason>
C12: <0.000–1.000> — <one-line reason>
top_gaps:
1. <criterion> — <gap>
2. <criterion> — <gap>
3. <criterion> — <gap>
citation_errors: <claims checked and found wrong against source, or none>
