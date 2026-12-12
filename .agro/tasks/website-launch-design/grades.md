# Grades — Mifune Website Design, SEO/AEO, and Conversion Funnel

Subject: `src/app/` public marketing routes (`/`, `/pricing`, `/pricing/compare`, `/services`, `/blog`, `/docs/agro/harnesses/overview`) and generated `public/llms.txt` in `mifunedev/website`.
Frozen rubric: v1 at `b28f83375464b64bf4fcb6e0109874f18c851fe1`.
Evidence base (baseline): `ff8e05a624d2edb75f9a7efc81523fba79f40edc`.

## Round 0 (rubric v1)

Artifact: `mifunedev/website@ff8e05a624d2edb75f9a7efc81523fba79f40edc`. Rubric: v1 at `b28f83375464b64bf4fcb6e0109874f18c851fe1`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| R0-G1 | 1 | 0.681 |
| R0-G2 | 1 | 0.682 |
| R0-G3 | 1 | 0.639 |
| R0-G4 | 1 | 0.666 |
| R0-G5 | 1 | 0.673 |
| R0-G6 | 2 | 0.682 |
| R0-G7 | 2 | 0.696 |
| R0-G8 | 2 | 0.650 |
| R0-G9 | 2 | 0.663 |
| R0-G10 | 2 | 0.663 |

```text
n: 10
mean: 0.670
min: 0.639
max: 0.696
sd: 0.017
```

Arithmetic check: all 10 reports ok (`diff 0.000` on every report; zero outliers beyond `0.050` from median `0.670`).
Mean per criterion: C1 0.776 · C2 0.827 · C3 0.658 · C4 0.882 · C5 0.660 · C6 0.523 · C7 0.650 · C8 0.739 · C9 0.580 · C10 0.020
First-gap counts: C10 8/10, C3 2/10
Top gaps: C10 (0.059), C3 (0.055), C6 (0.048), C5 (0.034), C1 (0.031), C7 (0.028), C9 (0.025), C2 (0.021), C8 (0.016), C4 (0.014)

Verified findings (grounded at `ff8e05a624d2edb75f9a7efc81523fba79f40edc`):
- **P0 — Missing `/llms.txt` endpoint:** `scripts/generate-llm-txt.mjs:150-158` writes only `public/llm.txt`; `public/llms.txt` does not exist and `next.config.mjs:75-86` has no rewrite or redirect for `/llms.txt`.
- **P0 — Paid-node SSH key contradiction:** `src/data/faqs.ts:171-174` states "No. Free nodes open in your browser with a terminal and an editor. Add an SSH key only if you want direct SSH access", contradicting `content/docs/console/nodes.md:82` and `scripts/generate-llm-txt.mjs:103` ("A paid node needs at least one SSH key. On a free node, an SSH key is optional.").
- **P1 — Harness drift and dense `llms.txt` prose:** `scripts/generate-llm-txt.mjs:80` lists 10 harnesses (omitting `T3 Code` and `Prime Agent`, and writing `Antigravity CLI` vs `Antigravity` in `src/sections/AgentPickerSection.tsx:23-84`), packs 12+ billing rules into one dense paragraph at `scripts/generate-llm-txt.mjs:103`, and omits `/services` and `/docs/agro/harnesses/overview` from `## Website` (`scripts/generate-llm-txt.mjs:140-147`).
- **P1 — Onboarding funnel dead-ends & competing CTAs:**
  - `/blog/[slug]` (`src/app/blog/[slug]/page.tsx`) omits `<CTASection />` and `<FooterSection />`, falls back to nonexistent `/static/social-default.png` (line 37), and uses low-contrast `text-green-500` in light mode.
  - `/pricing/compare` (`src/app/pricing/compare/page.tsx` & `src/components/pricing/CompareTable.tsx`) has no above-the-fold CTA and no link back to `/pricing#node-pricing-heading`, while stacking three Console CTAs at the bottom.
  - `/services` (`src/app/services/page.tsx`) renders `"Start free."` in `supportStartPath` as unlinked plain text.
  - `/pricing` and `/services` render self-referencing links in `CTASection` (`/pricing` links to `See pricing`; `/services` links to `Engineering support` and shows competing `bg-oh-solid` buttons).
  - `/docs` layout (`src/app/docs/layout.tsx:12`) links only to `/blog`, omitting `/pricing` and `Open Console`.
- **P1 — Technical SEO & structured data gaps:**
  - `/blog` (`src/app/blog/page.tsx:16-23`) and `/docs/[[...slug]]` (`src/app/docs/[[...slug]]/page.tsx:46-58`) omit route-specific `openGraph` and `twitter` metadata (inheriting homepage OG metadata from `src/app/layout.tsx`).
  - `/docs/[[...slug]]/page.tsx` emits no `BreadcrumbList` JSON-LD.
  - `src/app/sitemap.ts:47-53` includes archived blog posts even though `src/app/blog/[slug]/page.tsx:62` marks archived posts `robots: { index: false }`.
- **P1 — Mobile touch targets below 44px (`min-h-11`):** Interactive controls fall below 44px across `HeroSection.tsx` (`min-h-9`, `min-h-8`), `SelfHostCommand.tsx` (`min-h-9`), `PricingMeterPreview.tsx` (`min-h-10`), `SupportScopePreview.tsx` (`min-h-10`), `services/page.tsx` (`min-h-10`), `CTASection.tsx` (`min-h-9`), `FAQSection.tsx` (`min-h-9`), `FooterSection.tsx` (`min-h-9`), `BlogDirectory.tsx` (`h-7 w-7`, `min-h-9`, `min-h-10`), and `BlogCard.tsx` (`h-9 w-9`).
- **P1 — Above-the-fold clarity & mental model polish:**
  - `/pricing` buries the Apache-2.0 self-host path below the fold without an above-the-fold anchor.
  - `/blog` opens with unexplained `"brain-and-hands orchestration"` jargon for cold organic visitors.
  - `/` hero `ConsoleHeroPreview` and `BrainAndHandsGraphic` omit explicit `vCPU`/`SSD`/`/hr` units and label `"Monthly cap & spend alerts"` without qualifying the `8 GB` persistent scope; Hero harness pills all link to `/docs/agro/harnesses/overview` instead of per-harness docs.
- **P2 — Navigation & CSS hygiene:**
  - `src/components/nav/TopNavBar.tsx` uses raw `<a>` instead of Next.js `<Link>` for internal routes.
  - `src/app/globals.css` leaves `h4, h3` unscoped in `.blog-content h2, h4, h3`.
  - `/pricing` repeats the `$35.19 -> $8.44/mo` auto-pause example in two sections.

Rejected findings:
- `R0-G5` claimed `src/app/globals.css` lacks a `prefers-reduced-motion` rule — verified false (`R0-G4` confirmed reduced-motion rules exist in `globals.css`).

Open operator decisions (do not change autonomously without operator sign-off):
1. **24h reply SLA (`SupportScopePreview.tsx`):** Confirm whether `"Reply within 24h"` is an official SLA commitment to keep or should be replaced with non-SLA wording (e.g., `"Direct engineer reply"`).
2. **`areaServed: "US"` in JSON-LD (`src/lib/schema.ts`):** Confirm whether Mifune serves global customers or only `"US"` in structured data.
3. **Hero paid-price line & access-review disclosure (`HeroSection.tsx`):** Confirm whether to keep the homepage hero minimal or display `homeConsoleCard().price` and the short access review above the fold. (Round 1 adds a compact, non-intrusive 3-stage cue under the hero CTA without changing pricing terms.)
4. **Canonical display name (`Antigravity` vs `Antigravity CLI`):** Confirm preferred brand string across UI and `llms.txt`.

Decision: continue — Round 0 baseline mean `0.670` (`sd: 0.017`) with two verified `P0` flaws and high-leverage autonomous `P1`/`P2` fixes ready for Round 1.
