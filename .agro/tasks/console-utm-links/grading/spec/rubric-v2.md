# Completeness rubric — spec page: Console UTM links

Subject: `console-utm-links/index.html` in the operator's private spec repository.
Purpose: the operator reads the page and approves, changes, or rejects the plan without a read of the code.
Evidence base: `mifunedev/website` at commit `63721532bbbd268526112c34c01420c3749b010b` (`origin/master`). Reference files on the task branch: `.agro/tasks/console-utm-links/target.md`, `.agro/tasks/console-utm-links/operator-decisions.md`, and `.agro/tasks/console-utm-links/evidence/inventory.md`.

Rubric version: 2. Change from version 1: the operator decided the 4 questions of `target.md` on 2026-12-28, so criterion C4 scores the record of the decisions and not a list of open options. The reference files add `operator-decisions.md`. Each weight and each other anchor is the same as in version 1.

## How to score

1. Score each criterion with any value from 0 to 1, with at most 3 decimals (for example 0.725). The 0, 0.5 and 1 anchors below are reference points, not the only allowed values. Interpolate between them by how much of the next anchor the artifact meets.
2. Artifact score = Σ (weight × criterion score). Report it from 0 to 1 with at most 3 decimals.
3. A "grounded" claim about current behavior cites `mifunedev/website` at `6372153` with a file and line range, and the cited lines support the claim. A measured claim (a count, a size, a cost, or a timing) can cite the reproducible command that produces the measurement in place of a file and line range only when a grader can check the command: the command uses only `git show`, `git ls-tree`, `git grep`, and, for a PR artifact only, `git diff <base-sha>...<head-sha>`, at `6372153`, which a grader can run, or the artifact cites the committed output of the command with a file and line range. A command citation that a grader cannot check is not grounded. A claim with no such citation counts as grounded only when the artifact labels it a proposal.
4. Score what the artifact says. Do not credit intent that the artifact does not state.
5. Name the top 3 gaps, highest weight × missing score first.

Weights sum to 1.00.

| ID | Criterion | Weight |
| --- | --- | --- |
| C1 | Fidelity to the target: outcome, D-IDs, non-goals | 0.18 |
| C2 | Current-state claims grounded at `6372153` | 0.15 |
| C3 | Complete Console link inventory | 0.17 |
| C4 | Operator decisions | 0.18 |
| C5 | Design that a worker can build without a guess | 0.14 |
| C6 | Mock shows the visible result | 0.06 |
| C7 | Stories, board, and schedule agree with the plan | 0.05 |
| C8 | Concision and readability | 0.07 |

## Anchors

### C1 — Fidelity to the target (0.18)

- **1:** The page states the outcome, maps each of D1 to D8 to a story, and lists the non-goals. No statement contradicts `target.md`.
- **0.5:** The outcome is present, but two or more D-IDs have no story, or the non-goals are only implied.
- **0:** The page contradicts `target.md`, or the outcome must be inferred.

### C2 — Current-state claims grounded at `6372153` (0.15)

- **1:** Every current-state claim that a decision depends on has a citation, and a spot check of at least 5 citations finds them accurate.
- **0.5:** One decision-bearing claim is uncited, or one citation is wrong.
- **0:** Claims are mostly uncited, or two or more citations are wrong.

### C3 — Complete Console link inventory (0.17)

- **1:** The page lists each source location that can render a Console link. The list includes shared components, FAQ data, Markdown content, docs navigation, and legal links. It also lists each Console URL that stays untagged, with the reason. A `git grep` at `6372153` finds no missing location.
- **0.5:** One or two locations are missing, or the untagged URLs have no reason.
- **0:** The page lists only the obvious buttons.

### C4 — Operator decisions (0.18)

- **1:** The page records each of the 4 decisions of `operator-decisions.md` as an operator decision, with the selected answer and its consequence. The naming scheme has example values for the home page, a nested page, a blog post, and a docs page. The page separates operator decisions from decisions that the advisor made. The page states what the Console does with the tags today. The page states that plan approval is still open.
- **0.5:** Each decision is present, but one has no consequence, or the page shows a decided question as open, or the scheme has no example values.
- **0:** A decision is missing, or the page contradicts a decision.

### C5 — Design that a worker can build without a guess (0.14)

- **1:** The page gives the exact tag rule and the function and component names with their inputs and outputs. The page gives the behavior for a kept query, a fragment, and a non-Console URL. The page gives the failure path of each stage. Each type of location in C3 has a stated change.
- **0.5:** The rule is clear, but one type of location has no stated change, or edge cases are missing.
- **0:** The design names no mechanism.

### C6 — Mock shows the visible result (0.06)

- **1:** The mock shows before and after `href` values for at least a shared link, a page button, a link with a query, and a link with a fragment, each with a `PROPOSAL` label and its files.
- **0.5:** The mock shows only one type of link.
- **0:** No mock and no reason for the omission.

### C7 — Stories, board, and schedule agree with the plan (0.05)

- **1:** The story IDs, titles, criteria, files, and dependencies match `prd.md` in the snapshot at the same commit, and each status is backlog before approval.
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
