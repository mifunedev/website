# Completeness rubric — Mifune Website Design, SEO/AEO, and Conversion Funnel

Subject: `src/app/` public marketing routes (`/`, `/pricing`, `/pricing/compare`, `/services`, `/blog`, `/docs/agro/harnesses/overview`) and generated `public/llms.txt` in `mifunedev/website`.
Evidence base: `mifunedev/website` at commit `ff8e05a624d2edb75f9a7efc81523fba79f40edc` (`master`).

Rubric version: 1.

## Purpose

Measure design improvements to `mifunedev/website` across four outcomes:

1. **Benefit familiarization:** Help prospective users understand what AGRO and Mifune Console do, how Brain + Hands works, and why self-hosting or managed Console fits their workflow.
2. **SEO & AI Engine Optimization (AEO):** Maximize organic search discovery and accurate citation by AI answer engines.
3. **Frictionless onboarding & paid conversion:** Guide visitors cleanly from first page view, through evaluation (`12 free hours`, no card, or self-hosted `curl` install), to paid Pay-As-You-Go usage (`$10+` prepaid credit).
4. **Proactive flaw surfacing:** Require the design team and graders to call out UX, copy, visual, technical, or funnel flaws that can produce a better user experience, even outside the immediate edit scope.

## How to score

1. Score each criterion with any value from 0 to 1, with at most 3 decimals (for example 0.725). The 0, 0.5 and 1 anchors below are reference points, not the only allowed values. Interpolate between them by how much of the next anchor the artifact meets.
2. Artifact score = Σ (weight × criterion score). Report it from 0 to 1 with at most 3 decimals.
3. A "grounded" claim about current behavior cites `mifunedev/website` at `ff8e05a` with a file and line range, and the cited lines support the claim. A claim with no such citation counts as grounded only when the artifact labels it a proposal.
4. Score what the artifact says. Do not credit intent that the artifact does not state.
5. Name the top 3 gaps, highest weight × missing score first.

Weights sum to 1.00.

| ID | Criterion | Weight |
| --- | --- | --- |
| C1 | First-impression benefit clarity (above the fold) | 0.14 |
| C2 | Product mental model and interactive comprehension | 0.12 |
| C3 | Frictionless onboarding funnel (first view to evaluation to purchase) | 0.16 |
| C4 | Pricing transparency, spend safety, and conversion confidence | 0.12 |
| C5 | Technical SEO and crawlability | 0.10 |
| C6 | AI Engine Optimization (AEO) and citability | 0.10 |
| C7 | Visual hierarchy, contrast, and responsive ergonomics | 0.08 |
| C8 | Concision, scannability, and STE prose discipline | 0.06 |
| C9 | Current-state claims grounded at `ff8e05a` | 0.06 |
| C10 | Proactive flaw callout and open operator decisions | 0.06 |

## Anchors

### C1 — First-impression benefit clarity (above the fold) (0.14)

- **1:** Above the fold on `/`, `/pricing`, `/services`, and `/blog`, a first-time visitor sees in under 10 seconds what the product does, who it serves, the core differentiator (dedicated cloud VMs for coding agents, BYO harness/subscription, idle auto-pause, Apache-2.0 open-source core), and both self-hosted and managed paths without unexplained jargon.
- **0.5:** The main value proposition is present above the fold, but at least one key differentiator (BYO subscription, harness compatibility, or self-host vs. Console distinction) is buried below the fold or phrased ambiguously.
- **0:** Above-the-fold copy is vague, overly technical without context, or forces scrolling to understand what Mifune offers.

### C2 — Product mental model and interactive comprehension (0.12)

- **1:** Visual and interactive components (Brain + Hands diagram, Console hero preview, billing lifecycle meter, support scope preview, multi-repo workspace card, harness overview grid) accurately teach how the system works in minimal words, label hardware/units explicitly (for example `GB RAM`, `vCPU`, `SSD`, `/hr`), and give immediate visual feedback on interaction.
- **0.5:** Diagrams or interactive previews exist on primary pages, but at least one page relies on static text walls, leaves units ambiguous, or lacks interactive exploration.
- **0:** Key concepts (Brain vs. Hands, auto-pause, multi-repo worktrees, support scope) are explained only in dense prose or with misleading mockups.

### C3 — Frictionless onboarding funnel (first view to evaluation to purchase) (0.16)

- **1:** Every major page presents one unambiguous primary CTA (`Start free` / `Open Console` or `Discuss your deployment`) and a clear secondary path (`Estimate your month`, `Read docs`, or `curl` self-host install). The three-stage journey—first view, evaluation (`12 free hours`, no card, short access review), and paid upgrade (add payment method, Pay-As-You-Go credit from `$10`)—is consistent across all routes with zero dead-ends, broken anchors, or contradictory start paths.
- **0.5:** Primary CTAs exist and link to working destinations, but at least one route has competing button hierarchy, redundant start-path notes, or an abrupt transition from free evaluation to paid top-up.
- **0:** Visitors hit dead-ends, conflicting free-tier rules, missing CTAs on key pages, or unclear next steps to start evaluating or buying credit.

### C4 — Pricing transparency, spend safety, and conversion confidence (0.12)

- **1:** All hourly rates, monthly estimates, auto-pause savings, `$0` queued/building time, `3 free paused days/mo`, `8 GB` monthly ceiling (`$56/UTC month`), spend alerts, auto top-up limits, and zero per-seat fees match `@mifunedev/pricing` and `src/config/pricing-copy.ts`. Visitors can model real workloads in the interactive estimator and verify honest trade-offs on `/pricing/compare`.
- **0.5:** Core rates and estimator work accurately, but spend guardrails, paused-storage rules, or competitor comparisons are incomplete or hard to scan.
- **0:** Pricing figures drift from `@mifunedev/pricing`, hide material billing rules, or omit an estimator or self-host alternative.

### C5 — Technical SEO and crawlability (0.10)

- **1:** Every public route defines unique `<title>`, `description`, canonical URL, Open Graph/Twitter metadata, valid JSON-LD (`SoftwareApplication`, `Service`, `FAQPage`, `BreadcrumbList` where applicable), a single `<h1>` with logical `<h2>`/`<h3>` hierarchy, descriptive anchor text, clean `sitemap.ts`/`robots.ts` coverage, and descriptive internal cross-links across Home, Pricing, Compare, Support, Blog, and Docs.
- **0.5:** Metadata and JSON-LD exist on core routes, but at least one public route misses canonical/OG tags, structured data, or descriptive internal cross-links.
- **0:** Multiple routes share generic metadata, break heading hierarchy, emit invalid schema, or orphan key landing pages from navigation and internal links.

### C6 — AI Engine Optimization (AEO) and citability (0.10)

- **1:** Key product facts, pricing rules, and FAQ answers are written as direct, self-contained declarative statements that AI answer engines can quote verbatim without losing meaning. Canonical entity names (`AGRO`, `Mifune Console`, `Brain`, `Hands`, supported harnesses) and numeric facts match across rendered pages, JSON-LD, docs, and `public/llms.txt` (`check:docs-drift` and `check:pricing-drift` pass).
- **0.5:** Pages and `llms.txt` cover the main entities and pricing facts, but some FAQ answers rely on surrounding context, omit direct proof links, or use inconsistent terminology across routes.
- **0:** Facts conflict between pages, docs, and `llms.txt`, or answers are marketing slogans that AI engines cannot cite accurately.

### C7 — Visual hierarchy, contrast, and responsive ergonomics (0.08)

- **1:** All evaluated routes render without horizontal overflow from `375px` mobile through `1440px+` desktop, maintain WCAG AA text and UI contrast in both light and dark modes, honor `prefers-reduced-motion` on all animations, provide visible focus rings, and keep interactive targets at least `44px` (`min-h-11` or equivalent touch target).
- **0.5:** Desktop layouts are clean and mostly accessible, but at least one mobile viewport clips/overhangs, a light-or-dark mode surface has weak contrast, or an interactive control lacks reduced-motion or focus handling.
- **0:** Visible layout breaks, unreadable contrast in light or dark mode, or inaccessible interactive controls appear on primary routes.

### C8 — Concision, scannability, and STE prose discipline (0.06)

- **1:** Each section carries distinct information that no other section repeats. Copy uses short declarative sentences, active voice, explicit conditions, and scannable hierarchy; inline links and reference pills connect claims to docs without padding.
- **0.5:** Some sections repeat facts or carry mild wordiness, but a visitor still scans each section and finds decisions quickly.
- **0:** Repetition, jargon, or long paragraphs obscure core benefits, or two sections state one fact in conflicting ways.

### C9 — Current-state claims grounded at `ff8e05a` (0.06)

Sample every "today", "current", or "already" claim and every product-capability statement.

- **1:** Every current-state claim that a design or conversion decision depends on has an `ff8e05a` file:line citation (or verified `mifunedev/agro-console` source reference), and a spot check of at least 5 citations finds them accurate.
- **0.5:** Most such claims cite sources, but at least one decision-bearing claim is uncited, or one citation is wrong, stale, or does not support its claim.
- **0:** Current-state claims are mostly uncited, or two or more citations are wrong.

### C10 — Proactive flaw callout and open operator decisions (0.06)

- **1:** The review or improvement proposal explicitly calls out every observed UX, copy, visual, SEO/AEO, or onboarding-funnel flaw with severity (`P0` blocker, `P1` high-impact conversion/UX, `P2` polish), affected route/viewport, and concrete fix recommendation, and cleanly separates autonomous fixes from open operator decisions.
- **0.5:** Major gaps are noted in scores or top gaps, but flaws outside the edited section are skipped or operator decisions are mixed with autonomous edits.
- **0:** Flaws are glossed over, uncategorized, or silently worked around without flagging operator-owned choices.

## Design team flaw-callout protocol

Whenever the design team or a grader inspects a route or proposes a change, record any flaw that can produce a better user experience in this structure (outside the strict `reports.mjs` block when running `/grade`):

- **Severity:** `P0` (broken funnel, wrong pricing/fact, mobile overflow, accessibility block) | `P1` (weak value clarity, missing SEO/AEO signal, onboarding friction) | `P2` (visual polish, micro-copy, secondary interaction).
- **Route & viewport:** Exact path (for example `/pricing`, `/blog`) and viewport/theme (`mobile 375px`, `desktop 1440px`, `light`, `dark`).
- **Observed flaw:** Specific file:line or rendered behavior.
- **User / conversion impact:** Why it slows comprehension, hurts SEO/AEO, or adds onboarding friction.
- **Recommended fix:** Smallest high-leverage change, plus whether it requires an operator decision.

## Grader output format

```text
grader: <id>
score: <0.000–1.000>
C1: <0.000–1.000> — <one-line reason>
C2: <0.000–1.000> — <one-line reason>
C3: <0.000–1.000> — <one-line reason>
C4: <0.000–1.000> — <one-line reason>
C5: <0.000–1.000> — <one-line reason>
C6: <0.000–1.000> — <one-line reason>
C7: <0.000–1.000> — <one-line reason>
C8: <0.000–1.000> — <one-line reason>
C9: <0.000–1.000> — <one-line reason>
C10: <0.000–1.000> — <one-line reason>
top_gaps:
1. <criterion> — <gap>
2. <criterion> — <gap>
3. <criterion> — <gap>
citation_errors: <file:line claims checked and found wrong, or none>
```
