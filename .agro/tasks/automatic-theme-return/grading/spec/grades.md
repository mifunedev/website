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

Fix brief, round 1: rubric v1. Targets: C6, C4, C9, C5.
Verified findings:
1. C6, first mode: absent from the page. After hydration, the first mode is Automatic when `readAutoTheme()` returns a theme (`src/components/theme-provider.tsx:14-18`). Otherwise it is the stored choice that next-themes reads (L3): `light` or `dark`, and System for each other value, because the page script follows the device for each other value (`src/lib/time-of-day-theme.ts:48`).
2. C6, `chooseMode` for Light, Dark, and System: absent from the page. Steps: call `setTheme(mode)` of next-themes, which writes the key (L1), then set the mode.
3. C6, provider: `ThemeModeProvider({ children })` has no signature or place on the page. It renders inside `NextThemesProvider` and wraps `children`.
4. C6, stop call: the page says "stops". The call is `stopImmediatePropagation()`, in a capture listener on `window`.
5. C4, event with a new value for `theme-choice`: absent from the page. The listener sets the explicit mode by the rule of finding 1 and lets next-themes get the event, which then sets the theme (L2).
6. C4, full storage clear in another tab: the event has a `null` key, and next-themes ignores it (L2). Each open tab keeps its mode until a reload, as next-themes does today. After the reload, no key exists, and the mode is Automatic.
7. C5, `textValue="Automatic"` on the option: absent from the page. With it, the typeahead of the menu ignores the copy.
8. C9, C1: rows B1 to B10 and the plan sections in the story criteria have no target on the page.
9. C9: the at-a-glance list, the decisions, the stages, the component nodes, and the mock tables repeat facts.
Owned write path: `.agro/tasks/automatic-theme-return/grading/spec/index.html`.
Growth allowed: findings 1 to 7, because the page omits these facts. Finding 8, one compact check table, because references must resolve. No growth for finding 9, which removes text.
Result: findings 1 to 9 done, none skipped. Commit `33e5470c4f87c33f975eba1b45830935a350b274`. Accepted.
Words: 4996 → 5319. The growth is in findings 1 to 8. ste-check exit: 0 on the added prose.
