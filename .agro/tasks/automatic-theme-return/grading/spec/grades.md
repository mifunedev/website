# Grades: spec page, automatic theme return

## Round 0 (rubric v1)

Artifact: `.agro/tasks/automatic-theme-return/grading/spec/index.html@d9137708fa0154d4ce8223501e972b924136ac7a`. Rubric: v1 at `1f793d7f6be4386459d67bcadf89e1cd16cb366b`.
Personas: none
Edits since the previous round: none (baseline)
Graders so far: 3

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.921 |
| R0-G2 | 1 | 0.911 |
| R0-G3 | 1 | 0.919 |

n: 3 · mean: 0.917 · min: 0.911 · max: 0.921 · sd: 0.005

Arithmetic check: all ok
Mean per criterion: C1 0.960 · C2 0.950 · C3 0.967 · C4 0.903 · C5 0.963 · C6 0.740 · C7 0.947 · C8 0.953 · C9 0.783
First-gap counts: C6 3/3
Top gaps: C6 (0.026), C4 (0.016), C9 (0.013), C2 (0.007), C1 (0.006), C3 (0.006)
Verified findings:
- C6: the page omits the first mode, the steps of `chooseMode` for Light, Dark, and System, the place of `ThemeModeProvider`, and the call that stops the event. `prd.md` decisions 4 to 6 hold all but the `chooseMode` steps.
- C4: the page gives no behavior for a storage event with a new value. `prd.md` decision 6 holds it.
- C4: neither the page nor `prd.md` gives the behavior after a full storage clear in another tab. That event has no key name, and next-themes ignores it (`evidence/libraries.md:13-19`).
- C5: the page omits `textValue="Automatic"`. `prd.md` decision 3 holds it.
- C9: the page refers to rows B1 to B10 and to plan sections that it does not contain.
Rejected findings: none
Decision: continue
