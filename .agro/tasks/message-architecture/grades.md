# Grades — message architecture spec

## Round 0 (rubric v1)

Artifact: `.agro/tasks/message-architecture/message-spec.md`@e1b9db2d538199218722e4f5a932c6942f2fa338. Rubric: v1 at `888868db32ccf61c0785df762cf448684b880ecf`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.897 |
| R0-G2 | 1 | 0.899 |
| R0-G3 | 1 | 0.905 |
| R0-G4 | 1 | 0.928 |
| R0-G5 | 1 | 0.902 |
| R0-G6 | 2 | 0.882 |
| R0-G7 | 2 | 0.905 |
| R0-G8 | 2 | 0.909 |
| R0-G9 | 2 | 0.915 |
| R0-G10 | 2 | 0.923 |

```text
n: 10
mean: 0.907
min: 0.882
max: 0.928
sd: 0.013
```

Arithmetic check: all ok (reports.mjs; G1 diff 0.001). No outlier (median 0.905; all totals within 0.050).
Mean per criterion: C1 0.980 · C2 0.858 · C3 0.928 · C4 0.924 · C5 0.908 · C6 0.919 · C7 0.870 · C8 0.883 · C9 0.948 · C10 0.890 · C11 0.921
First-gap counts: C2 5/10 (incl. C2/C5), C7 3/10, C6 1/10, C5 1/10
Top gaps: C2 (0.13 × 0.142 = 0.018), C7 (0.11 × 0.130 = 0.014), C6 (0.12 × 0.081 = 0.010), C5 (0.12 × 0.092 = 0.011), C8 (0.08 × 0.117 = 0.009)
Verified findings:
- V1 §5 flow step 5 "Idle hands pause" and the home copy imply hands auto-pause. Disposable hands are skipped (`AC docs/architecture.md:L2071`); persistent hands should not be paused (`AC docs/use-cases/brain-and-hands.md:L70`).
- V2 Wake-on-request copy omits that a node in the cold tier cannot wake (`AC docs/architecture.md:L2530`, `409 NODE_WAKE_COLD`).
- V3 Free tier is personal-context only; a team org gets no free node (`AC docs/use-cases/README.md:L57`). Try-before-you-buy for teams is not framed.
- V4 `AC CHANGELOG.md:L83` (free idle 5–60 min, free auto-delete 14 days) conflicts with `AC config.yaml:L89-124` and `AC docs/architecture.md:L2108-2113` (2–60, 7 days); not recorded as a limitation, and A2 cites L83 as its release.
- V5 "No card" (§6) cites lines that do not say it; `AC README.md:L16-17` does.
- V6 `v1.json:L107` ("One person (Personal plan)") only loosely supports "no public seat price".
- V7 Q7 proof `AC docs/principles.md:L37` supports only "documented limits", not "published rates, prepaid credit".
- V8 `AC packages/shared/src/models/billing-budget.ts:L3-5` holds only the min/max bounds; "display only" rests on `billing-budget-field.tsx:L15-16`.
- V9 F4 token scope cites `AC docs/use-cases/brain-and-hands.md:L39-48`, which does not state the scope (CHANGELOG L223 does).
- V10 §7.5 "no site docs page explains brain and hands" vs `content/docs/console/nodes.md:L78`, which introduces the Brain and Hands roles.
- V11 Home card word count: `copy.ts:L231` is 13 words, not 15.
- V12 `AC rates.v1.json:L68-73` cited for paused rate and free paused days; the fields sit at L68-L70 (L72-73 is the plans block).
Rejected findings:
- `public/llm.txt:L32` does not support A4 (R0-G5) — false: the line states that pausing keeps the disk and that running processes and memory do not survive a pause.
Decision: continue (baseline; fix round GRADE-R1)
