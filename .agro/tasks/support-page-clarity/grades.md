# Grades — support page clarity redesign

Graders: session default model (fresh context each, read-only, identical brief). Advisor: the active session.

## Round 0 (rubric v1)

Artifact: `.agro/tasks/support-page-clarity/redesign.md@c5d01ed24ac86e1ec1889ae2dd5d5b3f39c45d62`. Rubric: v1 at `b6279ee27e03cbfc71dde95dd76b7408ee96ef5c`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.918 |
| R0-G2 | 1 | 0.917 |
| R0-G3 | 1 | 0.893 |
| R0-G4 | 1 | 0.909 |
| R0-G5 | 1 | 0.911 |
| R0-G6 | 2 | 0.904 |
| R0-G7 | 2 | 0.921 |
| R0-G8 | 2 | 0.908 |
| R0-G9 | 2 | 0.907 |
| R0-G10 | 2 | 0.911 |

n: 10 · mean: 0.910 · min: 0.893 · max: 0.921 · sd: 0.008

Arithmetic check: all ok (reports.mjs). No outlier (median 0.910, all within 0.050).
Mean per criterion: C1 0.971 · C2 0.899 · C3 0.919 · C4 0.935 · C5 0.900 · C6 0.865 · C7 0.874 · C8 0.954 · C9 0.874 · C10 0.877 · C11 0.939
First-gap counts: C6 5/10, C3 4/10, C7 1/10
Top gaps: C6 (0.014), C5 (0.012), C3 (0.011), C2 (0.010), C7 (0.010), C4 (0.009), C10 (0.009)
Verified findings (at 54a8df5):
- V1 C6: the path line "Start on Free Beta … no card" drops the reviewed closed-beta gate — `src/config/pricing-copy.ts:L211`, `L213`; `src/data/faqs.ts:L85`.
- V2 C6: "Pay-As-You-Go from $10" presents the smallest top-up pack (`minTopUpUsd`, `pricing-copy.ts:L40`) as an entry price; "free hours" rewords "one-time starter hours".
- V3 C2: redesign L22, L87, L186 claim the subline `page.tsx:L120-123` holds "the five verbs"; it says translating, integrating, troubleshooting, preparing a handoff.
- V4 C7: "Optional for Console customers" (redesign L164) maps to hero copy that does not say "optional".
- V5 C2/C5: CTASection "116 words" (redesign L104) has no source; "45 words" cites an outside #143 spec.
- V6 C5: §5.2 steps use " — " separators that count as words under the stated whitespace rule (48, not 45).
- V7 C10: choices with no D row: hero docs link cut, new eyebrow, coverage and engagement H2 and eyebrow rewrites, step titles, one-column desktop hero, OG eyebrow, "forward-deployed" leaves visible copy.
- V8 C3: the self-hosted AGRO visitor has no step or page element of its own after D4.
- V9 C11: the 164-character meta description risks result-page truncation; the trade-off says only "longer".
- V10 C2: "custom analytics events cover only /pricing" cites only the event-name type (`analytics-events.ts:L10-14`).
- V11 C4: the eyebrow cut reason "Equals the title" is ambiguous.
- V12 C7: no destination for cut section headings and eyebrows, coverage bullets "Implementation sequence", "Operational workflow guidance", part of "Environment and access planning", and the long step descriptions.
- V13 C8: the run list omits `check:ste` (`package.json:L15`).
Rejected findings: none
Decision: continue (baseline)
