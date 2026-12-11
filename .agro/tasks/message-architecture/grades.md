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

## Round 1 (rubric v1)

Artifact: `.agro/tasks/message-architecture/message-spec.md`@ed257173b7b8c8c8eceedbb2e6ccf842c92611fb. Rubric: v1 at `888868db32ccf61c0785df762cf448684b880ecf`.
Edits since the previous round: GRADE-R1 (ed25717): V1-V12 fixed (V12 partly false), C7 proof links and D8 docs section, C8 descriptions, queries and FAQ F-3, C4 free-start line, status labels on claim rows.

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.912 |
| R1-G2 | 1 | 0.933 |
| R1-G3 | 1 | 0.923 |
| R1-G4 | 1 | 0.919 |
| R1-G5 | 1 | 0.911 |
| R1-G6 | 2 | 0.925 |
| R1-G7 | 2 | 0.923 |
| R1-G8 | 2 | 0.930 |
| R1-G9 | 2 | 0.923 |
| R1-G10 | 2 | 0.921 |

```text
n: 10
mean: 0.922
min: 0.911
max: 0.933
sd: 0.007
mean_prev: 0.907
sd_prev: 0.013
spread: 0.013
delta: 0.015
decision: continue
```

Arithmetic check: all ok (reports.mjs, all diffs 0.000). No outlier (median 0.923; all totals within 0.050).
Mean per criterion: C1 0.978 · C2 0.893 · C3 0.930 · C4 0.950 · C5 0.926 · C6 0.939 · C7 0.884 · C8 0.902 · C9 0.943 · C10 0.882 · C11 0.928
First-gap counts: C2 6/10, C7 4/10
Top gaps: C2 (0.13 × 0.107 = 0.014), C7 (0.11 × 0.116 = 0.013), C5 (0.12 × 0.074 = 0.009), C3 (0.12 × 0.070 = 0.008), C8 (0.08 × 0.098 = 0.008), C6 (0.12 × 0.061 = 0.007)
Verified findings:
- W1 §6 "up to 2 free nodes" cites `AC free-tier.ts:L6`, `AC docs/cost.md:L763-769`, `AC docs/access-control.md:L74-75`; none states 2 nodes. `AC README.md:L17` does.
- W2 A8 "the node keeps running" has no agro-console support in `AC rates.v1.json:L27-35` or `AC monthly-cap.ts:L12-14`; the site states it at `src/config/pricing-copy.test.ts:L42` and `src/components/pricing/FleetCalculator.tsx:L243`.
- W3 A7 "3 free paused days per paid node" omits the plan rule (7 days, `AC docs/cost.md:L1172-1175`); the site hides plans on purpose (`src/config/monthly-plans-guard.test.ts:L31`), so the claim must say PAYG.
- W4 §5 step 5 "A persistent hand stays on" does not say auto-pause must be off for it; `AC docs/use-cases/brain-and-hands.md:L70-72` says do not pause a persistent hand.
- W5 Q6 "Your repos and workspace move" overstates; uncommitted changes, secrets and service data stay with the node (`AC docs/principles.md:L69-70`).
- W6 A5 "an SSH API token wakes" — the source requires an API token with the `operator` role (`AC docs/architecture.md:L2520`).
- W7 Short paths `AC free-tier.ts` and `AC rates.v1.json` are not defined in the evidence key (R1-G8; worker verifies).
- W8 The proposed `llm.txt` lines hardcode figures; `scripts/generate-llm-txt.mjs:L5-25`, `L101-105` builds every figure from `src/config` constants, so hardcoded lines lose drift protection (R1-G10).
Rejected findings:
- $8.36 example rests on the warm price vs cold-by-default (R1-G3) — already an open decision (D6, L3), not a new defect.
Decision: continue (fix round GRADE-R2)

## Round 2 (rubric v1)

Artifact: `.agro/tasks/message-architecture/message-spec.md`@cb987348682d6c7bb0aed527ee310c60efb63cd4. Rubric: v1 at `888868db32ccf61c0785df762cf448684b880ecf`.
Edits since the previous round: GRADE-R2 (cb98734): W1-W7 fixed; W8 fixed with three new named constants (premise partly false: no constant existed). New L8, L9. Q-table file:line proofs, flow F-refs, D8 exact copy, anchors cited, title-keep reasons, plain D cells; §6 team table to prose.

| Grader | Batch | Total |
| --- | --- | ---: |
| R2-G1 | 1 | 0.925 |
| R2-G2 | 1 | 0.940 |
| R2-G3 | 1 | 0.943 |
| R2-G4 | 1 | 0.936 |
| R2-G5 | 1 | 0.932 |
| R2-G6 | 2 | 0.913 |
| R2-G7 | 2 | 0.939 |
| R2-G8 | 2 | 0.930 |
| R2-G9 | 2 | 0.933 |
| R2-G10 | 2 | 0.925 |

```text
n: 10
mean: 0.932
min: 0.913
max: 0.943
sd: 0.009
mean_prev: 0.922
sd_prev: 0.007
spread: 0.009
delta: 0.010
decision: continue
```

Arithmetic check: all ok (reports.mjs). No outlier (median 0.932; all totals within 0.050).
Mean per criterion: C1 0.988 · C2 0.910 · C3 0.941 · C4 0.936 · C5 0.940 · C6 0.947 · C7 0.901 · C8 0.932 · C9 0.944 · C10 0.863 · C11 0.946
First-gap counts: C2 6/10, C7 4/10
Top gaps: C2 (0.13 × 0.090 = 0.012), C7 (0.11 × 0.099 = 0.011), C4 (0.12 × 0.064 = 0.008), C3 (0.12 × 0.059 = 0.007), C5 (0.12 × 0.060 = 0.007), C6 (0.12 × 0.053 = 0.006), C10 (0.04 × 0.137 = 0.005)
Verified findings:
- X1 §0 live check "Wake on request 0 everywhere" is false for docs: `content/docs/console/nodes.md:L303` shows a "Wake on request" row (R2-G2, R2-G8).
- X2 §7.1 home section copy carries "Mifune runs its own development on this setup." while D11 recommends omitting the dogfood line (R2-G4, R2-G10).
- X3 Visitor order puts Q1 and Q4 on the "home hero", which gets no edit; Q4 sits on the Console card and Q1's existing home is `src/sections/AgentPickerSection.tsx:L197-204` (R2-G7).
- X4 The D8 docs section copy (§7.5) has no word budget (R2-G1, R2-G2, R2-G7, R2-G9).
- X5 A12 NOT SHIPPED cites only "A11", no source of its own (R2-G1).
- X6 `AC CHANGELOG.md:L83` qualifies auto-pause for nodes on an older node agent; the copy does not (R2-G8; worker verifies).
Rejected findings:
- `AC README.md:L24-31` ends past the table (R2-G8) — the table runs L23-L30 at 51b0738; the range holds it.
- Q4 cites `AC README.md:L17`, which "states monthly hours" (R2-G10) — L17 is cited for no card and 2 nodes; the monthly wording is at L18-19 and is already L2.
Decision: continue (fix round GRADE-R3, the last under the --rounds cap of 3)

## Round 3 (rubric v1)

Artifact: `.agro/tasks/message-architecture/message-spec.md`@92e0904255062904897d166d5968e6e7d77c40cb. Rubric: v1 at `888868db32ccf61c0785df762cf448684b880ecf`.
Edits since the previous round: GRADE-R3 (92e0904): X1-X6 fixed; per-surface repeat reasons, A13 free-hours row, hosted-agent contrast Mifune-side only, repeats cut to ID references.

| Grader | Batch | Total |
| --- | --- | ---: |
| R3-G1 | 1 | 0.918 |
| R3-G2 | 1 | 0.929 |
| R3-G3 | 1 | 0.916 |
| R3-G4 | 1 | 0.922 |
| R3-G5 | 1 | 0.936 |
| R3-G6 | 2 | 0.934 |
| R3-G7 | 2 | 0.926 |
| R3-G8 | 2 | 0.932 |
| R3-G9 | 2 | 0.928 |
| R3-G10 | 2 | 0.936 |

```text
n: 10
mean: 0.928
min: 0.916
max: 0.936
sd: 0.007
mean_prev: 0.932
sd_prev: 0.009
spread: 0.009
delta: -0.004
decision: stop
```

Arithmetic check: all ok (reports.mjs). No outlier (median 0.929; all totals within 0.050).
Mean per criterion: C1 0.968 · C2 0.909 · C3 0.936 · C4 0.953 · C5 0.929 · C6 0.930 · C7 0.909 · C8 0.910 · C9 0.947 · C10 0.854 · C11 0.949
First-gap counts: C2 7/10, C7 3/10
Top gaps: C2 (0.13 × 0.091 = 0.012), C7 (0.11 × 0.091 = 0.010), C5 (0.12 × 0.071 = 0.009), C6 (0.12 × 0.070 = 0.008), C3 (0.12 × 0.064 = 0.008), C8 (0.08 × 0.090 = 0.007), C10 (0.04 × 0.146 = 0.006)
Verified findings (defects, for the correctness channel):
- Z1 §6 result "+$20 on boat" and §7.3 copy "boat seat fees alone cost $60" omit that each boat seat includes 555 h (`v1.json:L139-141`, `L147`); the per-member comparison is not like-for-like (R3-G1, R3-G2, R3-G4, R3-G10).
- Z2 §7.3 carries the seat line and the team example without the D4 closed-beta footnote; each member needs approval (`AC docs/access-control.md:L74-75`, L5) (R3-G2, R3-G5).
- Z3 F8 lists "Apps" as a flag; `AC config.yaml:L7-14` has `appAliases`, `publicApps`, `customDomains`, `appPromotion`, `multiApps`, no "apps" flag (R3-G1, R3-G10).
- Z4 Q7 and D11 label dogfooding "operator statement" only; `AC docs/principles.md:L144-145` states that the operator runs brains, hands and CI runners on the Console (R3-G4, R3-G6, R3-G10).
Rejected findings:
- A8 "keeps running" has no agro-console proof (several) — already disclosed as L9; not a new defect.
- Home section is 68 words, not 69 (R3-G9) — count method (link arrows); within budget either way.
Decision: stop: STOP-CONVERGED. Final mean 0.928 under rubric v1 after 3 improvement rounds. Correctness channel: Z1-Z4 fixed as an ungraded post-final edit (the --rounds cap of 3 allows no further graded round).

## Post-final edit (ungraded)

Revision: cfaa80f. Defect: Z1 boat seat comparison omitted 555 h per seat (`v1.json:L139-141`, `L147`); Z2 `/pricing/compare` seat line and team example lacked the D4 closed-beta footnote (`AC docs/access-control.md:L74-75`); Z3 F8 named a nonexistent "apps" flag (`AC config.yaml:L7-14`); Z4 Q7 and D11 called documented dogfooding an operator statement (`AC docs/principles.md:L144-145`).
Reason for no graded round: the --rounds cap of 3 is reached; the run stopped with STOP-CONVERGED in Round 3.
