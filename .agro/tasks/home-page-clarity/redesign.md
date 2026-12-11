# Home page clarity redesign: the fork and the price in the hero

Evidence: `mifunedev/website` at `54a8df5`. Monthly plans are off (`src/config/features.ts:L5-7`); plans-on variants are noted. Live measurement: agent-browser on `https://mifune.dev/`, 2026-12-11, read-only, whitespace word count of `innerText` per `main > section`. The live hero summary equals `homeHeroSummary(false)` as pinned at `src/config/pricing-copy.test.ts:L93-96`, so production serves `54a8df5` copy.

## 1. Goal and scope

**Goal:** the most decision-relevant information for the least reading. The visitor chooses Mifune Console (managed) or AGRO (self-hosted) in the hero, and a free visitor sees the paid path and its entry price before the first scroll. Search and answer-engine coverage stays or improves.

- **In scope:** every section in `src/app/page.tsx:L28-40`, their order, home metadata, two home FAQ answers (§5.4), and the copy helpers and tests that serve them.
- **Non-goals:** no rate, pack, cap or free-tier change. No `/pricing` page change (PR #141 owns it; the home page links to it). No `llm.txt` generator change. No nav or footer change.

## 2. Audience and decision path

**Audience:** developers who run Claude Code, Codex, Pi or another harness and want a workspace that is "isolated, and still working after you disconnect" (`src/sections/HeroSection.tsx:L93-95`), from a solo developer to a team, agency or org (`src/config/pricing-copy.ts:L131`). One split decides the path: teams that want the value "without operating the environment" or "self-host control" (`src/config/offerings.ts:L55-56`, `L74-75`).

No visitor analytics exist. The questions are FAQ questions in `src/data/faqs.ts`, the record of what visitors ask. Their order and the objections are **inference**.

| # | Question | FAQ source | Objection today (y at 1280) | Proposed answer |
| --- | --- | --- | --- | --- |
| Q1 | What is this? | L59, L64 | "Portable home" is a metaphor; the facts sit in the subline (y 332-416) | H1 kept; verb-first subline (§4) |
| Q2 | Does it run my agent? | L61 | Answered, but 12 described tiles cost 745 px (y 844) | Subline names three; names-only grid (§5.1) |
| Q3 | Managed or self-hosted? | L74 | The comparison starts at y 2,334 (4,687 at 390), after two sections | Two path cards in the hero |
| Q4 | Can I try free; what does paid cost? | L84, L132, L146 | CTA "Start your free workspace" (`HeroSection.tsx:L111`) implies instant access, but Free Beta is reviewed (`pricing-copy.ts:L211`, `L223`). The price is 12-14 px mono (`HeroSection.tsx:L127-129`) | Console card: free hours, no card, `$10`, `$0.0301/hr`, "See pricing" |
| Q5 | Do I pay twice for AI? | L127 | Unanswered: no "AI" or "token" string in the seven home section files, `offerings.ts` or the home FAQ (`faqs.ts:L56-88`) | Console card: "Bring your own AI account; no token markup." |
| Q6 | Is it alive; who helps? | L69, L79 | Proof is last, after a form (y 5,678+) | Star band before the FAQ (§5.3); support in FAQ and nav |
| Q7 | What do I do now? | L84 | Two CTAs, an install command and a support link compete | One action per card |

**Free-to-paid path (proposed):** in the Console card, "Start with 12 one-time free hours, no card." then "Then Pay-As-You-Go from $10, nodes from $0.0301/hr." then "See pricing" (to `/pricing` for packs, rates, calculator and ceiling). It ends above the fold at 390×844 (S3).

## 3. Current state

| Claim | Source |
| --- | --- |
| Words at 1280 (height px): hero 167 (844), agents 167 (745), value 102 (745), options 255 (1,608), FAQ 48 collapsed (787), contact 116 (949), star signal 51 (340), showcase 117 (1,057); `main` 1,023; document 7,493 px | Live |
| At 390: hero 169, `main` 1,025 (the copy button swaps to sr-only text); document 12,635 px | Live; `HeroSection.tsx:L66-69` |
| Hero 167 = 101 copy + 66 in the flow figure and its sr-only caption | Live; `HeroSection.tsx:L12-33`, `L147-279` |
| At 390×844: H1 ends y 226, CTA 1 587, price summary 719, support link 800; the Apache line crosses the fold (816-855); the figure starts at 903 | Live |
| Hero order: H1, subline, install label and command, two CTAs, `homeHeroSummary`, support link, Apache line; section is `min-h-svh` | `HeroSection.tsx:L82`, `L88-144` |
| Text below 12 px: figure `text-[11px]`, star label `text-[10px]` | `HeroSection.tsx:L167`; `src/sections/OpenSourceSignalSection.tsx:L38` |
| Agent tiles: 12 with descriptions; same-site doc links open a new tab | `src/sections/AgentPickerSection.tsx:L3`, `L24-97`, `L234`, `L251` |
| Options: summary, two cards from `cloudOptions`, support aside | `src/sections/PricingSection.tsx:L31-39`, `L42-143`, `L145-174` |
| The contact section is shared with `/pricing` | `src/app/pricing/page.tsx:L523` |
| FAQ panels stay in the DOM with `hidden` | `src/sections/FAQSection.tsx:L40-46` |

## 4. Hero redesign

```
[eyebrow]  Coding-agent workspaces
[h1]       A portable home for autonomous coding agents.
[p]        Run Claude Code, Codex, Pi, or any harness in an isolated workspace that keeps working after you disconnect.

[card 1, primary]                              [card 2]
 Managed                                        Self-hosted
 [h2] Mifune Console                            [h2] AGRO open source
 Mifune runs your dedicated VM. Start with      You run it on a laptop or a VM.
 12 one-time free hours, no card.               Apache-2.0, free.
 Then Pay-As-You-Go from $10, nodes from        [$ curl -fsSL https://mifune.dev/install.sh | bash  Copy]
 $0.0301/hr. Bring your own AI account;         [View on GitHub ↗]
 no token markup.
 [Request Free Beta ↗]
 [See pricing →]  (to /pricing)
```

External links keep sr-only "(opens in a new tab)". Plans on: the price line is "Then plans from $20/mo or Pay-As-You-Go from $10, nodes from $0.0301/hr." (+4 words).

**Counting rule** (every section): whitespace split of `innerText`, as measured live. `$0.0301/hr`, `Pay-As-You-Go` and the install URL are 1 word; `$` and `|` are words; sr-only text counts; icons add none.

**Budget ≤ 100. Proposed: 98 at 1280, 100 at 390** (current 167, plus the 255-word options section it absorbs).

| Element | Words |
| --- | --- |
| Eyebrow, H1, subline | 2 + 7 + 18 = 27 |
| Card 1: tag, h2, summary, price, AI line, CTA + sr-only, link | 1 + 2 + 13 + 7 + 8 + 3 + 5 + 2 = 41 |
| Card 2: tag, h2, summary, install (`$`, 5 tokens, "Copy"), link + sr-only | 1 + 3 + 11 + 7 + 3 + 5 = 30 |
| At 390 "Copy" becomes sr-only "Copy install command" | +2 |

| Breakpoint | Layout |
| --- | --- |
| 1280 | Keep the 2-column grid (`HeroSection.tsx:L86`). Left: mono `text-xs` eyebrow, H1 `lg:text-6xl`, subline `lg:text-xl`. Right: the cards stacked, `gap-4`, in place of the figure. Drop `min-h-svh` so the next section peeks |
| 768 | One column; H1 `sm:text-5xl`; cards side by side (`md:grid-cols-2`), CTAs pinned to the card bottom |
| 390 | One column; `pt-24` (from `pt-28`); H1 `text-4xl`; Console card first; CTAs full width `min-h-11`; the command keeps its scroll (`HeroSection.tsx:L53`) |

**Mobile fold:** at 390×844 with no scroll, the H1, the subline and "Request Free Beta" end above y 844. Estimate: 96 top + 32 eyebrow + 114 H1 (live height) + 24 + 116 subline + 32 + card 1 to the CTA (220) ≈ CTA 634-682; "See pricing" ends ≈ 734.

| Current item (`HeroSection.tsx`) | Outcome | Reason |
| --- | --- | --- |
| H1 (L88-90) | Keep (D2) | Equals title and `llm.txt` tagline |
| Subline sentence 1 (L93-94) | Rewrite, same facts | Q1, Q2 |
| "Self-host it, or join the closed beta in your browser." (L94-95) | Replace by the cards | Q3 needs the fork, not a sentence about it |
| "Install AGRO in one line" (L98-100) | Cut | Card 2 heading labels the command |
| Install command (L102) | Move into card 2 | It is the self-host action |
| "Start your free workspace" (L111) | "Request Free Beta" (D3) | Reviewed access |
| "Self-host AGRO on GitHub" (L121) | "View on GitHub" | Card 2 says "Self-hosted" |
| `homeHeroSummary` (L127-129) | Card 1 price line (D4) | Small mono hides Q4 |
| Support link (L131-139) | Cut (D5) | Third path; §7 |
| Apache line (L141-144) | Split | Apache-2.0 to card 2; "any harness" in subline; expansion to FAQ (§5.4) |
| Flow figure (L147-279) | Cut (D1) | The cards are the fork it drew |

## 5. Below the hero

| Section (live words) | Outcome | Q | New words |
| --- | --- | --- | --- |
| Agents (167) | Shorten | Q2 | 38 |
| Value (102) | Shorten | Q1 | 29 |
| Options (255) | Cut; merged into the hero (D1) | Q3, Q4 | 0 |
| FAQ (48) | Keep; edit two answers | all | 36 |
| Contact (116) | Shorten (D8) | Q7, teams | 45 |
| Star signal (51) + showcase (117) | Merge; cut repo grid (D6) | Q6 | 23 |

**Order (D7):** hero, agents, value, open source, FAQ, contact.
**Page total: 1,023 → 269 at 1280; 1,025 → 271 at 390.**

### 5.1 Agents (`src/sections/AgentPickerSection.tsx`)

```
[h2] Pick your agent.
[p]  The workspace starts with no agent. Add one with `agro harness install <id>`, then switch between them.
[ul] 12 tiles: logo + name, same tab, to /docs/agro/harnesses/<id>
```

Cut the eyebrow (L206-208) and descriptions (L27-93). Drop `target="_blank"` and sr-only text (L234-235, L251) on these same-site links (D11). Grid `grid-cols-2 sm:grid-cols-3 xl:grid-cols-6`. Words: 3 + 17 + 18 = 38.

### 5.2 Value (`src/sections/AgroValueSection.tsx`)

```
[h2] One repo. One workspace.
[ul] Isolated: project toolchains stay off your host.
     Local or remote: the same workspace on a laptop or a VM.
     Parallel: git worktrees keep branches apart.
```

Cut the brand bar (L33-37), eyebrow (L40-42) and paragraph (L49-54); keep the icons. Words: 4 + 7 + 12 + 6 = 29.

### 5.3 Open source (merge `OpenSourceSignalSection.tsx` into `OpenSourceShowcase.tsx`)

```
[h2]   Built in public.
[stat] ★ {starCount} GitHub stars  mifunedev/agro
[a]    Star on GitHub ↗     [a] All Mifune projects ↗
```

Keep the star logic and fallback (`OpenSourceSignalSection.tsx:L9-11`); label `text-xs`. Words: 3 + 4 + 8 + 8 (links with sr-only) = 23.

### 5.4 FAQ (`src/app/page.tsx:L32-38`, `src/data/faqs.ts:L56-88`)

- Keep eyebrow, heading and six questions; cut the subheading (`page.tsx:L36`). "How do I start?" stays last (`src/data/faqs.test.ts:L39-42`). Words: 2 + 3 + 31 = 36.
- "What is AGRO?" (L61) starts: "AGRO (Agent Governance Runtime Orchestrator), formerly Open Harness, is …"; the rest is unchanged.
- "How do the Mifune Console and open source differ?" (L76) answer becomes:

```
With the Mifune Console, Mifune runs a dedicated VM for your AGRO workspace. Start on Free Beta (reviewed access, ${FREE_TIER_STARTER_HOURS} one-time starter hours, no card), then pay with Pay-As-You-Go packs from $${TOP_UP_AMOUNTS_USD[0]}; nodes start at ${formatHourlyUsd(fullHourUsd(entryPlan))}/hr. With open source, your team inspects, adapts, and operates the Apache-2.0 licensed AGRO on a laptop or a remote VM, free. With either path, you sign in to each agent CLI with your own AI account. See mifune.dev/pricing for rates.
```

Plans on: "then pay with a monthly plan or Pay-As-You-Go packs from $10".

### 5.5 Contact (`src/sections/CTASection.tsx`)

```
[h2]   Discuss your AGRO deployment.
[p]    Tell us how your team plans to run coding agents. We reply within 24 hours.
[form] labels and button unchanged
[note] No spam. We use your details only to reply.
```

Cut the eyebrow (L87), benefits (L11-15, L101-117), "What happens next" aside (L119-127; its fact moves to the intro), form h3 and helper (L135, L138). Point `aria-labelledby` (L173) at `deployment-heading`. Words: 4 + 15 + 14 + 3 + 9 = 45.

## 6. Fact sources

Helpers compute each value; the new code has no number literal.

| Fact | Source at `54a8df5` | Value |
| --- | --- | --- |
| 12 one-time free hours | `FREE_TIER_STARTER_HOURS`, `src/config/cloud-pricing.ts:L68`; "one-time" `pricing-copy.ts:L217`; pinned `pricing-copy.test.ts:L91` | 12 |
| No card; reviewed access | `pricing-copy.ts:L211`, `L215`, `L223`; `faqs.ts:L85`, `L133` | — |
| Dedicated VM | `faqs.ts:L123` | — |
| From $10 | `minTopUpUsd`, `pricing-copy.ts:L40`; `TOP_UP_AMOUNTS_USD`, `cloud-pricing.ts:L71`; pinned `cloud-pricing.test.ts:L114` | 10 |
| From $0.0301/hr | `entryHourlyLabel`, `pricing-copy.ts:L42`; `entryPlan`, `cloud-pricing.ts:L138-141`; pinned `cloud-pricing.test.ts:L103-104` | 0.0301 |
| $20/mo (plans on) | `PLUS_PLAN_MONTHLY_USD`, `cloud-pricing.ts:L63` | 20 |
| Own AI account, no markup | `faqs.ts:L127-129` | — |
| Works after disconnect | `HeroSection.tsx:L94` | — |
| Laptop or VM; Apache-2.0, free | `faqs.ts:L61`; `src/lib/schema.ts:L101-103` | — |
| Install command | `INSTALL_COMMAND`, `HeroSection.tsx:L10` | — |
| 12 harnesses, doc paths | `AgentPickerSection.tsx:L24-97` | 12 |
| Toolchains off host, local or remote, worktrees | `AgroValueSection.tsx:L4-23` | — |
| Star count | `getFlagshipRepos()`, `src/lib/github.ts:L97`; fallback `L28` | live |
| Reply in 24 hours | `CTASection.tsx:L124` | 24 |

## 7. Removed detail destinations

| Fact | Destination | Pinned by (file, test) | Stays true because |
| --- | --- | --- | --- |
| `homeHeroSummary`, `homePricingSummary` | Card 1 price line | `src/config/pricing-copy.test.ts` L62-63, L93-96, L111-118 | Helpers and assertions deleted; new helper asserted (§9) |
| Free Beta node limits, $0 paused 7 days (`offerings.ts:L47`) | FAQ "How do I start?" (`faqs.ts:L85`); `/pricing` Free Beta card (`pricing-copy.ts:L216-221`) | `src/data/faqs.test.ts` "with monthly plans off…" | Unchanged |
| PAYG shared credit, browser terminal, snapshots (`pricing-copy.ts:L162-165`) | `/pricing` (`pricing-copy.ts:L309-315`); `faqs.ts:L85` | `pricing-copy.test.ts` "with monthly plans off…" (`allCopy` guard) | `consoleOfferingPricingBullets` stays: `/pricing` reads `offeringPaths` (`src/config/pricing.ts:L2-4`) |
| Support offer (`HeroSection.tsx:L131-139`; `PricingSection.tsx:L145-174`) | FAQ L79-81; nav "Support" (`src/components/nav/TopNavBar.tsx:L34`) | — | Unchanged |
| "Agent Governance Runtime Orchestrator" | FAQ "What is AGRO?"; `src/lib/schema.ts:L98` | S7 | In FAQPage JSON-LD |
| Harness descriptions (`AgentPickerSection.tsx:L27-93`) | `/docs/agro/harnesses/<id>` (`scripts/sync-agro-docs.mjs:L12-13`) | — | Docs unchanged |
| Value paragraph (`AgroValueSection.tsx:L50-53`) | FAQ L64-66; `llm.txt` (`scripts/generate-llm-txt.mjs:L76`) | `scripts/generate-llm-txt.test.mjs` "committed llm.txt matches the generator output" | Generator unchanged |
| Repo grid (`src/lib/github.ts:L22-55`) | "All Mifune projects" (`GITHUB_ORG_URL`, L1) | — | Off the decision |
| Flow figure; contact benefits; star ask (`OpenSourceSignalSection.tsx:L30-34`) | Deleted | — | Restate the hero, or ask rather than inform |

## 8. Search and AI-engine optimization

| Surface | Today | Effect |
| --- | --- | --- |
| Title | "A portable home for autonomous coding agents." (`src/app/layout.tsx:L23`, `L35`) | "AGRO by Mifune: a portable home for autonomous coding agents" (D9) |
| Meta description | `APP_DESCRIPTION` (`layout.tsx:L25-26`) | Home only (D10): "Isolated, persistent workspaces for Claude Code, Codex, Pi, or any coding agent. Self-host AGRO (Apache-2.0), or use the Mifune Console: Free Beta, then Pay-As-You-Go from $10." |
| H1 | `HeroSection.tsx:L88-90` | Unchanged (D2); one H1 |
| JSON-LD | Organization, WebSite (`layout.tsx:L104-105`); Service, SoftwareSourceCode, FAQPage of 6 (`page.tsx:L21-23`); live: 5 blocks | Same blocks; two FAQPage answers change (§5.4) |
| `llm.txt` | `scripts/generate-llm-txt.mjs:L70-137` (1,278 words) | Unchanged; tagline (L72) still equals the H1 |

Set title and description in `src/app/page.tsx` with `export const metadata` (`title.absolute`, `description`, and `openGraph`/`twitter` title and description). Other routes keep the root defaults. Quoted facts stay crawlable: `$10`, `$0.0301/hr`, the free hours and the AI fact are hero text; the FAQ answers are in the DOM and the JSON-LD.

## 9. Implementation surfaces and tests

- **`src/config/pricing-copy.ts`:** add `homeConsoleCard(monthlyPlans)` (`{ summary, price }`) and `homeMetaDescription(monthlyPlans)` from the §6 symbols. Delete `homeHeroSummary` and `homePricingSummary` (L142-154).
- **Sections:** rewrite `HeroSection.tsx` L86-280 (keep `InstallCommand`, L35-76). Delete `PricingSection.tsx` and `OpenSourceSignalSection.tsx`. Edit the agents, value, showcase and contact sections, `src/data/faqs.ts` (L61, L76) and `src/app/page.tsx`.
- **`src/config/pricing-copy.test.ts`:** in `allCopy()` replace L62-63 with the two new helpers; replace L93-96 and L111-118 with exact strings for both flag states. PR #141 also edits `allCopy()`; rebase on whichever merges first.
- **`src/config/monthly-plans-guard.test.ts`:** remove `PricingSection.tsx` from `PRICING_SOURCES` (L24), or `readFileSync` fails.
- **No edit:** `src/data/faqs.test.ts` (L11-21 guard the new answers); `scripts/check-docs-drift.test.mjs:L157` (path label only); `scripts/check-pricing-drift.mjs` (scans `faqs.ts`, `pricing-copy.ts` at L38-45; no new `$` digit literal).
- **Run** on the hand, never on the brain: `npm test`, `npm run check:pricing-drift`, `npm run check:docs-drift`, `npm run lint` (`package.json:L13-18`), then a production render for §11.

## 10. Accessibility

Card headings are `h2` under the one `h1`. Icons stay `aria-hidden`. Targets are `min-h-11` with `ring-oh-focus`. The 11 px and 10 px texts go. Card 1 reuses `bg-green-500/10` and `border-green-500/40` (`PricingSection.tsx:L51`); S8 checks contrast in both themes.

## 11. Success checks (local production render)

| ID | Pass when |
| --- | --- |
| S1 | Hero `innerText` ≤ 100 words at 1280 and 390 |
| S2 | `main` `innerText` ≤ 300 words at 1280 |
| S3 | At 390×844, `scrollY = 0`: H1, subline and "Request Free Beta" have `getBoundingClientRect().bottom` < 844 |
| S4 | At 1280×800: "Request Free Beta" and the install command have bottom < 800 |
| S5 | Hero text contains "$10", "$0.0301/hr", "12 one-time free hours", "no card", "own AI account" |
| S6 | One `h1`; `document.title` and `meta[name=description]` equal §8 |
| S7 | 5 JSON-LD blocks parse as Organization, WebSite, Service, SoftwareSourceCode, FAQPage; FAQPage has 6 questions; the first answer contains "Agent Governance Runtime Orchestrator" |
| S8 | axe: 0 `color-contrast` violations in `main`, light and dark |
| S9 | Keyboard: Tab reaches "Request Free Beta", "See pricing", "Copy", "View on GitHub" in order, each with a visible ring |
| S10 | No `main` text has computed `font-size` < 12 px |
| S11 | `npm test`, `check:pricing-drift`, `check:docs-drift`, `lint` exit 0 |

## 12. Open operator decisions

| ID | Decision | Recommendation | Trade-off |
| --- | --- | --- | --- |
| D1 | Merge the options section into the hero as two cards; delete the figure and `PricingSection` | Yes | Q3 at y 0; −324 words (hero 167 → 98, options 255 → 0). Loses the illustration and long Console bullets (on `/pricing`) |
| D2 | H1: keep it, or "Persistent workspaces for your coding agents." | Keep | Brand, title and `llm.txt` stay aligned; the subline carries the facts |
| D3 | CTA "Request Free Beta" | Yes | Honest; matches `/pricing`. Sounds slower than "Start" |
| D4 | Price anchor `$10` + `$0.0301/hr`, or `$35.19/mo` (PR #141 hero) | `$10` + `$0.0301/hr` | Matches the PAYG model; `/pricing` owns the monthly figure. Hourly is harder to picture |
| D5 | Support link out of the hero | Yes | Two clear paths. Support is one click further |
| D6 | Merge open-source sections; cut the repo grid | Yes | −145 words. Less exposure for other Mifune repos |
| D7 | Order: hero, agents, value, open source, FAQ, contact | Yes | Proof before questions, form last |
| D8 | Shorten the shared contact section | Yes | −71 words; `/pricing` gets the same form, outside PR #141 |
| D9 | New title | Yes | Both brand terms in results. Title no longer equals the H1 |
| D10 | Home meta description with the paid path | Yes | Price in results; the helper keeps `$10` in step |
| D11 | Agent tiles: names only, same tab | Yes | −129 words; correct same-site behaviour. Descriptions need a click |
| D12 | Rewrite two home FAQ answers | Yes | Engines get the difference and cost. Hidden text repeats hero prices |
| D13 | Hero budget 100, above a 60-word ideal | Yes | The hero now holds fork, price and AI fact. Denser cards |
| D14 | Drop "reviewed access" from hero text | Yes | The CTA verb carries it. "12 free hours" can read as instant |
| D15 | Add the "Coding-agent workspaces" eyebrow; drop the agents, value and contact eyebrows, the value brand bar and the FAQ subheading | Yes | Fewer labels the headings repeat. Less rhythm between sections |
