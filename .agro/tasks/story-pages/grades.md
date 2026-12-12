# Grades — built story pages (PR #153)

Rubric: `.agro/tasks/story-pages/rubric.md` v1 at `748557c5c8bd637a62b7038467ff19fdd902cc5c`. Cap: 3 improvement rounds.

## Round 0 (rubric v1)

Artifact: PR #153 at `0ceb91036af6cb245aa266b792973db72845507b` (site diff `0b1cd3bbb..0ceb910`, `pr-body.md`, `evidence/manual-review.md`). Rubric: v1 at `748557c`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.792 |
| R0-G2 | 1 | 0.833 |
| R0-G3 | 1 | 0.818 |
| R0-G4 | 1 | 0.798 |
| R0-G5 | 1 | 0.798 |
| R0-G6b | 2 | 0.886 |
| R0-G7 | 2 | 0.838 |
| R0-G8 | 2 | 0.817 |
| R0-G9 | 2 | 0.798 |
| R0-G10 | 2 | 0.815 |

```
n: 10
mean: 0.819
min: 0.792
max: 0.886
sd: 0.028
```

Arithmetic check: `reports.mjs` ok for all 11 reports. R0-G6 (0.875) was an outlier (median 0.8165, distance 0.0585). Its C2 reason "The copy has no banned phrase and no L9 claim" misreads the artifact: `/pricing` at `0ceb910` renders "node keeps running." (`src/config/pricing-copy.ts:210`). The report moved to `reports/r0/rejected/`. The replacement R0-G6b (0.886) passes `reports.mjs` and stands, also as an outlier.
Mean per criterion: C1 0.832 · C2 0.602 · C3 0.884 · C4 0.862 · C5 0.950 · C6 0.693 · C7 0.935 · C8 0.895 · C9 0.934 · C10 0.653
First-gap counts: C2 9/10, C6 1/10
Top gaps: C2 (0.15 × 0.398 = 0.060), C6 (0.09 × 0.307 = 0.028), C1 (0.16 × 0.168 = 0.027), C4 (0.12 × 0.138 = 0.017), C3 (0.12 × 0.116 = 0.014), C10 (0.04 × 0.347 = 0.014), C8 (0.08 × 0.105 = 0.008).
Verified findings:
- V1 (C2, C10): the pre-existing claim that the `n8` node keeps running at the ceiling stays on the site, against the approved L9 (spec L9: "The build PR gets agro-console proof first"): `src/config/pricing-copy.ts:123,131,210`, `src/components/pricing/FleetCalculator.tsx:243`, `public/llm.txt:59`, `content/docs/console/billing.md:38`, `content/docs/console/nodes.md:68`. agro-console `51b0738` has no positive proof: `cappedUsageCharge` (`packages/db/src/repositories/monthly-cap.repository.ts:47-48`) only clamps the charge. The PR body claimed L9 from a diff-only grep. The fix needs an operator choice (● SPEC DECISION L9).
- V2 (C1): spec §7.4 names proof links F2 and A2 for `/services` "Deployment planning"; `src/app/services/page.tsx` has none, and the PR body does not name the gap.
- V3 (C1): spec §7.3 places the D4 footnote under the seat win and the team example; `src/app/pricing/compare/page.tsx` renders it only under the team example.
- V4 (C6): no unit test pins the home factory copy, the compare wins and team-example sentence, the `/services` text or the schema description; `src/sections/ConsoleFactorySection.tsx` hard-codes "4 GB" and "2 GB to 64 GB".
- V5 (C8, C10): the PR body says 184 tests; the final manual review records 185. The PR body lists D1–D11 only as a block, does not state L4 (no live Console check of A2 and A5), and gives no recommendation for the agro-console page question.
- V6 (C8): the manual review ran at `827f5bb`, not at the pinned head; the site diff `827f5bb..0ceb910` is empty, but the review does not say so.
Rejected findings:
- "Hands run the work" (schema, §8) against "Hands do the work" (home, §7.1): both are spec text word for word.
- No VPS or hosted-agent contrast in the home section, and the "You" item does not say "review": the copy is spec §7.1 word for word; the rubric credits the spec's chosen placement.
- The docs steps use `agro hands`, which the agro-console evidence base does not show: the PR body cites the AGRO `CHANGELOG.md` 0.40.0 removal of `agro node`; R0-G9 confirmed it (`CHANGELOG.md:L130`).
- The auto top-up term names admins but not billing managers or Slack: spec §7.2 copy word for word; not false.
Decision: continue (round 1 fix after the operator answers L9).

## Discarded dispatch — round 1 (rubric v1)

Change: the operator added software-factory positioning (2026-12-12, `operator-positioning.md`) and asked to fold it into the copy before round 1. The positioning changes the scope, so the rubric becomes v2.
Graders stopped: R1-G1, R1-G2, R1-G4, R1-G5 (batch 1 at `18e49df`). Batch 2 was not dispatched. Reports received before the stop: 1 (R1-G3, 0.920, kept in `reports/r1-discarded/`).
Action: rubric v2; Round 0-v2 re-grades `0ceb910`; round 1 grades the head with the positioning. No discarded score enters a statistic.

## Round 0-v2 (rubric v2)

Artifact: PR #153@`0ceb91036af6cb245aa266b792973db72845507b`. Rubric: v2 at `ccba260250c66b87acd67aca89b231cca3543702`.
Edits since the previous round: none (baseline re-grade under v2)

| Grader | Batch | Total |
| --- | --- | ---: |
| R0v2-G1 | 1 | 0.774 |
| R0v2-G2 | 1 | 0.716 |
| R0v2-G3 | 1 | 0.775 |
| R0v2-G4 | 1 | 0.793 |
| R0v2-G5 | 1 | 0.718 |
| R0v2-G6 | 2 | 0.788 |
| R0v2-G7 | 2 | 0.792 |
| R0v2-G8 | 2 | 0.786 |
| R0v2-G9 | 2 | 0.810 |
| R0v2-G10 | 2 | 0.778 |

n: 10 · mean: 0.773 · min: 0.716 · max: 0.810 · sd: 0.031

Arithmetic check: all ok. Outliers (median 0.782): R0v2-G2 (0.716) and R0v2-G5 (0.718). Both score C2 low for the L9 residue that `0ceb910` really holds (`src/config/pricing-copy.ts:L210`, `FleetCalculator.tsx:L243`, `public/llm.txt:L59`). The reasons follow the rubric, so both stand.
Mean per criterion: C1 0.603 · C2 0.822 · C3 0.898 · C4 0.440 · C5 0.949 · C6 0.727 · C7 0.946 · C8 0.898 · C9 0.933 · C10 0.716
First-gap counts: C4 9/10, C1 1/10.
Top gaps: C4 (0.067), C1 (0.064), C2 (0.027), C6 (0.025), C10 (0.011).
Verified findings:
- W1: the operator positioning is absent from the copy and the PR body (rubric v2 C1, C4): FACTORY-POS.
- W2: "keeps it for one repository" / "keeps one repository" limits a hand to one repository (`ConsoleFactorySection.tsx:L13`, `content/docs/console/nodes.md:L92`, F-1 in `src/data/faqs.ts`), against AGRO `a0f1ad4` `docs/lifecycle-commands.md:L60`, `L475-505` (`--project <owner>/<repo>`): FACTORY-POS.
- W3: the docs say "Keep a persistent hand running", against AGRO `agro hands pause|resume|fork` (`lifecycle-commands.md:L60`): FACTORY-POS.
- W4: "Pay while agents work: an idle brain pauses" overstates; an agent process keeps a node awake (AC `docs/architecture.md:L2039-2057`): FACTORY-POS.
- Already fixed after `0ceb910`: L9 residue (`688de18`), `/services` proof links, GB literals and test pins (`eff9a4f`), PR body D1–D11, L4, recommendations, test count (`a5e2fc6`, `d1add80`).
Rejected findings:
- No VPS or hosted-agent contrast: the C4 anchor accepts the spec's chosen placement, and spec §7.1 is used word for word. The lights-out pitch now carries the difference.
- The docs `agro hands exec` step omits a tailnet requirement: verify at source in FACTORY-POS. Keep it only if AGRO `a0f1ad4` states the requirement.
Decision: continue (round 1 grades the head with FACTORY-POS).

## Round 0-v3 (rubric v3)

Artifact: PR #153 at `0ceb91036af6cb245aa266b792973db72845507b` (the Round 0-v2 baseline). Rubric: v3 at `c06da1fc025da8bea6ea66dd7df309a77a43d5a1`.
Edits since the previous round: none (baseline re-grade under v3). v3 adds the operator's BYO[Key|Sub] positioning to the Purpose and to the C4 and C5 1 anchors. Round 0-v2 has no later round, so no v2 round is lost.

| Grader | Batch | Total |
| --- | --- | ---: |
| R0v3-G1 | 1 | 0.745 |
| R0v3-G2 | 1 | 0.689 |
| R0v3-G3 | 1 | 0.752 |
| R0v3-G4 | 1 | 0.769 |
| R0v3-G5 | 1 | 0.764 |
| R0v3-G6 | 2 | 0.777 |
| R0v3-G7 | 2 | 0.730 |
| R0v3-G8 | 2 | 0.678 |
| R0v3-G9 | 2 | 0.810 |
| R0v3-G10 | 2 | 0.762 |

n: 10 · mean: 0.748 · min: 0.678 · max: 0.810 · sd: 0.040

Arithmetic check: reports.mjs all ok (G9 diff 0.001).
Mean per criterion: C1 0.620 · C2 0.799 · C3 0.890 · C4 0.440 · C5 0.782 · C6 0.710 · C7 0.935 · C8 0.896 · C9 0.933 · C10 0.683
First-gap counts: C4 10/10.
Top gaps: C4 (0.12 × 0.560 = 0.067), C1 (0.16 × 0.380 = 0.061), C2 (0.15 × 0.201 = 0.030), C5 (0.12 × 0.218 = 0.026), C6 (0.09 × 0.290 = 0.026), C10 (0.04 × 0.317 = 0.013).
Outliers (median 0.757): G2 0.689, G8 0.678 and G9 0.810. G2, G8 and G7 cite the L9 residue, which is true at `0ceb910` and fixed after it in `688de18`. G9 reads the artifact correctly. All three stand.
Verified findings: the operator positioning and BYO are absent at `0ceb910` (fixed after it by FACTORY-POS `4d1100f`, FACTORY-OPS `32babf9`, FACTORY-VOICE `cba7bd1`, and FACTORY-BYO, in progress); L9 residue (fixed in `688de18`); the `/services` F2/A2 links (fixed in `eff9a4f`); home sizes and copy without a test pin (fixed in `eff9a4f` with `homeFactoryCopy()`); the PR body does not disclose the positioning or L4 (fixed in `18e49df` and `e97efc1`).
Rejected findings: none.
Decision: continue. Round 1 (rubric v3) grades the head after FACTORY-BYO and the hand re-verify.

## Round 0-v4 (rubric v4)

Artifact: PR #153 at `0ceb91036af6cb245aa266b792973db72845507b` (the baseline). Rubric: v4 at `6cf2c13769696fbd167319f3ea2182562b2ab696`.
Edits since the previous round: none (baseline re-grade under v4). v4 records the operator decision apps-domains = C (every agro-console flag counts as on, D10 superseded) and adds the default journey to C4. Round 0-v3 has no later round and is superseded.

| Grader | Batch | Total |
| --- | --- | ---: |
| R0v4-G1 | 1 | 0.760 |
| R0v4-G2 | 1 | 0.791 |
| R0v4-G3 | 1 | 0.773 |
| R0v4-G4 | 1 | 0.728 |
| R0v4-G5 | 1 | 0.742 |
| R0v4-G6 | 2 | 0.757 |
| R0v4-G7 | 2 | 0.712 |
| R0v4-G8 | 2 | 0.745 |
| R0v4-G9 | 2 | 0.674 |
| R0v4-G10 | 2 | 0.735 |

n: 10 · mean: 0.742 · min: 0.674 · max: 0.791 · sd: 0.033

Arithmetic check: reports.mjs all ok.
Mean per criterion: C1 0.647 · C2 0.789 · C3 0.891 · C4 0.375 · C5 0.771 · C6 0.720 · C7 0.941 · C8 0.899 · C9 0.925 · C10 0.657
First-gap counts: C4 10/10.
Top gaps: C4 (0.12 × 0.625 = 0.075), C1 (0.16 × 0.353 = 0.056), C2 (0.15 × 0.211 = 0.032), C5 (0.12 × 0.229 = 0.027), C6 (0.09 × 0.280 = 0.025), C10 (0.04 × 0.343 = 0.014).
Outliers (median 0.744): G9 0.674. Its C2 and C10 reasons cite the L9 residue, which is true at `0ceb910` (fixed later in `688de18`). It stands.
Verified findings: the operator positioning, BYO, the journey and Apps/Custom Domains are absent at `0ceb910` (fixed later: FACTORY-POS, OPS, VOICE, BYO, JOURNEY, APPS, FLAGS-ON); L9 residue (`688de18`); `/services` F2/A2 links and home copy pins (`eff9a4f`); the PR body does not record the positioning or the apps-domains decision (in progress); test count 184 vs 185 (the PR body is rewritten at the new head).
Rejected findings: "disposable for one task" contradicts step 1 (G8): no; the docs present both hand kinds, and step 1 omits `--disposable`, which is valid for either use.
Decision: continue. Round 1 (rubric v4) grades the head after FLAGS-ON and the hand re-verify.

## Rubric change to v5 (before round 1)

Change: the operator set a north star (2026-12-12): the website launch design maximizes the probability that target users convert to paid customers, and every rubric weights conversion to paid first. Rubric v4 did not: no criterion measured the path to a first purchase, and C1 spec fidelity had the largest weight (0.16). v5 adds C11 "Conversion to paid" at 0.20, the largest weight, and lowers C1 to 0.10, C3–C5 to 0.11, C6 to 0.07, C7 to 0.06, C8 to 0.05, C9 and C10 to 0.02. C2 stays 0.15. v5 also adds the launch-state direction (payments on, every flag on, no "coming soon" hedge) to the Purpose and to C2. No round 1 ran under v4, so no dispatch is discarded. Round 0-v5 re-grades the baseline `0ceb910` before round 1.

## Round 0-v5 (rubric v5)

Artifact: website `0ceb91036af6cb245aa266b792973db72845507b` (PR #153 baseline). Rubric: v5 at `c48f366d197df946eaac57e40da0640b0718273d`.
Edits since the previous round: none (baseline re-grade under v5)

| Grader | Batch | Total |
| --- | --- | ---: |
| R0v5-G1 | 1 | 0.752 |
| R0v5-G2 | 1 | 0.747 |
| R0v5-G3 | 1 | 0.661 |
| R0v5-G4 | 1 | 0.726 |
| R0v5-G5 | 1 | 0.736 |
| R0v5-G6 | 2 | 0.734 |
| R0v5-G7 | 2 | 0.747 |
| R0v5-G8 | 2 | 0.717 |
| R0v5-G9 | 2 | 0.716 |
| R0v5-G10 | 2 | 0.718 |

n: 10 · mean: 0.725 · min: 0.661 · max: 0.752 · sd: 0.026

Arithmetic check: reports.mjs all ok.
Mean per criterion: C1 0.715 · C2 0.856 · C3 0.877 · C4 0.385 · C5 0.794 · C6 0.763 · C7 0.933 · C8 0.909 · C9 0.927 · C10 0.690 · C11 0.560
First-gap counts: C11 6/10, C4 4/10.
Top gaps: C11 (0.20 × 0.440 = 0.088), C4 (0.11 × 0.615 = 0.068), C1 (0.10 × 0.285 = 0.029), C5 (0.11 × 0.206 = 0.023), C2 (0.15 × 0.144 = 0.022), C6 (0.07 × 0.237 = 0.017), C3 (0.11 × 0.123 = 0.014).
Outliers (median 0.730): G3 0.661. Its C2 reasons cite the L9 ceiling lines and the "Preview: not yet available" docs banners, both true at `0ceb910` (fixed later in `688de18` and `4aa5efe`). It stands.
Verified findings: at `0ceb910` the operator positioning, BYO, the journey and Apps/Custom Domains are absent (fixed later); the L9 residue (`688de18`); the docs preview banners (`4aa5efe`); the home section size literals (gone at `a4d5a82`). Still open at `a4d5a82`: the home factory section has no step toward the free hours (`src/sections/ConsoleFactorySection.tsx` renders only docs links); the closing section on `/` and `/pricing` is only the "Discuss your AGRO deployment." contact form (`src/sections/CTASection.tsx` L83); no copy answers "why not a VPS or a hosted coding agent" on home; the closed-beta and reviewed-access wording raises doubt about access (operator decision closed-beta-at-launch, pending).
Rejected findings: "`/pricing/compare` has no CTA to the free hours" (G3, G8, G9): `src/components/pricing/CompareTable.tsx` L295 renders "Request Free Beta" to the Console at `0ceb910` and at the head.
Decision: continue. Round 1 (rubric v5) grades the head after the CONVERT-R1 fix and the hand re-verify.

## Rubric change to v6 (before round 1)

Change: the operator stated (2026-12-12) that spend alerts exist and belong in the budget-control copy next to the monthly cap. v5 C2 banned spend-alert copy. v6 requires spend alerts in the budget-control copy, each described as agro-console implements it or traced to the operator statement, and bans copy that says no alert exists. Before any v6 dispatch, the operator decided closed-beta-at-launch = C (review for the free tier only, open paid sign-up, "Start free" and "Buy credit" calls to action); v6 also carries that decision in the Purpose, C5 and C11, pinned at the commit that adds it. The weights do not change.

## Discarded dispatch — round 0 (rubric v6)

Change: the operator clarified decision C (one sign-up entry point for a free and a paid start; "Start free" and "Buy credit" are labels on that one path, not two funnels). Rubric v6 (`b24cea1`) asked for both calls to action, so v7 replaces that in the Purpose and the C11 1 anchor.
Graders stopped: R0v6-G1, R0v6-G2, R0v6-G3, R0v6-G4. Reports received before the stop: none.
Action: dispatched round 0 again under rubric v7 (Round 0-v7 on `0ceb910`). No discarded score enters a statistic.

## Round 0-v7 (rubric v7)

Artifact: website `0ceb91036af6cb245aa266b792973db72845507b` (PR #153 baseline). Rubric: v7 at `252da17ab5c822757ec5f9a3ab83fb62e50f235e`.
Edits since the previous round: none (baseline re-grade under v7)

| Grader | Batch | Total |
| --- | --- | ---: |
| R0v7-G1 | 1 | 0.635 |
| R0v7-G2 | 1 | 0.592 |
| R0v7-G3 | 1 | 0.581 |
| R0v7-G4 | 1 | 0.630 |
| R0v7-G5 | 2 | 0.564 |
| R0v7-G6 | 2 | 0.604 |
| R0v7-G7 | 2 | 0.541 |
| R0v7-G8 | 2 | 0.618 |
| R0v7-G9 | 2 | 0.615 |
| R0v7-G10 | 2 | 0.604 |

n: 10 · mean: 0.598 · min: 0.541 · max: 0.635 · sd: 0.030

Arithmetic check: reports.mjs all ok. Batches: G1–G4 ran while the CONVERT-R1 worker held the fifth slot; G5 joined batch 2.
Mean per criterion: C1 0.665 · C2 0.435 · C3 0.842 · C4 0.355 · C5 0.615 · C6 0.815 · C7 0.920 · C8 0.903 · C9 0.938 · C10 0.675 · C11 0.388
First-gap counts: C11 10/10.
Top gaps: C11 (0.20 × 0.612 = 0.122), C2 (0.15 × 0.565 = 0.085), C4 (0.11 × 0.645 = 0.071), C5 (0.11 × 0.385 = 0.042), C1 (0.10 × 0.335 = 0.034).
Outliers (median 0.604): G7 0.541. Its reasons apply the v7 C2 and C3 anchors to the "sends no alert" line and the D4 footnote, both true at `0ceb910`. It stands.
Verified findings: at `0ceb910` the D4 footnote "Each member joins through closed-beta review." (`src/config/pricing-copy.ts` L287) contradicts decision C; F-2 (`src/data/faqs.ts`) and `public/llm.txt` say the budget field sends no alert, and no spend alert sits next to the cap; no single sign-up entry point explains the free and paid outcomes; the operator positioning is absent (fixed later). CONVERT-R1 targets the open ones.
Rejected findings: none new.
Decision: continue. Round 1 (rubric v7) grades the head after CONVERT-R1 and the hand re-verify. No round 1 ran under v5, so no dispatch is discarded. Round 0-v6 re-grades the baseline `0ceb910` before round 1.

## Rubric change to v8 (before round 1)

Change: the operator decided onboarding-gate = B (2026-12-12): free and paid share one path through a short closed-beta review and the 12 free hours, then a payment method and at least $10 credit; a payment method stops free-hour use, removing it returns to the free hours left, and admins grant extra credit and nodes on request during evaluation. It supersedes the open paid sign-up of decision C. v8 changes the Purpose, the C5 D4 footnote and the C11 1 anchor. The weights do not change. No round 1 ran under v7, so no dispatch is discarded. Round 0-v8 re-grades the baseline `0ceb910` before round 1.

## Discarded dispatch — round 0 (rubric v8)

Change: the operator added a funnel design rule and asked to grade friction explicitly; rubric v9 adds C12 "Funnel friction" and reweights.
Graders stopped: R0v8-G9, R0v8-G10. Reports received before the stop: 8 (R0v8-G1 to G8, kept in `reports/r0-v8/` for the record).
Action: dispatched round 0 again under rubric v9 (Round 0-v9 on `0ceb910`). No discarded score enters a statistic.

## Rubric change to v9 (before round 1)

Change: the operator design rule (2026-12-12): one clear primary call to action per page, review expectations up front, the 12 free hours and the $10 minimum next step shown before the user reaches them, no dead ends, and a visible path to add a payment method and buy credit from every pricing surface. v9 adds C12 "Funnel friction" (0.10) and lowers C1 to 0.07, C2 to 0.14, C3–C5 to 0.10, C6 to 0.06, C7 to 0.05 and C8 to 0.04. C11 stays 0.20, the largest weight. Round 0-v9 re-grades the baseline `0ceb910` before round 1.

## Round 0-v9 (rubric v9)

Artifact: website `0ceb91036af6cb245aa266b792973db72845507b` (site diff from `0b1cd3bbb`, PR body and manual review at that commit). Rubric: v9 at `6824700ea74cd65e60a2fbb07884118b0db58380`.
Edits since the previous round: none (baseline re-grade under v9)

| Grader | Batch | Total |
| --- | --- | ---: |
| R0v9-G1 | 1 | 0.527 |
| R0v9-G2 | 1 | 0.633 |
| R0v9-G3 | 1 | 0.608 |
| R0v9-G4 | 1 | 0.593 |
| R0v9-G5 | 2 | 0.559 |
| R0v9-G6 | 2 | 0.615 |
| R0v9-G7 | 2 | 0.630 |
| R0v9-G8 | 2 | 0.605 |
| R0v9-G9 | 2 | 0.593 |
| R0v9-G10 | 2 | 0.602 |

n: 10 · mean: 0.597 · min: 0.527 · max: 0.633 · sd: 0.032

Arithmetic check: all ok (10/10). Outlier: R0v9-G1 (0.527, median 0.6035). Its C2 0.200 rests on "keeps running" at the ceiling, which is present at `0ceb910` (`pricing-copy.ts` L123, `FleetCalculator.tsx` L243, `public/llm.txt` L59). The reasons do not break the rubric, so the report stands.
Mean per criterion: C1 0.695 · C2 0.610 · C3 0.850 · C4 0.360 · C5 0.765 · C6 0.820 · C7 0.902 · C8 0.885 · C9 0.912 · C10 0.670 · C11 0.405 · C12 0.225
First-gap counts: C11 10/10
Top gaps: C11 (0.119), C12 (0.078), C4 (0.064), C2 (0.055), C5 (0.024), C1 (0.021)
Verified findings (all fixed at the branch head, after the pinned baseline): "keeps running" at the ceiling (fixed `688de18`); "The budget field sends no alert" in F-2 and `public/llm.txt` (fixed `1cf31f5`); no stated one path and competing primary actions on /pricing (fixed `1cf31f5`, `36ac0e5`); /pricing/compare and the factory section end without a next step (fixed `d79b6bd`, `36ac0e5`); no review expectation (fixed `36ac0e5`, review time open as operator decision 10); factory positioning missing (fixed in the FACTORY-* stories); later operator decisions missing from the PR body (decisions 5-10). Not fixed: "4 GB" and "2 GB to 64 GB" literals in `ConsoleFactorySection.tsx` (minor C6).
Rejected findings: none.
Decision: continue (round 1 under v9 on the branch head).

## Round 1 (rubric v9)

Artifact: website `451b72bd5856fc9f390303c0fdc1b73e5d9a34be` (PR #153 head). Rubric: v9 at `6824700ea74cd65e60a2fbb07884118b0db58380`.
Edits since the previous round: LAUNCH-COPY `a4d5a82`, CONVERT-R1 `d79b6bd` + `1cf31f5`, FRICTION `36ac0e5` + `9f55675`, factory positioning stories, hand run r4 `5f7f9f2`, PR body `5365068`, `57f2bf6`, `451b72b`.

| Grader | Batch | Total |
| --- | --- | ---: |
| R1v9-G1 | 1 | 0.839 |
| R1v9-G2 | 1 | 0.848 |
| R1v9-G3 | 1 | 0.844 |
| R1v9-G4 | 1 | 0.859 |
| R1v9-G5 | 1 | 0.863 |
| R1v9-G6 | 2 | 0.850 |
| R1v9-G7 | 2 | 0.864 |
| R1v9-G8 | 2 | 0.886 |
| R1v9-G9 | 2 | 0.859 |
| R1v9-G10 | 2 | 0.852 |

n: 10 · mean: 0.856 · min: 0.839 · max: 0.886 · sd: 0.013 · mean_prev: 0.597 · sd_prev: 0.032 · spread: 0.032 · delta: 0.259 · decision: continue

Arithmetic check: all ok (10/10). No outlier (median 0.8555; max distance 0.0305).
Mean per criterion: C1 0.709 · C2 0.873 · C3 0.911 · C4 0.866 · C5 0.915 · C6 0.890 · C7 0.859 · C8 0.790 · C9 0.895 · C10 0.873 · C11 0.849 · C12 0.823
First-gap counts: C11 8/10, C1 1/10, C12 1/10
Top gaps: C11 (0.030), C1 (0.020), C12 (0.018), C2 (0.018), C4 (0.013), C8 (0.008)
Verified findings (for the fix brief): PR body D4 row and "What was built" quote "closed-beta review" and place the footnote under the team example (code: `MEMBER_REVIEW_FOOTNOTE` "a short access review", seat win only); unnamed rewordings (Auto top-up limit term without the admin email, now under Spend alerts; merged compare seat win; home description; team example without footnote); nested-brain claim missing from the PR source table as an operator statement; "add a card" (START_PATH_NOTE) against "add a payment method"; /pricing/compare opens on the table with no outcome line, and its start note and button sit above the rows; nav "Open Console" is a second solid button; "heavy work never starves the brain" is absolute; evidence predates `9f55675` (re-verify on the hand at the final head).
Operator decision raised: the home H1 leads with AGRO open source, not the Console outcome (G1, G2, G3, G5, G7, G10). Waitlist and seat capacity are in the free-tier docs only (G1, G6, G9, G10).
Rejected findings: "$0.05 cold" lines (divergence 6, pre-existing master lines); "short" review has no source (operator statement, decision 7); docs Markdown literals "$10" and "12 free hours" (docs-drift check covers them).
Decision: continue (fix round, then round 2 under v9).
