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

## Round 1 (rubric v1)

Artifact: `.agro/tasks/home-page-clarity/redesign.md@2d54a124259009590f111842239ec82233162e23`. Rubric: v1 at `24315e65ce1716541dff9cd7c69276eb6d7c7e17`.
Edits since the previous round: V1-V10 fixed (GRADE-R1, 2d54a12): dead exports after PricingSection deletion decided, OpenSourceSection wrapper named, test pins corrected, analytics statement cited, §6 facts added, D8 exception stated, D16-D17 added, counts itemized, removed-item destinations; recommendation column and repeated word deltas cut (file 3,400 words).

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.902 |
| R1-G2 | 1 | 0.903 |
| R1-G3 | 1 | 0.939 |
| R1-G4 | 1 | 0.928 |
| R1-G5 | 1 | 0.898 |
| R1-G6 | 2 | 0.903 |
| R1-G7 | 2 | 0.916 |
| R1-G8 | 2 | 0.942 |
| R1-G9 | 2 | 0.894 |
| R1-G10 | 2 | 0.932 |

n: 10 · mean: 0.916 · min: 0.894 · max: 0.942 · sd: 0.018 · mean_prev: 0.915 · sd_prev: 0.014 · spread: 0.018 · delta: 0.001 · decision: stop

Arithmetic check: all ok. No outlier (median 0.910; all within 0.050).
Mean per criterion: C1 0.961 · C2 0.910 · C3 0.893 · C4 0.934 · C5 0.931 · C6 0.938 · C7 0.913 · C8 0.951 · C9 0.738 · C10 0.891 · C11 0.954
First-gap counts: C3 6/10, C9 3/10, C2 1/10
Top gaps: C3 (0.015), C9 (0.013), C4 (0.009), C2 (0.009), C5 (0.008), C10 (0.008), C7 (0.007)
Verified findings:
- W1 (defect, introduced in 2d54a12) D2 reads "Keep the H1 ("Persistent workspaces for your coding agents.")". The current and kept H1 is "A portable home for autonomous coding agents." (`HeroSection.tsx:L89`, redesign §4 L47). At 3e37764 the row read "keep it, or <alternative>"; dropping the recommendation column garbled it — redesign.md L253.
- W2 (false citation) §6 traces the star-count fallback to `github.ts:L28` (`fallbackStars: 21`, repo grid). The rendered fallback is "Count unavailable" (`OpenSourceSignalSection.tsx:L9-11`), two words the stat's budget omits — redesign.md L182, §5.3.
- W3 (contradiction) "the new code has no number literal" (L166) while the kept contact copy keeps the literal "24 hours" (`CTASection.tsx:L124`).
Rejected findings:
- Q4 cites pricing-FAQ lines `faqs.ts:L132`, `L146` (R1-G10): §2 sources the questions from `src/data/faqs.ts`, which holds both sets; the citation is accurate.
- "nodes from $0.0301/hr" drops "paid" (R1-G10): the line follows "Then Pay-As-You-Go from $10", so it describes paid nodes.
- C3 order is inference; mobile fold is an estimate: as in Round 0 (operator: open limitation; S3 measures on the hand).
Decision: stop: STOP-CONVERGED. Correctness channel: W1-W3 go to fix story GRADE-R2; the --rounds cap (3, 1 used) allows a graded round 2.

## Round 2 (rubric v1)

Artifact: `.agro/tasks/home-page-clarity/redesign.md@5d059d5c0b98c64aca913766e104ab7dc7e9a07d`. Rubric: v1 at `24315e65ce1716541dff9cd7c69276eb6d7c7e17`.
Edits since the previous round: correctness fix W1-W3 (GRADE-R2, 5d059d5): D2 states the kept H1 and labels the alternative; star fallback cites `OpenSourceSignalSection.tsx:L9-11` (+2 words); number-literal statement names the kept "24 hours".

| Grader | Batch | Total |
| --- | --- | ---: |
| R2-G1 | 1 | 0.933 |
| R2-G2 | 1 | 0.910 |
| R2-G3 | 1 | 0.928 |
| R2-G4 | 1 | 0.920 |
| R2-G5 | 1 | 0.902 |
| R2-G6 | 2 | 0.931 |
| R2-G7 | 2 | 0.931 |
| R2-G8 | 2 | 0.915 |
| R2-G9 | 2 | 0.933 |
| R2-G10 | 2 | 0.923 |

n: 10 · mean: 0.923 · min: 0.902 · max: 0.933 · sd: 0.011 · mean_prev: 0.916 · sd_prev: 0.018 · spread: 0.018 · delta: 0.007 · decision: stop

Arithmetic check: all ok. No outlier (median 0.926; all within 0.050).
Mean per criterion: C1 0.960 · C2 0.920 · C3 0.896 · C4 0.925 · C5 0.921 · C6 0.941 · C7 0.916 · C8 0.951 · C9 0.850 · C10 0.925 · C11 0.947
First-gap counts: C3 10/10
Top gaps: C3 (0.015), C4 (0.011), C5 (0.009), C2 (0.008), C9 (0.008), C7 (0.007)
Verified findings: none (no false claim, contradiction or security hole).
Rejected findings:
- "Built in public" only partly supported by `OpenSourceShowcase.tsx:L33` (R2-G10): the source reads "Open infrastructure, built in public."; the heading quotes it.
- Home FAQ range `faqs.ts:L56-88` vs `L56-90` (R2-G10): the cited range covers every home question; not a false claim.
- C3 order is inference; mobile fold is an estimate (all graders): open limitation (operator, 2026-12-11) and S3 on the hand, as in Round 0.
Decision: stop: STOP-CONVERGED. Outcome: STOP-CONVERGED, mean 0.923, rubric v1, rounds 0-2 (2 of 3 improvement rounds used).
