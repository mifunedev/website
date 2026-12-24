# Completeness rubric — YouTube demos playlist spec

Subject: `council.md`, `prd.md`, and `prd.json` in `.agro/tasks/youtube-demos-playlist/` of `mifunedev/website`, graded as one spec. Purpose: let the operator approve the plan, let a worker with no other context build it, and let the operator create the playlist and launch the link.
Evidence base: `mifunedev/website` at commit `b1cfc0427c4d279e156cd3fc3952a1185ea97b95` (master).

Rubric version: 1.

## How to score

1. Score each criterion with any value from 0 to 1, with at most 3 decimals (for example 0.725). The 0, 0.5 and 1 anchors below are reference points, not the only allowed values. Interpolate between them by how much of the next anchor the artifact meets.
2. Artifact score = Σ (weight × criterion score). Report it from 0 to 1 with at most 3 decimals.
3. A "grounded" claim about current behavior cites `mifunedev/website` at `b1cfc04` with a file and line range, and the cited lines support the claim. A claim with no such citation counts as grounded only when the artifact labels it a proposal. A file that states once that its citations refer to `b1cfc04` meets the commit part of this rule.
4. Score what the artifact says. Do not credit intent that the artifact does not state.
5. Name the top 3 gaps, highest weight × missing score first.

Weights sum to 1.00.

| ID | Criterion | Weight |
| --- | --- | --- |
| C1 | Scope, goals and non-goals | 0.08 |
| C2 | Current-state claims grounded at `b1cfc04` | 0.14 |
| C3 | Council comparison, recommendation and dissent | 0.14 |
| C4 | Stories and binary acceptance criteria | 0.13 |
| C5 | Single source of truth and one-line launch | 0.12 |
| C6 | Empty-playlist prevention and operator setup guide | 0.12 |
| C7 | Placement, copy and accessibility design | 0.08 |
| C8 | Test plan and manual visual evidence | 0.08 |
| C9 | Open operator decisions | 0.05 |
| C10 | Consistency across files and concision | 0.06 |

## Anchors

### C1 — Scope, goals and non-goals (0.08)

- **1:** The spec states the goal, the files and surfaces that change, the surfaces that do not change, and explicit exclusions.
- **0.5:** Goal and scope are stated, but unchanged surfaces or exclusions are absent or only implied.
- **0:** Scope must be inferred from scattered text.

### C2 — Current-state claims grounded at `b1cfc04` (0.14)

Sample every "today", "current" or "already" claim.

- **1:** Every current-state claim that a design decision depends on has a file:line citation at `b1cfc04`, and a spot check of at least 5 citations finds them accurate.
- **0.5:** Most such claims cite sources, but at least one decision-bearing claim is uncited, or one citation is wrong, stale or does not support its claim.
- **0:** Current-state claims are mostly uncited, or two or more citations are wrong.

### C3 — Council comparison, recommendation and dissent (0.14)

- **1:** The council brief names three lenses, compares Option A, Option B and no-change with evidence, compares candidate placements, gives one recommendation with tradeoffs, and records each dissent with a disposition, unknowns, a falsifier, and the coverage limits.
- **0.5:** The options and a recommendation are present, but one of these is absent: placement comparison, dissent with disposition, falsifier, or coverage limits.
- **0:** The brief gives a recommendation with no comparison of options.

### C4 — Stories and binary acceptance criteria (0.13)

- **1:** Each story fits one focused session, names its files or insertion point, and has criteria that a worker can check with a command or an observation that has one pass result. Story order and dependencies are explicit. Operator-owned criteria carry the `external` label.
- **0.5:** Stories exist, but at least two criteria are not binary, cannot be executed as written, or depend on an unstated step.
- **0:** Criteria are mostly subjective or absent.

### C5 — Single source of truth and one-line launch (0.12)

- **1:** One module and one export hold the playlist URL. The spec shows the exact one-line launch edit, gives a check that finds duplicates, defines behavior for unset, valid and malformed values, and shows that no test or generated file needs a second edit at launch.
- **0.5:** One source exists, but the malformed-value behavior, the duplicate check, or the proof of a one-line edit is absent.
- **0:** The URL has two or more sources, or the launch edit is undefined.

### C6 — Empty-playlist prevention and operator setup guide (0.12)

- **1:** The spec states how a visitor cannot reach an empty playlist before launch, what the code cannot detect, a pre-launch check, a rollback, and ordered YouTube steps with title, description, visibility, order and minimum content.
- **0.5:** Prevention and a guide exist, but the rollback, the limit of the code, or one of the listed playlist settings is absent, or a step cannot be followed as written.
- **0:** No setup guide exists, or the design allows a link to an empty playlist before launch.

### C7 — Placement, copy and accessibility design (0.08)

- **1:** The spec gives the exact insertion point, the exact visible label, the accessible name, link attributes, icon, style source, touch size, focus behavior, and the behavior on narrow screens, and states how the link avoids competition with the Console button.
- **0.5:** Placement and label are exact, but two or more of the other items are absent.
- **0:** Placement or label is undefined.

### C8 — Test plan and manual visual evidence (0.08)

- **1:** The plan maps test files and cases to behaviors for unset, valid and malformed values, names the repository gates to run, and has an evidence story with both states, widths, output paths, and a restore step.
- **0.5:** Tests or evidence are present, but one state, the gates, or the restore step is absent.
- **0:** No test plan or no visual evidence story exists.

### C9 — Open operator decisions (0.05)

- **1:** Each open decision is a question with a recommended default and the time when it is needed, the exact playlist URL is among them, and the spec states which decisions block work.
- **0.5:** Decisions are listed, but some have no default or no timing.
- **0:** Open decisions are hidden in the text or absent.

### C10 — Consistency across files and concision (0.06)

- **1:** `council.md`, `prd.md` and `prd.json` agree on names, values, stories and criteria. A reader finds each decision in one place, and repetition does not hide a decision.
- **0.5:** The files agree on decisions, but some text repeats at length, or one minor mismatch exists.
- **0:** Two files state one fact in conflicting ways that would change the build.

## Grader output format

grader: <id>
score: <0.000–1.000>
C1: <0.000–1.000> — <one-line reason>
...
C10: <0.000–1.000> — <one-line reason>
top_gaps:
1. <criterion> — <gap>
2. <criterion> — <gap>
3. <criterion> — <gap>
citation_errors: <file:line claims checked and found wrong, or none>
