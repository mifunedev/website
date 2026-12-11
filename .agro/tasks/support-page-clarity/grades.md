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

## Round 1 (rubric v1)

Artifact: `.agro/tasks/support-page-clarity/redesign.md@55318eae064c8dc257d196941f29dbe1e9266c19`. Rubric: v1 at `b6279ee27e03cbfc71dde95dd76b7408ee96ef5c`.
Edits since the previous round: GRADE-R1 fixed V1-V13 (55318ea).

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.928 |
| R1-G2 | 1 | 0.919 |
| R1-G3 | 1 | 0.921 |
| R1-G4 | 1 | 0.914 |
| R1-G5 | 1 | 0.909 |
| R1-G6 | 2 | 0.923 |
| R1-G7 | 2 | 0.930 |
| R1-G8 | 2 | 0.933 |
| R1-G9 | 2 | 0.924 |
| R1-G10 | 2 | 0.947 |

n: 10 · mean: 0.925 · min: 0.909 · max: 0.947 · sd: 0.011 · mean_prev: 0.910 · sd_prev: 0.008 · spread: 0.011 · delta: 0.015 · decision: continue

Arithmetic check: all ok (reports.mjs). No outlier (median 0.924, all within 0.050).
Mean per criterion: C1 0.963 · C2 0.937 · C3 0.910 · C4 0.929 · C5 0.922 · C6 0.934 · C7 0.910 · C8 0.957 · C9 0.839 · C10 0.902 · C11 0.954
First-gap counts: C3 7/10, C10 1/10, C4 1/10, C9 1/10
Top gaps: C3 (0.013), C4 (0.010), C5 (0.009), C9 (0.008), C7 (0.007), C10 (0.007), C6 (0.007)
Verified findings (at 54a8df5 and 55318ea):
- W1 C2 (defect): redesign L17 "No visitor data exists for this page" is false; consent-gated Google Analytics runs site-wide (`src/components/consent/AnalyticsConsent.tsx:L20-43`). Correct: no visitor data was supplied to this task.
- W2 C3: the Q1-Q8 objection column (L21-28) records page defects (y positions), not the visitor hesitation at each step.
- W3 C3/C5: Q8 (self-hosted AGRO) has no clear answer: fact 1 does not say whether an AGRO user can buy support, the form heading "Discuss your AGRO deployment." (`CTASection.tsx:L93`) does not say support, and the offering-fit cut is tied to Q6, not Q8.
- W4 C10: choices with no own D row: CTA label "Discuss your deployment" (L57, L89), dropping "Optional" (L168), the subline and three hero facts, and the coverage and step description rewrites. D13 and D14 bundle independent choices.
- W5 C9: cut reasons repeat across §4, §7 and §13; free-to-paid sources repeat in §2 and §6; hero counts in §3 and §4.
- W6 C6: plans-on sentence "Then a monthly plan or Pay-As-You-Go" (L62) names no source (monthly-plans flag and plan constant).
- W7 C4: the 768 layout (L78) gives only H1 size and list.
- W8 C5: the contact section copy is counted but not quoted.
Rejected findings: "No deployment needed first" drops "established" (R1-G4, R1-G6) — same meaning as `page.tsx:L74`, `L147`; not a defect.
Decision: continue

## Round 2 (rubric v1)

Artifact: `.agro/tasks/support-page-clarity/redesign.md@6b6d12dac6c13c36dd582692efe71135ab71757d`. Rubric: v1 at `b6279ee27e03cbfc71dde95dd76b7408ee96ef5c`.
Edits since the previous round: GRADE-R2 fixed W1-W8 (6b6d12d).

| Grader | Batch | Total |
| --- | --- | ---: |
| R2-G1 | 1 | 0.933 |
| R2-G2 | 1 | 0.938 |
| R2-G3 | 1 | 0.937 |
| R2-G4 | 1 | 0.942 |
| R2-G5 | 1 | 0.933 |
| R2-G6 | 2 | 0.952 |
| R2-G7 | 2 | 0.943 |
| R2-G8 | 2 | 0.915 |
| R2-G9 | 2 | 0.938 |
| R2-G10 | 2 | 0.923 |

n: 10 · mean: 0.935 · min: 0.915 · max: 0.952 · sd: 0.010 · mean_prev: 0.925 · sd_prev: 0.011 · spread: 0.011 · delta: 0.010 · decision: stop

Arithmetic check: all ok (reports.mjs). No outlier (median 0.938, all within 0.050).
Mean per criterion: C1 0.952 · C2 0.939 · C3 0.931 · C4 0.942 · C5 0.946 · C6 0.934 · C7 0.909 · C8 0.961 · C9 0.855 · C10 0.942 · C11 0.948
First-gap counts: C3 5/10, C7 2/10, C9 2/10, C6 1/10
Top gaps: C3 (0.010), C4 (0.008), C9 (0.007), C7 (0.007), C6 (0.007), C5 (0.006), C2 (0.006)
Verified findings (defects, at 54a8df5 and 6b6d12d):
- X1 C2: §10 cites `scripts/check-pricing-drift.mjs:L38-45` for "`$10` is a known figure"; L38-45 is `SCANNED_FILES`. `knownFigures` is at L54 (R2-G2, R2-G3, R2-G8).
- X2 C7: §7 says `scripts/generate-llm-txt.test.mjs:L10` "pins the three `llm.txt` destinations"; the test asserts only that the committed `llm.txt` equals the generator output (R2-G5..G10).
- X3 C6: §4 calls "Then a monthly plan or Pay-As-You-Go" "the wording of the plans-on branches `pricing-copy.ts:L130`, `L151`"; those branches say "solo-developer monthly plan" and "solo monthly plans" (R2-G3).
- X4 C7: §7 names `offerings.ts:L79` as a place where "Optional" stays; PR #143 deletes `supportOffering` (L79), as §9 states (R2-G4).
Rejected findings:
- Before #143, the shared `CTASection` intro says "optional hands-on deployment support" (`CTASection.tsx:L96-98`), against D19 (R2-G10): `CTASection` is a non-goal, #143 removes that intro, and §5 counts both versions. Not a contradiction in the artifact.
- Offering-fit labels, figure badge and final CTA eyebrow have no own §7 row (R2-G1, R2-G5, R2-G7): §7 covers the section cut and the figure cut as wholes (D4, D19); gap, not a defect.
- The question order is inference with no visitor data (C3, 5/10): the operator supplied no visitor data; this is the recorded limitation.
Decision: stop: STOP-CONVERGED. Correctness channel: X1-X4 go to GRADE-R3; the rounds cap (3) allows one more round, so Round 3 grades the fix.

## Round 3 (rubric v1)

Artifact: `.agro/tasks/support-page-clarity/redesign.md@f49f524` (full SHA in the grader briefs). Rubric: v1 at `b6279ee27e03cbfc71dde95dd76b7408ee96ef5c`.
Edits since the previous round: GRADE-R3 correctness fix of X1-X4 (f49f524; 4 lines).

| Grader | Batch | Total |
| --- | --- | ---: |
| R3-G1 | 1 | 0.923 |
| R3-G2 | 1 | 0.937 |
| R3-G3 | 1 | 0.922 |
| R3-G4 | 1 | 0.932 |
| R3-G5 | 1 | 0.943 |
| R3-G6 | 2 | 0.937 |
| R3-G7 | 2 | 0.911 |
| R3-G8 | 2 | 0.936 |
| R3-G9 | 2 | 0.938 |
| R3-G10 | 2 | 0.929 |

n: 10 · mean: 0.931 · min: 0.911 · max: 0.943 · sd: 0.010 · mean_prev: 0.935 · sd_prev: 0.010 · spread: 0.010 · delta: -0.004 · decision: stop

Arithmetic check: all ok (reports.mjs). No outlier (median 0.9365, all within 0.050).
Mean per criterion: C1 0.950 · C2 0.938 · C3 0.919 · C4 0.925 · C5 0.942 · C6 0.939 · C7 0.914 · C8 0.962 · C9 0.845 · C10 0.943 · C11 0.946
First-gap counts: C3 7/10, C4 3/10
Top gaps: C3 (0.011), C4 (0.011), C9 (0.008), C5 (0.007), C7 (0.007), C2 (0.006), C6 (0.006)
Verified findings: none (every grader reports no citation error).
Rejected findings:
- The 390x844 fold is an estimate; the proposed H1 may wrap to 4 lines (R3-G4): an estimate, not a false claim. S3 measures the fold on the build; the build story must meet S3 or adjust the hero.
- Pre-#143 `CTASection` copy (116 words, "optional" intro) is untrimmed (R3-G6, R3-G8): `CTASection` is a non-goal; #143 shortens it; §5 counts both versions.
- Question order is inference (C3): the operator supplied no visitor data; recorded as the PR limitation.
Decision: stop: STOP-CONVERGED (rubric v1, rounds cap 3 reached). Final mean 0.931.
