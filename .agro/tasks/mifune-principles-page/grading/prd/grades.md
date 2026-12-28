# Grades: prd.md

## Round 0 (rubric v1)

Artifact: `prd.md@81e1ce7b04a899e2b0374f8bd59ab756a1589d0d`. Rubric: v1 at `881bf2f`.
Personas: none
Edits since the previous round: none (baseline)
Graders so far: 3

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.900 |
| R0-G2 | 1 | 0.917 |
| R0-G3 | 1 | 0.939 |

n: 3 · mean: 0.919 · min: 0.900 · max: 0.939 · sd: 0.020

Arithmetic check: all ok
Mean per criterion: C1 0.977 · C2 0.907 · C3 0.810 · C4 0.953 · C5 0.960 · C6 0.967 · C7 0.850
First-gap counts: C3 2/3, C2 1/3
Top gaps: C3 (0.038), C2 (0.014), C7 (0.009), C4 (0.007)
Verified findings: the browser criterion expects 7 `h2` headings on the page, but the footer has 4 more (`src/sections/FooterSection.tsx:32,70,108,138`), so the criterion would fail on a correct page. The criterion names no serve command (`package.json:12`). The field filter of the source match has no definition. Three claims have no citation: the HTTP 404 of the route, no link to the source repository, and the private registry (`package-lock.json:3122-3124`). Decision 4 does not mention `src/app/opengraph-image.png`. The no-change list omits other files with route literals (`src/sections/FAQSection.tsx:43`, `src/lib/schema.ts:118`). Line 46 says that the test pins the text fields, but the test checks only that they are non-empty. AC1 to AC3 repeat US-002.
Rejected findings: Out of Scope repeats `target.md`. The plan template requires the section, and a worker reads the plan alone.
Decision: continue

Fix brief, round 1: rubric v1. Targets: C3, C2, C7, C4, C6.
Verified findings: each finding of round 0 above, with its source location.
Owned write path: `prd.md`, and `prd.json` through a mechanical export of the stories.
Growth allowed: the serve command, the filter definition, citations, and the reasons for no change, because each fills a named gap.
