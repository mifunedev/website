# PRD: Message architecture for budget control and the software factory

Status: IN REVIEW

## User Stories

### US-001: Message spec for the two stories

**Description:** As the operator, I want one sourced message spec for budget control and the software factory, so that a later PR builds the site copy without new research.

**Acceptance Criteria:**

- [x] `message-spec.md` states the claims of each story with a proof (agro-console at `51b0738` or website at `8db8e26`, file:line) and a status (SHIPPED, FLAGGED, NOT SHIPPED).
- [x] No flagged or unshipped feature is presented as available.
- [x] It lists the target-audience questions and objections, labeled as inferences (no visitor data exists).
- [x] It maps each message to home, `/pricing`, `/pricing/compare`, `/services` and the docs links, with exact copy and word budgets.
- [x] It frames the 12 one-time free hours as try before you buy, and carries "No per-seat fee: invite your whole team free, one shared wallet" with a 3-teammate example from public pricing data only.
- [x] It gives search and AI-engine work: target queries, descriptions, FAQ entries, `llm.txt` lines and one term list.
- [x] It lists open operator decisions (D1-D11) and limitations (L1-L9).

### US-002: Grade to convergence

**Description:** As the operator, I want the spec graded by an independent council against a frozen rubric, so that I accept it on evidence.

**Acceptance Criteria:**

- [x] `rubric.md` v1 covers resonance, accuracy against source, pricing competitiveness framing, and search/AI-engine optimization, and was committed before the baseline round.
- [x] Each round has 10 grader reports in `reports/r<k>/`, checked with `reports.mjs`, and a `grades.md` section with `stats.mjs` output.
- [x] The run ends in `STOP-CONVERGED` or `STOP-OPERATOR`, and each verified defect after the stop is fixed (correctness channel).

## Summary

The site under-tells two strengths that must carry the choice while Mifune does not win on price: budget control (auto-pause, wake on request, the `n8` ceiling, real alerts) and the software factory (node sizes, brain and hands, one console). This task writes the message spec only. Item C builds it page by page.

## Key Integration Points

| File | Role |
|---|---|
| `.agro/tasks/message-architecture/message-spec.md` | The spec |
| `.agro/tasks/message-architecture/rubric.md` | Frozen rubric v1 |
| `.agro/tasks/message-architecture/grades.md` | Round records and decisions |
| `.agro/tasks/message-architecture/reports/` | Grader reports R0-R3 |

## Out of Scope

- Page edits, rate changes and agro-console changes. Item C builds §7.

## Lessons

- L1: No visitor data exists. The audience questions and their order are inferences from source (spec L1). Item C must measure them.
- L2: Most verified findings were citation precision, not wrong facts. A fixed rule "one claim, one file:line that holds it" in the author brief would have cut a round.
- L3: Each grading round found one or two real source-vs-site conflicts that the author missed (cold-tier wake, older-agent idle rule, boat seat hours). Independent graders that read source at a pinned SHA are worth the cost on claims copy.
- L4: The site already states "the `n8` node keeps running" with no agro-console source (spec L9). Item C needs that proof before it repeats the claim.
