# Grades: spec page

The page is in the operator's private spec repository, on the advisor's branch. Each round pins a commit of that branch.

## Round 0 (rubric v1)

Artifact: `mifune-principles-page/index.html@56533a5c1454007c7d6e031c9733b59f7b7c121e`. Rubric: v1 at `881bf2f`.
Personas: none
Edits since the previous round: none (baseline)
Graders so far: 3

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.909 |
| R0-G2 | 1 | 0.927 |
| R0-G3 | 1 | 0.906 |

n: 3 · mean: 0.914 · min: 0.906 · max: 0.927 · sd: 0.011

Arithmetic check: all ok
Mean per criterion: C1 0.960 · C2 0.807 · C3 0.973 · C4 0.923 · C5 0.887 · C6 0.973 · C7 0.970 · C8 0.803
First-gap counts: C2 3/3
Top gaps: C2 (0.029), C4 (0.014), C5 (0.014), C8 (0.014)
Verified findings: the `/socials` claim has no citation (`src/app/socials/layout.tsx:4-11`, `src/app/layout.tsx:71-78`). "Each file lists the top-level pages" is false (`scripts/generate-llm-txt.mjs:162-171` has no `/socials`, `src/app/sitemap.ts:10-47` has no `/case-studies`). The label D has two meanings. Decision 5 names no site pattern, and decision 3 gives no reason against "no entry". The contract omits the page shell, the card classes, and three metadata values. The page omits the limit of the privacy check. Mock M1 omits the navigation bar and the footer.
Rejected findings: priority P1 for both stories. P1 is the severity field of the page template, and `prd.json` holds the order.
Decision: continue

Fix brief, round 1: rubric v1. Targets: C2, C4, C5, C8, C3, C6.
Verified findings: each finding of round 0 above, with its source location.
Owned write path: `mifune-principles-page/index.html` in the spec repository.
Growth allowed: citations and reasons for C2 and C4, contract values for C5, and one sentence for C3, because each fills a named gap.
