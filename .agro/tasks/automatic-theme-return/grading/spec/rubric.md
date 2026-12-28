# Completeness rubric — spec page: automatic theme return

Subject: `automatic-theme-return/index.html` in the operator's private spec repository, graded as a committed copy in this grading directory.
Purpose: the operator reads the page and understands the plan and its design choices without a read of the code.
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
| C1 | Fidelity to the target: outcome, D-IDs, non-goals | 0.15 |
| C2 | Current-state claims grounded at `ba4e6d1` | 0.14 |
| C3 | Control shape and checked state | 0.18 |
| C4 | Return path complete: every way that Automatic mode can end again | 0.17 |
| C5 | Explanation copy | 0.10 |
| C6 | Design that a worker can build without a guess | 0.10 |
| C7 | Decisions and their owners | 0.05 |
| C8 | Mock shows the visible result | 0.05 |
| C9 | Concision and readability | 0.06 |

## Anchors

### C1 — Fidelity to the target: outcome, D-IDs, non-goals (0.15)

- **1:** The page states both outcomes, records the operator decision to build, maps each of D1 to D10 to a story, and lists the non-goals. No statement contradicts `target.md`.
- **0.5:** Both outcomes are present, but two or more D-IDs have no story, or the non-goals are only implied.
- **0:** The page contradicts `target.md`, reopens the decision to build, or leaves an outcome to be inferred.

### C2 — Current-state claims grounded at `ba4e6d1` (0.14)

- **1:** Every current-state claim that a decision depends on has a citation, and a spot check of at least 5 citations finds them accurate. The page confirms or corrects the claims of the issue comment.
- **0.5:** One decision-bearing claim is uncited, or one citation is wrong.
- **0:** Claims are mostly uncited, or two or more citations are wrong.

### C3 — Control shape and checked state (0.18)

- **1:** The page selects one shape for the return with reasons, and gives a reason to reject at least two other shapes. It states what is checked in Automatic mode, the `aria-checked` value of every option in all four modes, and the accessible name of the closed control in all four modes. It separates mode from theme, and answers the objection of the issue about a fourth state.
- **0.5:** The shape is selected and the Automatic row is clear, but the states of one or more other modes are missing, or only one other shape is considered.
- **0:** The page does not say what the control shows as checked in Automatic mode.

### C4 — Return path complete: every way that Automatic mode can end again (0.17)

- **1:** The page gives the behavior of a return for the same tab, a reload, a legacy stored choice, a second open tab, blocked storage, and each other theme control of the site. Each has a stated mechanism.
- **0.5:** Two of these cases are missing or have no mechanism.
- **0:** The page covers only the removal of the key in the same tab.

### C5 — Explanation copy (0.10)

- **1:** The page gives the exact copy, where and when it shows, how a screen reader gets it, and how its hours stay equal to the constants. The copy names every input of the rule in `src/lib/time-of-day-theme.ts`.
- **0.5:** The copy is exact, but one input is missing, or the link to the constants is not stated.
- **0:** The copy is absent or contradicts the rule.

### C6 — Design that a worker can build without a guess (0.10)

- **1:** The page names each changed file, each new function or component with its inputs and outputs, the order of the steps of a return, and the failure path of each stage.
- **0.5:** The mechanism is clear, but one file, one signature, or one failure path is missing.
- **0:** The design names no mechanism.

### C7 — Decisions and their owners (0.05)

- **1:** The page separates operator decisions from advisor decisions, gives each a reason, and lists each open question or states that none is open.
- **0.5:** The decisions are present, but an owner or a reason is missing.
- **0:** The decisions cannot be found.

### C8 — Mock shows the visible result (0.05)

- **1:** The mock shows the open control in Automatic mode and in one other mode, with the copy, a `PROPOSAL` label, and the files. The mock agrees with C3 and C5.
- **0.5:** The mock shows only one mode, or differs from the design in one detail.
- **0:** No mock and no reason for the omission.

### C9 — Concision and readability (0.06)

- **1:** Each section carries information that no other section repeats. A reader finds each decision in one place.
- **0.5:** Some sections repeat facts or pad the text, but a reader still finds each decision.
- **0:** Repetition or length hides decisions, or two sections state one fact in conflicting ways.

## Grader output format

grader: <id>
score: <0.000–1.000>
C1: <0.000–1.000> — <one-line reason>
...
C9: <0.000–1.000> — <one-line reason>
top_gaps:
1. <criterion> — <gap>
2. <criterion> — <gap>
3. <criterion> — <gap>
citation_errors: <file:line claims checked and found wrong, or none>
