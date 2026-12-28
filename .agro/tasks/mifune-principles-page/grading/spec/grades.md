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
Result: accepted at `d38e52546449a80b07446b3814ec7dc412dd4e8c`. Each citation holds at the source, and the privacy check prints 0 matches.
Words: 5504 before and 5504 after (`wc -w`).

## Round 1 (rubric v1)

Artifact: `mifune-principles-page/index.html@d38e52546449a80b07446b3814ec7dc412dd4e8c`. Rubric: v1 at `881bf2f`.
Personas: none
Edits since the previous round: the round 1 fix
Graders so far: 6

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.954 |
| R1-G2 | 1 | 0.956 |
| R1-G3 | 1 | 0.968 |

n: 3 · mean: 0.959 · min: 0.954 · max: 0.968 · sd: 0.008 · delta: 0.045 · spread: 0.011

Arithmetic check: all ok
Mean per criterion: C1 0.983 · C2 0.940 · C3 0.980 · C4 0.960 · C5 0.947 · C6 0.993 · C7 0.980 · C8 0.857
First-gap counts: C8 2/3, C4 1/3
Top gaps: C8 (0.010), C2 (0.009), C4 (0.007), C5 (0.006)
Verified findings: F5 says "main pages only", but `scripts/generate-llm-txt.mjs:169-170` lists two docs pages, and that list omits `/socials`. The HTTP 404 claim for the route does not point to a finding. Q2 and Q3 do not say why the page differs from `/socials` (`src/sections/FooterSection.tsx:126-130`). Q3 gives no source for the sitemap values (`src/app/sitemap.ts:41-46`). The metadata row does not say that the description and the image apply to Twitter also. The D4 row omits the name of the PR check. Failure paths occur in the diagram, the States table, and the Stages cards.
Rejected findings: priority P1 for US-002, for the reason in round 0. The brand column and the social icons in mock M1: the change does not touch them.
Decision: continue

Fix brief, round 2: rubric v1. Targets: C8, C2, C4, C5, C1.
Verified findings: each finding of round 1 above, with its source location.
Owned write path: `mifune-principles-page/index.html` in the spec repository.
Growth allowed: reasons for Q2 and Q3 and the Twitter values, because each fills a named gap. The cuts for C8 offset them.
Result: accepted at `8385e2fb65a365c83480a7e3dd15c98caabbaec5`. Each citation holds at the source, and the privacy check prints 0 matches.
Words: 5504 before and 5501 after (`wc -w`).

## Round 2 (rubric v1)

Artifact: `mifune-principles-page/index.html@8385e2fb65a365c83480a7e3dd15c98caabbaec5`. Rubric: v1 at `881bf2f`.
Personas: none
Edits since the previous round: the round 2 fix
Graders so far: 9

| Grader | Batch | Total |
| --- | --- | ---: |
| R2-G1 | 1 | 0.957 |
| R2-G2 | 1 | 0.957 |
| R2-G3 | 1 | 0.962 |

n: 3 · mean: 0.959 · min: 0.957 · max: 0.962 · sd: 0.003 · delta: 0.000 · spread: 0.008

Arithmetic check: all ok
Mean per criterion: C1 0.980 · C2 0.953 · C3 0.970 · C4 0.957 · C5 0.937 · C6 0.990 · C7 0.990 · C8 0.877
First-gap counts: C8 2/3, C4 1/3
Remaining gaps: the States table, the Stages cards, and the diagram describe one flow (C8). Two reasons in Q1 have no citation (C2, C4). The check commands are only in `prd.md` (C5).
Defects: none. No grader found a false claim or a wrong citation.
Decision: stop

Outcome: `STOP-CONVERGED`. Final mean 0.959, rubric v1, 3 rounds.

Correctness fix after `STOP-CONVERGED`: rubric v1. Defects: F7 and Q4 named the home page title in place of the default title of the site (`src/app/layout.tsx:71-78`, `src/app/page.tsx:20-37`). The browser criterion of US-002 counted the `h2` headings of the whole page, but the footer has 4 more (`src/sections/FooterSection.tsx:32,70,108,138`). The prd graders found both. The fix also aligns the shell citations and the breadcrumb option with `prd.md`.
Result: accepted at `590f62b91959fd49fbf4d6e0095bd0f13fd88006`.
Words: 5501 before and 5531 after (`wc -w`), for the longer criterion and the breadcrumb option.

## Round 3 (rubric v1, scores only)

Artifact: `mifune-principles-page/index.html@d0534eaf4d252f2919793527acbaf0fc0166603b`. Rubric: v1 at `881bf2f`.
Edits since the previous round: the correctness fix
Graders so far: 12

| Grader | Batch | Total |
| --- | --- | ---: |
| R3-G1 | 1 | 0.958 |
| R3-G2 | 1 | 0.959 |
| R3-G3 | 1 | 0.956 |

n: 3 · mean: 0.958 · min: 0.956 · max: 0.959 · sd: 0.002 · delta: -0.001 · spread: 0.003

Arithmetic check: all ok
Mean per criterion: C1 0.967 · C2 0.963 · C3 0.978 · C4 0.953 · C5 0.930 · C6 0.997 · C7 0.980 · C8 0.883
Defects: none. No grader found a false claim or a wrong citation.

Outcome: `STOP-CONVERGED`. Final mean 0.958, rubric v1, 4 rounds.
