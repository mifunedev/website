# Grades — spec page: Console UTM links

Artifact repository: `ryaneggz/pages`, branch `task/86-console-utm-links`. Rubric and reports: `mifunedev/website`, branch `feat/86-console-utm-links`.

## Round 0 (rubric v1)

Artifact: `console-utm-links/index.html@be85996`. Rubric: v1 at `32adf3a`.
Personas: none
Edits since the previous round: none (baseline)
Graders so far: 3

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.915 |
| R0-G2 | 1 | 0.884 |
| R0-G3 | 1 | 0.926 |

n: 3 · mean: 0.908 · min: 0.884 · max: 0.926 · sd: 0.022

Arithmetic check: all ok
Mean per criterion: C1 0.967 · C2 0.807 · C3 0.920 · C4 0.963 · C5 0.873 · C6 1.000 · C7 0.940 · C8 0.777
First-gap counts: C2 3/3
Top gaps: C2 (0.029), C5 (0.018), C8 (0.016), C3 (0.014)
Verified findings: V1 F6, F7, and the docs-library limit have no checkable citation. V2 The page omits the rule for a missing or malformed `href`, an existing `utm_*` value, a name over 64 characters, and the not-found page. V3 The docs link wrapper, the sidebar classes, and the guard-test match rule have no definition. V4 The page omits link data sources and `ConsoleStartButton` callers — `src/sections/FAQSection.tsx:30-34,68,83,106,116-117`, `src/config/offerings.ts:19-23`, `src/app/pricing/page.tsx:119-127`. V5 Root cause repeats F2 and F4, and A3 repeats the unchanged-URL table. V6 US-002 shows P1, and `prd.json` has priority 2. V7 O4 option B does not name its effect on D6.
Rejected findings: "FAQ answer text in JSON-LD is not listed" — the text is not an `href` or a URL field; the row for `src/data/faqs.ts:99` covers the source.
Rubric review: no learned criterion. Each gap maps to a current criterion, so v1 stays.
Decision: continue

Fix brief, round 1: rubric v1. Targets: C2, C5, C8, C3, C7.
Verified findings: V1 to V7.
Owned write path: `console-utm-links/index.html` in the pages worktree.
Growth allowed: V1 citations, V2 edge rules, V3 definitions, V4 source list. Cut V5 repetition.
Result: V1 to V7 done in pages commit `ab06984`. No skipped finding. The advisor inspected the diff and accepted the fix: one file, and each change maps to a finding.
Words: 5024 → 5131. ste-check exit: not applicable (HTML).

Round 1 is not graded yet. The supervisor paused new rounds for a context compaction.
Findings by the advisor after the fix, for the next fix brief:

- X1 The first risk says that no local test can run. `node --test src/lib/analytics-events.test.ts` imports no package, so only the full test run, lint, and build need the packages.
- X2 The page gives `consoleLinkUrl(href: string | undefined, ...)`, and `prd.md` gives `href: string`. The two must match.
- X3 The `prd.md` snapshot and `STORIES` in the page predate the complete `prd.md`. Refresh both after the PRD rounds end.
