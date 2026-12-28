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

## Round 1 (rubric v1)

Artifact: `.agro/tasks/automatic-theme-return/grading/spec/index.html@33e5470c4f87c33f975eba1b45830935a350b274`. Rubric: v1 at `1f793d7f6be4386459d67bcadf89e1cd16cb366b`.
Personas: none
Edits since the previous round: findings 1 to 9 of the fix brief, round 1
Graders so far: 6

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.935 |
| R1-G2 | 1 | 0.944 |
| R1-G3 | 1 | 0.943 |

n: 3 · mean: 0.941 · min: 0.935 · max: 0.944 · sd: 0.005 · mean_prev: 0.917 · sd_prev: 0.005 · spread: 0.005 · delta: 0.024 · decision: continue

Arithmetic check: all ok
Mean per criterion: C1 0.967 · C2 0.938 · C3 0.970 · C4 0.950 · C5 0.960 · C6 0.872 · C7 0.947 · C8 0.943 · C9 0.843
First-gap counts: C6 3/3
Top gaps: C6 (0.013), C9 (0.009), C2 (0.009), C4 (0.009)
Verified findings: the list in the fix brief, round 2.
Rejected findings:
- No browser row covers blocked storage (R1-G2): `target.md` has no such item. The design states the behavior.
- O1 has no reason (3 of 3): the operator gave the decision and no reason. The page must not invent one.
- The copy appears four times (3 of 3): criterion C8 asks for the copy in the mock of each mode. One of the three mock copies can go.
Note: R1-G2 disclosed one broad `git grep` that printed lines from the grading files of other tasks. None concerned this artifact, so the report stands.
Decision: continue

Fix brief, round 2: rubric v1. Targets: C6, C9, C2, C4.
Verified findings:
1. C6, C5, accessible name: the page gives no naming attribute. The option has `aria-labelledby` with the ID of the label element and `aria-describedby` with the ID of the copy. Each `ModeToggle` makes its IDs with `React.useId()`, because `src/components/nav/TopNavBar.tsx:146,151` renders two controls.
2. C6, menu width: only the Risks table has it. It belongs in stage 3: class `w-64` (16rem) on `DropdownMenuContent`.
3. C6, step 1 of a return: the source of the device preference is `window.matchMedia("(prefers-color-scheme: dark)").matches`, and the source of the hour is `new Date().getHours()`.
4. C6, C4, storage failure: `chooseMode` puts the access to `window.localStorage` and the `clearThemeChoice` call in one `try` block with an empty `catch`. `setTheme` of next-themes sets its state before its own caught write (L1).
5. C6, `theme-color` meta: the page script sets it on load only (`src/lib/time-of-day-theme.ts:57-58`), and no other code changes it. A return leaves it unchanged until a reload, the same as a choice of Light or Dark today.
6. C2, C4, inventory of controls: the site has two kinds. `src/components/nav/TopNavBar.tsx:146,151` renders `ModeToggle`, and `src/app/docs/layout.tsx:16` renders the docs layout with its switch. Check: `git grep -nE "useTheme|<ModeToggle|<DocsLayout" ba4e6d1 -- src`. The only other user of `useTheme`, `src/components/ui/MermaidDiagram.tsx:76`, reads the theme.
7. C2, "as today" for blocked storage: L1 supports it.
8. C4, device preference change in Automatic mode: the page shows the new result after a reload, as today. Only System follows the device with no reload.
9. C4, selection of the checked Automatic option: it runs the return again (L4), as decision 7 of `prd.md` states. The page omits it.
10. C1: the D4 row omits the current theme in the name. "Close" in the D10 row has no definition: it is the step that opens the PR and checks CI. The story criteria say "Hand": it is the test node.
11. C3: A1 answers the objection of the issue about a fourth state, but does not name it as that objection.
12. C9: M1 and M2 have the same file list, and one mock copy repeats without need.
Owned write path: `.agro/tasks/automatic-theme-return/grading/spec/index.html`.
Growth allowed: findings 1 to 11, one or two short sentences each, because the page omits these facts. None for finding 12.
Result: findings 1 to 12 done, none skipped. The worker corrected finding 5: `src/app/layout.tsx:87` gives the initial `theme-color` value. Commit `bc448997e9a043b57597bb90f7cd215476e1a6c0`. Accepted.
Words: 5319 → 5459. The growth is in findings 1 to 11. ste-check exit: 0 on the added prose.

## Round 2 (rubric v1)

Artifact: `.agro/tasks/automatic-theme-return/grading/spec/index.html@bc448997e9a043b57597bb90f7cd215476e1a6c0`. Rubric: v1 at `1f793d7f6be4386459d67bcadf89e1cd16cb366b`.
Personas: none
Edits since the previous round: findings 1 to 12 of the fix brief, round 2
Graders so far: 9

| Grader | Batch | Total |
| --- | --- | ---: |
| R2-G1 | 1 | 0.950 |
| R2-G2 | 1 | 0.952 |
| R2-G3 | 1 | 0.952 |

n: 3 · mean: 0.951 · min: 0.950 · max: 0.952 · sd: 0.001 · mean_prev: 0.941 · sd_prev: 0.005 · spread: 0.005 · delta: 0.010 · decision: continue

Arithmetic check: all ok
Mean per criterion: C1 0.975 · C2 0.950 · C3 0.980 · C4 0.957 · C5 0.970 · C6 0.905 · C7 0.963 · C8 0.930 · C9 0.850
First-gap counts: C6 2/3, C9 1/3
Top gaps: C6 (0.010), C9 (0.009), C4 (0.007), C2 (0.007)
Verified findings: the list in the fix brief, round 3.
Rejected findings:
- L5 does not show the click handler (R2-G2): the excerpt shows `onClick` with `handleThemeChange` and the default mode.
- The Target items table repeats `target.md` (R2-G3): criterion C1 asks for the map on the page.
Decision: continue

Fix brief, round 3: rubric v1. Targets: C6, C9, C4.
Verified findings:
1. C6, current theme for the name of the closed control: `resolvedTheme` of `useTheme()`, as today for System (`src/components/mode-toggle.tsx:26,38`).
2. C6, first mode after hydration: the provider uses `React.useSyncExternalStore` with a server value of `false`, the pattern of `src/components/mode-toggle.tsx:29-33`. Before hydration ends, `mode` is `undefined`. After it, `mode` is the last mode that `chooseMode` or the listener set, or the first mode when none is set.
3. C6, exports: `src/components/theme-provider.tsx` exports `ThemeMode` and `useThemeMode`. `ThemeModeProvider` is internal, and `ThemeProvider` renders it.
4. C6, `useThemeMode` outside the provider: the context default is an `undefined` mode and a `chooseMode` that does nothing. The control then shows its state before hydration.
5. C6, markup: the radio item is a flex row (`src/components/ui/dropdown-menu.tsx`, `DropdownMenuRadioItem`). One `span` with `flex flex-col` holds the label and the copy.
6. C4, reload after a return: no key and no legacy key exist, so the page script applies the rule and sets `data-theme-auto` (F1). The first mode is then Automatic. Only row B4 shows this now.
7. C4, two events in a second tab: the write in step 2 of a return gives an explicit mode for a moment. The removal event then sets Automatic.
8. C9: the story criteria show raw Markdown links. The links go away in `prd.md` first, and then in STORIES.
9. C9: stage 3 packs many details in one paragraph. A list is easier to read.
Owned write path: `.agro/tasks/automatic-theme-return/grading/spec/index.html`. A separate earlier commit aligns `prd.md`, which no round has graded yet.
Growth allowed: findings 1 to 7, one or two short sentences each. None for findings 8 and 9.
Result: findings 1 to 9 done, none skipped. The worker corrected the range in finding 2 to `src/components/mode-toggle.tsx:28-32`. Commits `84e69bc5a4840fc4a49f1b70a840dc3ecbf0d490` (`prd.md`) and `047c63077c063d293c96f850bb18bb2d3c65346d` (page). Accepted.
Words: 5459 → 5549. The growth is in findings 1 to 7. ste-check exit: 0.

## Round 3 (rubric v1)

Artifact: `.agro/tasks/automatic-theme-return/grading/spec/index.html@047c63077c063d293c96f850bb18bb2d3c65346d`. Rubric: v1 at `1f793d7f6be4386459d67bcadf89e1cd16cb366b`.
Personas: none
Edits since the previous round: findings 1 to 9 of the fix brief, round 3
Graders so far: 12

| Grader | Batch | Total |
| --- | --- | ---: |
| R3-G1 | 1 | 0.954 |
| R3-G2 | 1 | 0.950 |
| R3-G3 | 1 | 0.955 |

n: 3 · mean: 0.953 · min: 0.950 · max: 0.955 · sd: 0.003 · mean_prev: 0.951 · sd_prev: 0.001 · spread: 0.003 · delta: 0.002 · decision: stop

Arithmetic check: all ok
Mean per criterion: C1 0.963 · C2 0.947 · C3 0.980 · C4 0.965 · C5 0.967 · C6 0.940 · C7 0.957 · C8 0.923 · C9 0.847
First-gap counts: C9 2/3, C2 1/3
Top gaps: C9 (0.009), C2 (0.007), C4 (0.006), C6 (0.006)
Verified findings:
- Row B10 checks only a return from Dark, a reload, and the copy on `/docs`. D9 asks for D1 to D7 on each control. The plan gets the fix first, and the page follows as a correctness fix.
- The order of the capture listener has no evidence on the page. Row B6 proves it.
- The registration and removal of the listener are not stated.
Rejected findings:
- A second tab that still runs the old site version (R3-G1): no change in the new code can stop the old code in that tab. The case ends at the reload of that tab.
Decision: stop: STOP-CONVERGED

Fix brief, correctness, page: rubric v1. Defects: the page contradicts the converged plan.
1. The check table in stage 4 and the row references show the old rows B1 to B10. The plan has B1 to B13, a second width for B2, the full set for B10, and new seed and result text for B5 to B8.
2. STORIES has old criteria text.
3. Stage 2 says that a return always sends two events. When the stored value equals the automatic theme, only the removal event arrives.
4. The Decisions table omits plan decisions 9 to 11 where it has no equal: the rejected option to turn the docs switch off, and the two behaviors of today that stay.
5. The registration and cleanup of the listener, and the reason that it runs first (L8), are absent. The citations L7 and L9 are absent.
Owned write path: `.agro/tasks/automatic-theme-return/grading/spec/index.html`.
Growth allowed: defects 1 to 5.
Result: defects 1 to 5 done. The worker also corrected the lead of the Findings table, the device setting at the start of the rows, and the citations of decision A6. Commit `6e6d1d4067b4794cab20b305a607fd2409a467cd`. Accepted.
Words: 5549 → 5938. The growth is in defects 1 to 5. ste-check exit: 0 on the added prose.

## Round 4 (rubric v1, scores only)

Artifact: `.agro/tasks/automatic-theme-return/grading/spec/index.html@0755300f02a2c8a0886939a1edad528cebf5f4ec`. Rubric: v1 at `1f793d7f6be4386459d67bcadf89e1cd16cb366b`.
Personas: none
Edits since the previous round: the correctness fix
Graders so far: 15

| Grader | Batch | Total |
| --- | --- | ---: |
| R4-G1 | 1 | 0.962 |
| R4-G2 | 1 | 0.957 |
| R4-G3 | 1 | 0.959 |

n: 3 · mean: 0.959 · min: 0.957 · max: 0.962 · sd: 0.003 · mean_prev: 0.953 · sd_prev: 0.003 · spread: 0.003 · delta: 0.006 · decision: continue

Arithmetic check: all ok
Mean per criterion: C1 0.977 · C2 0.963 · C3 0.982 · C4 0.970 · C5 0.977 · C6 0.933 · C7 0.953 · C8 0.930 · C9 0.853
Verified findings: none is a defect
Decision: STOP-CONVERGED stays from round 3. A round after a correctness fix records its scores only.
