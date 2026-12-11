# Support page clarity redesign: who can buy, what it covers, how to start

Evidence: `mifunedev/website` at `54a8df5`. Monthly plans are off (`src/config/features.ts:L5-7`). Notes give the plans-on variants. Page: `src/app/services/page.tsx` (cited as `page.tsx`) and `src/app/services/layout.tsx` (cited as `layout.tsx`). Live measurement: agent-browser on `https://mifune.dev/services`, 2026-12-11, read-only, no form submit. Method: whitespace word count of `innerText` per `main > section`. The live H1, title and description equal `page.tsx:L113-118` and `layout.tsx:L4-8`, so production serves `54a8df5` copy. Shots: `fold-1280.png`, `fold-390.png` (scratchpad, not the repo).

## 1. Goal and scope

**Goal:** the most decision-relevant information for the least reading. In the hero, a visitor learns who can buy support (Console customers) and what it covers. The visitor also learns how an engagement starts, how Mifune and the customer set scope, and the one action. A visitor with no Console account sees the paid path and its entry price before the first scroll. Search and answer-engine coverage stays or improves.

- **In scope:** the five sections of `page.tsx:L99-472`, their order, the hero and `layout.tsx` metadata. Also in scope: the OG image text (`src/app/services/opengraph-image.tsx:L41`, `L53`), one new copy helper and its test, and two unused files (D10).
- **Order change:** hero, coverage, engagement, contact form. The "how the offering fits" section goes (D4).
- **Non-goals:** no rate, pack or free-tier change. No support price or response-time promise unless the operator sets one (D6, D7). No home page change (PR #143) and no `/pricing` change (PR #141). No `CTASection.tsx` edit. No `llm.txt` generator change. No nav or footer change. No new JSON-LD type.

## 2. Audience and decision path

**Audience:** Mifune Console customers. Sources: `audienceType: "Mifune Console customers"` (`src/lib/schema.ts:L120-123`), the meta description (`layout.tsx:L5`), the offer eyebrow "Optional · For Console customers" and `bestFor` (`src/config/offerings.ts:L79`, `L93-94`). Secondary: free or self-hosted visitors that reach `/services` from the nav "Support" link (`src/components/nav/TopNavBar.tsx:L34`), the footer (`src/sections/FooterSection.tsx:L99-101`) or the `/pricing` link (`src/app/pricing/page.tsx:L433-441`).

No visitor data exists for this page. Custom analytics events cover only `/pricing` (`src/lib/analytics-events.ts:L10-14`). The questions come from the support FAQ (`src/data/faqs.ts:L79-81`, `L85`) and the page's own claims. Their order and the objections are **inference**.

| # | Question | Objection today (live y at 390×844) | Proposed answer |
| --- | --- | --- | --- |
| Q1 | Is this for me? | "For Console customers" sits in a 13-word fact line that ends at y 809, after both CTAs (`page.tsx:L146-147`) | Hero fact 1 |
| Q2 | What does it cover? | The five verbs are in a 27-word subline (`page.tsx:L120-123`); the detail starts at y 1,394 | Subline; §5.1 |
| Q3 | Do I need a deployment first? | Answered only in the fact line and step 03 (`page.tsx:L74`, `L147`) | Hero fact 2 |
| Q4 | How does an engagement start? | Steps start at y 4,619 (`page.tsx:L416-449`) | Hero CTA; §5.2 |
| Q5 | How are scope and cost set? | "We will agree on the scope" is in the last section, y 5,734+ (`page.tsx:L460-462`); no price source exists | Hero fact 3; D6 |
| Q6 | I have no Console account; can I buy? | No answer. "Explore the Mifune Console" opens an external site with no price (`page.tsx:L134-143`) | Hero path line |
| Q7 | What do I do now? | Two hero CTAs and a docs link compete; the main CTA is a `mailto:` (`page.tsx:L127-133`), which fails with no mail client | One CTA to the on-page form (D5) |

**Free-to-paid path (proposed):** under the hero CTA, "No Console account yet? Start on Free Beta: 12 one-time free hours, no card. Then Pay-As-You-Go from $10." then "See Console pricing" (to `/pricing`, which holds "Request Free Beta", `src/config/pricing-copy.ts:L223`). It ends above the fold at 390×844 (S3).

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
[p]        Mifune engineers plan, implement, integrate, troubleshoot, and hand off your Mifune Console deployment with your team.
[ul]       ✓ For Mifune Console customers.
           ✓ No deployment needed before you ask.
           ✓ We agree on scope before work starts.
[a]        Discuss your deployment        (to #deploy, same page)
[p]        No Console account yet? Start on Free Beta: 12 one-time free hours, no card.
           Then Pay-As-You-Go from $10. See Console pricing →   (to /pricing)
```

Plans on: the price sentence is "Then a monthly plan or Pay-As-You-Go from $10." (+4 words). The check marks and `→` are `aria-hidden` icons.

**Counting rule** (every section): whitespace split of `innerText`, as measured live. `Pay-As-You-Go` and `$10` are 1 word each; `|` and `·` are words; sr-only text counts; `aria-hidden` icons add none.

**Budget ≤ 70. Proposed: 68 at 1280 and 390** (current 135).

| Element | Words |
| --- | --- |
| Eyebrow, H1, subline | 4 + 7 + 16 = 27 |
| Facts | 4 + 6 + 7 = 17 |
| CTA | 3 |
| Path line + link | 18 + 3 = 21 |

| Breakpoint | Layout |
| --- | --- |
| 1280 | One column, left-aligned, `max-w-3xl`; the figure column goes. H1 `lg:text-6xl`, subline `lg:text-xl`, facts as a 3-row list with check icons. No `min-h` |
| 768 | One column; H1 `sm:text-5xl`; facts stay a list |
| 390 | One column, centered as today (`page.tsx:L104`); H1 `text-4xl`; CTA full width `min-h-11`; path line `text-sm` |

**Mobile fold:** at 390×844 with no scroll, the H1, the subline, the facts, the CTA and the path line end above y 844. Estimate: 112 top (`pt-28`, `page.tsx:L99`) + 32 eyebrow + 117 H1 (3 lines) + 24 + 116 subline. Then 24 + 112 facts + 32 + 44 CTA: the CTA ends ≈ 613. The path line ends ≈ 729. The cut brand bar returns about 64 px.

| Current item (`page.tsx`) | Outcome | Reason |
| --- | --- | --- |
| Eyebrow "Mifune Engineering \| Mifune Console" (L105-107) | Rewrite | Equals the title; Q1 |
| Brand bar (L108-112) | Cut (D8) | Repeats the eyebrow |
| H1 (L113-118) | Rewrite (D2) | "Adopt" reads as onboarding only; Q2 |
| Subline (L120-123) | Rewrite, same five verbs | Q2 in 16 words, not 27 |
| "Discuss your Console deployment" `mailto:` (L127-133) | "Discuss your deployment" to `#deploy` (D5) | Q7; works with no mail client |
| "Explore the Mifune Console" (L134-143) | Replaced by the path line (D3) | Q6 needs the price and the start, not a site |
| Fact line (L146-147) | Split into facts 1 and 2 | Q1, Q3 above the CTA |
| "Read the AGRO docs" (L148-153) | Cut | Not a support decision; nav "Docs" (`TopNavBar.tsx:L23-26`) |
| Figure and caption (L157-244) | Cut (D1) | It draws the three steps of §5.2 |

## 5. Below the hero

| Section (live words) | Outcome | Q | New words |
| --- | --- | --- | --- |
| Coverage (113) | Shorten | Q2 | 46 |
| Offering fit (111) | Cut (D4) | Q6 moves to the hero | 0 |
| Engagement (80) | Shorten | Q4, Q5 | 45 |
| Final CTA (35) | Replace by `CTASection` (D5) | Q7 | 45 |

**Order:** hero, coverage, engagement, contact.
**Page total: 474 → 204** with PR #143 merged (`CTASection` 45 words, per the #143 spec §5.5). Before #143 merges, `CTASection` is 116 words and the page is 275.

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

Keep the three titles and icons. Cut the eyebrow (L251-253), the intro (L260-264) and the nine bullets (L27-53); each line merges its card's description and bullets. Words: 3 + (2 + 12) + (3 + 11) + (3 + 12) = 46.

### 5.2 Engagement (`page.tsx:L57-76`, `L416-449`)

```
[h2]  How an engagement starts
[ol]  01 Share your workflow — Tell us how your team works and which constraints matter.
      02 Agree on scope — Pick the work Mifune engineers take on with your team.
      03 Deliver and hand off — Deliver the agreed scope together, then hand off.
```

Cut the eyebrow (L419-421). The step 03 sentence on deployments (L74) moves to hero fact 2. Words: 4 + (1 + 3 + 10) + (1 + 3 + 10) + (1 + 4 + 8) = 45. If D6 sets a pricing model, step 02 adds it.

### 5.3 Contact (`page.tsx:L451-472` → `src/sections/CTASection.tsx`)

Replace the final CTA box with `<CTASection referrer="support-page-deployment-form" />`, the pattern of `src/app/pricing/page.tsx:L523`. The section keeps `id="deploy"` (`CTASection.tsx:L75`), the hero anchor target. Copy is the shared component as it stands; this page edits none of it.

## 6. Fact sources

| Fact in proposed copy | Source at `54a8df5` |
| --- | --- |
| For Mifune Console customers | `schema.ts:L120-123`; `offerings.ts:L79`; `page.tsx:L147` |
| Plan, implement, integrate, troubleshoot, hand off | `offerings.ts:L82`; `schema.ts:L117`; `layout.tsx:L5` |
| No deployment needed first | `page.tsx:L74`, `L147`; `scripts/generate-llm-txt.mjs:L125` |
| Scope agreed before work starts | `page.tsx:L461-462` |
| Coverage lines | `page.tsx:L24-53` (titles, descriptions, bullets) |
| Engagement steps | `page.tsx:L57-76` |
| 12 one-time free hours | `FREE_TIER_STARTER_HOURS`, `src/config/cloud-pricing.ts:L68`; "one-time" `pricing-copy.ts:L217` |
| No card | `pricing-copy.ts:L215`; `faqs.ts:L85`, `L133` |
| Pay-As-You-Go from $10 | `minTopUpUsd`, `pricing-copy.ts:L40`; `TOP_UP_AMOUNTS_USD`, `cloud-pricing.ts:L71`; pinned `src/config/cloud-pricing.test.ts:L114` |
| Free Beta requested on `/pricing` | `pricing-copy.ts:L223` |
| Form reply time (in `CTASection`) | `CTASection.tsx:L124`, `L150` |
| Support price | **No source.** D6 |
| Support response time beyond the form | **No source.** D7 |

The path line comes from a new helper `supportStartPath(monthlyPlans)` in `pricing-copy.ts` that reads `FREE_TIER_STARTER_HOURS` and `minTopUpUsd`. The page holds no `$` digit literal.

## 7. Removed detail destinations

| Fact (`page.tsx`) | Destination | Pinned by |
| --- | --- | --- |
| Brand bar context, both instances (L108-112, L370-374) | Hero eyebrow | — |
| Figure stages and sr-only caption (L186-242) | §5.2 steps | — |
| Coverage intro and nine bullets (L27-53, L260-264) | §5.1 lines; `layout.tsx` description; `schema.ts:L117`; OG subline (`opengraph-image.tsx:L63`) | — |
| Console description (L340-343) | Home FAQ (`faqs.ts:L74-76`); `cloudServiceSchema` (`schema.ts:L79-80`); `llm.txt` (`generate-llm-txt.mjs:L95`) | `scripts/generate-llm-txt.test.mjs:L10` |
| Open-source description (L361-365) | Home FAQ (`faqs.ts:L76`); `llm.txt` (`generate-llm-txt.mjs:L118`); nav "Open Source" (`TopNavBar.tsx:L18-21`) | same |
| "Optional for Console customers", aside (L377-387) | Hero fact 1 and subline | — |
| Console and GitHub CTAs (L134-143, L392-411) | Path line to `/pricing`; nav "Open Source" | — |
| Docs link (L148-153) | Nav "Docs" | — |
| Final CTA box and `mailto:` (L451-472) | `CTASection` form; error fallback email (`CTASection.tsx:L161-167`); footer `mailto:` (`FooterSection.tsx:L104-110`) | — |
| `ServiceSection.tsx`, `bot.ts` (agency-era, unused) | Deleted (D10) | — |

No test pins any removed string (§3). The kept facts stay true because their sources do not change.

## 8. Search and AI-engine optimization

| Surface | Today | Effect |
| --- | --- | --- |
| Title | "Mifune Console engineering support" + template → "… \| Mifune" (`layout.tsx:L8`; `src/app/layout.tsx:L24`) | Unchanged; the eyebrow now equals it |
| Meta description | `layout.tsx:L4-5` | D9: "Mifune engineers help Console customers plan, implement, integrate, troubleshoot, and hand off a deployment. We agree on scope first. No deployment needed to start." (164 characters) |
| OG and Twitter | `layout.tsx:L20-30` | Reuse the same `description` constant (already shared); titles unchanged |
| OG image | `opengraph-image.tsx:L41`, `L53` | L41 "Mifune Console engineering support"; L53 the new H1 |
| H1 | `page.tsx:L113-118` | "Hands-on Mifune engineering for your Console deployment." (D2); one H1 |
| JSON-LD | Organization, WebSite (`src/app/layout.tsx:L104-105`); Service, BreadcrumbList (`page.tsx:L81-90`); live: 4 blocks | Unchanged |
| `llm.txt` | Section 3 (`generate-llm-txt.mjs:L123-128`) | Unchanged; it states the same audience, verbs and "not required" fact |
| Sitemap | `src/app/sitemap.ts:L29-34` | Unchanged |
| Keywords | `layout.tsx:L13-19` | Unchanged |

Quoted facts stay crawlable. The audience, the five verbs, "no deployment needed" and "agree on scope" are server-rendered hero text. The Service JSON-LD keeps `audienceType` and the verbs. The cut sr-only caption only repeated them.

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
- **Run** on a hand, never on the brain: `npm test`, `npm run check:pricing-drift`, `npm run check:docs-drift`, `npm run lint` (`package.json:L13-18`), then a production render for §12.

## 11. Accessibility

One `h1`; each section has an `h2`; coverage items are `h3`; steps stay an `ol`. The hero CTA and the pricing link are `min-h-11` with `ring-oh-focus`. All text is 12 px or larger once the figure goes. The `#deploy` jump moves the focus start point, so Tab next reaches the Name field. S8 checks contrast in both themes.

## 12. Success checks (local production render)

| ID | Pass when |
| --- | --- |
| S1 | Hero `innerText` ≤ 70 words at 1280 and 390 |
| S2 | `main` `innerText` ≤ 210 words at 1280 with #143 merged, or ≤ 280 without it |
| S3 | At 390×844, `scrollY = 0`: H1, subline, "Discuss your deployment" and the path line have `getBoundingClientRect().bottom` < 844 |
| S4 | At 1280×800: "Discuss your deployment" and "See Console pricing" have bottom < 800 |
| S5 | Hero text contains "Console customers", "No deployment needed", "agree on scope", "12 one-time free hours", "no card", "$10" |
| S6 | One `h1`; `document.title` = "Mifune Console engineering support \| Mifune"; `meta[name=description]` equals §8 |
| S7 | 4 JSON-LD blocks parse as Organization, WebSite, Service, BreadcrumbList; Service `audience.audienceType` = "Mifune Console customers" |
| S8 | axe: 0 `color-contrast` violations in `main`, light and dark |
| S9 | Keyboard: Tab reaches "Discuss your deployment", then "See Console pricing", each with a visible ring. After Enter on the CTA, the next Tab focuses the Name field |
| S10 | No `main` text has computed `font-size` < 12 px |
| S11 | `main` has exactly one link whose text starts with "Discuss" |
| S12 | `npm test`, `check:pricing-drift`, `check:docs-drift`, `lint` exit 0 |

## 13. Open operator decisions

| ID | Recommended decision (alternative) | Trade-off |
| --- | --- | --- |
| D1 | Cut the hero figure | 61 words and 1 screen at 390 go. Loses the illustration |
| D2 | H1 "Hands-on Mifune engineering for your Console deployment." (keep "Adopt the Mifune Console with our engineers alongside your team.") | Names the offer, not only adoption. OG image and H1 change |
| D3 | Replace "Explore the Mifune Console" with the free-to-paid path line | Q6 gets a price and a start. Console is one click further (via `/pricing`) |
| D4 | Cut the offering-fit section | 111 words go; home and `llm.txt` own the comparison. No GitHub CTA on this page |
| D5 | Primary CTA to the on-page `CTASection` form (keep the `mailto:`) | Works with no mail client; reuses the 24-hour reply fact. Form heading says "AGRO deployment", not "support" |
| D6 | State no support price; say "agree on scope" (or publish a model, for example a fixed rate, which needs a new source constant) | No invented price. Visitors still ask cost in the form |
| D7 | No response-time promise beyond the form's 24 hours (or set an SLA) | Honest. Less reassurance for urgent issues |
| D8 | Cut the brand bar, both instances | About 64 px back above the fold. Less brand rhythm |
| D9 | New meta description with "scope agreed" and "no deployment needed" | Answers Q3, Q5 in results. Longer than today |
| D10 | Delete unused `ServiceSection.tsx` and `bot.ts` | Removes agency-era "services" copy that misleads search in the repo. Two extra files in the diff |
| D11 | Eligibility stays "Console customers"; Free Beta accounts are not excluded in copy (or state "paid Console customers") | No new rule. Free Beta users may ask for paid work before they pay |
| D12 | Fix the `mailto:` subject to "Mifune Console" (`offerings.ts:L21`) in this change, or leave it | Correct name in the footer link. Touches a file PR #143 also edits |
