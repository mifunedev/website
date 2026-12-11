# Completeness rubric — Message architecture: budget control and the software factory

Subject: `.agro/tasks/message-architecture/message-spec.md` in `mifunedev/website`.
Evidence base: `mifunedev/agro-console` at commit `51b073889ca93c69545477257cd8fa9511c8a636` (development) for product facts, and `mifunedev/website` at commit `8db8e26adb2d811e848a14df4b19458dd9578b6c` (master) for the current site.

Rubric version: 1.

Purpose: the artifact is a short message spec that helps the target audience decide to choose Mifune Console. Mifune competes more on price over time, but today its principles and strengths must carry the decision. The spec tells two stories: (1) budget control: configurable node lifecycles (auto-pause, wake on request) and how they conserve budget, caps and spend alerts; (2) the "software factory": node selection, brain and hands, apps and domains as one development system. Operator positioning: the 12 one-time free hours are the "try before you buy", because Mifune cannot yet compete on price alone; and "No per-seat fee: invite your whole team free, one shared wallet", with a cost example from public pricing math, not internal notes. For each claim the spec gives the proof from agro-console source or docs and its status (shipped, behind a flag, or not shipped), the audience objections, and where each message lives on the site (home, `/pricing`, `/pricing/compare`, `/services`, docs links). It never promises an unshipped feature. No visitor data exists, so objections are inferences.

## How to score

1. Score each criterion with any value from 0 to 1, with at most 3 decimals (for example 0.725). The 0, 0.5 and 1 anchors below are reference points, not the only allowed values. Interpolate between them by how much of the next anchor the artifact meets.
2. Artifact score = Σ (weight × criterion score). Report it from 0 to 1 with at most 3 decimals.
3. A "grounded" claim about current behavior cites `mifunedev/agro-console` at `51b0738` or `mifunedev/website` at `8db8e26` with a file and line range, and the cited lines support the claim. A claim with no such citation counts as grounded only when the artifact labels it a proposal.
4. Score what the artifact says. Do not credit intent that the artifact does not state.
5. Name the top 3 gaps, highest weight × missing score first.

Weights sum to 1.00.

| ID | Criterion | Weight |
| --- | --- | --- |
| C1 | Scope, goals and non-goals | 0.05 |
| C2 | Accuracy against source: claims grounded at `51b0738` and `8db8e26` | 0.13 |
| C3 | Target audience, objections and resonance | 0.12 |
| C4 | Budget-control story | 0.12 |
| C5 | Software-factory story | 0.12 |
| C6 | Pricing competitiveness framing | 0.12 |
| C7 | Placement map across the site | 0.11 |
| C8 | Search and AI-engine optimization | 0.08 |
| C9 | Measurable success checks for the build | 0.05 |
| C10 | Concision and readability | 0.04 |
| C11 | Open operator decisions and limitations | 0.06 |

## Anchors

### C1 — Scope, goals and non-goals (0.05)

- **1:** The artifact states the goal (help the target audience choose Mifune Console through the two stories), the in-scope surfaces (home, `/pricing`, `/pricing/compare`, `/services`, docs links), and explicit non-goals (for example: no rate change, no page build in this task, no promise of unshipped features).
- **0.5:** Goal and scope are stated, but non-goals are absent or only implied.
- **0:** Scope must be inferred from scattered text.

### C2 — Accuracy against source: claims grounded at `51b0738` and `8db8e26` (0.13)

Sample every product claim and every "today", "current" or "already" claim about the site.

- **1:** Every product claim has an agro-console `51b0738` file:line citation, every claim about the current site has a website `8db8e26` file:line citation (or names a live measurement and its method), each claim carries a status (shipped, behind a named flag with its default, or not shipped), and a spot check of at least 5 citations finds them accurate. No proposed copy states a flagged or unshipped feature as available.
- **0.5:** Most claims cite sources, but at least one claim is uncited or has no status, or one citation is wrong, stale or does not support its claim.
- **0:** Claims are mostly uncited, two or more citations are wrong, or proposed copy presents an unshipped or flagged feature as available.

### C3 — Target audience, objections and resonance (0.12)

- **1:** The artifact names the target audience with a cited source in either repository, lists the audience's ordered decision questions, names the objection at each step (for example cost risk, lock-in, "why not a plain VPS", trust in an early product) with the message and proof that answers it, and writes each message in the audience's terms (an outcome the reader wants, not a feature name). It labels the objections as inferred from source, not from visitor data.
- **0.5:** Audience and objections are given, but the order, the answer to each objection, the audience-terms wording, or the inference label is missing.
- **0:** No audience or objections, or generic ones that do not use either repository.

### C4 — Budget-control story (0.12)

- **1:** The story gives a one-line message and its supporting claims, each with proof and status: per-second billing, auto-pause (idle rule, defaults, ranges), wake on request (opt-in, who can wake), pause allowances, the cap that exists and its exact scope, the alerts that exist (and, plainly, that the monthly budget is display only and sends no alert), and the 12 one-time free hours. It shows with one worked example how a lifecycle setting lowers a monthly bill, using public rates with the source named.
- **0.5:** The story is present, but a supporting claim lacks proof or status, the worked example is missing, or the limits of the cap and the budget are not stated.
- **0:** The budget-control story is absent or rests on unshipped features.

### C5 — Software-factory story (0.12)

- **1:** The story gives a one-line message that makes node selection, brain and hands, and apps and domains read as one development system, with a concrete flow (a brain plans, hands run work, results are reached by the operator), each part with proof and status. Flagged parts (apps, aliases, custom domains) are labeled as preview or not yet available, and the story still holds with only shipped parts. It states what is different from a single VPS or a hosted coding agent.
- **0.5:** The parts are listed with proof, but the one-system flow, the difference from alternatives, or the status of flagged parts is missing.
- **0:** The software-factory story is absent, or it presents flagged parts as available.

### C6 — Pricing competitiveness framing (0.12)

- **1:** The artifact states plainly that Mifune does not win on price alone today and cites the compare data that shows it, frames the 12 one-time free hours as "try before you buy" (no card, reviewed beta), carries "No per-seat fee: invite your whole team free, one shared wallet" with a team cost example computed from public rates (each input and its source shown, no internal notes), and names where a cheaper alternative is the better fit. Every price and number traces to a named source.
- **0.5:** Two or three of these elements are present, or a number is untraced, or the seat example uses an internal source.
- **0:** Price framing is absent, overclaims price leadership, or a number contradicts the source.

### C7 — Placement map across the site (0.11)

- **1:** For each surface (home, `/pricing`, `/pricing/compare`, `/services`, docs links) the artifact names what the surface says today (cited), which message and claims it carries after the change, the exact proposed copy or a precise edit with a word budget, and the order in which a visitor meets each message. No message is repeated on a surface without a reason, and each surface links to the proof.
- **0.5:** Most surfaces are mapped, but copy, the current-state citation, word budgets, or the visitor order are missing for some.
- **0:** No placement map, or one that does not name the surfaces.

### C8 — Search and AI-engine optimization (0.08)

- **1:** The artifact names target queries per story, the page that answers each query, proposed titles and descriptions, structured data or FAQ entries, and the `llm.txt` lines, with one consistent set of terms (for example "auto-pause", "wake on request", "brain and hands") across pages, and it states how the change keeps current search signals (canonical URLs, existing titles it replaces).
- **0.5:** Some of these are given, but query targets, metadata copy, `llm.txt`, or term consistency is missing.
- **0:** Search and AI-engine optimization is not addressed.

### C9 — Measurable success checks for the build (0.05)

- **1:** The artifact lists binary checks the build PR can run per page (for example: string present in server HTML, word counts, a claim has a status label, a `git grep` for banned unshipped phrases, a screenshot at 1280 and 390 px), and names the tests or drift checks that pin the facts it uses.
- **0.5:** Checks are given but some are not binary, or pinned facts are named without the test files.
- **0:** No success checks.

### C10 — Concision and readability (0.04)

- **1:** Each section carries information that no other section repeats. A reader finds each decision in one place.
- **0.5:** Some sections repeat facts or pad the text, but a reader still finds each decision.
- **0:** Repetition or length hides decisions, or two sections state one fact in conflicting ways.

### C11 — Open operator decisions and limitations (0.06)

- **1:** Each choice the source does not settle is listed as a decision with options and a recommendation, decisions already made by the operator are recorded as made, and the limitations (no visitor data; source facts that conflict, such as stale docs) are stated with their effect on the spec.
- **0.5:** Decisions or limitations are listed, but options, recommendations, or the effect are missing.
- **0:** No decisions or limitations.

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
C10: <0.000–1.000> — <one-line reason>
C11: <0.000–1.000> — <one-line reason>
top_gaps:
1. <criterion> — <gap>
2. <criterion> — <gap>
3. <criterion> — <gap>
citation_errors: <file:line claims checked and found wrong, or none>
