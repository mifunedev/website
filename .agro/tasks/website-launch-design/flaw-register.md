# Design Flaw Register and Operator Decisions

Evidence base: `mifunedev/website` at commit `ff8e05a624d2edb75f9a7efc81523fba79f40edc` (`master`).
Scope: Public marketing routes (`/`, `/pricing`, `/pricing/compare`, `/services`, `/blog`, `/blog/[slug]`, `/docs/agro/harnesses/overview`) and `public/llms.txt`.

## 1. Grounded Current-State Claims (`ff8e05a`)

Every design and conversion change in this cycle is grounded in the baseline revision `ff8e05a`:

1. **`public/llms.txt` absent at baseline:** `scripts/generate-llm-txt.mjs:150-158` writes only `public/llm.txt`; `next.config.mjs:77-87` defines redirects for `/docs/agro`, `/case-studies`, and `/blog/openharness-getting-started`, with no redirect or rewrite for `/llms.txt`.
2. **Paid-node SSH key rule contradiction:** `content/docs/console/nodes.md:82` and `scripts/generate-llm-txt.mjs:107` state that a paid node requires at least one SSH key while a free node makes SSH keys optional. `src/data/faqs.ts:171-174` stated `"No. Free nodes open in your browser with a terminal and an editor. Add an SSH key only if you want direct SSH access."` without stating the paid-node rule.
3. **Harness inventory drift:** `src/sections/AgentPickerSection.tsx:23-84` lists 12 supported harnesses (including `T3 Code` and `Prime Agent`, naming `Antigravity`), whereas `scripts/generate-llm-txt.mjs:84` hardcoded 10 harnesses (omitting `T3 Code` and `Prime Agent`, and naming `Antigravity CLI`).
4. **Blog and docs metadata, structured data, & funnel gaps:** `src/app/blog/page.tsx:16-23` and `src/app/docs/[[...slug]]/page.tsx:51-61` omitted `openGraph` and `twitter` metadata; `src/app/docs/[[...slug]]/page.tsx:18-45` emitted no `BreadcrumbList` JSON-LD and no in-page next-step conversion block on `agro/harnesses/overview`; `src/app/docs/layout.tsx:13` linked only to `/blog`; `src/app/blog/[slug]/page.tsx:39` fell back to nonexistent `/static/social-default.png`, line `107` set breadcrumb root `"Home"` instead of `"Mifune"`, and lines `203-206` omitted `<CTASection />` and `<FooterSection />`; `src/lib/schema.ts:127-158` fell back to `LOGO_URL` (line `129`) and read only `post.author` (lines `142-148`), omitting `post.authors`.
5. **Onboarding CTA hierarchy, hero framing, and self-links:** `src/app/pricing/compare/page.tsx:117-134` had no above-the-fold CTA while stacking Console CTAs across `src/components/pricing/CompareTable.tsx` and `compare/page.tsx`; `src/app/services/page.tsx:163-165` rendered `"Start free."` in `supportStartPath` as plain text and lines `126-129` omitted BYO/Apache-2.0 self-host cues; `src/app/blog/page.tsx:74-77` opened with unexplained jargon and no BYO/Apache-2.0 cue; `src/sections/CTASection.tsx:96-102,126-132` rendered `See pricing` (`/pricing`) even on `/pricing` and `Engineering support` (`/services`) even on `/services`, with competing `bg-oh-solid` primary buttons.
6. **Global CSS heading leak, internal `<a>` links, fallback image, and motion hygiene:** `src/app/globals.css:329-334` declared `.blog-content h2, h4, h3` (leaving `h3` and `h4` unscoped); `src/components/nav/TopNavBar.tsx:87-99` and `src/sections/AgentPickerSection.tsx:206-219` used raw `<a>` elements for internal routes; `src/components/blog/BlogDirectory.tsx:78` fell back to missing `"/images/placeholder-blog.jpg"`, and `src/components/blog/BlogDirectory.tsx:82` and `src/sections/ConsoleFactorySection.tsx:57` applied hover transform animations without `motion-reduce` guards.
7. **Pricing parity source:** All hourly rates, `$0` queued/building time, `3 free paused days/mo`, `8 GB` `$56/UTC month` ceiling, spend alerts, and zero per-seat fees derive from `@mifunedev/pricing` via `src/config/cloud-pricing.ts:1,36-79` and `src/config/pricing-copy.ts:58-112,496-501`.

## 2. Flaw Callout Register (`P0` / `P1` / `P2`)

### P0 — Blockers

- **Severity:** `P0`
- **Route & viewport:** `/llms.txt` (all viewports / AI crawlers)
- **Observed flaw:** `scripts/generate-llm-txt.mjs:150-158` at `ff8e05a` wrote only `public/llm.txt`; `/llms.txt` returned 404.
- **User / conversion impact:** AI answer engines probing the standard `/llms.txt` path fail to retrieve canonical Mifune Console and AGRO facts.
- **Recommended fix:** Emit both `public/llms.txt` and `public/llm.txt` from `scripts/generate-llm-txt.mjs` and test both in `scripts/generate-llm-txt.test.mjs`. **Autonomous fix — applied.**

- **Severity:** `P0`
- **Route & viewport:** `/pricing` FAQ & `/llms.txt` (all viewports)
- **Observed flaw:** `src/data/faqs.ts:171-174` at `ff8e05a` omitted the paid-node SSH key requirement documented at `content/docs/console/nodes.md:82` and `scripts/generate-llm-txt.mjs:107`.
- **User / conversion impact:** Users upgrading from free to paid hit an unexpected SSH key requirement, and AI engines receive conflicting facts.
- **Recommended fix:** Update `"Do I need an SSH key?"` in `src/data/faqs.ts` to state both the free-node (optional) and paid-node (at least one SSH key required) rules, plus Tailscale SSH exception. **Autonomous fix — applied.**

### P1 — High-Impact Conversion, SEO/AEO, and UX

- **Severity:** `P1`
- **Route & viewport:** `/blog/[slug]` (mobile `375px` & desktop `1440px`, light & dark)
- **Observed flaw:** `src/app/blog/[slug]/page.tsx` at `ff8e05a` omitted `<CTASection />` and `<FooterSection />` (lines `203-206`), fell back to missing `/static/social-default.png` (line `39`), set breadcrumb root `"Home"` instead of `"Mifune"` (line `107`), omitted `flex-wrap` on category and author rows (lines `124,139`), used low-contrast `text-green-500` in light mode (line `128`), referenced unloaded `font-cormorant` (line `135`), and lacked `min-h-11` and `focus-visible:ring-2` on author and archived links (lines `141-147,182-187`). Additionally, `blogPostingSchema()` at `src/lib/schema.ts:127-158` fell back to `LOGO_URL` (line `129`) and ignored `post.authors` (lines `142-148`).
- **User / conversion impact:** Organic search readers hit a dead-end with no conversion path, mobile header rows risk horizontal overflow, keyboard/touch accessibility is weakened, light-mode badges lose contrast, and social/structured metadata lacks a valid default image and multi-author attribution.
- **Recommended fix:** Add `<CTASection freeHoursFirst />` and `<FooterSection />`, use `/brand/mifune/og-1200x630.png`, change breadcrumb root `"Home"` to `"Mifune"`, add `flex-wrap` to category/author rows, add `min-h-11` and `focus-visible:ring-2` to author/archived links, switch `text-green-500` to `text-oh-accent`, use `font-space`, and update `blogPostingSchema()` in `src/lib/schema.ts` to default to `/brand/mifune/og-1200x630.png` and support `post.authors`. **Autonomous fix — applied.**

- **Severity:** `P1`
- **Route & viewport:** `/llms.txt` & `/docs/agro/harnesses/overview` (all viewports)
- **Observed flaw:** `scripts/generate-llm-txt.mjs:84,107,109,110,116,140-147` at `ff8e05a` hardcoded 10 harnesses (missing `T3 Code` and `Prime Agent`), packed 12+ billing rules into one ~350-word paragraph (line `107`), left `Auto-pause` (line `109`), `Brain and hands` (line `110`), and `Personal free tier` (line `116`) as dense multi-fact paragraphs, and omitted `/services` and `/docs/agro/harnesses/overview` from `## Website` (lines `140-147`).
- **User / conversion impact:** AI engines under-report supported harnesses, miss key routes, and struggle to quote dense paragraphs verbatim.
- **Recommended fix:** Extract canonical 12-harness data to `src/config/harnesses.ts` shared by `AgentPickerSection.tsx` and `scripts/generate-llm-txt.mjs`, split Console billing rules, `Auto-pause`, `Brain and hands`, and `Personal free tier` into atomic declarative bullets, and add `/services` and `/docs/agro/harnesses/overview`. **Autonomous fix — applied.**

- **Severity:** `P1`
- **Route & viewport:** `/blog` and `/docs/[[...slug]]` (all viewports / crawlers)
- **Observed flaw:** `src/app/blog/page.tsx:16-23` and `src/app/docs/[[...slug]]/page.tsx:51-61` at `ff8e05a` omitted route-specific `openGraph` and `twitter` metadata (inheriting homepage OG tags), `/blog` omitted `CollectionPage`/`Blog` JSON-LD, `/docs/*` (`src/app/docs/[[...slug]]/page.tsx:18-45`) omitted `BreadcrumbList` JSON-LD and an in-page next-step conversion block on `/docs/agro/harnesses/overview`, and `src/app/docs/layout.tsx:13` linked only to `/blog`.
- **User / conversion impact:** Shared links display homepage previews, search engines miss structured breadcrumbs, and docs visitors lack direct Pricing/Support/Console links and an in-page conversion path after picking a harness.
- **Recommended fix:** Add route-specific `openGraph`/`twitter` metadata, `CollectionPage`/`Blog` JSON-LD on `/blog`, `BreadcrumbList` JSON-LD on `/docs/*`, an in-page next-step conversion block on `/docs/agro/harnesses/overview`, and Pricing/Support/Open Console links in `src/app/docs/layout.tsx`. **Autonomous fix — applied.**

- **Severity:** `P1`
- **Route & viewport:** `/pricing/compare`, `/pricing`, `/services`, `/blog`, `/` (mobile `375px` & desktop `1440px`, light & dark)
- **Observed flaw:** `/pricing/compare` (`src/app/pricing/compare/page.tsx:117-134`) had no hero CTA and stacked redundant bottom Console CTAs; `/services` (`src/app/services/page.tsx:163-165`) rendered `"Start free."` as plain text and lines `126-129` omitted BYO/Apache-2.0 self-host cues; `CTASection` (`src/sections/CTASection.tsx:96-102,126-132`) rendered self-links on `/pricing` and `/services` and two competing `bg-oh-solid` buttons; `/` omitted the 3-stage onboarding cue (short access review -> 12 free hours -> PAYG from `$10`) above the fold and linked all 7 hero harness pills to `/docs/agro/harnesses/overview`; `/pricing` buried self-hosting below the fold; `/blog` (`src/app/blog/page.tsx:74-77`) opened with unexplained jargon and omitted BYO/Apache-2.0 self-host cues.
- **User / conversion impact:** Competing CTAs, missing above-the-fold actions, jargon, and missing BYO/open-source cues slow comprehension and conversion.
- **Recommended fix:** Add hero CTA + estimator link and deduplicate bottom CTAs on `/pricing/compare`; link `"Start free"` on `/services`; suppress self-links and enforce one `bg-oh-solid` primary CTA in `CTASection`; add 3-stage cue and direct per-harness docs links in `HeroSection`; add above-the-fold `#self-host` anchor on `/pricing`; clarify `/blog` and `/services` hero copy in plain English with explicit BYO subscription/API key and Apache-2.0 self-host cues. **Autonomous fix — applied.**

- **Severity:** `P1`
- **Route & viewport:** `/`, `/pricing`, `/services`, `/blog` (mobile `375px`, light & dark)
- **Observed flaw:** Interactive controls across `HeroSection`, `SelfHostCommand`, `PricingMeterPreview`, `SupportScopePreview`, `services/page`, `CTASection`, `FAQSection`, `FooterSection`, `BlogDirectory`, `BlogCard`, and `OpenSourceShowcase.tsx:120-124` (repo selector buttons) fell below the `44px` (`min-h-11`) touch-target minimum (`h-7 w-7`, `min-h-8`, `min-h-9`, `min-h-10`, or unguarded padding).
- **User / conversion impact:** Cramped tap targets on mobile viewports hurt touch ergonomics and WCAG 2.5.5 compliance.
- **Recommended fix:** Raise interactive buttons, links, repo selector buttons in `OpenSourceShowcase.tsx`, and icon controls to `min-h-11` (`min-w-11` for icon-only buttons). **Autonomous fix — applied.**

- **Severity:** `P1`
- **Route & viewport:** `/sitemap.xml` (crawlers)
- **Observed flaw:** `src/app/sitemap.ts:49-55` at `ff8e05a` did not explicitly exclude `post.archived` at the sitemap boundary.
- **User / conversion impact:** Risks submitting `noindex` archived posts to search engines if `getSortedPosts()` ever changes.
- **Recommended fix:** Filter `!post.archived` directly in `src/app/sitemap.ts`. **Autonomous fix — applied.**

### P2 — Polish and Hygiene

- **Severity:** `P2`
- **Route & viewport:** `/` (`ConsoleHeroPreview`, `BrainAndHandsGraphic`) & `/pricing` (desktop `1440px` & mobile `375px`)
- **Observed flaw:** `ConsoleHeroPreview` and `BrainAndHandsGraphic` omitted explicit `vCPU`/`RAM`/`SSD`/`/hr` units and displayed an unqualified `"Monthly cap & spend alerts"` label; `/pricing` repeated the auto-pause example verbatim across two sections.
- **User / conversion impact:** Mild ambiguity on hardware units and cap scope, and minor repetition on `/pricing`.
- **Recommended fix:** Add explicit `vCPU · GB RAM · GB SSD · $/hr` labels derived from `cloud-pricing.ts`, qualify cap as `$56/mo 8 GB cap & spend alerts`, and differentiate the hero meter teaser from the billing breakdown. **Autonomous fix — applied.**

- **Severity:** `P2`
- **Route & viewport:** Global navigation, CSS, blog fallback media, & reduced-motion hygiene (`TopNavBar.tsx`, `AgentPickerSection.tsx`, `globals.css`, `BlogDirectory.tsx`, `ConsoleFactorySection.tsx`)
- **Observed flaw:** `TopNavBar.tsx:87-99` and `AgentPickerSection.tsx:206-219` used raw `<a>` for internal routes; `src/app/globals.css:329-334` left `h4, h3` unscoped outside `.blog-content`; `src/components/blog/BlogDirectory.tsx:78` fell back to nonexistent `"/images/placeholder-blog.jpg"`; `src/components/blog/BlogDirectory.tsx:82` (`group-hover:scale-[1.03]`) and `src/sections/ConsoleFactorySection.tsx:57` (`hover:-translate-y-0.5`) lacked `motion-reduce` guards.
- **User / conversion impact:** Full-page reloads on internal nav, risk of unintended global `h3`/`h4` heading overrides, broken fallback image on coverless posts, and hover-transform motion for users preferring reduced motion.
- **Recommended fix:** Use Next.js `<Link>` for internal routes, scope `.blog-content h2, .blog-content h3, .blog-content h4`, replace `"/images/placeholder-blog.jpg"` with `"/brand/mifune/og-1200x630.png"`, and add `motion-reduce` guards in `BlogDirectory.tsx` and `ConsoleFactorySection.tsx`. **Autonomous fix — applied.**

- **Severity:** `P2`
- **Route & viewport:** `/blog`, `/pricing`, & global chrome (`BlogCard.tsx`, `BlogDirectory.tsx`, `FleetCalculator.tsx`, `mode-toggle.tsx`, `HeroSection.tsx`) (mobile `375px` & desktop `1440px`, light & dark)
- **Observed flaw:** `src/components/cards/BlogCard.tsx:59` fell back to nonexistent `"/images/placeholder-blog.jpg"`, and lines `62,71` applied `hover:-translate-y-0.5` and `group-hover:scale-[1.03]` without `motion-reduce` guards; `src/components/blog/BlogDirectory.tsx:249-253` rendered `BlogCard` `<h3>` titles without a preceding `<h2>` when filters hid the featured post; `src/components/pricing/FleetCalculator.tsx:303-315` rendered `#hand-hours-slider` at `h-2` without a `44px` touch target or `focus-visible:ring-2`; `src/components/mode-toggle.tsx:50-51` and `src/sections/HeroSection.tsx:240` animated transitions without `motion-reduce:transition-none`.
- **User / conversion impact:** Broken fallback media on coverless cards, skipped heading level (`<h1>` to `<h3>`) on filtered blog views, cramped touch/keyboard ergonomics on the pricing slider, and unguarded transitions under reduced-motion preferences.
- **Recommended fix:** Replace `"/images/placeholder-blog.jpg"` with `"/brand/mifune/og-1200x630.png"` and add `motion-reduce:transition-none motion-reduce:transform-none` in `BlogCard.tsx`; add an `sr-only` `<h2>` before the blog card grid in `BlogDirectory.tsx`; give `#hand-hours-slider` `min-h-11 py-4` and `focus-visible:ring-2 focus-visible:ring-oh-focus` in `FleetCalculator.tsx`; add `motion-reduce:transition-none` in `mode-toggle.tsx` and `HeroSection.tsx`. **Autonomous fix — applied.**

- **Severity:** `P2`
- **Route & viewport:** `/docs/agro/harnesses/overview`, `/blog`, & `/services` (mobile `375px` & desktop `1440px`)
- **Observed flaw:** `src/app/docs/[[...slug]]/page.tsx:18-45` omitted free-tier evaluation terms on `/docs/agro/harnesses/overview`; `src/app/blog/page.tsx:74-77` and `src/app/services/page.tsx:126-129` omitted above-the-fold idle auto-pause cues.
- **User / conversion impact:** Visitors on docs, blog, and services routes miss key cost-control (idle auto-pause) and no-card evaluation (`12 free hours`) terms before deciding to start.
- **Recommended fix:** Add a short declarative `FREE_TIER_STARTER_HOURS` (`12 free hours`, no card) cue to the `/docs/agro/harnesses/overview` Next Steps block in `src/app/docs/[[...slug]]/page.tsx`, and add concise above-the-fold idle auto-pause cues in two short declarative sentences in `src/app/blog/page.tsx` and `src/app/services/page.tsx`. **Autonomous fix — applied.**

## 3. Open Operator Decisions (Unchanged — Requires Operator Approval)

These items are intentionally NOT changed autonomously because they touch SLA commitments, legal/geographic scope, brand naming, or locked conversion copy:

1. **24-hour reply SLA (`src/components/support/SupportScopePreview.tsx:175` & `src/sections/CTASection.tsx:116,145-146`):** Confirm whether `"Reply within 24h"` (`SupportScopePreview.tsx:175`) and `"We reply within 24 hours."` / `"We'll reply to {Email} within 24 hours."` (`CTASection.tsx:116,145-146`) are an official response-time SLA to retain, or should be replaced with non-SLA wording (such as `"Direct engineer reply"`).
2. **`areaServed: "US"` in JSON-LD (`organizationSchema()` at `src/lib/schema.ts:54`):** Confirm whether Mifune serves customers globally or only in `"US"` in `Organization` structured data.
3. **Canonical brand name (`Antigravity` vs `Antigravity CLI`):** `src/config/harnesses.ts` and `public/llms.txt` now align on `Antigravity`; confirm if the operator prefers `Antigravity CLI` across both UI and `llms.txt`.
4. **Long paid-upgrade CTA wording (`buyCreditLink()` at `src/config/pricing-copy.ts:496-501`):** Confirm whether `"Add a payment method and buy credit from $10"` is intentionally locked for billing clarity or may be shortened for mobile ergonomics (e.g., `"Buy credit from $10"`).
5. **Closed-beta review wording (`START_PATH_NOTE` at `src/config/pricing-copy.ts:58`):** Confirm whether `"closed-beta application"` on `/pricing/compare` should remain distinct or unify with `"short access review"` used on other routes.
