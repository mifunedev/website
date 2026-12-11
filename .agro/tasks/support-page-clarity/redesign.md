# Support page clarity redesign: who can buy, what it covers, how to start

Evidence: `mifunedev/website` at `54a8df5`. Monthly plans are off (`src/config/features.ts:L5-7`). Notes give the plans-on variants. Page: `src/app/services/page.tsx` (cited as `page.tsx`) and `src/app/services/layout.tsx` (cited as `layout.tsx`). Live measurement: agent-browser on `https://mifune.dev/services`, 2026-12-11, read-only, per `main > section` (counting rule: §4). The live H1, title and description equal `page.tsx:L113-118` and `layout.tsx:L4-8`, so production serves `54a8df5` copy. Shots: `fold-1280.png`, `fold-390.png` (scratchpad, not the repo).

## 1. Goal and scope

**Goal:** the most decision-relevant information for the least reading. Before the first scroll, a visitor learns who can buy support, what it covers and who sets scope. The visitor also sees the one action and the account route. Search and answer-engine coverage stays or improves.

- **In scope:** the five sections of `page.tsx:L99-472`, their order, the hero and `layout.tsx` metadata. Also in scope: the OG image text (`src/app/services/opengraph-image.tsx:L41`, `L53`), one new copy helper and its test, and two unused files (D10).
- **Order change:** hero, coverage, engagement, contact form. The "how the offering fits" section goes (D4).
- **Non-goals:** no rate, pack or free-tier change. No support price or response-time promise unless the operator sets one (D6, D7). No home page change (PR #143) and no `/pricing` change (PR #141). No `CTASection.tsx` edit. No `llm.txt`, nav, footer or JSON-LD type change.

## 2. Audience and decision path

**Audience:** Mifune Console customers, the only buyers any source names (`src/lib/schema.ts:L120-123`; `layout.tsx:L5`; `src/config/offerings.ts:L79`, `L93-94`; `src/data/faqs.ts:L79-81`; `54a8df5:src/sections/CTASection.tsx:L96-98`). No source offers support for a self-hosted AGRO deployment (Q8, D23). Secondary: free or self-hosted visitors from the nav "Support" link (`src/components/nav/TopNavBar.tsx:L34`), the footer (`src/sections/FooterSection.tsx:L99-101`) or `/pricing` (`src/app/pricing/page.tsx:L433-441`).

The operator supplied no visitor data to this task. The site loads Google Analytics only after consent (`src/app/layout.tsx:L115`; `src/components/consent/AnalyticsConsent.tsx:L64`, `L102`); custom events fire only on `/pricing/compare` (`src/components/pricing/CompareTable.tsx:L87`). The questions come from `faqs.ts:L79-81`, `L85` and the page's claims. Their order and the hesitations are **inference**.

| # | Question | Hesitation (visitor's words) | Page defect (y at 390×844) | Proposed answer |
| --- | --- | --- | --- | --- |
| Q1 | Is this for me? | "Is this only for big teams?" | Fact line, y 809, below both CTAs (`page.tsx:L147`) | Hero fact 1 |
| Q2 | What does it cover? | "Do they do the work or only advise?" | 27-word subline (`page.tsx:L120-123`); detail at y 1,394 | Subline; §5.1 |
| Q3 | Do I need a deployment first? | "We have not started yet." | Fact line and step 03 only (`page.tsx:L74`, `L147`) | Hero fact 2 |
| Q4 | How does an engagement start? | "What happens after I ask?" | Steps at y 4,619 (`page.tsx:L416-449`) | Hero CTA; §5.2 |
| Q5 | How are scope and cost set? | "Will this run up an open bill?" | Scope at y 5,734+ (`page.tsx:L460-462`); no price source | Hero fact 3; D6 |
| Q6 | I have no Console account; can I buy? | "I cannot see a price to start." | The Console link opens an external site (`page.tsx:L134-143`) | Hero path line |
| Q7 | What do I do now? | "I do not use a desktop mail app." | Two CTAs and a docs link; main CTA is `mailto:` (`page.tsx:L127-133`) | Hero CTA to the form (D5) |
| Q8 | I run AGRO myself; can I get support? | "Must I move to the Console?" | Only the offering-fit section names self-hosting (`page.tsx:L356-365`) | No, Console customers only (D23): fact 1; the path line opens an account |

**Free-to-paid path line (§4):** "Request Free Beta" (reviewed closed beta, no card, 12 one-time starter hours), then Pay-As-You-Go with top-ups from $10, linked to `/pricing`. Sources: §6. $10 is the smallest top-up pack, not a plan price.

## 3. Current state

| Claim | Source |
| --- | --- |
| Words (height px at 1280 / 390): hero 135 (843 / 1,394); coverage 113 (923 / 1,724); offering fit 111 (923 / 1,501). Engagement 80 (565 / 1,115); final CTA 35 (586 / 616); `main` 474; document 4,257 / 7,375 px | Live |
| Hero 135: figure and caption 61 (L157-244). Copy 74 (L105-154): eyebrow 5, brand bar 6, H1 10, subline 27, CTAs 4 + 9, fact line 13 | Live; `page.tsx` |
| At 390×844: H1 ends y 349, subline 548, CTA 1 652, CTA 2 714, fact line 809; figure starts at 857 | Live |
| At 1280×800: H1 ends y 449, both CTAs 691, fact line 763 | Live |
| Text below 12 px: `text-[11px]`, `text-[10px]` | `page.tsx:L177`, `L181`, `L235` |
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

Plans on (`features.ts:L6` true): "Then a monthly plan or Pay-As-You-Go, top-ups from $10." (+4 words, 70), the wording of the plans-on branches `pricing-copy.ts:L130`, `L151`. `MONTHLY_PLAN_COPY` (`pricing-copy.ts:L37-38`) matches "monthly plan", so the plans-off guard (§10) rejects it. The check marks and `→` are `aria-hidden` icons.

**Counting rule** (every section): whitespace split of rendered `innerText`. A hyphen compound and `$10` are 1 word; sr-only text counts; `aria-hidden` icons add none. A rendered `|` or `·` is a word; no proposed copy renders one. In §5.2, `—` splits two elements and is not rendered.

**Budget ≤ 70; proposed 66** (1280 and 390, plans off). Parts: eyebrow 4, H1 7, subline 15, facts 3 + 4 + 7, CTA 3, path line 20 + link 3.

| Breakpoint | Layout |
| --- | --- |
| 1280 | One column (D15), left-aligned, `max-w-3xl`. H1 `lg:text-6xl`, subline `lg:text-xl`, facts as a 3-row list with check icons. No `min-h` |
| 768 | One column, left-aligned, `max-w-2xl`; H1 `sm:text-5xl`. Order: subline, facts (3-row list), CTA at content width `min-h-11`, path line `text-sm` below the CTA |
| 390 | One column, centered as today (`page.tsx:L104`); H1 `text-4xl`; CTA full width `min-h-11`; path line `text-sm` |

**Mobile fold:** at 390×844 with no scroll, all hero text ends above y 844. Estimate: 112 top (`pt-28`, `page.tsx:L99`) + 32 eyebrow + 117 H1 (3 lines) + 24 + 116 subline. Then 24 + 112 facts + 32 + 44 CTA: the CTA ends ≈ 613. The path line (4 lines at `text-sm`) ends ≈ 749.

| Current item (`page.tsx`) | Outcome (reason in §13) |
| --- | --- |
| Eyebrow (L105-107) | Page title (D13) |
| Brand bar (L108-112) | Cut (D8) |
| H1 (L113-118) | Rewrite (D2) |
| Subline (L120-123) | Rewrite (D20) |
| `mailto:` CTA (L127-133) | "Discuss your deployment" to `#deploy` (D5, D18) |
| "Explore the Mifune Console" (L134-143) | Path line (D3) |
| Fact line (L146-147) | Three facts (D20) |
| "Read the AGRO docs" (L148-153) | Cut (D17) |
| Figure and caption (L157-244) | Cut (D1) |

## 5. Below the hero

| Section (live words) | Outcome | Q | New words |
| --- | --- | --- | --- |
| Coverage (113) | Shorten | Q2 | 46 |
| Offering fit (111) | Cut (D4) | Q6, Q8 move to the hero | 0 |
| Engagement (80) | Shorten | Q4, Q5 | 45 |
| Final CTA (35) | Replace by `CTASection` (D5) | Q7 | 45 |

**Page total: 474 → 202** with PR #143 merged, or 273 before. `CTASection` counts use the counting rule on idle-state source text: labels count; placeholders and the empty sr-only status do not. Labels (14, both versions): "Name (required)", "Work email (required)", "Phone (optional)", "What are you planning to deploy? (required)"; button (3): "Discuss my deployment".

- **Before #143 (116), `54a8df5:src/sections/CTASection.tsx`:** eyebrow 3 (L87), H2 4 (L93), intro 27 (L96-98). Benefits 22 (L12-14), aside 3 + 14 (L121-125), H3 5 (L135). Form intro 8 (L138), labels (L187-253), button (L277), privacy 13 (L281-282).
- **After #143 (45), `origin/feat/142-home-page-clarity:src/sections/CTASection.tsx`:** "Discuss your AGRO deployment." (4, L83) · "Tell us how your team plans to run coding agents. We reply within 24 hours." (15, L86-87) · labels (L138-204) · button (L228) · "No spam. We use your details only to reply." (9, L232).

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

Keep the three titles and icons. Cut the eyebrow (L251-253, D14), the intro (L260-264) and the nine bullets (L27-53); each line merges its card's description and bullets (D22). H2: D21. Words: 3 + (2 + 12) + (3 + 11) + (3 + 12) = 46.

### 5.2 Engagement (`page.tsx:L57-76`, `L416-449`)

```
[h2]  How an engagement starts
[ol]  01 Share your workflow — Tell us how your team works and which constraints matter.
      02 Agree on scope — Pick the work Mifune engineers take on with your team.
      03 Deliver and hand off — Deliver the agreed scope together, then hand off.
```

Cut the eyebrow (L419-421, D14). H2 and step titles: D21; descriptions: D22. The step 03 sentence on deployments (L74) moves to hero fact 2. Words (`—` adds none): 4 + (1 + 3 + 10) + (1 + 3 + 10) + (1 + 4 + 8) = 45. If D6 sets a pricing model, step 02 adds it.

### 5.3 Contact (`page.tsx:L451-472` → `src/sections/CTASection.tsx`)

Replace the final CTA box with `<CTASection referrer="support-page-deployment-form" />`, the pattern of `src/app/pricing/page.tsx:L523`. The section keeps `id="deploy"` (`CTASection.tsx:L75`), the hero anchor target. Copy is the shared component as it stands (heading: D24).

## 6. Fact sources

| Fact in proposed copy | Source at `54a8df5` |
| --- | --- |
| For Console customers | `schema.ts:L120-123`; `offerings.ts:L79`; `page.tsx:L147` |
| Plan, implement, integrate, troubleshoot, hand off | `offerings.ts:L82`; `schema.ts:L117`; `layout.tsx:L5` |
| No deployment needed first | `page.tsx:L74`, `L147`; `scripts/generate-llm-txt.mjs:L125` |
| Scope agreed before work starts | `page.tsx:L461-462` |
| Request Free Beta, reviewed closed beta | `pricing-copy.ts:L211`, `L214`, `L223`; `faqs.ts:L85` |
| 12 one-time starter hours | `FREE_TIER_STARTER_HOURS`, `cloud-pricing.ts:L68`; `pricing-copy.ts:L217` |
| No card | `pricing-copy.ts:L215`; `faqs.ts:L85`, `L133` |
| Pay-As-You-Go, top-ups from $10 | `minTopUpUsd`, `pricing-copy.ts:L40`; `TOP_UP_AMOUNTS_USD`, `cloud-pricing.ts:L71`; pinned `src/config/cloud-pricing.test.ts:L114` |
| Form reply time (in `CTASection`) | `CTASection.tsx:L124`, `L150` |
| Support price | **No source.** D6 |
| Support response time beyond the form | **No source.** D7 |

The path line comes from a new helper `supportStartPath(monthlyPlans)` in `pricing-copy.ts` that reads `freeBetaCard.cta`, `FREE_TIER_STARTER_HOURS` and `minTopUpUsd`. The page holds no `$` digit literal.

## 7. Removed detail destinations

| Fact (`page.tsx`) | Destination |
| --- | --- |
| Hero eyebrow, brand bar context (L105-112, L370-374) | New hero eyebrow |
| Section eyebrows (L251-253, L419-421) | Deleted (D14) |
| Coverage H2 (L258); engagement H2 (L426) | "Hands-on engineering" → H1; "workflow", "constraints" → step 01 |
| Figure stages and caption (L186-242) | §5.2 steps |
| Coverage intro and bullets (L27-53, L260-264) | §5.1 lines; `layout.tsx` description; `schema.ts:L117`; OG subline (`opengraph-image.tsx:L63`) |
| Bullets L29, L30, L51 | "access" → §5.1 line 1. "environment" → form placeholder (`CTASection.tsx:L260`; #143 `L211`). "Implementation sequence" → step 02. "Operational workflow guidance" → §5.1 "agreed operating plan" |
| Step descriptions (L62, L68, L74) | Step 01 and §5.1 line 1; subline verbs; hero fact 2 |
| Console description (L340-343) | Home FAQ (`faqs.ts:L74-76`); `schema.ts:L79-80`; `llm.txt` (`generate-llm-txt.mjs:L95`) |
| Open-source description (L361-365) | Home FAQ (`faqs.ts:L76`); `llm.txt` (`generate-llm-txt.mjs:L118`); nav "Open Source" (`TopNavBar.tsx:L18-21`) |
| "Optional for Console customers", aside (L377-387) | Fact 1; subline. "Optional" (D19) stays in `faqs.ts:L81`, `offerings.ts:L79`, `generate-llm-txt.mjs:L123` |
| Console and GitHub CTAs (L134-143, L392-411) | Path line to `/pricing`; nav "Open Source" |
| Docs link (L148-153) | Nav "Docs" (D17) |
| Final CTA box and `mailto:` (L451-472) | `CTASection` form; error fallback email (`CTASection.tsx:L161-167`); footer `mailto:` (`FooterSection.tsx:L104-110`) |
| `ServiceSection.tsx`, `bot.ts` (unused) | Deleted (D10) |

`scripts/generate-llm-txt.test.mjs:L10` pins the three `llm.txt` destinations. No test pins a removed string (§3).

## 8. Search and AI-engine optimization

| Surface | Today | Effect |
| --- | --- | --- |
| Meta description | `layout.tsx:L4-5` | D9: "Mifune engineers help Console customers plan, implement, integrate, troubleshoot, and hand off a deployment. We agree on scope first. No deployment needed." (155 characters) |
| OG and Twitter | `layout.tsx:L20-30` | Same `description` constant; titles unchanged |
| OG image | `opengraph-image.tsx:L41`, `L53` | L41 "Mifune Console engineering support"; L53 the new H1 |
| H1 | `page.tsx:L113-118` | The new H1 (D2); one H1 |

The title stays "Mifune Console engineering support \| Mifune" (`layout.tsx:L8`; `src/app/layout.tsx:L24`); the eyebrow now equals it. Unchanged: JSON-LD (`src/app/layout.tsx:L104-105`; `page.tsx:L81-90`), `llm.txt` (`generate-llm-txt.mjs:L123-128`), sitemap (`src/app/sitemap.ts:L29-34`), keywords (`layout.tsx:L13-19`). The server-rendered hero holds the audience, the five verbs, "no deployment needed" and "agree on scope".

## 9. Compatibility with open PRs

- **PR #143 (home):** deletes `offeringPaths`, `cloudOptions` and `supportOffering`, and keeps `OFFERING_URLS` (`git diff 54a8df5 origin/feat/142-home-page-clarity -- src/config/offerings.ts`). This page imports only `OFFERING_URLS` (`page.tsx:L17`) and after the change needs none. #143 shortens `CTASection` (§5) and keeps `id="deploy"` and the `referrer` prop. Both merge orders work; only the page word total differs.
- **PR #141 (pricing):** edits `pricing-copy.ts` and its test. It keeps the `/pricing` support link (`src/app/pricing/page.tsx:L433-441`). The new helper adds lines to both files; rebase on whichever merges first.

## 10. Implementation surfaces and tests

- **`src/app/services/page.tsx`:** rewrite the hero (L99-246) and the §5.1 and §5.2 copy. Delete L308-414 and L451-472. Render `CTASection`. Drop unused imports (`Cloud`, `ExternalLink`, `GitBranch`, `Mail`, `PanelsTopLeft`, `AgroBrandBar`, `Link`, `OFFERING_URLS`).
- **`src/app/services/layout.tsx`:** new `description` (D9).
- **`src/app/services/opengraph-image.tsx`:** L41, L53.
- **`src/config/pricing-copy.ts`:** add `supportStartPath(monthlyPlans)`.
- **`src/config/pricing-copy.test.ts`:** add it to `allCopy()` (L58-79), so the plans-off guard (L86-88) covers it; assert the exact plans-off and plans-on strings.
- **Delete:** `src/sections/ServiceSection.tsx`, `src/config/bot.ts` (D10).
- **No edit:** `src/config/monthly-plans-guard.test.ts` (`PRICING_SOURCES`, L21-27, omits the page); `scripts/check-pricing-drift.mjs` (L38-45; `$10` is a known figure); `scripts/generate-llm-txt.test.mjs`.
- **Run** on a hand, never on the brain: `npm test`, `npm run check:pricing-drift`, `npm run check:docs-drift`, `npm run check:ste`, `npm run lint` (`package.json:L13-18`), then a production render for §12.

## 11. Accessibility

One `h1`; each section has an `h2`; coverage items are `h3`; steps stay an `ol`. The hero CTA and the pricing link are `min-h-11` with `ring-oh-focus`. All text is 12 px or larger once the figure goes. The `#deploy` jump moves the focus start point, so Tab next reaches the Name field.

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
| S9 | Keyboard: Tab reaches "Discuss your deployment", then "See Console pricing", each with a visible ring. After Enter on the CTA, Tab focuses Name |
| S10 | No `main` text has computed `font-size` < 12 px |
| S11 | `main` has exactly one link whose text starts with "Discuss" |
| S12 | `npm test`, `check:pricing-drift`, `check:docs-drift`, `check:ste`, `lint` exit 0 |

## 13. Open operator decisions

| ID | Recommended decision (alternative) | Trade-off |
| --- | --- | --- |
| D1 | Cut the hero figure | One screen less at 390. No illustration |
| D2 | H1 "Hands-on Mifune engineering for your Console deployment." (keep today's) | Names the offer; "Adopt" reads as onboarding only. OG image changes |
| D3 | Replace "Explore the Mifune Console" with the path line | Q6 gets a price and a start. Console is one click further |
| D4 | Cut the offering-fit section; the hero answers Q6 and Q8 | Home and `llm.txt` own the comparison. No GitHub CTA here |
| D5 | Primary CTA to the on-page `CTASection` form (keep the `mailto:`) | Works with no mail client. Heading: D24 |
| D6 | No support price; "agree on scope" (or publish a model from a new source constant) | No invented price. Visitors ask cost in the form |
| D7 | No response-time promise beyond the form's 24 hours (or set an SLA) | Honest. Less reassurance for urgent issues |
| D8 | Cut the brand bar, both instances | About 64 px back above the fold. Less brand rhythm |
| D9 | §8 meta description (keep today's) | Answers Q3, Q5 in results. 155 characters, near the snippet limit |
| D10 | Delete unused `ServiceSection.tsx` and `bot.ts` | Removes agency-era copy from the repo. Two extra files in the diff |
| D11 | "Console customers" includes Free Beta accounts (or state "paid Console customers") | No new rule. Free Beta users may ask for paid work first |
| D12 | Fix the `mailto:` subject to "Mifune Console" (`offerings.ts:L21`) (or leave it) | Correct footer link name. Touches a file #143 edits |
| D13 | Hero and OG eyebrows (`opengraph-image.tsx:L41`) equal the page title (keep "Mifune Engineering \| Mifune Console") | One offer name in tab, page and share card. Loses the "Engineering" label |
| D14 | Cut both section eyebrows (keep them) | Each repeats its H2. Less section rhythm |
| D15 | One-column hero at 1280 (keep two columns) | With D1, a second column is empty. More empty width |
| D16 | No "forward-deployed" in visible copy; it stays in `layout.tsx:L15`, `schema.ts:L114`, `faqs.ts:L81` (or put it in the eyebrow) | Plain words. Visible text misses that search term |
| D17 | Cut the hero docs link (keep it) | One action. Docs moves one nav click away |
| D18 | CTA "Discuss your deployment" (keep "Discuss your Console deployment") | Fits the button at 390; the H1 names Console |
| D19 | Drop "Optional" (keep "Optional for Console customers") | This page compares no paths. Loses the cue that support is an add-on |
| D20 | 15-word subline and three facts (keep the 27-word subline and 13-word fact line) | Q1, Q3, Q5 above the fold. A list takes more height than one line |
| D21 | §5 H2s and step titles as in §5 (keep today's) | Each H2 names its question; titles fit one line at 390. Loses the "when to use support" framing (L258) |
| D22 | Merge each coverage card's bullets into one line; shorten step descriptions (keep bullets and descriptions) | Q2, Q4 in one read. Less detail here; §7 gives each fact a destination |
| D23 | Support stays Console-only; a self-hosted user takes the path line (or offer support for self-hosted AGRO) | Matches every source (§2). Self-hosted teams cannot buy help |
| D24 | Keep the shared `CTASection` heading "Discuss your AGRO deployment." (or add a `heading` prop and pass a support heading) | No shared-component change (§1 non-goal). The heading does not say "support"; a prop touches a file #143 edits |
