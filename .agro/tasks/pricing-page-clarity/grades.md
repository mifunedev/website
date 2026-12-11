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

## Round 1 (rubric v1)

Artifact: `.agro/tasks/pricing-page-clarity/redesign.md@ad1562c7690b15e12ae1629d6b0ba804df296a76`. Rubric: v1 at `f6f2e95db95f4b9bedff3b7f5345b16502ff057a`.
Edits since the previous round: fix round 1 (GRADE-R1): V1–V7 — full citation paths, rates traced via `src/config/cloud-pricing.ts` (pkg lines secondary), itemized billing tally (88), FAQ-sourced objections with inference labels, S3 measured on the hand, S8 source, runtime derivation of $56 and 3 free days.
Grader brief: v2 (adds the command for the weighted total). Models: G1, G2, G5 Sonnet; G6–G10, G3b, G4b the session default model (Sonnet replacements kept failing the arithmetic check).

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.927 |
| R1-G2 | 1 | 0.929 |
| R1-G3b | 1 | 0.933 |
| R1-G4b | 1 | 0.904 |
| R1-G5 | 1 | 0.918 |
| R1-G6 | 2 | 0.924 |
| R1-G7 | 2 | 0.907 |
| R1-G8 | 2 | 0.921 |
| R1-G9 | 2 | 0.917 |
| R1-G10 | 2 | 0.915 |

n: 10 · mean: 0.920 · min: 0.904 · max: 0.933 · sd: 0.009 · mean_prev: 0.900 · sd_prev: 0.015 · spread: 0.015 · delta: 0.020 · decision: continue

Arithmetic check: R1-G3 (stated 0.944, computed 0.947) and R1-G4 (stated 0.923, computed 0.913) rejected -> R1-G3b, R1-G4b ok. All others ok. No outlier (median 0.920).
Mean per criterion: C1 0.973 · C2 0.948 · C3 0.881 · C4 0.911 · C5 0.933 · C6 0.920 · C7 0.918 · C8 0.933 · C9 0.874 · C10 0.919
First-gap counts: C3 7/10, C4 3/10 (G6, G7, G10)
Top gaps: C3 (0.017), C4 (0.012), C7 (0.008), C6 (0.010), C5 (0.009), C10 (0.006), C9 (0.006)
Verified findings:
- W1 §9 misses `src/config/pricing-copy.test.ts:L127` (`walletBillingFact(true).title`), which breaks when `walletBillingFact` is deleted — redesign.md §9.
- W2 D7 says no source states the destroy outcome; `scripts/generate-llm-txt.mjs:L100` states "Destroying a node deletes it" and the paused charge runs "until the node is resumed or destroyed" — redesign.md D7, §5.
- W3 Proposed copy drops qualifiers without a decision: "12 hours" loses "one-time" (`pricingHeroSummary`, `src/config/pricing-copy.ts`), "$35.19/mo … always on" hides its 730 h basis, "Admins emailed" narrows the source's recipients (worker verifies wording at source) — redesign.md §4, §5, §7.
- W4 Copy choices made without a decision row: CTA 2 "Estimate your month", removing "reviewed access" and "one-time" from the hero stat, "no model credential" -> "no token markup" — redesign.md §4, §12.
- W5 Q1's objection cites `src/data/faqs.ts:L74`, which is in the home `faqs` list, not `pricingFaqs`; Q4 maps to the hero subline, which carries no ceiling or limit content — redesign.md §2.
- W6 No layout for an intermediate (md, 768 px) breakpoint — redesign.md §4.
- W7 Fact destinations and reasons repeat across the §4 cut table, the §5 card table, §7 and §8 — redesign.md §4, §5, §7, §8.
- W8 Non-goal "no change to plan or PAYG cards" conflicts with D3's optional PAYG limit line edit (`src/app/pricing/page.tsx:L234`) — redesign.md §1, D3.
Rejected findings:
- Hero 52/53, step 3 note 16, Ceiling 12, Low balance 15 (several graders): recount gives stats 7+6+5=18, sr-only 5, step 3 note 15, Ceiling 13, Low balance 16; totals 54 and 88 stand.
- `faqs.ts:L129` off by one (R1-G3, rejected report): the spec cites the range L127-129 in §8; content matches.
- Mobile fold unmeasured: not fixable on the brain (no build); the spec already defers S3 to a render on agro-sbx-dev-001.
Decision: continue

## Round 2 (rubric v1)

Artifact: `.agro/tasks/pricing-page-clarity/redesign.md@ce2c18765bc9796aec674118c9ca75ae045d6f3d`. Rubric: v1 at `f6f2e95db95f4b9bedff3b7f5345b16502ff057a`.
Edits since the previous round: fix round 2 (GRADE-R2): W1–W8 — test L127 in §9, destroy outcome cited (llm.txt L100), qualifiers restored ("12 one-time hours", "730 hours", "Admins and billing managers"), D10–D12, Q1 labeled home-FAQ, Q4 remapped to Ceiling row, 768 px layout, §8 as the single destination table, D3 option dropped.
Grader brief: v2. Models: all ten the session default model.

| Grader | Batch | Total |
| --- | --- | ---: |
| R2-G1 | 1 | 0.917 |
| R2-G2 | 1 | 0.937 |
| R2-G3 | 1 | 0.918 |
| R2-G4 | 1 | 0.923 |
| R2-G5 | 1 | 0.944 |
| R2-G6 | 2 | 0.930 |
| R2-G7 | 2 | 0.933 |
| R2-G8 | 2 | 0.937 |
| R2-G9 | 2 | 0.926 |
| R2-G10 | 2 | 0.922 |

n: 10 · mean: 0.929 · min: 0.917 · max: 0.944 · sd: 0.009 · mean_prev: 0.920 · sd_prev: 0.009 · spread: 0.009 · delta: 0.009 · decision: stop

Arithmetic check: all ten ok (diff 0.000). No outlier (median 0.928).
Mean per criterion: C1 0.988 · C2 0.943 · C3 0.890 · C4 0.936 · C5 0.939 · C6 0.933 · C7 0.916 · C8 0.954 · C9 0.883 · C10 0.916
First-gap counts: C3 9/10, C10 1/10
Top gaps: C3 (0.015), C10 (0.006), C4 (0.009), C5 (0.009), C7 (0.008), C6 (0.008), C9 (0.006)
Verified findings (correctness defects, fixed under the correctness channel):
- X1 Meter step 3 "3 free days … then $0.14/GB-month" reads as universal; paused Free Beta nodes stay $0 for up to `FREE_TIER_PAUSED_RETENTION_DAYS` (7) days — `src/data/faqs.ts:L133`, `L147`.
- X2 Ceiling row "8 GB: running charges stop at $56" omits that the cap applies to persistent nodes only; "Disposable nodes and other sizes have no ceiling" — `src/config/pricing-copy.ts:L105`.
Verified findings (completeness, not fixed after convergence): no D entry for dropping the dedicated-VM card, the continuous-use estimate card ($55.04), the included 20/25 GB disk figures and the wallet spend order (R2-G5, R2-G9); `pt-32`→`pt-24` without a D entry; meter/limit rows map to Q only through the card table.
Rejected findings:
- C3 "no visitor-behavior evidence" (9/10 first gap): the repository holds no analytics or interview source; the spec labels the order as inference. Needs operator data, not an edit.
- C4 390x844 fold unmeasured: needs a render on agro-sbx-dev-001 (S3), not possible on the brain.
- `pkg:Ln` citations to an uncommitted dist file: the spec labels them secondary; primary citations are at 54a8df5.
- "$35.19/mo drops 'about'" (R2-G10): the stat now states "730 hours" as its basis (W3); not a false claim.
Decision: stop: STOP-CONVERGED (correctness fix X1, X2 next; the cap allows round 3 to grade it).

## Round 3 (rubric v1)

Artifact: `.agro/tasks/pricing-page-clarity/redesign.md@9a33f1ae1a7cdd6b708ac47e03e56d57ea82a924`. Rubric: v1 at `f6f2e95db95f4b9bedff3b7f5345b16502ff057a`.
Edits since the previous round: correctness fix GRADE-X1 — X1 step 3 "3 free days (Free Beta: 7)", "Per paid node"; X2 Ceiling "Persistent 8 GB"; billing kept at 90 by trims ("60s", "24h", "steps to", link "Rules and worked examples").
Grader brief: v2. Models: all ten the session default model.

| Grader | Batch | Total |
| --- | --- | ---: |
| R3-G1 | 1 | 0.917 |
| R3-G2 | 1 | 0.901 |
| R3-G3 | 1 | 0.926 |
| R3-G4 | 1 | 0.935 |
| R3-G5 | 1 | 0.934 |
| R3-G6 | 2 | 0.908 |
| R3-G7 | 2 | 0.928 |
| R3-G8 | 2 | 0.952 |
| R3-G9 | 2 | 0.930 |
| R3-G10 | 2 | 0.933 |

n: 10 · mean: 0.926 · min: 0.901 · max: 0.952 · sd: 0.015 · mean_prev: 0.929 · sd_prev: 0.009 · spread: 0.015 · delta: -0.003 · decision: stop

Arithmetic check: all ten ok. No outlier (median 0.929; R3-G2 0.901 and R3-G8 0.952 within 0.050).
Mean per criterion: C1 0.983 · C2 0.947 · C3 0.891 · C4 0.941 · C5 0.934 · C6 0.930 · C7 0.909 · C8 0.950 · C9 0.885 · C10 0.896
First-gap counts: C3 7/10, C10 2/10, C4 1/10
Top gaps: C3 (0.015), C10 (0.007), C6 (0.008), C4 (0.008), C5 (0.009), C7 (0.009)
Verified findings (correctness, for the post-final edit; cap reached):
- Y1 Step 3 "3 free days (Free Beta: 7)" sets the paid per-UTC-month allowance beside Free Beta's up-to-7-days-after-each-pause retention as one quantity (R3-G1, G2, G6, G7) — redesign.md §5; `src/data/faqs.ts:L133`, `L147`.
- Y2 The plans-on step 3 variant ("7 free days on plans, 3 on Pay-As-You-Go (Free Beta: 7)", redesign.md L96) adds 5 words and breaks the ≤ 90 budget without saying so (R3-G2, G3).
Verified findings (completeness, not fixed): no D entry for cutting the dedicated-VM card, the continuous-use estimate card, snapshots and the wallet spend order; Q6 cites home FAQ L84 without the "home only" label.
Rejected findings: C3 visitor-behavior evidence (needs operator data); C4 fold measurement (needs a render on agro-sbx-dev-001); `pkg:Ln` secondary citations (labeled secondary).
Decision: stop: STOP-CONVERGED (delta -0.003 ≤ spread 0.015). Rounds cap 3 reached; Y1, Y2 go to one ungraded post-final correctness edit.

## Post-final edit (ungraded)

Revision: c2eeb96. Defect: Y1, step 3 "3 free days (Free Beta: 7)" set the paid per-UTC-month allowance (`src/config/cloud-pricing.ts:L61-62`) beside the Free Beta per-pause retention (`L70`; `src/data/faqs.ts:L133`, `L147`) as one quantity. Y2, the plans-on step 3 variant made billing 95 words, over the 90 budget. Fix: step 3 shows only the paid allowance ("3 free days"; plans on "7 free days (Pay-As-You-Go: 3)"). The Free Beta card keeps the retention (`src/config/pricing-copy.ts:L219`). Billing is 87 words with plans off and 89 with plans on.
Reason for no graded round: the rounds cap of 3 under rubric v1 is reached.
