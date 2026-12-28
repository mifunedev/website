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
