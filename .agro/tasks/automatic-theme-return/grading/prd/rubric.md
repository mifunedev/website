# Completeness rubric — prd.md: automatic theme return

Subject: `.agro/tasks/automatic-theme-return/prd.md` in `mifunedev/website`.
Purpose: bounded workers build from the plan with no memory of this session, and the advisor accepts each story by its criteria.
Evidence base: `mifunedev/website` at commit `ba4e6d18bc6fb4c24d16a01c047f773bdd82a66e` (`origin/master`). Reference file on the task branch: `.agro/tasks/automatic-theme-return/target.md`. A claim about a library cites a committed excerpt under `.agro/tasks/automatic-theme-return/evidence/`.

Rubric version: 1.

## How to score

1. Score each criterion with any value from 0 to 1, with at most 3 decimals (for example 0.725). The 0, 0.5 and 1 anchors below are reference points, not the only allowed values. Interpolate between them by how much of the next anchor the artifact meets.
2. Artifact score = Σ (weight × criterion score). Report it from 0 to 1 with at most 3 decimals.
3. A "grounded" claim about current behavior cites `mifunedev/website` at `ba4e6d1` with a file and line range, and the cited lines support the claim. A measured claim (a count, a size, a cost, or a timing) can cite the reproducible command that produces the measurement in place of a file and line range only when a grader can check the command: the command uses only `git show`, `git ls-tree`, `git grep`, and, for a PR artifact only, `git diff <base-sha>...<head-sha>`, at `ba4e6d1`, which a grader can run, or the artifact cites the committed output of the command at `ba4e6d1` with a file and line range. A command citation that a grader cannot check is not grounded. A claim with no such citation counts as grounded only when the artifact labels it a proposal.
4. Score what the artifact says. Do not credit intent that the artifact does not state.
5. Name the top 3 gaps, highest weight × missing score first.

Weights sum to 1.00.

| ID | Criterion | Weight |
| --- | --- | --- |
| C1 | Coverage of the target by stories | 0.20 |
| C2 | Current-state claims grounded at `ba4e6d1` | 0.14 |
| C3 | Binary and executable acceptance criteria | 0.22 |
| C4 | Build contract: files, signatures, states, and order | 0.18 |
| C5 | Smallest change that meets the issue | 0.10 |
| C6 | Decisions and open questions | 0.09 |
| C7 | Concision and readability | 0.07 |

## Anchors

### C1 — Coverage of the target by stories (0.20)

- **1:** Each of D1 to D10 in `target.md` has at least one story criterion or task criterion that proves the whole expected result, and the plan names the D-ID. The non-goals match `target.md`.
- **0.5:** One or two D-IDs have no criterion, or have a criterion that proves only a part.
- **0:** Three or more D-IDs have no criterion, or the plan contradicts the target.

### C2 — Current-state claims grounded at `ba4e6d1` (0.14)

- **1:** Every current-state claim that a design decision depends on has a citation, and a spot check of at least 5 citations finds them accurate.
- **0.5:** One decision-bearing claim is uncited, or one citation is wrong.
- **0:** Claims are mostly uncited, or two or more citations are wrong.

### C3 — Binary and executable acceptance criteria (0.22)

- **1:** Each criterion names a command or an observation with one expected result. A unit test that proves new behavior fails before the change, and the plan says so. Each browser criterion gives the start state, the steps, and the exact observed values, and it controls the clock and the device preference. The plan says on which computer each heavy command runs.
- **0.5:** One or two criteria need judgment, name no expected result, or depend on the hour of the run.
- **0:** Most criteria are not checkable.

### C4 — Build contract: files, signatures, states, and order (0.18)

- **1:** Each changed file belongs to exactly one story. The plan gives the signature and behavior of each new function or component, the state table of the control for all four modes, the steps of a return in order, and the behavior for a legacy choice, a second tab, and blocked storage. Dependencies between stories are stated.
- **0.5:** One of these items is missing, or one file has two owners with no order.
- **0:** Two or more files are missing, or the steps of a return are not given.

### C5 — Smallest change that meets the issue (0.10)

- **1:** The plan adds no dependency, no test framework, no CI step, and no abstraction without a stated need, and it gives the reason to reject each larger or smaller alternative.
- **0.5:** One addition has no stated need.
- **0:** The plan adds machinery that the issue does not need.

### C6 — Decisions and open questions (0.09)

- **1:** The plan records the operator decision to build, separates operator decisions from advisor decisions, gives each advisor decision a reason, and lists as open only what is open.
- **0.5:** The decisions are present, but one has no owner or no reason.
- **0:** The plan reopens the decision to build, or a decision is missing.

### C7 — Concision and readability (0.07)

- **1:** Each section carries information that no other section repeats. A reader finds each decision in one place.
- **0.5:** Some sections repeat facts or pad the text, but a reader still finds each decision.
- **0:** Repetition or length hides decisions, or two sections state one fact in conflicting ways.

## Grader output format

grader: <id>
score: <0.000–1.000>
C1: <0.000–1.000> — <one-line reason>
...
C7: <0.000–1.000> — <one-line reason>
top_gaps:
1. <criterion> — <gap>
2. <criterion> — <gap>
3. <criterion> — <gap>
citation_errors: <file:line claims checked and found wrong, or none>
