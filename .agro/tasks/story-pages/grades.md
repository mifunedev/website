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
