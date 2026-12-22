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
