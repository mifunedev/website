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
