# Completeness rubric — Support page clarity redesign

Subject: `.agro/tasks/support-page-clarity/redesign.md` in `mifunedev/website`.
Evidence base: `mifunedev/website` at commit `54a8df5a899bf4c0a786ce89084464ae81d7a171` (master).

Rubric version: 1.

Purpose: the operator's scalar is maximum decision-relevant information and alignment for the least reading. The artifact is a redesign spec for the support page (`/services`: `src/app/services/page.tsx` and `src/app/services/layout.tsx`), guided by expert design judgment. It makes the decision to request Mifune engineering support as easy as possible for the target audience, makes clear who can buy it (Console customers), what it covers, how an engagement starts and how it is priced or scoped, moves free visitors toward a paid path with clarity, and keeps or improves search and AI-engine optimization.

## How to score

1. Score each criterion with any value from 0 to 1, with at most 3 decimals (for example 0.725). The 0, 0.5 and 1 anchors below are reference points, not the only allowed values. Interpolate between them by how much of the next anchor the artifact meets.
2. Artifact score = Σ (weight × criterion score). Report it from 0 to 1 with at most 3 decimals.
3. A "grounded" claim about current behavior cites `mifunedev/website` at `54a8df5` with a file and line range, and the cited lines support the claim. A claim with no such citation counts as grounded only when the artifact labels it a proposal.
4. Score what the artifact says. Do not credit intent that the artifact does not state.
5. Name the top 3 gaps, highest weight × missing score first.

Weights sum to 1.00.

| ID | Criterion | Weight |
| --- | --- | --- |
| C1 | Scope, goals and non-goals | 0.06 |
| C2 | Current-state claims grounded at `54a8df5` | 0.10 |
| C3 | Audience and reverse-engineered decision path | 0.14 |
| C4 | Hero redesign: exact copy, budget, fold | 0.14 |
| C5 | Section-by-section redesign below the hero | 0.12 |
| C6 | Every proposed number and fact traced to source | 0.10 |
| C7 | Fact preservation and destination of removed detail | 0.08 |
| C8 | Measurable success checks and affected tests | 0.08 |
| C9 | Concision and readability | 0.05 |
| C10 | Open operator decisions | 0.07 |
| C11 | Search and AI-engine optimization | 0.06 |

## Anchors

### C1 — Scope, goals and non-goals (0.06)

- **1:** The artifact states the goal (the operator's scalar and free-to-paid clarity), the in-scope sections and any section order change, and explicit non-goals (for example: no rate change, no home or pricing page change).
- **0.5:** Goal and scope are stated, but non-goals are absent or only implied.
- **0:** Scope must be inferred from scattered text.

### C2 — Current-state claims grounded at `54a8df5` (0.10)

Sample every "today", "current" or "already" claim, including word counts of the live page.

- **1:** Every current-state claim that a design decision depends on has a `54a8df5` file:line citation (or names the live measurement and its method), and a spot check of at least 5 citations finds them accurate.
- **0.5:** Most such claims cite sources, but at least one decision-bearing claim is uncited, or one citation is wrong, stale or does not support its claim.
- **0:** Current-state claims are mostly uncited, or two or more citations are wrong.

### C3 — Audience and reverse-engineered decision path (0.14)

- **1:** The artifact names the target audience with a cited source in the repository, lists the ordered questions a visitor must answer to request engineering support (or to choose Console or AGRO instead), names the objection that stops the visitor at each step, maps each step to the page element that answers it, and names the free-to-paid path (where a free or self-hosted visitor learns that support needs a Console account, how scope and cost are set, and how to start).
- **0.5:** Audience and questions are given, but the order, the objections, the mapping to page elements, or the free-to-paid path is missing or not grounded.
- **0:** No audience or decision path, or a generic one that does not use the repository.

### C4 — Hero redesign: exact copy, budget, fold (0.14)

- **1:** The artifact gives the exact proposed hero copy (eyebrow, headline, subline, facts, CTA labels), a word budget that the copy meets (counted with a stated rule), a layout per breakpoint, and states that the value statement and the primary CTA are visible at 390x844 without a scroll; each kept or cut hero sentence is named with a reason.
- **0.5:** Proposed hero copy and layout are given, but the word count, the mobile fold claim, or the reasons for cuts are missing.
- **0:** The hero is critiqued but no replacement copy and layout are given.

### C5 — Section-by-section redesign below the hero (0.12)

- **1:** Each current support page section below the hero is accounted for (kept, shortened, merged, moved or cut) with a reason tied to a C3 question; each kept or changed section has exact proposed copy or a precise edit and a counted word budget; the total page word count before and after is given.
- **0.5:** Most sections are accounted for, but copy, budgets, or the before and after total are missing for some.
- **0:** Sections below the hero are not addressed.

### C6 — Every proposed number and fact traced to source (0.10)

- **1:** Every price, limit, and product fact in the proposed copy names the constant, helper or data file it comes from, and none is invented or contradicts the source.
- **0.5:** Most numbers are traced, but one or more are untraced or approximate without saying so.
- **0:** Numbers are untraced, or one contradicts the source.

### C7 — Fact preservation and destination of removed detail (0.08)

- **1:** For each removed or shortened fact, the artifact names its destination (another page, FAQ, docs, or deleted with a reason), and it names the facts that tests or drift checks pin (file and test) and how each stays true.
- **0.5:** Destinations are given for most facts, or pinned facts are named without the test files.
- **0:** Facts are removed with no destination, or pinned facts are ignored.

### C8 — Measurable success checks and affected tests (0.08)

- **1:** The artifact gives at least three binary checks that can be measured on a local production render (for example hero word count, page word count, value statement and CTA above the fold at 390x844), names the tests and checks the change touches, and covers accessibility (keyboard, contrast in light and dark).
- **0.5:** Some checks are given, but they are not binary, or tests or accessibility are missing.
- **0:** No measurable check.

### C9 — Concision and readability (0.05)

- **1:** Each section carries information that no other section repeats. A reader finds each decision in one place.
- **0.5:** Some sections repeat facts or pad the text, but a reader still finds each decision.
- **0:** Repetition or length hides decisions, or two sections state one fact in conflicting ways.

### C10 — Open operator decisions (0.07)

- **1:** The artifact lists each choice that the operator must make (for example cutting a section, a CTA change, a headline change), each with a recommendation and its trade-off, and it makes no such choice silently.
- **0.5:** Decisions are listed but without recommendations, or one operator-level choice is made silently.
- **0:** No decisions section, and operator-level choices are made silently.

### C11 — Search and AI-engine optimization (0.06)

- **1:** The artifact names the current title, meta description, H1, JSON-LD blocks and `llm.txt` coverage with citations, states the effect of the redesign on each (unchanged or changed, with exact new text), keeps each fact that answer engines quote crawlable, and gives a binary check for the structured data.
- **0.5:** SEO is addressed, but one of metadata, H1, JSON-LD or `llm.txt` is missing, or the effect is stated without exact text.
- **0:** Search and AI-engine effects are not addressed.

## Grader output format

grader: <id>
score: <0.000–1.000>
C1: <0.000–1.000> — <one-line reason>
...
C11: <0.000–1.000> — <one-line reason>
top_gaps:
1. <criterion> — <gap>
2. <criterion> — <gap>
3. <criterion> — <gap>
citation_errors: <file:line claims checked and found wrong, or none>
