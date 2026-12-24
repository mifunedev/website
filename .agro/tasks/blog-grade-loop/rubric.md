# Completeness rubric — Mifune Individual Blog Pages (`/blog/[slug]`)

Subject: Shared blog post template (`src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`) and each of the 11 active blog posts (`posts/<slug>.md`) in `mifunedev/website`.
Evidence base: `mifunedev/website` at commit `b565ad6` (`feat/website-grade-loop`).

Rubric version: 1.

## Purpose

Measure design, content, SEO/AEO, and onboarding-funnel improvements on individual Mifune blog pages one by one:

1. **Benefit familiarization:** Help prospective developers and engineering leaders immediately grasp the problem, technical insight, and how AGRO or Mifune Console solves it.
2. **SEO & AI Engine Optimization (AEO):** Ensure every post has strong metadata, valid `BlogPosting`/`BreadcrumbList` JSON-LD, clean heading hierarchy, internal cross-links, and self-contained quotable answers.
3. **Frictionless onboarding:** Bridge readers naturally from technical insight to self-hosting AGRO (`curl` / docs) or evaluating Mifune Console (`12 free hours`, no card) and Pay-As-You-Go (`$10+`), without sounding pushy or contradicting product rules.
4. **Proactive flaw surfacing:** Call out any UX, copy, factual, SEO/AEO, or funnel flaws (`P0`/`P1`/`P2`) while respecting the author's authentic voice and flagging editorial choices that need operator approval.

## How to score

1. Score each criterion with any value from 0 to 1, with at most 3 decimals (for example 0.725). The 0, 0.5 and 1 anchors below are reference points, not the only allowed values. Interpolate between them by how much of the next anchor the artifact meets.
2. Artifact score = Σ (weight × criterion score). Report it from 0 to 1 with at most 3 decimals.
3. A "grounded" claim about current behavior cites `mifunedev/website` at `<short SHA>` with a file and line range, and the cited lines support the claim. A claim with no such citation counts as grounded only when the artifact labels it a proposal.
4. Score what the artifact says. Do not credit intent that the artifact does not state.
5. Name the top 3 gaps, highest weight × missing score first.

Weights sum to 1.00.

| ID | Criterion | Weight |
| --- | --- | --- |
| C1 | Hook, problem clarity, and reader benefit above the fold | 0.12 |
| C2 | Technical accuracy, product truth, and zero drift | 0.14 |
| C3 | Onboarding bridge and conversion path (reader to evaluation to Console/self-host) | 0.12 |
| C4 | Technical SEO, frontmatter metadata, and structured data | 0.10 |
| C5 | AI Engine Optimization (AEO) and quotable structure | 0.10 |
| C6 | Reading experience, visual polish, and template ergonomics | 0.12 |
| C7 | Scannability, concision, and prose discipline | 0.10 |
| C8 | Post-to-post discovery and journey continuity | 0.08 |
| C9 | Current-state claims grounded at pinned SHA | 0.06 |
| C10 | Proactive flaw callout and open operator decisions | 0.06 |

## Anchors

### C1 — Hook, problem clarity, and reader benefit above the fold (0.12)

- **1:** The title, excerpt, and opening 2–3 paragraphs clearly state the problem, who benefits, and the concrete takeaway in under 15 seconds while preserving an authentic engineering voice.
- **0.5:** The topic is clear, but the reader must scroll past slow throat-clearing or vague setup to learn what the article delivers.
- **0:** The opening is ambiguous, buried in jargon without context, or disconnects from the title/excerpt.

### C2 — Technical accuracy, product truth, and zero drift (0.14)

- **1:** Every CLI command (`agro`, `herdr`, `curl`), file path, node spec (`GB RAM`), pricing/free-tier rule (`12 free hours`, Pay-As-You-Go from `$10`, no monthly-plan leakage when flag is off), harness name, and architecture claim is accurate and passes `check:docs-drift`, `check:pricing-drift`, and `monthly-plans-guard`.
- **0.5:** Core technical ideas are accurate, but at least one command, path, pricing detail, or terminology reference is outdated or imprecise.
- **0:** The post contains broken commands, drifted pricing/free-tier claims, retired CLI syntax presented as current, or factual errors about AGRO/Console.

### C3 — Onboarding bridge and conversion path (reader to evaluation to Console/self-host) (0.12)

- **1:** The post connects its technical lesson naturally to trying AGRO (self-host `curl` or docs link) and/or evaluating Mifune Console (`12 free hours`, no card, link to `/pricing` or Console) at natural decision points without interrupting the technical narrative.
- **0.5:** A generic footer CTA exists, but the article body lacks contextual links to relevant docs, pricing, or next steps for readers ready to try it.
- **0:** The post dead-ends with no actionable next step or contradicts the site's start path.

### C4 — Technical SEO, frontmatter metadata, and structured data (0.10)

- **1:** Frontmatter has a compelling, accurate `title`, a crisp `excerpt` (120–160 characters), relevant `categories`, valid `date`, valid `coverImage`/social image, canonical `/blog/<slug>`, valid `BlogPosting` + `BreadcrumbList` JSON-LD, clean `<h1>` → `<h2>` → `<h3>` heading hierarchy, and descriptive internal links.
- **0.5:** Metadata and schema render, but `excerpt` is missing/overlong, heading levels skip, or internal links use generic anchor text.
- **0:** Missing excerpt, broken image path, invalid schema, or orphaned post with no internal links.

### C5 — AI Engine Optimization (AEO) and quotable structure (0.10)

- **1:** The post includes direct, self-contained declarative answers, clear definition/how-to subheadings, and structured lists or tables that AI answer engines can quote accurately without surrounding context, using canonical entity names (`AGRO`, `Mifune Console`, `Brain`, `Hands`).
- **0.5:** Key insights are present, but buried inside long narrative paragraphs or ambiguous pronouns that lose meaning when quoted out of context.
- **0:** AI engines cannot extract clear factual takeaways or entity relationships from the post.

### C6 — Reading experience, visual polish, and template ergonomics (0.12)

- **1:** The `/blog/[slug]` template and post formatting deliver high-contrast light/dark typography, copyable code blocks, reading time, clean navigation (back to blog + jump/TOC where helpful), responsive tables/images with zero horizontal overflow (`375px`–`1440px+`), `44px+` touch targets, and reduced-motion safety.
- **0.5:** Desktop reading is clean, but code blocks lack copy buttons, wide tables/code clip on mobile, or contrast/touch targets have minor gaps.
- **0:** Layout overflows on mobile, images fail to load, or dark/light contrast makes prose or code hard to read.

### C7 — Scannability, concision, and prose discipline (0.10)

- **1:** Paragraphs are crisp and scannable, subheadings signpost each section clearly, code/examples carry weight over filler prose, and every external/internal link resolves cleanly.
- **0.5:** Mostly readable, but some walls of text, repetitive transitions, or mild wordiness slow scanning.
- **0:** Dense walls of text, repetitive sections, or broken formatting/links.

### C8 — Post-to-post discovery and journey continuity (0.08)

- **1:** The page surfaces relevant related posts ("Keep reading") and contextual links to docs/pricing/support so a reader who finishes the article has clear next-step paths.
- **0.5:** Only a generic "Back to Blog" link or footer links exist without curated related-post discovery.
- **0:** Readers hit a dead end at the bottom of the article.

### C9 — Current-state claims grounded at pinned SHA (0.06)

- **1:** Every cited file, line range, and current-state claim in the post and companion flaw register matches the pinned commit SHA with zero citation errors.
- **0.5:** Most citations match, but one citation is shifted or imprecise.
- **0:** Two or more citations are wrong or uncited.

### C10 — Proactive flaw callout and open operator decisions (0.06)

- **1:** Every observed UX, copy, factual, SEO/AEO, or conversion flaw is called out with severity (`P0`/`P1`/`P2`), exact location, and fix recommendation, while cleanly separating autonomous fixes from operator-owned editorial choices (such as changing personal voice, anecdotes, or archiving a post).
- **0.5:** Major issues are noted in top gaps, but secondary flaws or editorial boundaries are omitted.
- **0:** Flaws are missed or personal-voice/editorial changes are made silently without flagging the operator.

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
