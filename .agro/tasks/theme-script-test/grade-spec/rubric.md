# Completeness rubric — theme-script-test spec page

Subject: `theme-script-test/index.html` in `ryaneggz/pages`.
Purpose: the operator understands and approves the change from this page in a few minutes.
Evidence base: `mifunedev/website` at commit `63721532bbbd268526112c34c01420c3749b010b` (master).

Rubric version: 1.

Graders read the HTML source. The tables that the page script fills count as present when the `STORIES` or `DESIGN` constant holds their data.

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
| C1 | Request, outcome, scope and non-goals | 0.12 |
| C2 | Current-state claims grounded at `6372153` | 0.16 |
| C3 | Zero-storage-writes invariant explained | 0.16 |
| C4 | Design of the harness and the four groups | 0.14 |
| C5 | Red proof for each group | 0.12 |
| C6 | Mock of the visible output | 0.06 |
| C7 | Stories, Kanban and Gantt match the plan | 0.08 |
| C8 | Operator decisions and CI | 0.10 |
| C9 | Concision and readability | 0.06 |

## Anchors

### C1 — Request, outcome, scope and non-goals (0.12)

- **1:** The page quotes the request, states the outcome and the Definition of Done by D-ID, and lists the non-goals of the target.
- **0.5:** The outcome is stated, but D-IDs or non-goals are incomplete.
- **0:** Scope must be inferred.

### C2 — Current-state claims grounded at `6372153` (0.16)

- **1:** Every current-state claim that a decision depends on has a `6372153` file:line or checkable command citation, a spot check of at least 5 finds them accurate, and the page separates issue claims that still hold from issue claims that do not.
- **0.5:** One decision-bearing claim is uncited, one citation is wrong, or a stale issue claim is not marked.
- **0:** Claims are mostly uncited, or two or more citations are wrong.

### C3 — Zero-storage-writes invariant explained (0.16)

- **1:** The page says why a write rethemes another open tab, defines the automatic path, and shows how the recorder detects each write form of D4, how a caught error cannot give a vacuous pass, and which control proves the recorder works.
- **0.5:** The invariant is stated, but one of these parts is missing.
- **0:** The invariant is only a name.

### C4 — Design of the harness and the four groups (0.14)

- **1:** The diagram, the contract table, the state table, and the stages describe one consistent design. Each stub global has an exact contract, and each group names its scenarios and expected values.
- **0.5:** The design is present, but a stub contract, a failure path, or expected values are missing.
- **0:** The design is generic, or its parts contradict each other.

### C5 — Red proof for each group (0.12)

- **1:** The page shows one break for each group with the edited line, the group that must fail, and the reason the break reaches it, and states that breaks stay uncommitted.
- **0.5:** Breaks are listed, but the edits or the expected failures are vague.
- **0:** One or more groups have no break.

### C6 — Mock of the visible output (0.06)

- **1:** A terminal mock shows a green run and a red run with exit codes and group names, labeled as a proposal and linked to its design element.
- **0.5:** Only one of the two runs is shown, or a label is missing.
- **0:** No mock, and no reason for the omission.

### C7 — Stories, Kanban and Gantt match the plan (0.08)

- **1:** `STORIES` has the IDs, titles, criteria, files, dependencies, and unfinished states of the plan snapshot in `.agro/tasks/theme-script-test/`, and each story has an estimate.
- **0.5:** One field differs from the plan snapshot.
- **0:** The stories differ from the plan, or a story shows as done.

### C8 — Operator decisions and CI (0.10)

- **1:** The page poses the runner choice with options, one recommendation, a reason, and the effect of the other choice, and shows with a citation whether CI runs the test and whether a workflow edit is necessary.
- **0.5:** The decision is listed with no effect of the other choice, or the CI result has no citation.
- **0:** The deviation from the issue text is silent.

### C9 — Concision and readability (0.06)

- **1:** Each section carries information that no other section repeats. A reader finds each decision in one place.
- **0.5:** Some sections repeat facts or pad the text, but a reader still finds each decision.
- **0:** Repetition or length hides decisions, or two sections state one fact in conflicting ways.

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
