# Grades — compare page clarity redesign

Graders: session default model (fresh context each, read-only, identical brief). Advisor: the active session.

## Round 0 (rubric v1)

Artifact: `.agro/tasks/compare-page-clarity/redesign.md@652a7b51e8d3857456ca4192e06bc0b1add8fd3b`. Rubric: v1 at `2d5533713ee98b9b9673c22d2632ae92ead600e9`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.909 |
| R0-G2 | 1 | 0.938 |
| R0-G3 | 1 | 0.911 |
| R0-G4 | 1 | 0.910 |
| R0-G5 | 1 | 0.924 |
| R0-G6 | 2 | 0.912 |
| R0-G7 | 2 | 0.925 |
| R0-G8 | 2 | 0.915 |
| R0-G9 | 2 | 0.914 |
| R0-G10 | 2 | 0.932 |

n: 10 · mean: 0.919 · min: 0.909 · max: 0.938 · sd: 0.010

Arithmetic check: all ok (reports.mjs). No outlier (median 0.915, all within 0.050).
Mean per criterion: C1 0.965 · C2 0.930 · C3 0.924 · C4 0.903 · C5 0.896 · C6 0.911 · C7 0.925 · C8 0.940 · C9 0.853 · C10 0.929 · C11 0.947
First-gap counts: C5 5/10, C4 4/10, C3 1/10
Top gaps: C4 (0.014), C5 (0.012), C3 (0.011), C6 (0.009), C9 (0.007), C2 (0.007), C8 (0.005), C10 (0.005)
Verified findings (at 47e0f03):
- V1 C4: the 390×844 fold arithmetic (redesign L69) uses 44 px chips. Today's chips are `min-h-11 p-4 text-sm` (`CompareTable.tsx:L111`), about 52 px, so the verdict ends near 845 and S3 can fail. The spec sets no chip padding.
- V2 C6: the verdict clause "with each, you operate the workspace software" (L99) is false for Agent 37: "Agent 37 operates the sandbox platform. You build and operate the agent" (`v1.json:L65`).
- V3 C2: Q8 "Only one fit text answers it (`v1.json:L172-175`)" (L30) overstates: Mifune's `betterFit` (`v1.json:L86`) also names self-hosted AGRO.
- V4 C3: the "three groups" audience split cites only a provider name line (`v1.json:L151`).
- V5 C5: §5.3 copy and the `<details>` content are templates over data (`{provider.betterFit}`); the 120-word and 143-word budgets are not counted per item.
- V6 C5: scope line budget 19 (L84) does not match a recount (about 18).
- V7 C4: each cut hero item has only a D-row pointer as its reason, not its own one-line reason.
- V8 C10: column renames ("New cash", "Fixed monthly fee"), the §5.3 heading, the footer-link merge into the path line and the inclusion of estimated rows in k have no D row of their own.
- V9 C6: the "Look elsewhere for" line "Instant sign-up" (L132) implies rivals offer instant sign-up with no source.
- V10 C6: the subline "from published prices" and the verdict k include estimated rows without saying so in the copy.
- V11 C5: the 768 layout for the cost tool, §5.2 and §5.3 is not specified.
- V12 C8: keyboard checks (S11) omit the table source links and the `<details>` elements.
- V13 C11: D13 shortens "Agent 37 Cloud" to "Agent 37"; the OG and Twitter descriptions are only implied.
- V14 C3: no step says how to check the question order after launch (no visitor data exists).
Rejected findings:
- "The fold is an estimate, not a measurement" (C4, 8 graders) — the proposed layout does not exist yet; S3 measures it on the build. V1 fixes the arithmetic itself.
- "The hero has no CTA" (C4) — the rubric C4 anchor accepts the workload selector as the first actionable element.
- "D13 hard-codes provider names" (C6) — meta text is static by design; the names trace to `v1.json` provider `name` fields.
- C9 repetition across §5, §7, §12 — no defect; handled by the growth limit in the fix brief.
- V6 (skipped by the GRADE-R1 worker) — false: the scope line is 16 words (`v1.json:L4`) plus "Sources verified 2026-12-03." (3) = 19, as the spec says.
Decision: continue
