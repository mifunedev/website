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

## Round 1 (rubric v1)

Artifact: `mifunedev/website@e244dbdf6179d8173deca989648e99f9c778b2db` (code commit `10fb641fd4f96cc82082cb473ceed61e5bff9422` + score-free flaw register `e244dbdf6179d8173deca989648e99f9c778b2db`). Rubric: v1 at `b28f83375464b64bf4fcb6e0109874f18c851fe1`.
Edits since the previous round: Emitted both `public/llms.txt` and `public/llm.txt` with canonical 12-harness data (`src/config/harnesses.ts`) and atomic billing bullets; fixed paid-node SSH key FAQ contradiction; added route-specific OG/Twitter metadata and JSON-LD on `/blog` and `/docs/*`; added `<CTASection>` + `<FooterSection>`, fixed `/static/social-default.png`, contrast, and font on `/blog/[slug]`; added hero CTA and deduplicated bottom CTAs on `/pricing/compare`; linked `"Start free"` on `/services`; suppressed self-links and enforced single primary button in `CTASection`; added 3-stage cue, direct harness links, and explicit `vCPU/RAM/SSD/hr` units on `/` and `/pricing`; raised primary interactive controls to `min-h-11`; switched `TopNavBar`/`AgentPickerSection` internal links to `<Link>`; scoped `.blog-content h2/h3/h4`; added score-free `flaw-register.md`.

| Grader | Batch | Total |
| --- | --- | ---: |
| R1-G1 | 1 | 0.876 |
| R1-G2 | 1 | 0.866 |
| R1-G3 | 1 | 0.886 |
| R1-G4 | 1 | 0.877 |
| R1-G5 | 1 | 0.851 |
| R1-G6 | 2 | 0.860 |
| R1-G7 | 2 | 0.875 |
| R1-G8 | 2 | 0.881 |
| R1-G9 | 2 | 0.864 |
| R1-G10 | 2 | 0.882 |

```text
n: 10
mean: 0.872
min: 0.851
max: 0.886
sd: 0.011
mean_prev: 0.670
sd_prev: 0.017
spread: 0.017
delta: 0.202
decision: continue
```

Arithmetic check: all 10 reports ok (`diff 0.000` on every report; zero outliers beyond `0.050` from median `0.876`).
Mean per criterion: C1 0.910 · C2 0.924 · C3 0.895 · C4 0.949 · C5 0.914 · C6 0.904 · C7 0.882 · C8 0.879 · C9 0.295 · C10 0.895
First-gap counts: C9 10/10
Top gaps: C9 (0.042), C3 (0.017), C1 (0.013), C6 (0.010), C7 (0.009), C2 (0.009), C5 (0.009), C8 (0.007), C10 (0.006), C4 (0.006)

Verified findings for Round 2 (all autonomous precision fixes):
- **P1 — Six shifted `ff8e05a` line citations + schema misattribution in `flaw-register.md`:** `scripts/generate-llm-txt.mjs:80` -> `:84`; `scripts/generate-llm-txt.mjs:103` -> `:107`; `src/app/services/page.tsx:206-209` -> `:163-165`; `src/app/blog/[slug]/page.tsx:37` -> `:39`; `src/app/docs/layout.tsx:12` -> `:13`; `src/app/docs/[[...slug]]/page.tsx:46-58` -> `:51-61`; add exact line ranges to Claim 7 (`cloud-pricing.ts`, `pricing-copy.ts`); correct Open Operator Decision #2 from `Service` to `Organization` (`src/lib/schema.ts:54`); add `src/sections/CTASection.tsx:128,163` to Open Operator Decision #1 (24-hour reply SLA).
- **P1 — `/blog/[slug]` mobile wrapping, touch targets, focus rings, & breadcrumb root:** Add `flex-wrap` to category pill row and author/date row, add `min-h-11 rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus` to author and archived-banner links, and align breadcrumb root `"Home"` -> `"Mifune"`.
- **P1 — `/docs/agro/harnesses/overview` in-page next-step CTA:** Add a compact post-content conversion callout (`Start free` + `/pricing`) on `/docs/agro/harnesses/overview`.
- **P2 — Remaining touch targets, broken fallback image, & reduced-motion guards:** Add `min-h-11` to `OpenSourceShowcase.tsx` repo buttons; replace missing `"/images/placeholder-blog.jpg"` in `BlogDirectory.tsx` with `"/brand/mifune/og-1200x630.png"`; add `motion-reduce:transition-none motion-reduce:transform-none` to `BlogDirectory.tsx` and `ConsoleFactorySection.tsx` hover transforms; update `blogPostingSchema()` in `src/lib/schema.ts` to fall back to `/brand/mifune/og-1200x630.png` and support `post.authors`.
- **P2 — `public/llms.txt` remaining dense paragraphs:** Split `Auto-pause`, `Brain and hands`, and `Personal free tier` in `scripts/generate-llm-txt.mjs` into short, verbatim-quotable declarative bullets and regenerate `public/llms.txt` + `public/llm.txt`.
- **P2 — Above-the-fold differentiators on `/blog` and `/services`:** Add concise BYO-harness/subscription and Apache-2.0 self-host cues above the fold on `/blog` and `/services` without crowding their primary focus.

Rejected findings: none.

Decision: continue — Round 1 jumped `+0.202` (`mean: 0.872`, `sd: 0.011`) with 9 of 10 criteria already `0.879–0.949`; fixing the 6 shifted `ff8e05a` citations in `flaw-register.md` plus the targeted P1/P2 polish items in Round 2 is expected to push all 10 criteria above `0.900`.

## Round 2 (rubric v1)

Artifact: `mifunedev/website@54280283c8540b9fd51ac381526aefe13abef67d`. Rubric: v1 at `b28f83375464b64bf4fcb6e0109874f18c851fe1`.
Edits since the previous round: Fixed all shifted `ff8e05a` baseline citations in `flaw-register.md`, corrected Open Operator Decision #2 to `Organization` (`src/lib/schema.ts:54`), and added `CTASection.tsx:116,145-146` to Decision #1; split `Auto-pause`, `Brain and hands`, and `Personal free tier` in `scripts/generate-llm-txt.mjs` into atomic declarative bullets and regenerated `public/llms.txt` & `public/llm.txt`; added `flex-wrap`, `min-h-11`, `focus-visible:ring-2`, and `"Mifune"` breadcrumb root on `/blog/[slug]`; fixed broken fallback image and added `motion-reduce` guards in `BlogDirectory.tsx` and `ConsoleFactorySection.tsx`; updated `blogPostingSchema()` for default OG image and `post.authors`; added in-page Next Steps CTA on `/docs/agro/harnesses/overview`; added `min-h-11` to `OpenSourceShowcase` repo buttons; added BYO/Apache-2.0 cues on `/blog` and `/services` heroes.

| Grader | Batch | Total |
| --- | --- | ---: |
| R2-G1 | 1 | 0.944 |
| R2-G2 | 1 | 0.954 |
| R2-G3 | 1 | 0.946 |
| R2-G4 | 1 | 0.943 |
| R2-G5 | 1 | 0.942 |
| R2-G6 | 2 | 0.938 |
| R2-G7 | 2 | 0.934 |
| R2-G8 | 2 | 0.942 |
| R2-G9 | 2 | 0.938 |
| R2-G10 | 2 | 0.941 |

```text
n: 10
mean: 0.942
min: 0.934
max: 0.954
sd: 0.005
mean_prev: 0.872
sd_prev: 0.011
spread: 0.011
delta: 0.070
decision: continue
```

Arithmetic check: all 10 reports ok (`diff 0.000` on every report; zero outliers beyond `0.050` from median `0.942`).
Mean per criterion: C1 0.945 · C2 0.957 · C3 0.932 · C4 0.966 · C5 0.944 · C6 0.952 · C7 0.868 · C8 0.925 · C9 0.993 · C10 0.930
First-gap counts: C3 5/10, C7 5/10
Top gaps: C3 (0.011), C7 (0.011), C1 (0.008), C5 (0.006), C2 (0.005), C6 (0.005), C8 (0.005), C10 (0.004), C4 (0.004), C9 (0.000)

Verified findings for Round 3 (final autonomous polish):
- **P2 — `BlogCard.tsx` broken fallback image & unguarded hover transforms:** `src/components/cards/BlogCard.tsx` still falls back to nonexistent `"/images/placeholder-blog.jpg"` and omits `motion-reduce:transition-none motion-reduce:transform-none` on card lift and image zoom.
- **P2 — `/blog` heading hierarchy:** `BlogDirectory.tsx` renders no `<h2>` above the `BlogCard` grid (which uses `<h3>`), skipping `<h1>` -> `<h3>` when filtered.
- **P2 — Residual touch target & reduced-motion guards:** `FleetCalculator.tsx` range slider lacks `min-h-11` and `focus-visible:ring-2`; `mode-toggle.tsx` icons and `HeroSection.tsx` spend meter bar lack `motion-reduce:transition-none`.
- **P2 — `/docs/agro/harnesses/overview` evaluation cue & `/blog`/`/services` idle auto-pause cue:** Add the 12-free-hours no-card evaluation note to the harnesses overview Next Steps block, add idle auto-pause concisely above the fold on `/blog` and `/services`, and split the `/services` hero lead into two short declarative sentences.

Rejected findings: none.

Decision: continue — Round 2 reached `mean: 0.942` (`sd: 0.005`, `delta: +0.070`, every criterion `>= 0.868`, zero P0s, zero citation errors), with `stats.mjs` returning `decision: continue` (`delta > spread`); proceed to Round 3 (final polish) to close residual P2 items and test convergence.

## Round 3 (rubric v1)

Artifact: `mifunedev/website@c7ae634ae3c07f4c8a8f06a4ffbcf73044f87ec4`. Rubric: v1 at `b28f83375464b64bf4fcb6e0109874f18c851fe1`.
Edits since the previous round: Replaced nonexistent `"/images/placeholder-blog.jpg"` with `"/brand/mifune/og-1200x630.png"` and added `motion-reduce:transition-none motion-reduce:transform-none` in `BlogCard.tsx`; added `sr-only` `<h2>` above the blog grid in `BlogDirectory.tsx`; added `min-h-11 py-4` and `focus-visible:ring-2` on `#hand-hours-slider` in `FleetCalculator.tsx`; added `motion-reduce:transition-none` in `mode-toggle.tsx` and `HeroSection.tsx`; added `12 free hours, no card required` cue in `/docs/agro/harnesses/overview` Next Steps block; added idle auto-pause above the fold and tightened hero leads on `/blog` and `/services`; logged all Round 3 autonomous fixes with verified `ff8e05a` citations in `flaw-register.md`.

| Grader | Batch | Total |
| --- | --- | ---: |
| R3-G1 | 1 | 0.953 |
| R3-G2 | 1 | 0.954 |
| R3-G3 | 1 | 0.955 |
| R3-G4 | 1 | 0.943 |
| R3-G5 | 1 | 0.960 |
| R3-G6 | 2 | 0.951 |
| R3-G7 | 2 | 0.954 |
| R3-G8 | 2 | 0.950 |
| R3-G9 | 2 | 0.952 |
| R3-G10 | 2 | 0.936 |

```text
n: 10
mean: 0.951
min: 0.936
max: 0.960
sd: 0.007
mean_prev: 0.942
sd_prev: 0.005
spread: 0.007
delta: 0.009
decision: continue
```

Arithmetic check: all 10 reports ok (`diff 0.000` on every report; zero outliers beyond `0.050` from median `0.953`).
Mean per criterion: C1 0.952 · C2 0.956 · C3 0.930 · C4 0.965 · C5 0.948 · C6 0.948 · C7 0.940 · C8 0.920 · C9 0.998 · C10 0.972
First-gap counts: C3 10/10
Top gaps: C3 (0.011), C1 (0.007), C2 (0.005), C5 (0.005), C6 (0.005), C7 (0.005), C8 (0.005), C4 (0.004), C10 (0.002), C9 (0.000)

Verified findings (remaining `P2` polish & operator-gated items; zero `P0` or `P1` flaws):
- **Operator-gated (`C3`, named #1 gap by 10/10 graders):** Unifying `"closed-beta application"` (`START_PATH_NOTE` at `src/config/pricing-copy.ts:58`) with `"short access review"`, and shortening `buyCreditLink()` (`"Add a payment method and buy credit from $10"` at `src/config/pricing-copy.ts:496-501`) for narrow mobile buttons require operator approval (Decisions #4 and #5 in `flaw-register.md`).
- **Operator-gated (`C5`, `C6`, `C10`):** Confirming `areaServed: "US"` vs global in `organizationSchema()` (`src/lib/schema.ts:54`), `"Reply within 24h"` SLA copy (`SupportScopePreview.tsx:175` and `CTASection.tsx:116,145-146`), and canonical `Antigravity` vs `Antigravity CLI` naming (Decisions #1, #2, #3 in `flaw-register.md`).
- **Minor residual `P2` polish (non-blocking):** Splitting 2–3 remaining multi-clause bullets (`Funding`, `Metering`, `Persistent hands and workflow`) and adding the self-host `curl` command in `public/llms.txt`; adding the short access review and `$10` PAYG upgrade clause to `/docs/agro/harnesses/overview` Next Steps; adding `focus-visible:ring-2` to the error-alert `mailto:` link in `CTASection.tsx`; adding `motion-reduce:animate-none` to `dropdown-menu.tsx` and `motion-reduce:transition-none` to remaining `transition-all` buttons.

Rejected findings: none.

Decision: stop: STOP-OPERATOR — Round 3 reached the 3-round cap (`mean: 0.951`, `sd: 0.007`, `delta: +0.009` vs `spread: 0.007`, `+0.281` total gain over Round 0 baseline `0.670`), every criterion mean is `>= 0.920` with zero unresolved `P0`/`P1` flaws and zero citation errors, and the unanimous `#1` remaining gap (`C3`, 10/10 graders) is gated on open operator copy decisions.
