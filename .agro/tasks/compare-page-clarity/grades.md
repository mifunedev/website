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

## Round 1 (rubric v1)

Artifact: `.agro/tasks/compare-page-clarity/redesign.md@07d34ce33f6cbc0b21de45c9ae5af77c2a88f0c6`. Rubric: v1 at `2d5533713ee98b9b9673c22d2632ae92ead600e9`.
Edits since the previous round: GRADE-R1 fixed V1-V5 and V7-V14 (chips 44 px, verdict clause "none is a managed AGRO workspace", estimates disclosed, per-item §5.3 counts, D21-D24, 768 layout, keyboard check, post-launch order check); V6 rejected as false.

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.913 |
| R1-G2 | 1 | 0.929 |
| R1-G3 | 1 | 0.910 |
| R1-G4 | 1 | 0.924 |
| R1-G5 | 1 | 0.931 |
| R1-G6 | 2 | 0.933 |
| R1-G7 | 2 | 0.921 |
| R1-G8 | 2 | 0.936 |
| R1-G9 | 2 | 0.922 |
| R1-G10 | 2 | 0.926 |

n: 10 · mean: 0.925 · min: 0.910 · max: 0.936 · sd: 0.008 · mean_prev: 0.919 · sd_prev: 0.010 · spread: 0.010 · delta: 0.006 · decision: stop

Arithmetic check: all ok (reports.mjs; R1-G8 stated 0.936, computed 0.937, within 0.002). No outlier (median 0.925, all within 0.050).
Mean per criterion: C1 0.969 · C2 0.935 · C3 0.922 · C4 0.922 · C5 0.911 · C6 0.918 · C7 0.911 · C8 0.958 · C9 0.841 · C10 0.932 · C11 0.947
First-gap counts: C3 3/10, C4 3/10, C5 3/10, C6 1/10, C9 1/10 (some graders list C3/C4/C5 in different orders)
Top gaps: C3 (0.011), C4 (0.011), C5 (0.011), C6 (0.008), C9 (0.008), C7 (0.007), C2 (0.007)
Verified findings (at 47e0f03), correctness channel:
- W1 C2: `package.json:L13-18` (redesign L219) is cited for "run S14 on a hand, not this host"; the lines list npm scripts only. False citation.
- W2 C6: the hero subline "from published prices" (L56) contradicts the verdict, which counts estimated rows (`competitors.ts:L182-186`, "est." cells). False claim in proposed copy.
- W3 C5: the cost-table mock shows the Mifune row and then "metered $13.14" (L104-107), a boat value; the example reads as Mifune's metered value. Contradiction in the mock.
Verified findings, not defects (recorded, no fix): `compareStartPath` adds a helper next to `supportStartPath` (`pricing-copy.ts:L299-305`) without saying why it is not reused; the path-line strings differ, so the build story decides.
Rejected findings:
- "Chip labels total 31 words, not 32" (R1-G1) — false: under the whitespace rule "+" counts; 8 + 5 + 8 + 6 + 5 = 32.
- "The primary CTA falls below the 390 fold" — the C4 anchor accepts the selector as the first actionable element.
- "The fold is an estimate" — the layout does not exist yet; S3 measures it on the build.
- "D13 hard-codes provider names" — static meta text; names trace to `v1.json` `name` fields (rejected in round 0).
Decision: stop: STOP-CONVERGED (delta 0.006 <= spread 0.010). Correctness channel: dispatch GRADE-R2 for W1-W3; the cap (3) allows a graded round 2.

## Round 2 (rubric v1)

Artifact: `.agro/tasks/compare-page-clarity/redesign.md@a992c1bd35bae029f7d72dc336946243c3b8ca6c`. Rubric: v1 at `2d5533713ee98b9b9673c22d2632ae92ead600e9`.
Edits since the previous round: GRADE-R2 correctness fix W1-W3 (S14 citation scoped to scripts and hand rule stated as an operator rule; "from published prices" removed, hero 22 words, page 512; metered example labelled "(boat)").

| Grader | Batch | Total |
| --- | --- | ---: |
| R2-G1 | 1 | 0.924 |
| R2-G2 | 1 | 0.911 |
| R2-G3 | 1 | 0.918 |
| R2-G4 | 1 | 0.922 |
| R2-G5 | 1 | 0.906 |
| R2-G6 | 2 | 0.919 |
| R2-G7 | 2 | 0.927 |
| R2-G8 | 2 | 0.921 |
| R2-G9 | 2 | 0.927 |
| R2-G10 | 2 | 0.931 |

n: 10 · mean: 0.921 · min: 0.906 · max: 0.931 · sd: 0.008 · mean_prev: 0.925 · sd_prev: 0.008 · spread: 0.008 · delta: -0.004 · decision: stop

Arithmetic check: all ok (reports.mjs). No outlier (median 0.921, all within 0.050).
Mean per criterion: C1 0.962 · C2 0.935 · C3 0.918 · C4 0.910 · C5 0.908 · C6 0.920 · C7 0.906 · C8 0.954 · C9 0.842 · C10 0.920 · C11 0.954
First-gap counts: C4 4/10, C3 3/10, C5 1/10, C6 1/10, C9 1/10
Top gaps: C4 (0.013), C3 (0.011), C5 (0.011), C6 (0.008), C9 (0.008), C7 (0.008)
Verified findings (at 47e0f03), correctness channel:
- X1 C6: §5.2 "A dedicated VM for each node, with 25 GB of disk included" (redesign L128) is false for the 2 GB node: n2 has 20 GB SSD (`public/llm.txt:L35`); n4 and n8 have 25 GB (`L36-37`). The §6 row (L162) cites only n4.
Rejected findings:
- "Chip labels total 31 words" (R2-G7) — false: 32 under the whitespace rule (rejected in round 1).
- "The fold is an estimate", "the hero has no CTA" — rejected in rounds 0 and 1; S3 measures the fold on the build.
- Small wording choices without D rows ("Sources reviewed" to "verified", legend text, scope line position) — judgment, no operator-level choice; the build story records them.
Decision: stop: STOP-CONVERGED (delta -0.004 <= spread 0.008). Correctness channel: GRADE-R3 for X1; the cap (3) allows a graded round 3.

## Round 3 (rubric v1)

Artifact: `.agro/tasks/compare-page-clarity/redesign.md@d90c83a3b6654d9f43bc9e165f1f36a5b5f75723`. Rubric: v1 at `2d5533713ee98b9b9673c22d2632ae92ead600e9`.
Edits since the previous round: GRADE-R3 correctness fix X1 (§5.2 "with 20 to 25 GB of disk"; §6 row cites `public/llm.txt:L35-37`).

| Grader | Batch | Total |
| --- | --- | ---: |
| R3-G1 | 1 | 0.917 |
| R3-G2 | 1 | 0.914 |
| R3-G3 | 1 | 0.929 |
| R3-G4 | 1 | 0.942 |
| R3-G5 | 1 | 0.927 |
| R3-G6 | 2 | 0.941 |
| R3-G7 | 2 | 0.919 |
| R3-G8 | 2 | 0.931 |
| R3-G9 | 2 | 0.922 |
| R3-G10 | 2 | 0.915 |

n: 10 · mean: 0.926 · min: 0.914 · max: 0.942 · sd: 0.010 · mean_prev: 0.921 · sd_prev: 0.008 · spread: 0.010 · delta: 0.005 · decision: stop

Arithmetic check: all ok (reports.mjs). No outlier (median 0.925, all within 0.050).
Mean per criterion: C1 0.969 · C2 0.936 · C3 0.923 · C4 0.926 · C5 0.917 · C6 0.914 · C7 0.911 · C8 0.956 · C9 0.857 · C10 0.929 · C11 0.940
First-gap counts: C4 4/10, C5 4/10, C3 2/10
Top gaps: C3 (0.011), C4 (0.010), C5 (0.010), C6 (0.009), C7 (0.007), C9 (0.007)
Verified findings (at 47e0f03), correctness channel:
- Y1 C7: L189 "All stay in `<details>`" contradicts L183 and D16: the Mifune `betterFit` moves to §5.2, not to `<details>` (R3-G3).
- Y2 C5: the §5.2 "Look elsewhere" count of 61 holds only when the helper lists join with "and" ("A and B", "A, B and C"); with comma joins the count is 59. The spec does not state the join (R3-G2, R3-G6, R3-G8).
- Y3 C7: L188 cites `competitors.test.ts:L130-177` for "pin every cell"; the every-cell test is `L125-128` (data `L32-73`); `L130-177` pins the 730 h column (R3-G9).
- Y4 C2: L19 cites `src/app/layout.tsx:L114-116` for "after consent"; the consent gate is `src/lib/analytics-events.ts:L54` (R3-G6).
Rejected findings:
- "competitors.ts:L240-245 supports only 25 GB" (R3-G2, R3-G5) — the §6 row also cites `public/llm.txt:L35-37`, which holds 20 GB; the row is supported.
- "Cost section parts sum to 1,074, not 1,075" (R3-G5) — the parts are per-element live counts and the section count is one split of the section `innerText`; a join between elements can add one token. Not a false claim.
- "20 to 25 GB includes n2, outside the compared workloads"; "no fixed fee is shared by three rivals" (R3-G3, R3-G5, R3-G7) — both statements are true; framing, not a defect.
- "Fold is an estimate", "hero has no CTA" — rejected in rounds 0 to 2; S3 measures the fold on the build.
- "compareStartPath duplicates supportStartPath" (R3-G8, R3-G9) — recorded non-defect for Lessons; the build story decides reuse (`prd.md` Architectural Decisions).
Decision: stop: STOP-CONVERGED (delta 0.005 <= spread 0.010). The cap (3 improvement rounds) is reached. Correctness channel: GRADE-R4 for Y1 to Y4 as an ungraded post-final edit.

## Post-final edit (ungraded)

Revision: `3f19fdd46b4becb0777cedc9ef8477e153a1a9b8`. Defect: Y1 to Y4 of Round 3 — L189 "All stay in `<details>`" against D16 (`v1.json:L86` Mifune `betterFit` moves to §5.2); §5.2 count 61 without a stated join (61 with "A, B and C", 59 with commas); L188 every-cell pin cited `competitors.test.ts:L130-177`, actual `L125-128`; L19 consent cited `src/app/layout.tsx:L114-116`, gate at `src/lib/analytics-events.ts:L54`.
Reason for no graded round: the `--rounds` cap (3 improvement rounds under rubric v1) is reached. Final outcome: STOP-CONVERGED, final mean 0.926 (Round 3).
