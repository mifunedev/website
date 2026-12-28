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
Result: accepted at `174fdd4b81eda99601e77d2fbe82fff5dc72aaff`. Each finding holds at the source, and the privacy check prints 0 matches.
Words: 2038 before and 2177 after (`wc -w`). ste-check exit: 0. The growth fills the named gaps.

## Round 1 (rubric v1)

Artifact: `prd.md@174fdd4b81eda99601e77d2fbe82fff5dc72aaff`. Rubric: v1 at `881bf2f`.
Personas: none
Edits since the previous round: the round 1 fix
Graders so far: 6

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.936 |
| R1-G2 | 1 | 0.894 |
| R1-G3 | 1 | 0.914 |

n: 3 · mean: 0.915 · min: 0.894 · max: 0.936 · sd: 0.021 · delta: -0.004 · spread: 0.021

Arithmetic check: all ok
Saved report: `R1-G2.txt` omits two quoted titles of the website, at two `[quoted title omitted]` marks. All other text is the text of the grader.
Mean per criterion: C1 0.973 · C2 0.753 · C3 0.920 · C4 0.947 · C5 0.957 · C6 0.957 · C7 0.853
First-gap counts: C2 3/3
Decision: stop

Outcome: `STOP-CONVERGED` under rubric v1. The verified defects below go to the correctness channel.

Correctness fix brief: rubric v1. Defects:

1. Decision 4 says that a shared `/socials` link shows the title of the home page. The link shows the default title of the site (`src/app/layout.tsx:71-78`). The home page sets its own title (`src/app/page.tsx:20-37`). The spec page has the same claim.
2. Decision 4 rejects breadcrumb data because the page is top-level. `/blog` is top-level and has breadcrumb data (`src/app/blog/page.tsx:81`).
3. Decision 4 uses a live measurement and an uncited inheritance claim. A reader cannot check either claim at `ba4e6d1`.
4. The no-change list says that it holds the files that scan `src`, but it omits `src/lib/analytics-events.test.ts:165-181`.
5. The spec page has the old `h2` criterion of US-002.

Owned write paths: `prd.md` for defects 1 to 4, and `mifune-principles-page/index.html` in the spec repository for defects 1 and 5.
Growth allowed: none.
