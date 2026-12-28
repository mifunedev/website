# Grades — spec page: Console UTM links

Artifact repository: the operator's private spec repository, branch `task/86-console-utm-links`. Rubric and reports: `mifunedev/website`, branch `feat/86-console-utm-links`.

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

## Round 1 (rubric v1)

Artifact: `console-utm-links/index.html@ab06984`. Rubric: v1 at `32adf3a`.
Personas: none
Edits since the previous round: fix round 1 (V1 to V7)
Graders so far: 6
Brief change: the brief adds `evidence/external.md@cd6255a` to the read list, because the artifact now cites that file. All 3 graders got the same brief.

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.951 |
| R1-G2 | 1 | 0.940 |
| R1-G3 | 1 | 0.940 |

n: 3 · mean: 0.944 · min: 0.940 · max: 0.951 · sd: 0.006 · mean_prev: 0.908 · sd_prev: 0.022 · spread: 0.022 · delta: 0.036 · decision: continue

Arithmetic check: all ok
Mean per criterion: C1 0.967 · C2 0.923 · C3 0.978 · C4 0.963 · C5 0.870 · C6 1.000 · C7 1.000 · C8 0.850
First-gap counts: C5 3/3
Top gaps: C5 (0.018), C2 (0.012), C8 (0.011)
Verified findings:

- Y1 (C5) The library link gives an external URL `target="_blank"` and `rel="noreferrer noopener"` — fumadocs-core `dist/link.js`. A plain `ConsoleLink` in docs Markdown and in the sidebar loses both, so the visitor sees a change.
- Y2 (C5) The consent banner renders only when the build has `NEXT_PUBLIC_GA_ID` — `src/app/layout.tsx:114-116`, `src/config/app.ts:6`. The page omits this prerequisite of D4 and D5.
- Y3 (C5) Stage 1 omits `DocsLink` and the guard test.
- Y4 (C2) No citation: the 404 claim, the unused Register button, the issue 58 edit. Issue 58 is open and only proposes vitest, so the edit is expected, not certain.
- Y5 (C8) Root cause repeats F2 to F4. The diagram, States, and Stages repeat failure facts.
- Y6 (C1) No US-001 criterion covers the PR check of D8. It is a task criterion.
- Y7 (C3) `src/data/faqs.ts:99` becomes a link through the FAQ rule. The page lists it only as data.

Rejected findings: none
Rubric review: no learned criterion. Each gap maps to a current criterion, so v1 stays.
Decision: continue

Fix brief, round 2: rubric v1. Targets: C5, C2, C8, C1, C3.
Verified findings: Y1 to Y7, X1, X2. X3 waits for the final `prd.md`.
Owned write path: `console-utm-links/index.html` in the pages worktree, and the end of `evidence/external.md` in the website task folder.
Growth allowed: Y1, Y2, and Y4 need new facts. Cut Y5 repetition.
Advisor design decision for Y1: `DocsLink` always renders `fumadocs-core/link` with the result of `consoleLinkUrl`. The sidebar item uses `DocsLink`.
Result: Y1 to Y7, X1, and X2 done in pages commit `f9755b6` and website commit `de8c275`. No skipped finding. For Y4 the repository has no `not-found` file, so the page cites the file list and the root layout. The advisor inspected both diffs and accepted the fix.
Words: 5131 → 5304. The growth is the new Y1, Y2, and Y4 facts. ste-check exit: not applicable (HTML).

## Round 2 (rubric v1)

Artifact: `console-utm-links/index.html@f9755b6`. Rubric: v1 at `32adf3a`. External evidence: `de8c275`.
Personas: none
Edits since the previous round: fix round 2 (Y1 to Y7, X1)
Graders so far: 9

| Grader | Batch | Total |
| --- | --- | ---: |
| R2-G1 | 1 | 0.956 |
| R2-G2 | 1 | 0.964 |
| R2-G3 | 1 | 0.954 |

n: 3 · mean: 0.958 · min: 0.954 · max: 0.964 · sd: 0.005 · mean_prev: 0.944 · sd_prev: 0.006 · spread: 0.006 · delta: 0.014 · decision: continue

Arithmetic check: all ok
Mean per criterion: C1 0.975 · C2 0.947 · C3 0.973 · C4 0.975 · C5 0.940 · C6 0.993 · C7 0.993 · C8 0.837
First-gap counts: C8 2/3, C5 1/3
Top gaps: C8 (0.011), C5 (0.008), C2 (0.008)
Verified findings:

- Z1 (C8) The `consoleCampaign` cell holds the 404 reasoning. Mock files appear twice.
- Z2 (C2) The claim that closed parts are absent from the HTML has no citation — `src/sections/FAQSection.tsx:227-228` for the FAQ.
- Z3 (C5) The page gives no markup for the sidebar item and no source for the "before" screenshot.
- Z4 (C5) The guard pattern misses an `<a>` with another attribute before `href`. The pattern `/<a\s(?:[^>]*\s)?href=\{OFFERING_URLS\.(cloud|terms|freeTierTerms|privacy|refunds)\}/` also gives 8 matches in 7 files at `6372153` (advisor run).
- Z5 (C3) The FAQ text also appears in the FAQPage JSON-LD — `src/lib/schema.ts:193-204`. The link data omits `src/config/pricing-copy.ts:431` and `src/components/pricing/CompareTable.tsx:235`.
- Z6 (C4) O2 option C and O3 option B do not name the D-IDs that change. O1 option A does not weigh the rename cost.

Rejected findings: "US-002 names worker-2 but the advisor runs the checks" — the page states the split: the advisor runs each check, and the worker writes the record.
Rubric review: no learned criterion. v1 stays.
Decision: continue

Fix brief, round 3: rubric v1. Targets: C8, C5, C2, C3, C4.
Verified findings: Z1 to Z6.
Owned write path: `console-utm-links/index.html` in the pages worktree.
Growth allowed: Z3 markup, Z5 rows, Z6 D-IDs. Cut Z1 repetition.
Result: Z1 to Z6 done in pages commit `a9cc543`. No skipped finding. The worker corrected the advisor citation of Z5 to `src/lib/schema.ts:193-201`; the file has 203 lines. The advisor inspected the diff and accepted the fix.
Words: 5304 → 5436. The growth is the Z3 panel, the Z5 rows, and the Z6 effects. ste-check exit: not applicable (HTML).

## Round 3 (rubric v1)

Artifact: `console-utm-links/index.html@a9cc543`. Rubric: v1 at `32adf3a`. External evidence: `de8c275`.
Personas: none
Edits since the previous round: fix round 3 (Z1 to Z6)
Graders so far: 12

| Grader | Batch | Total |
| --- | --- | ---: |
| R3-G1 | 1 | 0.960 |
| R3-G2 | 1 | 0.961 |
| R3-G3 | 1 | 0.969 |

n: 3 · mean: 0.963 · min: 0.960 · max: 0.969 · sd: 0.005 · mean_prev: 0.958 · sd_prev: 0.005 · spread: 0.005 · delta: 0.005 · decision: stop

Arithmetic check: all ok
Mean per criterion: C1 0.972 · C2 0.960 · C3 0.982 · C4 0.975 · C5 0.943 · C6 1.000 · C7 0.993 · C8 0.860
First-gap counts: C8 3/3
Top gaps: C8 (0.010), C5 (0.008), C2 (0.006)
Verified findings:

- Q1 The change cell "Same" of the harness overview row follows the 404 row, so its meaning is wrong for a reader. It must name the replacement.
- Q2 The page does not state that `ConsoleLink` passes `ref` through. The mobile menu link sits in `DropdownMenuItem asChild` — `src/components/nav/TopNavBar.tsx:219-221`.

Rejected findings: "The 50-character maximum covers only posts" — the sitemap paths of the live crawl give no longer name; the longest docs name has 36 characters.
Rubric review: no learned criterion. v1 stays.
Decision: stop: STOP-CONVERGED. Q1, Q2, and X3 go through the correctness channel after the final `prd.md`.

## Rubric v2

Reason: the operator decided the 4 questions (`operator-decisions.md`), so v1 anchor C4 would score a correct page as wrong. Rubric v2 is frozen at `d58c99e`. The v1 result stands as history. No delta crosses the versions. Round 0-v2 grades the original baseline `be85996` again.

## Round 0-v2 (rubric v2)

Artifact: `console-utm-links/index.html@be85996`. Rubric: v2 at `d58c99e`. External evidence: `de8c275`.
Personas: none
Edits since the previous round: none (baseline re-grade under v2)
Graders so far: 15

| Grader | Batch | Total |
| --- | --- | ---: |
| R0v2-G1 | 1 | 0.791 |
| R0v2-G2 | 1 | 0.789 |
| R0v2-G3 | 1 | 0.796 |

n: 3 · mean: 0.792 · min: 0.789 · max: 0.796 · sd: 0.004

Arithmetic check: all ok
First-gap counts: C4 3/3
Top gaps: C4, C2
Verified findings: the page lists the 4 decided questions as open, and the 401 prerequisite is stale. The v1 fix rounds already corrected the C2, C5, C7, and C8 findings of this old revision.
Rejected findings: none
Decision: continue

Fix brief, round 4: rubric v2. Targets: C4, C2, C5, C8.
Verified findings: the 4 operator decisions, the operator constraints, Q1, and Q2.
Owned write path: `console-utm-links/index.html` in the pages worktree. The same worker makes the matching edit in `prd.md`.
Growth allowed: none.
Result: all targets done in pages commit `ed2a3d3` and website commit `4a858e0`. No skipped finding. The advisor inspected both diffs and accepted the fix.
Words: 5436 → 5319 (page), 2010 → 1971 (`prd.md`). ste-check exit: 0 for `prd.md`.

## Round 4 (rubric v2)

Artifact: `console-utm-links/index.html@ed2a3d3`. Rubric: v2 at `d58c99e`. External evidence: `de8c275`.
Personas: none
Edits since the previous round: v1 fix rounds 1 to 3, and the operator decision edit
Graders so far: 19

| Grader | Batch | Total |
| --- | --- | ---: |
| R4-G1b | 1 | 0.972 |
| R4-G2 | 1 | 0.966 |
| R4-G3 | 1 | 0.972 |

n: 3 · mean: 0.970 · min: 0.966 · max: 0.972 · sd: 0.003 · mean_prev: 0.792 · sd_prev: 0.004 · spread: 0.004 · delta: 0.178 · decision: continue

Arithmetic check: `R4-G1` rejected for a format error (a period follows each criterion score), replaced by `R4-G1b`. All 3 accepted reports ok. The rejected report held no other finding.
First-gap counts: C8 3/3
Top gaps: C8, C2, C5
Verified findings:

- T1 (C8) The US-001 prerequisite row packs four facts into one cell.
- T2 (C6) The mock file lists omit `src/lib/analytics-events.ts`, which holds the tag rule.
- U1 (correctness, from the PRD round) `consoleCampaign` gives `index` for the prerendered home page. The rule must map `index` to `home`.
- X3 The snapshot and `STORIES` are older than `prd.md`. The next fix waits for the final `prd.md`.

Rejected findings: "The guard misses a link fed from other data" — the page states this limit and names D2 and D4 as the cover. "The PR check of D8 has no story" — a worker cannot close a PR check before the PR exists, so a task criterion is correct.
Rubric review: no learned criterion. v2 stays.
Decision: continue

Fix brief, round 5: rubric v2. Targets: C8, C6, C5.
Verified findings: T1, T2, U1, X3, the tag order (K1), and the later supervisor facts on the install and the build.
Owned write path: `console-utm-links/index.html`, the snapshot, and the generated root index in the pages worktree.
Growth allowed: the open decision on the build source, and the US-002 prerequisites.
Result: all targets done in pages commits `3cb3ff8` and `a22519e`. No skipped finding. The advisor inspected both diffs and accepted the fix.
Words: 5319 → 5721. ste-check exit: not applicable (HTML).

## Round 5 (rubric v2)

Artifact: `console-utm-links/index.html@a22519e`. Rubric: v2 at `d58c99e`. External evidence and operator decisions: `9088b6b`.
Personas: none
Edits since the previous round: fix round 5
Graders so far: 22

| Grader | Batch | Total |
| --- | --- | ---: |
| R5-G1 | 1 | 0.964 |
| R5-G2 | 1 | 0.970 |
| R5-G3 | 1 | 0.956 |

n: 3 · mean: 0.963 · min: 0.956 · max: 0.970 · sd: 0.007 · mean_prev: 0.970 · sd_prev: 0.003 · spread: 0.007 · delta: -0.007 · decision: stop

Arithmetic check: all ok
Mean per criterion: C1 0.983 · C2 0.957 · C3 0.973 · C4 0.982 · C5 0.947 · C6 1.000 · C7 1.000 · C8 0.830
First-gap counts: C8 3/3
Top gaps: C8 (0.012), C5 (0.007), C2 (0.006)
Verified findings: the failure text of the `ConsoleLink` node describes normal behavior (N3).
Rejected findings: "The D3 to D5 expressions are not on the page" — `prd.md` owns them, and the snapshot is beside the page.
Rubric review: no learned criterion. v2 stays.
Decision: stop: STOP-CONVERGED

## Post-final edit (ungraded)

Revision: `2a17e59`. Defect: N3, the failure text of the `ConsoleLink` and `DocsLink` node, and the test order of stage 1 (N1).
Reason for no graded round: the run already recorded STOP-CONVERGED, and the supervisor set round 5 as the last round.
Publication: a rebase on `origin/main` gave each pages commit a new SHA. The content of the slug is the same. The local branch `graded/86-console-utm-links` keeps the graded SHAs. The published head is `7c4319f`.
