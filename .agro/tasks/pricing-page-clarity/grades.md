# Grades — pricing page clarity redesign

Graders: Claude Sonnet (fresh context each, read-only, identical brief); chosen for cost of a 10-grader council per round. Advisor: the active session.

## Round 0 (rubric v1)

Artifact: `.agro/tasks/pricing-page-clarity/redesign.md@0e6681e4b02c368dfb787e381e9e9718219dca69`. Rubric: v1 at `f6f2e95db95f4b9bedff3b7f5345b16502ff057a`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.890 |
| R0-G2 | 1 | 0.923 |
| R0-G3 | 1 | 0.925 |
| R0-G4 | 1 | 0.893 |
| R0-G5 | 1 | 0.893 |
| R0-G6b | 2 | 0.878 |
| R0-G7 | 2 | 0.888 |
| R0-G8 | 2 | 0.902 |
| R0-G9 | 2 | 0.908 |
| R0-G10b | 2 | 0.902 |

n: 10 · mean: 0.900 · min: 0.878 · max: 0.925 · sd: 0.015

Arithmetic check: R0-G6 rejected (stated 0.887, computed 0.904) -> replaced by R0-G6b (ok). R0-G10 rejected (stated 0.919, computed 0.915) -> replaced by R0-G10b (ok). All others ok. No outlier (median 0.902; all within 0.050).
Mean per criterion: C1 0.972 · C2 0.885 · C3 0.840 · C4 0.925 · C5 0.887 · C6 0.898 · C7 0.913 · C8 0.921 · C9 0.871 · C10 0.937
First-gap counts: C3 9/10, C2 1/10
Top gaps: C3 (0.022), C5 (0.016), C6 (0.012), C2 (0.012), C4 (0.011), C7 (0.009)
Verified findings:
- V1 Bare file names in citations: `faqs.ts` (is `src/data/faqs.ts`), `FleetCalculator.tsx`, `fleet-estimate.ts`, `fleet-estimate.test.ts` (are `src/components/pricing/`) — redesign.md §3, §7, §8.
- V2 `rates.v1.json:Ln` citations name no path or package version and cannot be checked at 54a8df5 — redesign.md L3, §7.
- V3 Billing budget "Proposed: 90" has no itemized tally and no rule for the h2 and the `ol` step numbers; the copy counts 93 with h2 and the three numerals, 90 when the numerals are list markers — redesign.md §5.
- V4 Objections and the order of Q1–Q6 are asserted without a repository source; the FAQ questions in `src/data/faqs.ts` are the repository's record of the visitor questions and are not used — redesign.md §2.
- V5 Mobile fold is an estimate; no render measurement is possible on the brain (no build on this host), and the spec does not say where S3 is measured — redesign.md §4, §11.
- V6 S8 "10 questions" has no source line (pricingFaqs: 9 entries at `src/data/faqs.ts:L118-158` plus the conditional ceiling entry at L111) — redesign.md §11.
- V7 "$56" and "3 free days" appear as literals in the proposed copy with no statement that they render from `monthlyRunningCapUsd` and `FREE_PAUSED_DAYS` at runtime — redesign.md §5.
Rejected findings:
- Hero total is 53 or 55, not 54 (R0-G6b, R0-G7, R0-G10b): recount gives eyebrow 3, H1 7, subline 15, stats 7+6+5=18, CTAs 6, sr-only "(opens in a new tab)" 5 = 54.
- Current subline is ~52 words, not 54 (R0-G1): `54a8df5:src/app/pricing/page.tsx:L297-301` counts 54.
- `faqs.ts:L123` does not support "Dedicated VM" (R0-G1): L123 contains "dedicated VM and meters on its own".
- FAQ has 17 questions, not 10 (R0-G10, rejected report): 17 counts `faqs` + `pricingFaqs`; the pricing FAQPage uses `pricingFaqs`, 10 entries with the ceiling.
Decision: continue

## Discarded dispatch — round 1 (rubric v1)

Change: grader brief amended to compute the total with a command (arithmetic only; rubric, anchors, weights and scale unchanged). Reason: 7 of the 10 round 1 reports failed `reports.mjs` on the stated total (R1-G1, G5, G6, G7, G8, G9, G10, diffs 0.003–0.009); replacements under the same brief were likely to fail and force BLOCKED.
Graders stopped: none running. Reports received before the stop: 10 (3 ok, 7 rejected), kept under `reports/r1-discarded/`.
Action: dispatched round 1 again under rubric v1 with the amended brief. No discarded score enters a statistic.
