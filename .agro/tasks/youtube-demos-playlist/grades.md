# Grades — YouTube demos playlist spec

Method notes:

- The three files are one artifact with one score.
- The fix rounds are not stories in `prd.json`. That file is part of the graded artifact and is the tracker for the implementation. This file records each fix dispatch instead.
- The fix worker edits `council.md` and `prd.md`. The advisor converts `prd.md` to `prd.json` with a script, because workers never write `prd.json`.
- `branchName` is `feat/youtube-demos-playlist`, as the brief requires. The tracker pattern with an issue number does not apply, because no issue exists.
- The repository-local STE check does not cover this folder. The advisor runs the harness checker.
- **Operator override of the council size:** The supervisor relayed this decision after round 0 was complete. Each round after round 0 uses 3 graders in 1 batch, not 10 graders in 2 batches. Round 0 keeps its 10 reports. All other `/grade` rules stay in force, including the stop rule. `stats.mjs` compares lists of different lengths.

## Round 0 (rubric v1)

Artifact: `council.md`, `prd.md`, `prd.json` at `8e4f81cbaa46356720640787e6956a77890f7cc3`. Rubric: v1 at `1dce44eab2aadad06ea8ea79d5e74b8f9bf8c198`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.890 |
| R0-G2 | 1 | 0.885 |
| R0-G3 | 1 | 0.917 |
| R0-G4 | 1 | 0.904 |
| R0-G5 | 1 | 0.912 |
| R0-G6 | 2 | 0.886 |
| R0-G7 | 2 | 0.894 |
| R0-G8 | 2 | 0.911 |
| R0-G9 | 2 | 0.920 |
| R0-G10 | 2 | 0.896 |

```text
n: 10
mean: 0.902
min: 0.885
max: 0.920
sd: 0.013
```

Arithmetic check: all ok. No outlier is more than 0.050 from the median.
Mean per criterion: C1 0.950 · C2 0.846 · C3 0.952 · C4 0.831 · C5 0.968 · C6 0.910 · C7 0.833 · C8 0.910 · C9 0.957 · C10 0.884
First-gap counts: C4 6/10, C2 4/10
Top gaps: C4 (0.022), C2 (0.022), C7 (0.013), C6 (0.011), C8 (0.007), C10 (0.007), C3 (0.007)
Verified findings:

- C2: The navigation citation `TopNavBar.tsx:18-40` omits the Console button. The button is at `:126-135` and `:213-222`.
- C2: The final call-to-action row has no line range. The actions are at `CTASection.tsx:99-148` and `:185-298`.
- C2: The "no importer" and "no playlist URL" claims have no check command. `git grep` at the evidence commit confirms both claims.
- C4: The browser criterion has no pass result. The homepage HTML criteria name no command.
- C4: `git diff --exit-code` on a new file passes without a commit of that file.
- C6: Setup step 2 makes a video public in phase 2, but the rollout table publishes videos in phase 3. The steps upload only the first demo. The rollback has no steps.
- C7: The spec does not describe the narrow-screen layout. The row is a column below `sm` (`ConsoleFactorySection.tsx:111`).
- C8: The evidence story has no screenshot names, theme captures, or measurement steps. The gate list omits `check:pricing-package`.
- C10: US-003 depends only on US-002, but the rollout table needs US-004 before launch.

Rejected findings:

- "The critic was omitted": the council skill permits this with a stated reason, and the brief states it.
- "Pin the one-file proof before merge": US-002 already builds with a set value and restores the file.

Decision: continue — baseline round.

## Round 1 (rubric v1)

Artifact: `council.md`, `prd.md`, `prd.json` at `97b2a53240a5560ed756d326bcd1a122a4e0dcc9`. Rubric: v1 at `1dce44eab2aadad06ea8ea79d5e74b8f9bf8c198`.
Edits since the previous round: fix worker commit `612af05` closed the 13 items of the round 1 fix brief, and `97b2a53` regenerated `prd.json`. Council size: 3 graders, by operator override.

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.942 |
| R1-G2 | 1 | 0.952 |
| R1-G3 | 1 | 0.941 |

```text
n: 3
mean: 0.945
min: 0.941
max: 0.952
sd: 0.006
mean_prev: 0.902
sd_prev: 0.013
spread: 0.013
delta: 0.043
decision: continue
```

Arithmetic check: all ok. No outlier is more than 0.050 from the median.
Mean per criterion: C1 0.963 · C2 0.958 · C3 0.950 · C4 0.907 · C5 0.982 · C6 0.925 · C7 0.953 · C8 0.942 · C9 0.967 · C10 0.907
First-gap counts: C4 3/3
Top gaps: C4 (0.012), C6 (0.009), C3 (0.007), C2 (0.006), C10 (0.006), C8 (0.005)
Verified findings (input for the round 2 fix brief):

- C4: The empty-value check `grep -c` also prints `0` when the server does not respond. Add an HTTP 200 check.
- C4: "Annotated" screenshots have no definition. "The focus ring is visible" has no measurable pass result.
- C4: The `git diff --stat` criterion in US-003 names no comparison base.
- C8: The focus captures state no page width. The width captures state no theme.
- C6: The guide gives only a topic name for each of the three demos. Add one line of minimum content for each demo.
- C3: The placement falsifier has no sample, threshold, or method. The no-change option has a thin assessment.
- C2: The claim that the homepage calls the function during the build has no citation. The plan must label the claim as an expectation that US-002 verifies.
- C2: The pricing link in `CTASection.tsx` is conditional on `freeHoursFirst` and `freeHoursLink`. The homepage passes `freeHoursFirst` (`src/app/page.tsx:60`), so the link renders there.

Rejected findings:

- "The Lessons section is empty": the plan contract requires an empty section until Close.
- "`prd.json` repeats the criteria of `prd.md`": the tracker contract requires a verbatim copy.
- "US-003 runs after US-004 despite its number": `dependsOn` and `priority` state the order.

Decision: continue — delta 0.043 is more than spread 0.013.
