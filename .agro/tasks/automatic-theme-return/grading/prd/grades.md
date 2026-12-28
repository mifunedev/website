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

## Round 1 (rubric v1)

Artifact: `.agro/tasks/automatic-theme-return/prd.md@03c3f89f12b6d59361aa1d3626aa20d91efb37fa`. Rubric: v1 at `1f793d7f6be4386459d67bcadf89e1cd16cb366b`.
Personas: none
Edits since the previous round: findings 1 to 16 of the fix brief, round 1
Graders so far: 6

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.908 |
| R1-G2 | 1 | 0.936 |
| R1-G3 | 1 | 0.940 |

n: 3 · mean: 0.928 · min: 0.908 · max: 0.940 · sd: 0.017 · mean_prev: 0.869 · sd_prev: 0.022 · spread: 0.022 · delta: 0.059 · decision: continue

Arithmetic check: all ok
Mean per criterion: C1 0.960 · C2 0.943 · C3 0.893 · C4 0.947 · C5 0.957 · C6 0.907 · C7 0.853
First-gap counts: C3 3/3
Top gaps: C3 (0.024), C7 (0.010), C4 (0.010), C6 (0.008), C1 (0.008), C2 (0.008)
Verified findings: the list in the fix brief, round 2.
Rejected findings:
- The stories depend on tables that come later (R1-G2, R1-G3): the `/prd` template sets the order.
- B7 focuses the control directly (R1-G2): the control is a `button`, and the native tab order reaches it. The fix brief still changes the step to the Tab key, because it costs nothing.
Note: round 0 rejected a row for blocked storage. Three more graders asked for it, and each storage access of the site has a guard. The row is now in the brief.
Decision: continue

Fix brief, round 2: rubric v1. Targets: C3, C7, C4, C6, C1, C2.
Verified findings:
1. C3, B8: "change of the theme class" has no definition. next-themes removes and adds the class again at start. A `MutationObserver` on the `class` attribute of `<html>` reads the theme after each mutation batch. A change is a read that differs from the last read.
2. C3, B6: no setup for tab 2. `agent-browser tab new http://localhost:3000/` opens it, and the new tab gets the init script and the device setting of the session. Tab 2 opens before the return in tab 1.
3. C3: new row B12, blocked storage: the init script also makes the `window.localStorage` getter throw. Start: hour 12, device light. Steps: select Dark, then select Automatic. Result: after Dark, class `dark` and state Dark. After Automatic, class `light` and Auto. No line of `agent-browser errors` names the theme code. The key is not read.
4. C3: new row B13, decision 7: Automatic, hour 21, device light. Set the hour to 12 with `agent-browser eval`, then select Automatic. Result: before, class `dark`. After, key `null`, class `light`, Auto.
5. C1, D4: no check reads the accessible name and the description of the Automatic option. The State method also reads them from the accessibility tree: name `Automatic`, description equal to the copy.
6. C1, D9: `src/components/nav/TopNavBar.tsx:146,151` renders one control for each width, and one is hidden. "The control" in each row is the visible one. B2 also runs on `/` at 414x896.
7. C1, D5: B7 reaches the control with the Tab key.
8. C4: no text gives the props of the radio group: `value={mode}` and `onValueChange` that calls `chooseMode`. Before hydration ends, the value is `undefined`.
9. C4: "two events" is not true when the stored value equals the automatic theme. Then the write sends no event, the other tab already shows that theme, and only the removal event arrives.
10. C6: decision 2 has no reason. The reason is fact 3 of the Summary.
11. C6: two behaviors are not in the decision list: a tab ignores a full storage clear, and the `theme-color` meta keeps its value until a reload. Both keep the behavior of today, and `target.md` asks for no change.
12. C2: the claim that next-themes follows the device only in System mode has no citation. New section L9: `dist/index.mjs` of next-themes 0.4.6, the text `c==="system"&&s&&!e&&S("system")` with its context. This text also supports decision 8.
13. C2: the claim that the docs switch uses the site theme has no citation. `src/app/docs/layout.tsx:15` turns off the theme provider of the library. L5 gets the line `import { useTheme } from "next-themes";` of the same file.
14. C7: the Summary, Interface Integration Points, Storage, decisions 5, 6, and 10, and Design Principles repeat the return, key, and tab facts.
Owned write path: `.agro/tasks/automatic-theme-return/prd.md`. A separate earlier commit adds the excerpts of findings 12 and 13 to `evidence/libraries.md`.
Growth allowed: findings 1 to 13, because the plan omits these facts. None for finding 14.
Result: findings 1 to 14 done, none skipped. The worker made the error check of B12 binary. The advisor returned the fix one time: the State method read the accessibility tree through a second tool. Commits `d82ffd4726cb6013d90e023d64f9e96b2eaa6e9b` (`evidence/libraries.md`), `e3bb034160f44a1ef09e0b2b783bfae3e18632a7`, and `003d0e4dd51e7326db208eee1c77fc1e8e9c28c9` (`prd.md`). Accepted.
Words: 3026 → 3224. The growth is in findings 1 to 13. ste-check exit: 0.

## Round 2 (rubric v1)

Artifact: `.agro/tasks/automatic-theme-return/prd.md@c6e3a6ec2ae390928dc354ffea2727fefedb783e`. Rubric: v1 at `1f793d7f6be4386459d67bcadf89e1cd16cb366b`.
Personas: none
Edits since the previous round: findings 1 to 14 of the fix brief, round 2
Graders so far: 9

| Grader | Batch | Total |
| --- | --- | ---: |
| R2-G1 | 1 | 0.933 |
| R2-G2 | 1 | 0.939 |
| R2-G3 | 1 | 0.939 |

n: 3 · mean: 0.937 · min: 0.933 · max: 0.939 · sd: 0.003 · mean_prev: 0.928 · sd_prev: 0.017 · spread: 0.017 · delta: 0.009 · decision: stop

Arithmetic check: all ok
Mean per criterion: C1 0.968 · C2 0.933 · C3 0.910 · C4 0.957 · C5 0.950 · C6 0.953 · C7 0.850
First-gap counts: C3 3/3
Top gaps: C3 (0.020), C7 (0.011), C2 (0.009), C4 (0.008)
Verified findings: the list in the correctness fix brief below.
Rejected findings:
- The screenshot facts need a visual judgment (3 of 3): each fact is a yes or no observation. The rows give the measured values, and the screenshots only show them.
- B6 does not prove that tab 2 has the hour and the device setting (3 of 3): B6 expects class `dark` at device light, which needs the hour 21 in tab 1 only. Tab 2 gets the theme from tab 1. The README of agent-browser 0.38.1 states the inheritance.
Decision: stop: STOP-CONVERGED

Fix brief, correctness, plan: rubric v1. Defects:
1. Decision 8 cites L9 and L3 for the transition code, and neither one shows it (R2-G3 citation error, confirmed). The site sets `disableTransitionOnChange` at `src/app/layout.tsx:110`. The fix cites this line for the transitions, L9 for System, and L3 for the first state.
2. "Selected approach: decisions 1 to 4" leaves out decisions 5 to 11. The fix names decisions 1 to 11.
3. The claim that a write of an equal value sends no event has no citation. New section L10: the HTML standard, `source` at commit `dfb63a41172a0a91253f9165cf6db69cd6a396ca` of whatwg/html, the `setItem` steps.
4. The commands of US-001 name no computer. `node --test` on one file runs in the worktree of the worker.
Growth allowed: defects 1 to 4, one short sentence each.
Result: defects 1 to 4 done. Commit `bd2c7c7084f90c57f4d3755ccaf81ba7fae6149c`. Accepted. The advisor downloaded the L10 source at the named commit.
Words: 3224 → 3237. ste-check exit: 0.

## Round 3 (rubric v1, scores only)

Artifact: `.agro/tasks/automatic-theme-return/prd.md@0755300f02a2c8a0886939a1edad528cebf5f4ec`. Rubric: v1 at `1f793d7f6be4386459d67bcadf89e1cd16cb366b`.
Personas: none
Edits since the previous round: the correctness fix
Graders so far: 12

| Grader | Batch | Total |
| --- | --- | ---: |
| R3-G1 | 1 | 0.938 |
| R3-G2 | 1 | 0.972 |
| R3-G3 | 1 | 0.945 |

n: 3 · mean: 0.952 · min: 0.938 · max: 0.972 · sd: 0.018 · mean_prev: 0.937 · sd_prev: 0.003 · spread: 0.018 · delta: 0.015 · decision: stop

Arithmetic check: all ok
Mean per criterion: C1 0.975 · C2 0.960 · C3 0.930 · C4 0.963 · C5 0.965 · C6 0.967 · C7 0.865
Verified findings: three defects in the check procedure, in the post-final edit below.
Decision: STOP-CONVERGED stays from round 2.

Fix brief, post-final:
1. US-003 asks that the tested commit equals the branch head. The evidence commit then moves the head (R3-G3).
2. The init script can run before the `<html>` element exists, so an observer on that element fails (R3-G2). The observer goes on `document` with `subtree: true` and `attributeFilter: ["class"]`.
3. US-002 does not name the server for its rows (R3-G1). It is `npm run start` after `npm run build`.
Result: defects 1 to 3 done. The worker did not change the status line, because the task record holds no operator message with the approval. The advisor agrees: the status stays DRAFT until the build message.

## Post-final edit (ungraded)

Revision: `6d11beb2b6ce7f9b24f8c128d7ca9b9957415c1c` (`prd.md`) and `8e103f6877707976f339d139ae060d9e75ff6587` (page). Defects: the three of the fix brief above.
Reason for no graded round: each edit corrects one step of the check procedure and changes no decision, story, or expected result. The advisor inspected both commits.
Words: 3237 → 3268. ste-check exit: 0.
