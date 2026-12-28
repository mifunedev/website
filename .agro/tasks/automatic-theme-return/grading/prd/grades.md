# Grades: prd.md, automatic theme return

## Round 0 (rubric v1)

Artifact: `.agro/tasks/automatic-theme-return/prd.md@7d0145a4c272a6fc5219507b66725a373e063dda`. Rubric: v1 at `1f793d7f6be4386459d67bcadf89e1cd16cb366b`.
Personas: none
Edits since the previous round: none (baseline)
Graders so far: 3

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.894 |
| R0-G2 | 1 | 0.861 |
| R0-G3 | 1 | 0.853 |

n: 3 · mean: 0.869 · min: 0.853 · max: 0.894 · sd: 0.022

Arithmetic check: all ok
Mean per criterion: C1 0.797 · C2 0.907 · C3 0.820 · C4 0.940 · C5 0.923 · C6 0.927 · C7 0.827
First-gap counts: C3 2/3, C1 1/3
Top gaps: C1 (0.041), C3 (0.040), C2 (0.013), C7 (0.012), C4 (0.011), C5 (0.008), C6 (0.007)
Verified findings: the list in the fix brief, round 1.
Rejected findings:
- No row covers blocked storage (R0-G1): `target.md` has no such item. The plan states the behavior.
- The Summary comes after the stories (R0-G3): the `/prd` template sets the order.
Decision: continue

Fix brief, round 1: rubric v1. Targets: C1, C3, C2, C7, C4, C6, C5.
Verified findings:
1. C1, D1: no row returns with the device set to dark. New row B11: Light, hour 12, device dark, select Automatic. Result: key `null`, class `dark`, Auto.
2. C1, D5: no row reaches System with the keyboard. In B7, after the menu opens, Home and then ArrowDown three times give the focus to Automatic, Light, Dark, and System in this order. Enter on System stores `system`. The row then returns to Automatic with the keyboard and checks the focus, as now.
3. C1, D9: B10 covers a part of D1 to D7 on `/docs`. B10 runs B1 to B8 and B11 on `/docs` with the sidebar control at 1280x720, and B2 at 414x896 with the drawer open.
4. C3, D4, D6: B8 gives no seed step and no result for each mode. Seed: write or remove the key, then reload. Results at hour 21 with device light: Automatic `dark`, Light `light`, Dark `dark`, System `light`, each with its state row. The time of the last class change is not later than the `first-paint` entry of `performance.getEntriesByType("paint")`. No line of `agent-browser errors` or `agent-browser console` matches `/hydrat|Minified React error #(418|423|425)/i`.
5. C3: "The control follows the state table" has no observation. The observation: the `aria-checked` value of each `[role="menuitemradio"]`, and the text of the closed control. B7 to B9 read the four state rows.
6. C3: US-002 sends its browser check to US-003. US-002 runs row B2, and US-003 runs each row.
7. C3: "the Hand" has no definition: it is the paired remote test node.
8. C3: "annotated" needs judgment. Name each file by its row ID, and give the visible facts that the screenshot must show.
9. C4: the `git restore` step of US-001 also removes an uncommitted source change. The worker commits the source change first.
10. C4: the stored choice of the first mode is `theme` of `useTheme()`.
11. C4: the listener starts in a `React.useEffect` of `ThemeModeProvider`, and the cleanup removes it.
12. C2: the order of the capture listener has no citation. New section L8 of `evidence/libraries.md`: the DOM standard, `dom.bs` at commit `b86566b9cb3a6bd21feaf0ebc9e8c61a78f68111` of whatwg/dom, "dispatch" steps and "inner invoke" steps. The browser invokes the capture listeners of each path item first, also at the target.
13. C2: the `textValue` claim has no citation. New section L7: `dist/index.mjs` lines 237-240 and 471 of @radix-ui/react-menu 2.2.1.
14. C2: the absence of a React test framework has no citation: `package.json:18` runs `node --test` only. The CI check name is at `.github/workflows/ci.yml:17`.
15. C6, C5: the decision list omits the docs switch and the removal of all three keys. Docs switch: replace it. Rejected: keep it, which leaves a one-way door. Rejected: turn it off, which leaves the docs sidebar with no theme control. Keys: remove all three, because of fact 1 of the Summary.
16. C7: the order of a return, the removal event, and the absent key repeat in the Summary, Interface Integration Points, Storage, and the decisions.
Owned write path: `.agro/tasks/automatic-theme-return/prd.md`. A separate earlier commit adds L7 and L8 to `evidence/libraries.md`.
Growth allowed: findings 1 to 15, because the plan omits these facts. None for finding 16.
Result: findings 1 to 16 done, none skipped. The advisor compared `dom.bs` at the commit of finding 12 with the excerpt source: equal. Commits `1a0481c46906c30409648010e4fade51f5131d9b` (`evidence/libraries.md`) and `dcabfceaa57a7efe65f7d3ccb27ab27f6c252d90` (`prd.md`). Accepted.
Words: 2682 → 3026. The growth is in findings 1 to 15. ste-check exit: 0.
