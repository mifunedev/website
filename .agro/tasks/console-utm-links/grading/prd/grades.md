# Grades — prd.md: Console UTM links

## Round 0 (rubric v1)

Artifact: `.agro/tasks/console-utm-links/prd.md@76a76a5`. Rubric: v1 at `32adf3a`.
Personas: none
Edits since the previous round: none (baseline)
Graders so far: 3

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.906 |
| R0-G2 | 1 | 0.865 |
| R0-G3 | 1 | 0.890 |

n: 3 · mean: 0.887 · min: 0.865 · max: 0.906 · sd: 0.021

Arithmetic check: all ok
Mean per criterion: C1 0.977 · C2 0.860 · C3 0.850 · C4 0.867 · C5 0.870 · C6 0.877 · C7 0.883
First-gap counts: C3 3/3
Top gaps: C3 (0.030), C4 (0.023), C2 (0.021), C6 (0.015), C5 (0.013)
Verified findings:

- W1 (C3) The sidebar style criterion has no expected values, no measuring command, and no screenshot paths.
- W2 (C3) The browser criteria name no serve command and no minimum link count for each state. An empty list can pass.
- W3 (C4) No sentence states that US-002 depends on US-001.
- W4 (C4) The plan omits existing tests that read edited source: `src/config/pricing-copy.test.ts:539-542,547-550` and `src/config/monthly-plans-guard.test.ts:21-28`.
- W5 (C2) The issue 58 claim has no source. Issue 58 proposes vitest in its "Suggested scope". The plan must call the `package.json` edit expected, not certain.
- W6 (C2) The case range is 61-77, not 61-78. The file has 77 lines.
- W7 (C2) These claims need a checkable command or a citation: 11 uses, no import of `RegisterButton`, 7 Markdown links, and the custom item (`evidence/external.md:24-28`).
- W8 (C6) Question 3 option B omits US-001, D1, and D3. The D3 command counts an untagged legal link as a mismatch. Question 2 option C omits D2, because the D2 pattern needs `utm_campaign` last, and does not name the `utm_content` non-goal.
- W9 (C5) The plan does not say why it edits the unused `RegisterButton` and does not delete it, and does not reject fixed tags in config.
- W10 (C7) The no-dependency and no-framework point appears in three sections.

Rejected findings: "Lessons is empty" — `/prd` requires an empty Lessons body before Close.
Rubric review: no learned criterion. Each gap maps to a current criterion, so v1 stays.
Decision: continue. The supervisor paused new rounds for a context compaction, so no fix worker started.

Fix brief, round 1: rubric v1. Targets: C3, C4, C2, C6, C5, C7.
Verified findings: W1 to W10, and four design changes of the converged spec page `a9cc543`: `DocsLink` on the library link, the `consoleLinkUrl` signature, the wider guard pattern, and the `NEXT_PUBLIC_GA_ID` placeholder.
Owned write path: `.agro/tasks/console-utm-links/prd.md`.
Growth allowed: the design changes, W1, W2, W4, W7.
Result: W1 to W10 and the four design changes done in `834c277`. No skipped finding. The advisor inspected the diff and accepted the fix with one repair for the next fix: the Summary says "one client component", and the contract has two.
Words: 1591 → 2010. The growth is the browser state table, the two browser expressions, and the list of tests that read edited source. ste-check exit: 0.
Not graded under v1: the operator decided the 4 questions while the fix ran, so C6 changed and rubric v2 (`d58c99e`) applies.

## Round 0-v2 (rubric v2)

Artifact: `.agro/tasks/console-utm-links/prd.md@76a76a5`. Rubric: v2 at `d58c99e`.
Personas: none
Edits since the previous round: none (baseline re-grade under v2)
Graders so far: 6

| Grader | Batch | Total |
| --- | --- | ---: |
| R0v2-G1 | 1 | 0.871 |
| R0v2-G2 | 1 | 0.848 |
| R0v2-G3 | 1 | 0.821 |

n: 3 · mean: 0.847 · min: 0.821 · max: 0.871 · sd: 0.025

Arithmetic check: all ok
Mean per criterion: C1 0.980 · C2 0.897 · C3 0.867 · C4 0.887 · C5 0.937 · C6 0.400 · C7 0.840
First-gap counts: C6 3/3
Top gaps: C6 (0.072), C3 (0.027), C4 (0.019)
Verified findings: the plan lists the 4 decided questions as open. Commits `834c277` and `4a858e0` already corrected this and the other findings of the old revision.
Rejected findings: none
Decision: continue

## Round 1 (rubric v2)

Artifact: `.agro/tasks/console-utm-links/prd.md@4a858e0`. Rubric: v2 at `d58c99e`.
Personas: none
Edits since the previous round: fix round 1 (W1 to W10) and the operator decision edit
Graders so far: 9

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.935 |
| R1-G2 | 1 | 0.961 |
| R1-G3 | 1 | 0.957 |

n: 3 · mean: 0.951 · min: 0.935 · max: 0.961 · sd: 0.014 · mean_prev: 0.847 · sd_prev: 0.025 · spread: 0.025 · delta: 0.104 · decision: continue

Arithmetic check: all ok
Mean per criterion: C1 0.993 · C2 0.940 · C3 0.910 · C4 0.973 · C5 0.933 · C6 0.993 · C7 0.857
First-gap counts: C3 3/3
Top gaps: C3 (0.018), C2 (0.009), C7 (0.009), C5 (0.007)
Verified findings:

- U1 (C2, correctness) The prerendered path of the home page is `/index`, not `/`. The live HTML of `/` has no `aria-current="page"` on the home link, and its flight data has `"c":["","index"]`. The live HTML of `/pricing` has the correct marker. The planned `consoleCampaign` gives `index` for the home page. The rule must map `index` to `home`.
- U2 (C3) D5 has no expression for the two links and the event.
- U3 (C3) The D4 expression accepts any non-empty `utm_campaign`.
- U4 (C3) The screenshot criterion needs judgment.
- U5 (C2) The sidebar IDs and the `ref` of `asChild` have no citation.
- U6 (C5) The plan does not say why it needs `DocsLink`, or why it needs the guard beside D2.
- U7 (C7) Design Principles and Out of Scope repeat facts. Some table cells are dense.

Rejected findings: none
Rubric review: no learned criterion. v2 stays.
Note: grader R1-G3 reports that a hook denied one read command, because its script read an environment variable. The grader removed that read and ran the check with `git show`.
Decision: continue

Fix brief, round 2: rubric v2. Targets: C3, C2, C7, C5.
Verified findings: U1 to U7.
Owned write path: `prd.md`, and new lines at the end of `evidence/external.md`.
Growth allowed: U1, U2, U5.
Result: U1 to U7 done in `acef300`. No skipped finding. The advisor inspected the diff and accepted the fix. The advisor also accepts the growth outside U1, U2, and U5, because the brief asked for that text (U3, U6, the full non-goals, and the first-build proof).
Words: 1971 → 2302. ste-check exit: 0.

## Round 2 (rubric v2)

Artifact: `.agro/tasks/console-utm-links/prd.md@acef300`. Rubric: v2 at `d58c99e`.
Personas: none
Edits since the previous round: fix round 2 (U1 to U7)
Graders so far: 12

| Grader | Batch | Total |
| --- | --- | ---: |
| R2-G1 | 1 | 0.946 |
| R2-G2 | 1 | 0.960 |
| R2-G3 | 1 | 0.967 |

n: 3 · mean: 0.958 · min: 0.946 · max: 0.967 · sd: 0.011 · mean_prev: 0.951 · sd_prev: 0.014 · spread: 0.014 · delta: 0.007 · decision: stop

Arithmetic check: all ok
Mean per criterion: C1 0.993 · C2 0.947 · C3 0.940 · C4 0.977 · C5 0.940 · C6 0.993 · C7 0.827
First-gap counts: C3 2/3, C7 1/3
Top gaps: C3 (0.012), C7 (0.010), C2 (0.008)
Verified findings:

- K1 (correctness) The D2 pattern of `target.md` needs `utm_source`, `utm_medium`, and `utm_campaign` adjacent, in that order, and last in the query. The tag rule does not state this. A worker who keeps the position of an existing tag fails D2.
- K2 (C3) The package import check has no command and no expected result.
- K3 (C3) The test cases give no full expected URL.

Rejected findings: "The screenshots need only exist" — the sidebar expression is the pass criterion, and the files are a record. "Inline `usePathname` calls can replace the component" — server components such as `FooterSection` and the docs page render links, and a server component cannot call the hook.
Rubric review: no learned criterion. v2 stays.
Decision: stop: STOP-CONVERGED. K1 to K3 go through the correctness channel, with one score-only round.

Fix brief, round 3 (correctness only, after STOP-CONVERGED): rubric v2.
Verified findings: K1 to K3, and the later supervisor facts: no `next build` on this VM, and the install is complete.
Owned write path: `prd.md`, `prd.json`, and `evidence/external.md`.
Growth allowed: full expected URLs, the import check, and the open decision on the build source.
Result: done in `97ee61b` and `9088b6b`. No skipped finding. The advisor inspected both diffs and accepted the fix.
Words: 2302 → 2606. ste-check exit: 0.

## Round 3 (rubric v2, scores only after STOP-CONVERGED)

Artifact: `.agro/tasks/console-utm-links/prd.md@9088b6b`. Rubric: v2 at `d58c99e`.
Personas: none
Edits since the previous round: the correctness passes `97ee61b` and `9088b6b`
Graders so far: 15

| Grader | Batch | Total |
| --- | --- | ---: |
| R3-G1 | 1 | 0.954 |
| R3-G2 | 1 | 0.946 |
| R3-G3 | 1 | 0.961 |

n: 3 · mean: 0.954 · min: 0.946 · max: 0.961 · sd: 0.008 · mean_prev: 0.958 · sd_prev: 0.011 · spread: 0.011 · delta: -0.004 · decision: stop

Arithmetic check: all ok
Mean per criterion: C1 0.988 · C2 0.957 · C3 0.932 · C4 0.980 · C5 0.947 · C6 0.970 · C7 0.807
First-gap counts: C3 2/3, C7 1/3
Verified findings:

- N1 (correctness) The guard cannot report 8 matches while the test file imports functions that do not exist. The file fails at load. An advisor fixture confirms this: `node --test` gives a SyntaxError and runs no case. The plan needs the order: guard first, then the rule cases.
- N2 (citation) `src/config/monthly-plans-guard.test.ts:21-28` is the file list. The rejecting pattern is at 30-31.

Rejected findings: "US-002 is written for option A before the answer" — the plan states this and says what a different answer changes.
Rubric review: no learned criterion. v2 stays.
Decision: stop: STOP-CONVERGED stays.

## Post-final edit (ungraded)

Revision: `8488816`. Defects: N1, the order of the failing tests, and N2, one citation range.
Reason for no graded round: the run already recorded STOP-CONVERGED, and the supervisor set round 3 as the last round.
