# Grades: theme-script-test plan

Artifact: `.agro/tasks/theme-script-test/prd.md`. Council: 3 graders × 1 batch.

## Round 0 (rubric v1)

Artifact: `prd.md@c3c91736f4b6772d4141027a480a23022f1b09c2`. Rubric: v1 at `6c8907ddd5e2cdb98f4767b7408d8afc532e73c5`.
Personas: none
Edits since the previous round: none (baseline)
Graders so far: 3

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.961 |
| R0-G2 | 1 | 0.950 |
| R0-G3 | 1 | 0.952 |

n: 3 · mean: 0.954 · min: 0.950 · max: 0.961 · sd: 0.006

Arithmetic check: all ok
Mean per criterion: C1 0.977 · C2 0.957 · C3 0.968 · C4 0.957 · C5 0.977 · C6 0.963 · C7 0.910 · C8 0.817 · C9 0.960
First-gap counts: C8 2/3, C3 1/3
Top gaps: C8 (0.009), C4 (0.006), C2 (0.007), C7 (0.006), C3 (0.006)
Verified findings:
- The Test Plan does not name the completion check. The probe does not name its five entries.
- The agreement rows do not state that no key is stored.
- The stub description omits that `getItem` returns `null` for an absent key. Source: `src/lib/time-of-day-theme.ts:41`, `:43`.
- "Applied theme" has no definition.
- The criterion "holds each scenario and each row" needs judgment.
- B3 writes `theme-choice`, and the removed code wrote `theme` and `theme-auto`. B3 restores the class of defect, not the exact write.
- The one-path wiring and the no-source-change rule repeat in several sections.
Rejected findings: "the plan adds a committed `red-runs.md`": D6 needs a record, and D8 excludes `.agro/tasks`.
Rubric judgment: no new version. Each finding maps to an existing criterion.
Decision: continue

Fix brief, round 1: rubric v1. Targets: C8, C2, C4, C7, C3.
Verified findings: the list above. The pattern result was observed on Node 24.22.2 with `src/lib/hero-terminal/palette.test.ts`.
Owned write path: `.agro/tasks/theme-script-test/prd.md`.
Growth allowed: the completion check in the Test Plan, and the five probe entries.
Result: eight of eight edits done, none skipped. The worker added the title `recorder probe`. The advisor returned the fix one time for two repairs: a false claim about absent browser globals, and nested criteria that the `prd.json` conversion drops.
Words: 1597 → 1769. ste-check exit: 0. The growth covers the named gaps and the definitions that the brief required.

## Round 1 (rubric v1)

Artifact: `prd.md@743d02ab956d8549a629dfdcbc76f292a9f72055`. Rubric: v1 at `6c8907ddd5e2cdb98f4767b7408d8afc532e73c5`.
Personas: none
Edits since the previous round: fix brief of round 1, and two repairs
Graders so far: 6

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.917 |
| R1-G2 | 1 | 0.943 |
| R1-G3 | 1 | 0.960 |

n: 3 · mean: 0.940 · min: 0.917 · max: 0.960 · sd: 0.022 · mean_prev: 0.954 · sd_prev: 0.006 · spread: 0.022 · delta: -0.014 · decision: stop

Arithmetic check: all ok. No outlier: each total is within 0.050 of the median.
Mean per criterion: C1 0.983 · C2 0.863 · C3 0.973 · C4 0.943 · C5 0.973 · C6 0.950 · C7 0.923 · C8 0.837 · C9 0.963
First-gap counts: C2 3/3
Verified findings:
- Defect: no scenario stores `theme-choice=light` against OS dark. A loss of the `c==='light'` test at `src/lib/time-of-day-theme.ts:47` passes each group.
- Defect: `git grep` ignores an untracked file, so the "no copy" check can pass with no meaning.
- The exit-code claim for `--test-name-pattern` has no checkable source. The acceptance rule does not need the claim.
- The plan does not give the literal position of the new path in `package.json`.
Rejected findings: "the attribute column gives no literal": B1 isolates one group only because the attribute group compares with the applied theme.
Rubric judgment: no new version. Two of three graders found the missing scenario under C4 of v1.
Decision: stop: STOP-CONVERGED — delta is not more than spread. The correctness channel fixes the verified defects, and one more round records the scores.

Fix brief, round 2 (correctness channel): rubric v1. Targets: C4, C2, C7, C6.
Verified findings: the list above.
Owned write path: `.agro/tasks/theme-script-test/prd.md`.
Growth allowed: scenario S10, and the literal `package.json` position.
Result: five of five items done, none skipped. The worker ran the script string without the `c==='light'` test: S6 stays light, and S10 becomes dark.
Words: 1769 → 1804. ste-check exit: 0.

## Round 2 (rubric v1, recorded after the stop)

Artifact: `prd.md@de855dbbc40ca9f41fae1c3cc3358e55f8f06106`. Rubric: v1 at `6c8907ddd5e2cdb98f4767b7408d8afc532e73c5`.
Personas: none
Edits since the previous round: the correctness brief of round 2
Graders so far: 9

| Grader | Batch | Total |
| --- | --- | ---: |
| R2-G1 | 1 | 0.961 |
| R2-G2 | 1 | 0.961 |
| R2-G3 | 1 | 0.964 |

n: 3 · mean: 0.962 · min: 0.961 · max: 0.964 · sd: 0.002 · mean_prev: 0.940 · sd_prev: 0.022 · spread: 0.022 · delta: 0.022 · decision: stop

Arithmetic check: all ok
Mean per criterion: C1 0.982 · C2 0.950 · C3 0.970 · C4 0.970 · C5 0.980 · C6 0.983 · C7 0.943 · C8 0.840 · C9 0.960
First-gap counts: C8 1/3, C2 1/3, C3 1/3
Verified findings: no defect. The remaining gaps are repetition, the citation form of commit `8bfe415`, and a storage definition by scenario ID.
Rejected findings: none
Decision: stop: STOP-CONVERGED — the round records scores only, as the correctness channel requires
