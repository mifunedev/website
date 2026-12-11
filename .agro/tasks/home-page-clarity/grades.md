# Grades — home page clarity redesign

Graders: session default model (fresh context each, read-only, identical brief). Advisor: the active session.

## Round 0 (rubric v1)

Artifact: `.agro/tasks/home-page-clarity/redesign.md@3e377640ada9b3d618d03e8baab9560668609b5d`. Rubric: v1 at `24315e65ce1716541dff9cd7c69276eb6d7c7e17`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.914 |
| R0-G2 | 1 | 0.921 |
| R0-G3 | 1 | 0.911 |
| R0-G4 | 1 | 0.911 |
| R0-G5 | 1 | 0.910 |
| R0-G6 | 2 | 0.939 |
| R0-G7 | 2 | 0.911 |
| R0-G8 | 2 | 0.933 |
| R0-G9 | 2 | 0.886 |
| R0-G10 | 2 | 0.910 |

n: 10 · mean: 0.915 · min: 0.886 · max: 0.939 · sd: 0.014

Arithmetic check: all ok. No outlier (median 0.911; all within 0.050).
Mean per criterion: C1 0.965 · C2 0.837 · C3 0.926 · C4 0.938 · C5 0.918 · C6 0.916 · C7 0.853 · C8 0.956 · C9 0.884 · C10 0.920 · C11 0.949
First-gap counts: C2 4/10, C3 2/10, C5 2/10, C6 2/10
Top gaps: C2 (0.016), C7 (0.012), C5 (0.010), C3 (0.010), C4 (0.009), C6 (0.008), C9 (0.006), C10 (0.006)
Verified findings:
- V1 False citation: "`/pricing` reads `offeringPaths` (`src/config/pricing.ts:L2-4`)". `pricing.ts` only re-exports, and nothing at 54a8df5 imports `@/config/pricing`. `PricingSection.tsx:L6-8` is the only consumer of `cloudOptions`/`supportOffering`. After its deletion, `offeringPaths`, `cloudOptions`, `supportOffering`, the `pricing.ts` re-exports and `consoleOfferingPricingBullets` (also used by `pricing-copy.test.ts:L5,L64`) have no live consumer. The plan does not delete them or account for them, and the operator, bestFor and bullet copy in `offerings.ts` has no destination — redesign.md L194, §7, §9.
- V2 `src/sections/OpenSourceSection.tsx` (imports `OpenSourceSignalSection` L3/L9, rendered by `page.tsx` L15/L40) is not named in the open-source merge or the edit list — redesign.md §5.3, §9.
- V3 `src/data/faqs.test.ts:L39-42` asserts the answer text of the last FAQ, not that "How do I start?" stays last — redesign.md L146.
- V4 `faqs.test.ts` "with monthly plans off…" (L11-21) does not pin the Free Beta node limits — redesign.md L193.
- V5 "No visitor analytics exist" is overstated: `src/lib/analytics-events.ts` instruments compare-table events (`CompareTable.tsx:L11`). No visitor data was supplied — redesign.md L16.
- V6 Proposed copy facts not traced in §6: agents copy ("starts with no agent", `agro harness install <id>`, source `AgentPickerSection.tsx:L216-218`), the contact "No spam" note, "Built in public", `$35.19/mo` in D4.
- V7 D8 shortens the contact section that `/pricing` shares, against the §1 non-goal "No /pricing page change".
- V8 Choices without a D row: secondary CTA "Self-host AGRO on GitHub" → "View on GitHub", dropping `min-h-svh`/`pt-24`, contact form h3 and helper removal, value bullet rewrite, agents intro shortening.
- V9 Counts asserted, not itemized: contact form 14 words, FAQ question words 31, 12 tile names 18 words; the counting rule does not say how "→" counts; the `llm.txt` 1,278-word count has no method; OpenGraph/Twitter text not spelled out.
- V10 Removed items without a destination row: "Solo devs, teams & orgs", section eyebrows, contact intro support sentence, FAQ subheading, hero install label.
Rejected findings:
- C3 question order is inference with no visitor data (R0-G6, R0-G9, R0-G10): no visitor data exists to supply; operator directive 2026-12-11 records the inferred objections as an open limitation. Only the wording fix V5 applies.
- Mobile fold is an estimate, not a measurement (R0-G2, R0-G4, R0-G6, R0-G8): no build on the brain; S3 measures it on the hand after implementation. Not fixable in the spec.
Decision: continue (baseline; fix round 1).
