# Grades: theme-script-test spec page

Artifact: `theme-script-test/index.html` in `ryaneggz/pages`, branch `task/58-theme-script-test`. Council: 3 graders × 1 batch.

## Round 0 (rubric v1)

Artifact: `theme-script-test/index.html@3e0981512b6b60cdf8ff0fc962c1f2e6dce5e3fb`. Rubric: v1 at `6c8907ddd5e2cdb98f4767b7408d8afc532e73c5`.
Personas: none
Edits since the previous round: none (baseline)
Graders so far: 3

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.922 |
| R0-G2 | 1 | 0.935 |
| R0-G3 | 1 | 0.913 |

n: 3 · mean: 0.923 · min: 0.913 · max: 0.935 · sd: 0.011

Arithmetic check: all ok
Mean per criterion: C1 0.963 · C2 0.890 · C3 0.937 · C4 0.880 · C5 0.963 · C6 0.943 · C7 0.910 · C8 0.963 · C9 0.850
First-gap counts: C2 2/3, C4 1/3
Top gaps: C2 (0.018), C4 (0.017), C3 (0.010), C9 (0.009), C7 (0.007)
Verified findings:
- The edges n2→n4 and n4→n3 contradict the stated inputs of n2 and n3. Source: `DESIGN.nodes`.
- F7 omits the inner catch. `src/lib/time-of-day-theme.ts:38` hides a `localStorage` error, and the script continues with zero writes. S5 and S6 control that case.
- No group asserts the zero writes of S7 to S9.
- The literal attribute column conflicts with the comparison to the applied theme, and with the claim that B1 fails one group.
- The PR 54 claims have no source. Source: commit `8bfe415`, which removes `s.setItem(A,t);s.setItem(K,t);`.
- US-001 names a Test Plan that `prd.md` did not have. `prd.md` had no files and no dependencies. The advisor added these to `prd.md`.
Rejected findings: "issue 86 has no citation": the exclusion comes from the operator request, and is not a claim about current code.
Process note: R0-G3 redirected one `git show` output to a scratch file outside both repositories. No repository file changed.
Rubric judgment: no new version. Each finding maps to an existing criterion.
Decision: continue

Fix brief, round 1: rubric v1. Targets: C2, C4, C3, C9, C7, C6.
Verified findings: the list above, plus plain-text state names in the mocks where a link to `#design-states` is possible.
Owned write path: `theme-script-test/index.html` and the snapshot `.agro/tasks/theme-script-test/prd.md` in the pages worktree.
Growth allowed: the inner-catch case, the PR 54 source, and the S7 to S9 assertion.
Result: nine of nine edits done, none skipped. The worker also added an optional `row` field to `nodeBoxes()`, so that two wires do not meet.
Words: 4827 → 4962. ste-check exit: not applicable (HTML).

## Round 1 (rubric v1)

Artifact: `theme-script-test/index.html@173089dfe2384f148bb3d84cd6d1cb9e12f66b9a`. Rubric: v1 at `6c8907ddd5e2cdb98f4767b7408d8afc532e73c5`.
Personas: none
Edits since the previous round: fix brief of round 1
Graders so far: 6

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.929 |
| R1-G2 | 1 | 0.959 |
| R1-G3 | 1 | 0.950 |

n: 3 · mean: 0.946 · min: 0.929 · max: 0.959 · sd: 0.015 · mean_prev: 0.923 · sd_prev: 0.011 · spread: 0.015 · delta: 0.023 · decision: continue

Arithmetic check: all ok
Mean per criterion: C1 0.967 · C2 0.900 · C3 0.940 · C4 0.940 · C5 0.973 · C6 0.970 · C7 0.993 · C8 0.960 · C9 0.890
First-gap counts: C2 3/3
Top gaps: C2 (0.016), C3 (0.010), C4 (0.008), C9 (0.007), C1 (0.004), C8 (0.004)
Verified findings:
- The meta stub has no stated initial `content`. If that value is a theme color, the completion check can pass before the script runs.
- An unchanged `setItem` fires no `storage` event. Source: the message of commit `8bfe415`.
- "A global that this table does not name is absent" is false for JavaScript built-ins.
- The message of commit `8bfe415` states the next-themes listener. That source is in the repository history, and a PR body is not.
- The page gives no reason for the omission of the unavailable-storage scenario.
- The D4 and D5 rows omit the write forms, the one-write control, and the 24-row comparison.
Rejected findings: "the effect of B has no citation": the effect describes a future choice, so a proposal label is the correct fix.
Rubric judgment: no new version. The initial `content` gap belongs to C3 and C4.
Decision: continue

Fix brief, round 2: rubric v1. Targets: C2, C3, C4, C9, C1, C8.
Verified findings: the list above.
Owned write path: `theme-script-test/index.html` and the snapshot `.agro/tasks/theme-script-test/` in the pages worktree.
Growth allowed: the meta stub contract, and the D4 and D5 rows.
Result: eight of eight items done, none skipped. The worker also set the US-002 priority to P2, as in `prd.json`.
Words: 4962 → 5051. ste-check exit: not applicable (HTML).

## Round 2 (rubric v1)

Artifact: `theme-script-test/index.html@8a2ced850871df8f105a44049bfcc070abf7c29b`. Rubric: v1 at `6c8907ddd5e2cdb98f4767b7408d8afc532e73c5`.
Personas: none
Edits since the previous round: fix brief of round 2
Graders so far: 9

| Grader | Batch | Total |
| --- | --- | ---: |
| R2-G1 | 1 | 0.956 |
| R2-G2 | 1 | 0.943 |
| R2-G3 | 1 | 0.951 |

n: 3 · mean: 0.950 · min: 0.943 · max: 0.956 · sd: 0.007 · mean_prev: 0.946 · sd_prev: 0.015 · spread: 0.015 · delta: 0.004 · decision: stop

Arithmetic check: all ok
Mean per criterion: C1 0.970 · C2 0.900 · C3 0.960 · C4 0.953 · C5 0.980 · C6 0.950 · C7 0.990 · C8 0.963 · C9 0.873
First-gap counts: C2 3/3
Top gaps: C2 (0.016), C9 (0.008), C4 (0.007), C3 (0.006)
Verified findings:
- Defect: "its use fails the completion check" is false for a guarded read of an absent global.
- Defect: F1 does not mark the issue claim "no `test` script in `package.json`" as no longer true.
- The D2 row omits the hours and the scenario classes.
Rejected findings: "the commit message of `8bfe415` is not a checkable source": the commit is an ancestor of the evidence base, and the advisor read the message and the diff. The rubric read rule limits graders, so this gap stays in C2.
Rubric judgment: no new version. A looser citation rule raises the score and does not improve the page.
Decision: stop: STOP-CONVERGED — delta is not more than spread

Fix brief, round 3 (correctness channel): rubric v1. Targets: C2, C4, C1.
Verified findings: the two defects and the D2 row of round 2, plus the plan changes: S10, the refreshed criteria, and the B1 reason.
Owned write path: `theme-script-test/index.html` and the snapshot `.agro/tasks/theme-script-test/` in the pages worktree.
Growth allowed: S10, the second stale claim, and the D2 row.
Result: seven of seven items done, none skipped. The worker also aligned the B3 reason with the plan.
Words: 5051 → 5176. ste-check exit: not applicable (HTML).

## Round 3 (rubric v1, recorded after the stop)

Artifact: `theme-script-test/index.html@4a8e970bef283a0ed9c6c7aedcc6ed4593e33435`. Rubric: v1 at `6c8907ddd5e2cdb98f4767b7408d8afc532e73c5`.
Personas: none
Edits since the previous round: the correctness brief of round 3
Graders so far: 12

| Grader | Batch | Total |
| --- | --- | ---: |
| R3-G1 | 1 | 0.949 |
| R3-G2 | 1 | 0.937 |
| R3-G3 | 1 | 0.953 |

n: 3 · mean: 0.946 · min: 0.937 · max: 0.953 · sd: 0.008 · mean_prev: 0.950 · sd_prev: 0.007 · spread: 0.008 · delta: -0.004 · decision: stop

Arithmetic check: all ok
Mean per criterion: C1 0.970 · C2 0.910 · C3 0.957 · C4 0.947 · C5 0.970 · C6 0.923 · C7 1.000 · C8 0.960 · C9 0.850
First-gap counts: C2 2/3, C9 1/3
Verified findings: no false claim. The mock omits the nested test lines and does not say so. The page gives the probe entries as a count, and the plan names them.
Rejected findings: none
Decision: stop: STOP-CONVERGED — the round records scores only
