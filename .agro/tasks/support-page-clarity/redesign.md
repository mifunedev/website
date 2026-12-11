# Support page clarity redesign: who can buy, what it covers, how to start

Evidence: `mifunedev/website` at `54a8df5`. Monthly plans are off (`src/config/features.ts:L5-7`). Notes give the plans-on variants. Page: `src/app/services/page.tsx` (cited as `page.tsx`) and `src/app/services/layout.tsx` (cited as `layout.tsx`). Live measurement: agent-browser on `https://mifune.dev/services`, 2026-12-11, read-only, no form submit. Method: whitespace word count of `innerText` per `main > section`. The live H1, title and description equal `page.tsx:L113-118` and `layout.tsx:L4-8`, so production serves `54a8df5` copy. Shots: `fold-1280.png`, `fold-390.png` (scratchpad, not the repo).

## 1. Goal and scope

**Goal:** the most decision-relevant information for the least reading. Before the first scroll, a visitor learns who can buy support, what it covers and who sets scope. The visitor also sees the one action and the route to a Console account. Search and answer-engine coverage stays or improves.

- **In scope:** the five sections of `page.tsx:L99-472`, their order, the hero and `layout.tsx` metadata. Also in scope: the OG image text (`src/app/services/opengraph-image.tsx:L41`, `L53`), one new copy helper and its test, and two unused files (D10).
- **Order change:** hero, coverage, engagement, contact form. The "how the offering fits" section goes (D4).
- **Non-goals:** no rate, pack or free-tier change. No support price or response-time promise unless the operator sets one (D6, D7). No home page change (PR #143) and no `/pricing` change (PR #141). No `CTASection.tsx` edit. No `llm.txt` generator change. No nav or footer change. No new JSON-LD type.

## 2. Audience and decision path

**Audience:** Mifune Console customers (`src/lib/schema.ts:L120-123`; `layout.tsx:L5`; `src/config/offerings.ts:L79`, `L93-94`). Secondary: free or self-hosted visitors from the nav "Support" link (`src/components/nav/TopNavBar.tsx:L34`), the footer (`src/sections/FooterSection.tsx:L99-101`) or `/pricing` (`src/app/pricing/page.tsx:L433-441`).

No visitor data exists for this page. Custom analytics events fire only on `/pricing/compare` (`trackEvent` calls `src/components/pricing/CompareTable.tsx:L87`, `L92`, `L176`; sole importer `src/app/pricing/compare/page.tsx:L5`). The questions come from the support FAQ (`src/data/faqs.ts:L79-81`, `L85`) and the page's own claims. Their order and the objections are **inference**.

| # | Question | Objection today (live y at 390×844) | Proposed answer |
| --- | --- | --- | --- |
| Q1 | Is this for me? | "For Console customers" sits in a 13-word fact line that ends at y 809, after both CTAs (`page.tsx:L146-147`) | Hero fact 1 |
| Q2 | What does it cover? | A 27-word subline names four tasks: translating, integrating, troubleshooting, preparing a handoff (`page.tsx:L120-123`); the detail starts at y 1,394 | Subline; §5.1 |
| Q3 | Do I need a deployment first? | Answered only in the fact line and step 03 (`page.tsx:L74`, `L147`) | Hero fact 2 |
| Q4 | How does an engagement start? | Steps start at y 4,619 (`page.tsx:L416-449`) | Hero CTA; §5.2 |
| Q5 | How are scope and cost set? | "We will agree on the scope" is in the last section, y 5,734+ (`page.tsx:L460-462`); no price source exists | Hero fact 3; D6 |
| Q6 | I have no Console account; can I buy? | No answer. "Explore the Mifune Console" opens an external site with no price (`page.tsx:L134-143`) | Hero path line |
| Q7 | What do I do now? | Two hero CTAs and a docs link compete; the main CTA is a `mailto:` (`page.tsx:L127-133`), which fails with no mail client | One CTA to the on-page form (D5) |
| Q8 | I run AGRO myself; can I get support? | Only the offering-fit section names the self-hosted path (`page.tsx:L356-365`); D4 cuts it | Fact 1 states the rule; the path line gives the route; the form ("Discuss your AGRO deployment.", `CTASection.tsx:L93`) takes the question |

**Free-to-paid path line (§4):** "Request Free Beta" (reviewed closed beta, no card, 12 one-time starter hours), then Pay-As-You-Go with top-ups from $10, linked to `/pricing`. Sources: `src/config/pricing-copy.ts:L211-L223`, `src/data/faqs.ts:L85`, `src/config/cloud-pricing.ts:L68`, `minTopUpUsd` (`pricing-copy.ts:L40`). $10 is the smallest top-up pack, not a plan price.

## 3. Current state

| Claim | Source |
| --- | --- |
| Words (height px at 1280 / 390): hero 135 (843 / 1,394); coverage 113 (923 / 1,724); offering fit 111 (923 / 1,501). Engagement 80 (565 / 1,115); final CTA 35 (586 / 616); `main` 474; document 4,257 / 7,375 px | Live |
| Hero 135 = 74 copy + 61 in the figure and its sr-only caption | Live; `page.tsx:L157-244` |
| Hero copy: eyebrow 5, brand bar 6, H1 10, subline 27, CTAs 4 + 9, fact line 13 | `page.tsx:L105-154` |
| At 390×844: H1 ends y 349, subline 548, CTA 1 652, CTA 2 714, fact line 809; figure starts at 857 | Live |
| At 1280×800: H1 ends y 449, both CTAs 691, fact line 763 | Live |
| Text below 12 px: `text-[11px]`, `text-[10px]` | `page.tsx:L177`, `L181`, `L235` |
| Both CTAs repeat lower: `mailto:` (`L464-470`), Console (`L392-401`) | `page.tsx` |
| The offering-fit section restates Console and open source | `page.tsx:L308-414` |
| No test pins `/services` copy: `git grep -n services 54a8df5 -- '*test*'` is empty | Repo |
| `ServiceSection.tsx` and `src/config/bot.ts` have no importer | `git grep -n -e ServiceSection -e botScript 54a8df5 -- src` |
| The `mailto:` subject says "Mifune Cloud Console", an old name | `offerings.ts:L20-21` |

## 4. Hero redesign

```
[eyebrow]  Mifune Console engineering support
[h1]       Hands-on Mifune engineering for your Console deployment.
[p]        Mifune engineers plan, implement, integrate, troubleshoot, and hand off your Console deployment with your team.
[ul]       ✓ For Console customers.
           ✓ No deployment needed first.
           ✓ We agree on scope before work starts.
[a]        Discuss your deployment        (to #deploy, same page)
[p]        No Console account? Request Free Beta (reviewed closed beta, no card): 12 one-time
           starter hours. Then Pay-As-You-Go, top-ups from $10. See Console pricing →   (to /pricing)
```

Plans on: the price sentence is "Then a monthly plan or Pay-As-You-Go, top-ups from $10." (+4 words, 70). The check marks and `→` are `aria-hidden` icons.

**Counting rule** (every section): whitespace split of rendered `innerText`, as measured live. A hyphen compound and `$10` are 1 word; sr-only text counts; `aria-hidden` icons add none. A rendered `|` or `·` is a word; no proposed copy renders one. In §5.2, `—` marks the boundary between the step title and description elements; the page does not render it, so it adds no word.

**Budget ≤ 70. Proposed: 66 at 1280 and 390, plans off** (current 135).

| Element | Words |
| --- | --- |
| Eyebrow, H1, subline | 4 + 7 + 15 = 26 |
| Facts | 3 + 4 + 7 = 14 |
| CTA | 3 |
| Path line + link | 20 + 3 = 23 |

| Breakpoint | Layout |
| --- | --- |
| 1280 | One column, left-aligned, `max-w-3xl`; the figure column goes. H1 `lg:text-6xl`, subline `lg:text-xl`, facts as a 3-row list with check icons. No `min-h` |
| 768 | One column; H1 `sm:text-5xl`; facts stay a list |
| 390 | One column, centered as today (`page.tsx:L104`); H1 `text-4xl`; CTA full width `min-h-11`; path line `text-sm` |

**Mobile fold:** at 390×844 with no scroll, the H1, the subline, the facts, the CTA and the path line end above y 844. Estimate: 112 top (`pt-28`, `page.tsx:L99`) + 32 eyebrow + 117 H1 (3 lines) + 24 + 116 subline. Then 24 + 112 facts + 32 + 44 CTA: the CTA ends ≈ 613. The path line (4 lines at `text-sm`) ends ≈ 749. The cut brand bar returns about 64 px.

| Current item (`page.tsx`) | Outcome (reason in §13) |
| --- | --- |
| Eyebrow (L105-107) | Equals the page title, `layout.tsx:L8` (D13) |
| Brand bar (L108-112) | Cut (D8) |
| H1 (L113-118) | Rewrite (D2) |
| Subline (L120-123) | The five verbs of `offerings.ts:L82`, 15 words not 27 |
| `mailto:` CTA (L127-133) | "Discuss your deployment" to `#deploy` (D5) |
| "Explore the Mifune Console" (L134-143) | Path line (D3) |
| Fact line (L146-147) | Facts 1 and 2 |
| "Read the AGRO docs" (L148-153) | Cut (D13) |
| Figure and caption (L157-244) | Cut (D1) |

## 5. Below the hero

| Section (live words) | Outcome | Q | New words |
| --- | --- | --- | --- |
| Coverage (113) | Shorten | Q2 | 46 |
| Offering fit (111) | Cut (D4) | Q6 moves to the hero | 0 |
| Engagement (80) | Shorten | Q4, Q5 | 45 |
| Final CTA (35) | Replace by `CTASection` (D5) | Q7 | 45 |

**Page total: 474 → 202** with PR #143 merged, or 273 before. `CTASection` counts use the counting rule on idle-state source text: labels count; placeholders and the empty sr-only status do not. Before #143, `54a8df5:src/sections/CTASection.tsx:L86-283` gives 116. Parts: eyebrow 3, H2 4, intro 27, benefits 22, aside 3 + 14, H3 5, form intro 8, labels 14, button 3, privacy 13. After #143, `origin/feat/142-home-page-clarity:src/sections/CTASection.tsx:L79-233` gives 45. Parts: H2 4, intro 15, labels 14, button 3, privacy 9.

### 5.1 Coverage (`page.tsx:L21-55`, `L248-306`)

```
[h2]  What support covers
[h3]  Deployment planning
[p]   Turn your workflow, constraints, and access needs into a Console deployment plan.
[h3]  Implementation and integration
[p]   Implement AGRO, configure the deployment, and integrate your systems and workflows.
[h3]  Troubleshooting and handoff
[p]   Work through deployment problems, then leave your team an agreed operating plan.
```

Keep the three titles and icons. Cut the eyebrow (L251-253), the intro (L260-264) and the nine bullets (L27-53); each line merges its card's description and bullets. The H2 rewrite is D14. Words: 3 + (2 + 12) + (3 + 11) + (3 + 12) = 46.

### 5.2 Engagement (`page.tsx:L57-76`, `L416-449`)

```
[h2]  How an engagement starts
[ol]  01 Share your workflow — Tell us how your team works and which constraints matter.
      02 Agree on scope — Pick the work Mifune engineers take on with your team.
      03 Deliver and hand off — Deliver the agreed scope together, then hand off.
```

Cut the eyebrow (L419-421). The H2 and step-title rewrites are D14. The step 03 sentence on deployments (L74) moves to hero fact 2. Words (`—` adds none): 4 + (1 + 3 + 10) + (1 + 3 + 10) + (1 + 4 + 8) = 45. If D6 sets a pricing model, step 02 adds it.

### 5.3 Contact (`page.tsx:L451-472` → `src/sections/CTASection.tsx`)

Replace the final CTA box with `<CTASection referrer="support-page-deployment-form" />`, the pattern of `src/app/pricing/page.tsx:L523`. The section keeps `id="deploy"` (`CTASection.tsx:L75`), the hero anchor target. Copy is the shared component as it stands; this page edits none of it.

## 6. Fact sources

| Fact in proposed copy | Source at `54a8df5` |
| --- | --- |
| For Console customers | `schema.ts:L120-123`; `offerings.ts:L79`; `page.tsx:L147` |
| Plan, implement, integrate, troubleshoot, hand off | `offerings.ts:L82`; `schema.ts:L117`; `layout.tsx:L5` |
| No deployment needed first | `page.tsx:L74`, `L147`; `scripts/generate-llm-txt.mjs:L125` |
| Scope agreed before work starts | `page.tsx:L461-462` |
| Coverage lines | `page.tsx:L24-53` (titles, descriptions, bullets) |
| Engagement steps | `page.tsx:L57-76` |
| Request Free Beta, reviewed closed beta | `pricing-copy.ts:L211` (eyebrow), `L214` (cadence), `L223` (CTA); `faqs.ts:L85` |
| 12 one-time starter hours | `FREE_TIER_STARTER_HOURS`, `cloud-pricing.ts:L68`; `pricing-copy.ts:L217` |
| No card | `pricing-copy.ts:L215`; `faqs.ts:L85`, `L133` |
| Pay-As-You-Go, top-ups from $10 | `minTopUpUsd`, `pricing-copy.ts:L40`; `TOP_UP_AMOUNTS_USD`, `cloud-pricing.ts:L71`; pinned `src/config/cloud-pricing.test.ts:L114` |
| Form reply time (in `CTASection`) | `CTASection.tsx:L124`, `L150` |
| Support price | **No source.** D6 |
| Support response time beyond the form | **No source.** D7 |

The path line comes from a new helper `supportStartPath(monthlyPlans)` in `pricing-copy.ts` that reads `freeBetaCard.cta`, `FREE_TIER_STARTER_HOURS` and `minTopUpUsd`. The page holds no `$` digit literal.

## 7. Removed detail destinations

| Fact (`page.tsx`) | Destination | Pinned by |
| --- | --- | --- |
| Hero eyebrow, brand bar context (L105-112, L370-374) | New hero eyebrow | — |
| Section eyebrows "Support scope", "Engage support" (L251-253, L419-421) | Deleted: each repeats its H2 | — |
| Coverage H2 (L258); engagement H2 (L426) | "Hands-on engineering" → H1; "workflow", "constraints" → step 01 | — |
| Figure stages and sr-only caption (L186-242) | §5.2 steps | — |
| Coverage intro and bullets (L27-53, L260-264) | §5.1 lines; `layout.tsx` description; `schema.ts:L117`; OG subline (`opengraph-image.tsx:L63`) | — |
| Bullets L29, L30, L51 | "access" → §5.1 line 1. "environment" → form placeholder (`CTASection.tsx:L260`; #143 `L211`). "Implementation sequence" → step 02 scope. "Operational workflow guidance" → §5.1 "agreed operating plan" | — |
| Step descriptions (L62, L68, L74) | Step 01 and §5.1 line 1; subline verbs; hero fact 2 | — |
| Console description (L340-343) | Home FAQ (`faqs.ts:L74-76`); `cloudServiceSchema` (`schema.ts:L79-80`); `llm.txt` (`generate-llm-txt.mjs:L95`) | `scripts/generate-llm-txt.test.mjs:L10` |
| Open-source description (L361-365) | Home FAQ (`faqs.ts:L76`); `llm.txt` (`generate-llm-txt.mjs:L118`); nav "Open Source" (`TopNavBar.tsx:L18-21`) | same |
| "Optional for Console customers", aside (L377-387) | Fact 1; subline. "Optional" leaves this page, which has no other path to compare; it stays in `faqs.ts:L81`, `offerings.ts:L79`, `generate-llm-txt.mjs:L123` | `generate-llm-txt.test.mjs:L10` |
| Console and GitHub CTAs (L134-143, L392-411) | Path line to `/pricing`; nav "Open Source" | — |
| Docs link (L148-153) | Nav "Docs" | — |
| Final CTA box and `mailto:` (L451-472) | `CTASection` form; error fallback email (`CTASection.tsx:L161-167`); footer `mailto:` (`FooterSection.tsx:L104-110`) | — |
| `ServiceSection.tsx`, `bot.ts` (agency-era, unused) | Deleted (D10) | — |

No test pins any removed string (§3). The kept facts stay true because their sources do not change.

## 8. Search and AI-engine optimization

| Surface | Today | Effect |
| --- | --- | --- |
| Title | "Mifune Console engineering support" + template → "… \| Mifune" (`layout.tsx:L8`; `src/app/layout.tsx:L24`) | Unchanged; the eyebrow now equals it |
| Meta description | `layout.tsx:L4-5` | D9: "Mifune engineers help Console customers plan, implement, integrate, troubleshoot, and hand off a deployment. We agree on scope first. No deployment needed." (155 characters) |
| OG and Twitter | `layout.tsx:L20-30` | Reuse the same `description` constant (already shared); titles unchanged |
| OG image | `opengraph-image.tsx:L41`, `L53` | L41 "Mifune Console engineering support"; L53 the new H1 |
| H1 | `page.tsx:L113-118` | "Hands-on Mifune engineering for your Console deployment." (D2); one H1 |
| JSON-LD | Organization, WebSite (`src/app/layout.tsx:L104-105`); Service, BreadcrumbList (`page.tsx:L81-90`); live: 4 blocks | Unchanged |
| `llm.txt` | Section 3 (`generate-llm-txt.mjs:L123-128`) | Unchanged; it states the same audience, verbs and "not required" fact |
| Sitemap | `src/app/sitemap.ts:L29-34` | Unchanged |
| Keywords | `layout.tsx:L13-19` | Unchanged |

The server renders the hero with the audience, the five verbs of `offerings.ts:L82`, "no deployment needed" and "agree on scope". The Service JSON-LD keeps `audienceType` and the verbs.

## 9. Compatibility with open PRs

- **PR #143 (home):** deletes `offeringPaths`, `cloudOptions` and `supportOffering`, and keeps `OFFERING_URLS` (`git diff 54a8df5 origin/feat/142-home-page-clarity -- src/config/offerings.ts`). This page imports only `OFFERING_URLS` (`page.tsx:L17`). After the change the page needs none, because the hero links to `#deploy` and `/pricing`. #143 shortens `CTASection` (no eyebrow, no benefits, form `aria-labelledby="deployment-heading"`) and keeps `id="deploy"` and the `referrer` prop. Both merge orders work; only the page word total differs (§5).
- **PR #141 (pricing):** edits `pricing-copy.ts` and its test. It keeps the `/pricing` support link (`src/app/pricing/page.tsx:L433-441`). The new helper adds lines to both files; rebase on whichever merges first.

## 10. Implementation surfaces and tests

- **`src/app/services/page.tsx`:** rewrite the hero (L99-246) and the §5.1 and §5.2 copy. Delete L308-414 and L451-472. Render `CTASection`. Drop unused imports (`Cloud`, `ExternalLink`, `GitBranch`, `Mail`, `PanelsTopLeft`, `AgroBrandBar`, `Link`, `OFFERING_URLS`).
- **`src/app/services/layout.tsx`:** new `description` (D9).
- **`src/app/services/opengraph-image.tsx`:** L41, L53.
- **`src/config/pricing-copy.ts`:** add `supportStartPath(monthlyPlans)`.
- **`src/config/pricing-copy.test.ts`:** add it to `allCopy()` (L58-79), so the plans-off guard (L86-88) covers it; assert the exact plans-off and plans-on strings.
- **Delete:** `src/sections/ServiceSection.tsx`, `src/config/bot.ts` (D10).
- **No edit:** `src/config/monthly-plans-guard.test.ts` (`PRICING_SOURCES`, L21-27, does not list the page; `allCopy` covers the helper); `scripts/check-pricing-drift.mjs` (scans `pricing-copy.ts`, L38-45; `$10` is a known figure); `scripts/generate-llm-txt.test.mjs`.
- **Run** on a hand, never on the brain: `npm test`, `npm run check:pricing-drift`, `npm run check:docs-drift`, `npm run check:ste`, `npm run lint` (`package.json:L13-18`), then a production render for §12.

## 11. Accessibility

One `h1`; each section has an `h2`; coverage items are `h3`; steps stay an `ol`. The hero CTA and the pricing link are `min-h-11` with `ring-oh-focus`. All text is 12 px or larger once the figure goes. The `#deploy` jump moves the focus start point, so Tab next reaches the Name field. S8 checks contrast in both themes.

## 12. Success checks (local production render)

| ID | Pass when |
| --- | --- |
| S1 | Hero `innerText` ≤ 70 words at 1280 and 390 |
| S2 | `main` `innerText` ≤ 210 words at 1280 with #143 merged, or ≤ 280 without it |
| S3 | At 390×844, `scrollY = 0`: H1, subline, "Discuss your deployment" and the path line have `getBoundingClientRect().bottom` < 844 |
| S4 | At 1280×800: "Discuss your deployment" and "See Console pricing" have bottom < 800 |
| S5 | Hero text contains "Console customers", "No deployment needed", "agree on scope", "reviewed closed beta", "12 one-time starter hours", "no card", "top-ups from $10" |
| S6 | One `h1`; `document.title` = "Mifune Console engineering support \| Mifune"; `meta[name=description]` equals §8 |
| S7 | 4 JSON-LD blocks parse as Organization, WebSite, Service, BreadcrumbList; Service `audience.audienceType` = "Mifune Console customers" |
| S8 | axe: 0 `color-contrast` violations in `main`, light and dark |
| S9 | Keyboard: Tab reaches "Discuss your deployment", then "See Console pricing", each with a visible ring. After Enter on the CTA, the next Tab focuses the Name field |
| S10 | No `main` text has computed `font-size` < 12 px |
| S11 | `main` has exactly one link whose text starts with "Discuss" |
| S12 | `npm test`, `check:pricing-drift`, `check:docs-drift`, `check:ste`, `lint` exit 0 |

## 13. Open operator decisions

| ID | Recommended decision (alternative) | Trade-off |
| --- | --- | --- |
| D1 | Cut the hero figure | 61 words and 1 screen at 390 go. Loses the illustration |
| D2 | H1 "Hands-on Mifune engineering for your Console deployment." (keep today's) | Names the offer; "Adopt" reads as onboarding only. OG image changes |
| D3 | Replace "Explore the Mifune Console" with the path line | Q6 gets a price and a start. Console is one click further |
| D4 | Cut the offering-fit section | 111 words go; home and `llm.txt` own the comparison. No GitHub CTA here |
| D5 | Primary CTA to the on-page `CTASection` form (keep the `mailto:`) | Works with no mail client. Form heading says "AGRO deployment", not "support" |
| D6 | No support price; "agree on scope" (or publish a model, which needs a new source constant) | No invented price. Visitors still ask cost in the form |
| D7 | No response-time promise beyond the form's 24 hours (or set an SLA) | Honest. Less reassurance for urgent issues |
| D8 | Cut the brand bar, both instances | About 64 px back above the fold. Less brand rhythm |
| D9 | §8 meta description (keep today's) | Answers Q3, Q5 in results. 155 characters, at the usual snippet limit; today's is 152 |
| D10 | Delete unused `ServiceSection.tsx` and `bot.ts` | Removes agency-era copy from the repo. Two extra files in the diff |
| D11 | Eligibility stays "Console customers"; Free Beta accounts are not excluded in copy (or state "paid Console customers") | No new rule. Free Beta users may ask for paid work before they pay |
| D12 | Fix the `mailto:` subject to "Mifune Console" (`offerings.ts:L21`) in this change, or leave it | Correct name in the footer link. Touches a file PR #143 also edits |
| D13 | Hero and OG eyebrows (`opengraph-image.tsx:L41`) equal the page title; cut the docs link (keep both) | One offer name in tab, page and share card. Docs moves one nav click away |
| D14 | Cut both section eyebrows; §5 H2s and step titles (keep today's) | Each H2 names its question; titles fit one line at 390. Loses the "when to use support" framing (L258) |
| D15 | One-column hero at 1280 (keep two columns) | With D1, a second column is empty. More empty width |
| D16 | No "forward-deployed" in visible copy, as today; it stays in `layout.tsx:L15`, `schema.ts:L114`, `faqs.ts:L81` (or put it in the eyebrow) | Plain words. Visible text misses that search term |
