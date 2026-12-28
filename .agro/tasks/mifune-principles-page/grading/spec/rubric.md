# Completeness rubric — spec page: Mifune principles page

Subject: `mifune-principles-page/index.html` in the operator's private spec repository.
Purpose: the operator reads the page and approves, changes, or rejects the plan without a read of the code.
Evidence base: `mifunedev/website` at commit `ba4e6d18bc6fb4c24d16a01c047f773bdd82a66e` (`origin/master`). Reference files on the task branch: `.agro/tasks/mifune-principles-page/target.md` and `.agro/tasks/mifune-principles-page/source-text.md`. A grader never opens the source repository.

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
| C1 | Fidelity to the target: outcome, D-IDs, non-goals | 0.20 |
| C2 | Current-state claims grounded at `ba4e6d1` | 0.15 |
| C3 | Source text and text boundary | 0.17 |
| C4 | Decisions and open operator decisions | 0.18 |
| C5 | Design that a worker can build without a guess | 0.12 |
| C6 | Mock shows the visible result | 0.06 |
| C7 | Stories, board, and schedule agree with the plan | 0.05 |
| C8 | Concision and readability | 0.07 |

## Anchors

### C1 — Fidelity to the target (0.20)

- **1:** The page states the outcome, maps each of D1 to D5 to a story, and lists the non-goals. No statement contradicts `target.md`.
- **0.5:** The outcome is present, but one or two D-IDs have no story, or the non-goals are only implied.
- **0:** The page contradicts `target.md`, or the outcome must be inferred.

### C2 — Current-state claims grounded at `ba4e6d1` (0.15)

- **1:** Every current-state claim that a decision depends on has a citation, and a spot check of at least 5 citations finds them accurate.
- **0.5:** One decision-bearing claim is uncited, or one citation is wrong.
- **0:** Claims are mostly uncited, or two or more citations are wrong.

### C3 — Source text and text boundary (0.17)

- **1:** Each principle field that the page shows equals `source-text.md`. The page states that the website copies each field verbatim, names the public and the private parts without private content, and names the check that proves each side.
- **0.5:** The boundary is stated, but one check is missing, or one shown field differs from `source-text.md`.
- **0:** The page shows source text that `source-text.md` does not hold, or states no boundary.

### C4 — Decisions and open operator decisions (0.18)

- **1:** The page answers each of the 5 decisions of `target.md` with one selected option, at least one rejected option, and a reason that an existing site pattern supports. The page states which operator decisions are open, or states that none is open.
- **0.5:** Each decision has an answer, but one or two have no reason or no rejected option.
- **0:** A decision has no answer.

### C5 — Design that a worker can build without a guess (0.12)

- **1:** The page names each new or changed file, the shape of the content data, the order of the parts of the page, the exact source statement, the metadata values, and the exact sitemap, footer, and `llm.txt` entries. The page gives the failure path of each stage.
- **0.5:** One or two of these items are missing.
- **0:** The design names no files.

### C6 — Mock shows the visible result (0.06)

- **1:** The mock shows the page with its heading, at least one complete principle, the source statement, and the navigation entry, each with a `PROPOSAL` label and its files.
- **0.5:** One of these items is missing.
- **0:** No mock and no reason for the omission.

### C7 — Stories, board, and schedule agree with the plan (0.05)

- **1:** The story IDs, titles, files, and dependencies match `prd.md` in the snapshot at the same commit, and each status is backlog before the build.
- **0.5:** One field differs.
- **0:** A story is missing or has a status that `prd.json` does not support.

### C8 — Concision and readability (0.07)

- **1:** Each section carries information that no other section repeats. A reader finds each decision in one place.
- **0.5:** Some sections repeat facts or pad the text, but a reader still finds each decision.
- **0:** Repetition or length hides decisions, or two sections state one fact in conflicting ways.

## Grader output format

grader: <id>
score: <0.000–1.000>
C1: <0.000–1.000> — <one-line reason>
...
C8: <0.000–1.000> — <one-line reason>
top_gaps:
1. <criterion> — <gap>
2. <criterion> — <gap>
3. <criterion> — <gap>
citation_errors: <file:line claims checked and found wrong, or none>
