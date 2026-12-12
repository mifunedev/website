# Design Flaw Register and Operator Decisions

Evidence base: `mifunedev/website` at commit `ff8e05a624d2edb75f9a7efc81523fba79f40edc` (`master`).
Scope: Public marketing routes (`/`, `/pricing`, `/pricing/compare`, `/services`, `/blog`, `/blog/[slug]`, `/docs/agro/harnesses/overview`) and `public/llms.txt`.

## 1. Grounded Current-State Claims (`ff8e05a`)

Every design and conversion change in this cycle is grounded in the baseline revision `ff8e05a`:

1. **`public/llms.txt` absent at baseline:** `scripts/generate-llm-txt.mjs:150-158` writes only `public/llm.txt`; `next.config.mjs:75-86` defines redirects for `/docs/agro`, `/case-studies`, and `/blog/openharness-getting-started`, with no redirect or rewrite for `/llms.txt`.
2. **Paid-node SSH key rule contradiction:** `content/docs/console/nodes.md:82` and `scripts/generate-llm-txt.mjs:103` state that a paid node requires at least one SSH key while a free node makes SSH keys optional. `src/data/faqs.ts:171-174` stated `"No. Free nodes open in your browser with a terminal and an editor. Add an SSH key only if you want direct SSH access."` without stating the paid-node rule.
3. **Harness inventory drift:** `src/sections/AgentPickerSection.tsx:23-84` lists 12 supported harnesses (including `T3 Code` and `Prime Agent`, naming `Antigravity`), whereas `scripts/generate-llm-txt.mjs:80` hardcoded 10 harnesses (omitting `T3 Code` and `Prime Agent`, and naming `Antigravity CLI`).
4. **Blog and docs metadata & funnel gaps:** `src/app/blog/page.tsx:16-23` and `src/app/docs/[[...slug]]/page.tsx:46-58` omitted `openGraph` and `twitter` metadata; `src/app/docs/[[...slug]]/page.tsx:16-44` emitted no `BreadcrumbList` JSON-LD; `src/app/docs/layout.tsx:12` linked only to `/blog`; `src/app/blog/[slug]/page.tsx:37` fell back to nonexistent `/static/social-default.png` and omitted `<CTASection />` and `<FooterSection />`.
5. **Onboarding CTA hierarchy and self-links:** `src/app/pricing/compare/page.tsx:113-134` had no above-the-fold CTA while stacking Console CTAs across `src/components/pricing/CompareTable.tsx` and `compare/page.tsx`; `src/app/services/page.tsx:206-209` rendered `"Start free."` in `supportStartPath` as plain text; `src/sections/CTASection.tsx` rendered `See pricing` (`/pricing`) even on `/pricing` and `Engineering support` (`/services`) even on `/services`, with competing `bg-oh-solid` primary buttons.
6. **Global CSS heading leak and internal `<a>` links:** `src/app/globals.css:329-334` declared `.blog-content h2, h4, h3` (leaving `h3` and `h4` unscoped); `src/components/nav/TopNavBar.tsx:86-95` used raw `<a>` elements for internal routes.
7. **Pricing parity source:** All hourly rates, `$0` queued/building time, `3 free paused days/mo`, `8 GB` `$56/UTC month` ceiling, spend alerts, and zero per-seat fees derive from `@mifunedev/pricing` via `src/config/cloud-pricing.ts` and `src/config/pricing-copy.ts`.

## 2. Flaw Callout Register (`P0` / `P1` / `P2`)

### P0 — Blockers

- **Severity:** `P0`
- **Route & viewport:** `/llms.txt` (all viewports / AI crawlers)
- **Observed flaw:** `scripts/generate-llm-txt.mjs:150-158` at `ff8e05a` wrote only `public/llm.txt`; `/llms.txt` returned 404.
- **User / conversion impact:** AI answer engines probing the standard `/llms.txt` path fail to retrieve canonical Mifune Console and AGRO facts.
- **Recommended fix:** Emit both `public/llms.txt` and `public/llm.txt` from `scripts/generate-llm-txt.mjs` and test both in `scripts/generate-llm-txt.test.mjs`. **Autonomous fix — applied.**

- **Severity:** `P0`
- **Route & viewport:** `/pricing` FAQ & `/llms.txt` (all viewports)
- **Observed flaw:** `src/data/faqs.ts:171-174` at `ff8e05a` omitted the paid-node SSH key requirement documented at `content/docs/console/nodes.md:82`.
- **User / conversion impact:** Users upgrading from free to paid hit an unexpected SSH key requirement, and AI engines receive conflicting facts.
- **Recommended fix:** Update `"Do I need an SSH key?"` in `src/data/faqs.ts` to state both the free-node (optional) and paid-node (at least one SSH key required) rules, plus Tailscale SSH exception. **Autonomous fix — applied.**

### P1 — High-Impact Conversion, SEO/AEO, and UX

- **Severity:** `P1`
- **Route & viewport:** `/blog/[slug]` (mobile `375px` & desktop `1440px`, light & dark)
- **Observed flaw:** `src/app/blog/[slug]/page.tsx` at `ff8e05a` omitted `<CTASection />` and `<FooterSection />`, fell back to missing `/static/social-default.png` (line 37), used low-contrast `text-green-500` in light mode, and referenced unloaded `font-cormorant`.
- **User / conversion impact:** Organic search readers hit a dead-end with no conversion path, low-contrast badges in light mode, and broken fallback social cards.
- **Recommended fix:** Add `<CTASection freeHoursFirst />` and `<FooterSection />`, use `/brand/mifune/og-1200x630.png`, switch `text-green-500` to `text-oh-accent`, and use `font-space`. **Autonomous fix — applied.**

- **Severity:** `P1`
- **Route & viewport:** `/llms.txt` & `/docs/agro/harnesses/overview` (all viewports)
- **Observed flaw:** `scripts/generate-llm-txt.mjs:80,103,140-147` at `ff8e05a` hardcoded 10 harnesses (missing `T3 Code` and `Prime Agent`), packed 12+ billing rules into one ~350-word paragraph, and omitted `/services` and `/docs/agro/harnesses/overview` from `## Website`.
- **User / conversion impact:** AI engines under-report supported harnesses, miss key routes, and struggle to quote dense paragraphs verbatim.
- **Recommended fix:** Extract canonical 12-harness data to `src/config/harnesses.ts` shared by `AgentPickerSection.tsx` and `scripts/generate-llm-txt.mjs`, split Console billing rules into atomic declarative bullets, and add `/services` and `/docs/agro/harnesses/overview`. **Autonomous fix — applied.**

- **Severity:** `P1`
- **Route & viewport:** `/blog` and `/docs/[[...slug]]` (all viewports / crawlers)
- **Observed flaw:** `src/app/blog/page.tsx:16-23` and `src/app/docs/[[...slug]]/page.tsx:46-58` at `ff8e05a` omitted route-specific `openGraph` and `twitter` metadata (inheriting homepage OG tags), `/blog` omitted `CollectionPage`/`Blog` JSON-LD, `/docs/*` omitted `BreadcrumbList` JSON-LD, and `src/app/docs/layout.tsx:12` linked only to `/blog`.
- **User / conversion impact:** Shared links display homepage previews, search engines miss structured breadcrumbs, and docs visitors lack direct Pricing/Support/Console links.
- **Recommended fix:** Add route-specific `openGraph`/`twitter` metadata, `CollectionPage`/`Blog` JSON-LD on `/blog`, `BreadcrumbList` JSON-LD on `/docs/*`, and Pricing/Support/Open Console links in `src/app/docs/layout.tsx`. **Autonomous fix — applied.**

- **Severity:** `P1`
- **Route & viewport:** `/pricing/compare`, `/pricing`, `/services`, `/` (mobile `375px` & desktop `1440px`, light & dark)
- **Observed flaw:** `/pricing/compare` had no hero CTA and stacked redundant bottom Console CTAs; `/services` rendered `"Start free."` as plain text; `CTASection` rendered self-links on `/pricing` and `/services` and two competing `bg-oh-solid` buttons; `/` omitted the 3-stage onboarding cue (short access review -> 12 free hours -> PAYG from `$10`) above the fold and linked all 7 hero harness pills to `/docs/agro/harnesses/overview`; `/pricing` buried self-hosting below the fold; `/blog` opened with unexplained jargon.
- **User / conversion impact:** Competing CTAs, missing above-the-fold actions, and jargon slow comprehension and conversion.
- **Recommended fix:** Add hero CTA + estimator link and deduplicate bottom CTAs on `/pricing/compare`; link `"Start free"` on `/services`; suppress self-links and enforce one `bg-oh-solid` primary CTA in `CTASection`; add 3-stage cue and direct per-harness docs links in `HeroSection`; add above-the-fold `#self-host` anchor on `/pricing`; clarify `/blog` and `/services` subheads in plain English. **Autonomous fix — applied.**

- **Severity:** `P1`
- **Route & viewport:** `/`, `/pricing`, `/services`, `/blog` (mobile `375px`, light & dark)
- **Observed flaw:** Interactive controls across `HeroSection`, `SelfHostCommand`, `PricingMeterPreview`, `SupportScopePreview`, `services/page`, `CTASection`, `FAQSection`, `FooterSection`, `BlogDirectory`, and `BlogCard` fell below the `44px` (`min-h-11`) touch-target minimum (`h-7 w-7`, `min-h-8`, `min-h-9`, `min-h-10`).
- **User / conversion impact:** Cramped tap targets on mobile viewports hurt touch ergonomics and WCAG 2.5.5 compliance.
- **Recommended fix:** Raise interactive buttons, links, and icon controls to `min-h-11` (`min-w-11` for icon-only buttons). **Autonomous fix — applied.**

- **Severity:** `P1`
- **Route & viewport:** `/sitemap.xml` (crawlers)
- **Observed flaw:** `src/app/sitemap.ts:47-53` at `ff8e05a` did not explicitly exclude `post.archived` at the sitemap boundary.
- **User / conversion impact:** Risks submitting `noindex` archived posts to search engines if `getSortedPosts()` ever changes.
- **Recommended fix:** Filter `!post.archived` directly in `src/app/sitemap.ts`. **Autonomous fix — applied.**

### P2 — Polish and Hygiene

- **Severity:** `P2`
- **Route & viewport:** `/` (`ConsoleHeroPreview`, `BrainAndHandsGraphic`) & `/pricing` (desktop `1440px` & mobile `375px`)
- **Observed flaw:** `ConsoleHeroPreview` and `BrainAndHandsGraphic` omitted explicit `vCPU`/`RAM`/`SSD`/`/hr` units and displayed an unqualified `"Monthly cap & spend alerts"` label; `/pricing` repeated the auto-pause example verbatim across two sections.
- **User / conversion impact:** Mild ambiguity on hardware units and cap scope, and minor repetition on `/pricing`.
- **Recommended fix:** Add explicit `vCPU · GB RAM · GB SSD · $/hr` labels derived from `cloud-pricing.ts`, qualify cap as `$56/mo 8 GB cap & spend alerts`, and differentiate the hero meter teaser from the billing breakdown. **Autonomous fix — applied.**

- **Severity:** `P2`
- **Route & viewport:** Global navigation & CSS (`TopNavBar.tsx`, `AgentPickerSection.tsx`, `globals.css`)
- **Observed flaw:** `TopNavBar.tsx` and `AgentPickerSection.tsx` used raw `<a>` for internal routes; `src/app/globals.css:329-334` left `h4, h3` unscoped outside `.blog-content`.
- **User / conversion impact:** Full-page reloads on internal nav and risk of unintended global `h3`/`h4` heading overrides.
- **Recommended fix:** Use Next.js `<Link>` for internal routes and scope `.blog-content h2, .blog-content h3, .blog-content h4`. **Autonomous fix — applied.**

## 3. Open Operator Decisions (Unchanged — Requires Operator Approval)

These items are intentionally NOT changed autonomously because they touch SLA commitments, legal/geographic scope, brand naming, or locked conversion copy:

1. **24-hour reply SLA (`src/components/support/SupportScopePreview.tsx`):** Confirm whether `"Reply within 24h"` is an official response-time SLA to retain, or should be replaced with non-SLA wording (such as `"Direct engineer reply"`).
2. **`areaServed: "US"` in JSON-LD (`src/lib/schema.ts`):** Confirm whether Mifune serves customers globally or only in `"US"` in `Service` structured data.
3. **Canonical brand name (`Antigravity` vs `Antigravity CLI`):** `src/config/harnesses.ts` and `public/llms.txt` now align on `Antigravity`; confirm if the operator prefers `Antigravity CLI` across both UI and `llms.txt`.
4. **Long paid-upgrade CTA wording (`buyCreditLink()` in `src/config/pricing-copy.ts`):** Confirm whether `"Add a payment method and buy credit from $10"` is intentionally locked for billing clarity or may be shortened for mobile ergonomics (e.g., `"Buy credit from $10"`).
5. **Closed-beta review wording (`START_PATH_NOTE` in `src/config/pricing-copy.ts`):** Confirm whether `"closed-beta application"` on `/pricing/compare` should remain distinct or unify with `"short access review"` used on other routes.
