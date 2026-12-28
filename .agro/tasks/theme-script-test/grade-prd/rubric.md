# Completeness rubric — theme-script-test plan

Subject: `.agro/tasks/theme-script-test/prd.md` in `mifunedev/website`.
Purpose: the operator approves the plan from it, and a worker with no other context builds from it.
Evidence base: `mifunedev/website` at commit `63721532bbbd268526112c34c01420c3749b010b` (master).

Rubric version: 1.

## How to score

1. Score each criterion with any value from 0 to 1, with at most 3 decimals (for example 0.725). The 0, 0.5 and 1 anchors below are reference points, not the only allowed values. Interpolate between them by how much of the next anchor the artifact meets.
2. Artifact score = Σ (weight × criterion score). Report it from 0 to 1 with at most 3 decimals.
3. A "grounded" claim about current behavior cites `mifunedev/website` at `6372153` with a file and line range, and the cited lines support the claim. A measured claim (a count, a size, a cost, or a timing) can cite the reproducible command that produces the measurement in place of a file and line range only when a grader can check the command: the command uses only `git show`, `git ls-tree`, `git grep`, and, for a PR artifact only, `git diff <base-sha>...<head-sha>`, at `6372153`, which a grader can run, or the artifact cites the committed output of the command at `6372153` with a file and line range. A command citation that a grader cannot check is not grounded. A claim with no such citation counts as grounded only when the artifact labels it a proposal.
4. Score what the artifact says. Do not credit intent that the artifact does not state.
5. Name the top 3 gaps, highest weight × missing score first.

The target is `.agro/tasks/theme-script-test/target.md` in `mifunedev/website` at the rubric SHA. The D-IDs below refer to it.

Weights sum to 1.00.

| ID | Criterion | Weight |
| --- | --- | --- |
| C1 | Outcome, scope and non-goals match the target | 0.10 |
| C2 | Current-state claims grounded at `6372153` | 0.15 |
| C3 | Zero-storage-writes invariant | 0.18 |
| C4 | Theme, attribute and agreement coverage | 0.15 |
| C5 | Proof that each group can fail | 0.15 |
| C6 | Runner, wiring and CI | 0.10 |
| C7 | Executable, binary acceptance | 0.07 |
| C8 | Smallest change and concision | 0.05 |
| C9 | Open operator decisions | 0.05 |

## Anchors

### C1 — Outcome, scope and non-goals match the target (0.10)

- **1:** The plan states the outcome of the target, maps its criteria to D1 to D8 with no D-ID missing, and excludes jsdom, a browser or e2e layer, changes to the script source, and the files of issue 86.
- **0.5:** One or two D-IDs or exclusions are missing, or a criterion weakens its D-ID.
- **0:** Three or more D-IDs are missing, or the plan contradicts the target.

### C2 — Current-state claims grounded at `6372153` (0.15)

- **1:** Every current-state claim that a decision depends on has a `6372153` file:line or checkable command citation, a spot check of at least 5 finds them accurate, and the plan names each issue claim that is no longer true.
- **0.5:** One decision-bearing claim is uncited or one citation is wrong, or a stale issue claim is repeated as true.
- **0:** Claims are mostly uncited, or two or more citations are wrong.

### C3 — Zero-storage-writes invariant (0.18)

- **1:** The plan defines the automatic path in terms of storage state (no stored choice, and the legacy automatic seed), lists every write form that the recorder detects, requires zero writes in all 48 rows, guards against a vacuous pass after an error that the script catches, and has a positive control that records exactly one write.
- **0.5:** Zero writes is required, but the vacuous-pass guard, the positive control, or a write form of D4 is missing.
- **0:** The plan checks final storage contents only, or omits the invariant.

### C4 — Theme, attribute and agreement coverage (0.15)

- **1:** A worker can write each scenario from the plan without a guess: stored keys, hour, OS preference, expected theme, and expected attribute. The plan has literal boundary values that do not come from the resolvers, and the 48-row agreement comparison with both resolvers.
- **0.5:** Scenarios are named, but some inputs or expected values must be inferred, or the boundary values come only from the resolvers.
- **0:** Coverage is described in general terms.

### C5 — Proof that each group can fail (0.15)

- **1:** For each of the four groups, the plan gives the exact edit to the script source, the group that must fail, why that break reaches that group, the command, the expected exit code, and the restore check. The breaks stay uncommitted.
- **0.5:** Breaks exist for each group, but an exact edit, the expected failing group, or the restore check is missing.
- **0:** One or more groups have no break, or a break cannot reach its group.

### C6 — Runner, wiring and CI (0.10)

- **1:** The plan names the runner with the reason, the exact `package.json` change that adds the file to the suite, and shows from the workflow whether CI runs it and whether a workflow edit is necessary.
- **0.5:** The runner and the wiring are named, but the CI result is asserted with no evidence.
- **0:** The new file can exist without a suite or CI run that includes it.

### C7 — Executable, binary acceptance (0.07)

- **1:** Each acceptance criterion is a command with an expected result, or a direct observation with one reading. Story order, dependencies, and owned files are stated.
- **0.5:** Most criteria are binary, but one needs judgment, or the files or dependencies are unclear.
- **0:** Criteria are mostly descriptive.

### C8 — Smallest change and concision (0.05)

- **1:** No story, file, or abstraction exceeds the target, and no section repeats the facts of another section.
- **0.5:** One element exceeds the target, or some sections repeat facts.
- **0:** The plan adds an unrequested layer, or its length hides the decisions.

### C9 — Open operator decisions (0.05)

- **1:** Each deviation from the literal text of the issue is an operator decision with options, one recommendation, a reason, and the effect of the other choice. Settled matters are not posed as open.
- **0.5:** The decisions are listed, but one has no recommendation or no stated effect.
- **0:** A deviation is made silently.

## Grader output format

grader: <id>
score: <0.000–1.000>
C1: <0.000–1.000> — <one-line reason>
C2: <0.000–1.000> — <one-line reason>
C3: <0.000–1.000> — <one-line reason>
C4: <0.000–1.000> — <one-line reason>
C5: <0.000–1.000> — <one-line reason>
C6: <0.000–1.000> — <one-line reason>
C7: <0.000–1.000> — <one-line reason>
C8: <0.000–1.000> — <one-line reason>
C9: <0.000–1.000> — <one-line reason>
top_gaps:
1. <criterion> — <gap>
2. <criterion> — <gap>
3. <criterion> — <gap>
citation_errors: <file:line claims checked and found wrong, or none>
