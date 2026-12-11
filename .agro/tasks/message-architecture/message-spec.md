# Message architecture: budget control and the software factory

**Evidence.** `AC path:Lx-y` is `mifunedev/agro-console` at `51b0738` (tag `v1.28.0-rc.25`). A bare `path:Lx-y` is `mifunedev/website` at `8db8e26`. Short names: `copy.ts` = `src/config/pricing-copy.ts`; `v1.json` = `src/data/competitors.v1.json`; `ctest` = `src/data/competitors.test.ts`; `docs/` = `content/docs/console/`.

**Live check.** Read-only `curl -s` of the four pages, 2026-12-11. Titles match `8db8e26`. Server HTML: "brain" 0 on `/`; "Wake on request" 0 everywhere; "no per-seat fee" on `/pricing/compare` only.

**Status.** SHIPPED: in a released version. FLAGGED: behind a named `config.yaml` flag, default shown. NOT SHIPPED: no code path.

## 1. Goal, scope, non-goals

**Goal:** help the target audience choose Mifune Console. Two stories carry the choice while price cannot: budget control (§4) and the software factory (§5).

- **In scope:** copy, metadata, FAQ and `llm.txt` lines on `/`, `/pricing`, `/pricing/compare`, `/services`; links into `/docs/console/*`; one helper and one estimator fix.
- **Non-goals:** no rate, pack, free-tier or competitor-data change. No page build here; a later PR builds §7. No FLAGGED or NOT SHIPPED feature as available. No `docs/internal/*` source. No agro-console change.

## 2. Audience and decision path

**Audience:** "Developers who use two or more harnesses and outgrow the vendor clouds" (`AC docs/principles.md:L154`), from solo developers to teams, agencies and orgs (`copy.ts:L397`). They run Claude Code, Codex, Pi or another harness (`src/sections/HeroSection.tsx:L88-89`).

The operator has no visitor data. The order and the objections are **inferences from source**.

| # | Question | Objection | Message (audience terms) | Proof |
| --- | --- | --- | --- | --- |
| Q1 | Does it run my agents? | "I use more than one." | Keep every harness. Switch any time. | `AC docs/principles.md:L16-28`; `src/sections/AgentPickerSection.tsx:L197-204` |
| Q2 | Why not a plain VPS? | "A $24 Droplet does this." | One brain plans; hands run each task on their own machine. | §5 |
| Q3 | Will an idle box drain my money? | Cost risk | Pay while your agents work, not while they wait. | §4 |
| Q4 | Can I try it first? | "I will not pay to find out." | Prove it on your own work: 12 one-time free hours, no card. | §6 |
| Q5 | What does my team cost? | "Seats add up." | No per-seat fee: invite your whole team free, one shared wallet. | §6 |
| Q6 | Am I locked in? | Lock-in | Your repos and workspace move to self-hosted AGRO. | `AC docs/principles.md:L53-70` |
| Q7 | Can I trust an early product? | Trust | Published rates, prepaid credit, documented limits. Mifune runs its own work on it. | `AC docs/principles.md:L37`, `L144-145` |
| Q8 | Is it the cheapest? | Price | No: where it wins, where to look elsewhere. | §6 |

## 3. Operator decisions already made

| ID | Decision (made) |
| --- | --- |
| O1 | The 12 one-time free hours are "try before you buy": Mifune cannot yet win on price alone. Frame: one-time, no card, reviewed closed beta. |
| O2 | Carry "No per-seat fee: invite your whole team free, one shared wallet" with a team example from public math only. |
| O3 | Competitor seat figures come from `v1.json` only. No `docs/internal/*`. |
| O4 | In agro-console code, "seat" is a closed-beta access seat (`AC packages/db/src/repositories/beta-onboarding.repository.ts:L4-20`). Copy uses "seat" only in "no per-seat fee". |

## 4. Story A: budget control

**One line:** "Pay while your agents work, not while they wait: idle nodes pause on their own."

| ID | Claim | Proof | Status |
| --- | --- | --- | --- |
| A1 | Compute bills per second, 60 s minimum; running storage per started clock hour | `AC README.md:L9-14`; `AC packages/pricing/src/rates.v1.json:L5` | SHIPPED |
| A2 | Auto-pause is on by default. Idle: no SSH session, no agent process, CPU below 10%. Default 30 min; free 2–60 min; paid 5–1,440 min or off | `AC config.yaml:L89-124`; `AC docs/architecture.md:L2036-2058`, `L2108-2113` | SHIPPED 1.26.0 (`AC CHANGELOG.md:L61`, `L83`) |
| A3 | No auto-pause for a disposable hand. The sweep skips a node when the org holds 3 paused nodes (a free user: 1) | `AC docs/architecture.md:L2068-2078`; `AC config.yaml:L81`, `L86` | SHIPPED |
| A4 | A pause keeps the disk; processes and RAM stop | `AC docs/principles.md:L46-50`; `public/llm.txt:L32` | SHIPPED |
| A5 | Wake on request: opt-in per node, default off. A signed-in `operator` selects "Wake and connect", or SSH wakes with an API token. Unauthenticated traffic never wakes a node | `AC docs/architecture.md:L2508-2546`; `AC CHANGELOG.md:L82` | SHIPPED 1.26.0 |
| A6 | Pause at node age (default off); delete after pause (paid default off) | `AC config.yaml:L100-124`; `docs/nodes.md:L297-308` | SHIPPED |
| A7 | 3 free paused days per paid node each UTC month, then $0.14/GB-month ($3.50 for 25 GB) | `AC rates.v1.json:L68-73`; `AC docs/cost.md:L1171-1181` | SHIPPED |
| A8 | Ceiling: a persistent hourly `n8` node only. Running charges stop at $56 per UTC month, and the node keeps running | `AC rates.v1.json:L27-35`; `AC packages/shared/src/models/monthly-cap.ts:L12-14` | SHIPPED (narrow) |
| A9 | Prepaid wallet. Below 24 h of spend: email and banner. Below zero: 24 h grace, then paid nodes pause | `AC docs/cost.md:L572-595` | SHIPPED |
| A10 | Optional auto top-up monthly limit, $1–$10,000, with email and Slack at the limit | `AC docs/cost.md:L545-570` | SHIPPED |
| A11 | The monthly budget field shows month-to-date and projected spend. The field is display only: no pause, no message | `AC apps/web/components/billing-budget-field.tsx:L15-16`, `L29-34`; `AC packages/shared/src/models/billing-budget.ts:L3-5` | SHIPPED (display only) |
| A12 | Budget alerts; a ceiling on other sizes; a budget that stops spend | A11 | NOT SHIPPED |

**Worked example.** Inputs: `AC rates.v1.json:L17-25`, `L68-73`. Method: `AC packages/pricing/src/estimate.ts:L69-79`. One 4 GB brain, 730-hour month:

| Schedule | Running | Paused disk | Total |
| --- | --- | --- | --- |
| Always on | 730 h × $0.0482 | $0 | **$35.19** (`ctest:L47`) |
| Auto-pause, 120 running hours (the site preset, `src/config/cloud-pricing.ts:L148`) | $4.94 compute + $0.84 storage = $5.78 | (610 h − 72 free h) × 25 GB × $0.14 ÷ 730 h = $2.58 | **$8.36** |

Auto-pause saves $26.83 (76%). The 120 h include the idle tails. Today the estimator omits paused disk (`src/config/cloud-pricing.ts:L200`) and shows $5.78 (D3).

**Never say:** "budget alerts", "spend cap" without "8 GB", "free while paused", or $0.05 (L3).

## 5. Story B: the software factory

**One line:** "One brain plans the work. Hands run each task on their own machine. You check every result from one console."

**Flow (shipped parts only):**

1. Pick a size per role: brain `n4` or larger, light hand `n2`.
2. The orchestrator agent on the brain runs `agro node create`.
3. A hand runs one task, or holds one repository and its services.
4. The operator opens each hand from the brain page, or reaches its service through a tunnel.
5. Idle hands pause (§4). One wallet pays.

| ID | Part | Proof | Status |
| --- | --- | --- | --- |
| F1 | Six sizes, `n2` to `n64`, $0.0301–$0.4683/h all-in; `n4` default | `AC README.md:L24-31`; `public/llm.txt:L36-41` | SHIPPED |
| F2 | Brain: persistent workspace with Editor and T3 in the browser; `n4` or larger | `AC CHANGELOG.md:L223` (1.22.0, `L215`); `AC docs/use-cases/brain-and-hands.md:L16-17` | SHIPPED |
| F3 | Hands: persistent, or disposable (no data volume, no pause, no fork) | `AC docs/use-cases/brain-and-hands.md:L10`, `L23-37` | SHIPPED |
| F4 | The brain creates hands. Its scoped token acts only on its owner's hands, not on brains, org or billing | `AC docs/use-cases/brain-and-hands.md:L39-48`; `AC CHANGELOG.md:L223` | SHIPPED |
| F5 | The brain page lists hands with Terminal, Fork, Pause or Resume, Destroy | `AC CHANGELOG.md:L223` | SHIPPED |
| F6 | Reach a service: `sudo agro-port open`, a Cloudflare quick tunnel, or an SSH tunnel from the brain | `AC README.md:L54-58`; `AC docs/use-cases/brain-and-hands.md:L61-69` | SHIPPED (manual) |
| F7 | Roles `viewer`, `operator`, `admin`; one wallet for members and brains | `AC docs/access-control.md:L189-209`; `docs/billing.md:L18` | SHIPPED |
| F8 | Brain and hands use case: `works`, score 20 of 21 | `AC docs/use-cases/README.md:L17`, `L76-77` | SHIPPED |
| F9 | Apps, aliases, multi-apps, public apps, app promotion, custom domains | `AC config.yaml:L7-14`, each `false`; `docs/apps.md:L7` says "Preview" | FLAGGED, default off |
| F10 | `agro node` pause verb; GPU; a second region | `AC docs/use-cases/brain-and-hands.md:L76-77`; `AC docs/use-cases/README.md:L53-56` | NOT SHIPPED |

The story holds without F9: F6 reaches results today (D11).

**Versus a single VPS:** one box, one size, all month, and you operate it (`v1.json:L157`, `L172`). Mifune sizes each role, pauses idle machines, and lets the brain create machines. **Versus a hosted coding agent:** a task API with its own agent. Mifune gives a machine that you enter, any harness, and your own model account (`AC docs/principles.md:L31-39`, `L114-125`).

## 6. Price framing

**Stance:** Mifune does not win on price today. In each compare workload, 3 or 4 of 5 alternatives cost less (`ctest:L215-226`); two cost less in each workload (`ctest:L273-279`). The site says so (`src/app/pricing/compare/page.tsx:L85-110`); keep it.

**Try before you buy (O1):** each approved user gets 12 one-time free hours on up to 2 free nodes. No card (`AC packages/shared/src/models/free-tier.ts:L6-7`; `AC docs/cost.md:L763-769`; `AC docs/access-control.md:L74-75`). The node then continues on paid usage (`docs/billing.md:L146`).

**Seats (O2):** the price is per node, not per person (`AC README.md:L9`). Billing follows the org (`AC docs/access-control.md:L140-143`; `v1.json:L79`).

**Team example** (spec arithmetic; the compare table prices one operator, `v1.json:L4`). Three teammates share one always-on 4 GB brain and 150 h of 4 GB hands.

| Input | Value | Source |
| --- | --- | --- |
| Workload | 730 h + 150 h on `n4` | `src/config/billing-scenarios.ts:L42-48`; `v1.json:L16-23` |
| Mifune machines | $42.42 (880 h × $0.0482) | `ctest:L55` |
| Mifune per member | $0 | O2 sources above |
| boat seat | $20 a month, 555 h included | `v1.json:L123-125`, `L139-141` |
| boat, 3 seats | at least $60; pooling unknown | 3 × $20; `v1.json:L145` |
| Others | no public seat price | `v1.json:L60`, `L107`, `L167`, `L201` |

**Result:** 3 members: Mifune $42.42, boat at least $60. Each added member: +$0 and +$20. For one person, boat costs $20 and Mifune $42.42 (`ctest:L55-57`).

**Look elsewhere** for the lowest cash cost: Agent 37 Cloud, or DigitalOcean with self-hosted AGRO. Also: exe.dev for many flat-fee VMs (`v1.json:L115`); boat for seats bought anyway (`v1.json:L147`). No fit: GPU, macOS, Windows, other regions, untrusted code (`AC docs/use-cases/README.md:L50-58`).

## 7. Placement map

**Visitor order:** home hero (Q1, Q4), factory band (Q2, Q3), `/pricing` hero (Q3), plans (Q4, Q5), budget controls (Q3), `/pricing/compare` wins (Q5, Q8), docs. Each message has one home surface. A repeat is one line with a link.

### 7.1 Home `/`

**Today:** H1 "A portable home for autonomous coding agents." (`HeroSection.tsx:L84`); Console card `copy.ts:L231-232`; then agents, "One repo. One workspace." (`src/sections/AgroValueSection.tsx:L33`), open source, FAQ, form (`src/app/page.tsx:L52-62`). No budget or factory message.

| Element | Edit | Words |
| --- | --- | --- |
| Console card summary (`copy.ts:L231`) | "Mifune runs dedicated VMs for your agents, and idle nodes pause. Try it on your own work first: 12 one-time free hours, no card." | 15 → 24 |
| New section after `AgroValueSection` (D1) | Below | ≤ 80 |
| Home FAQ (`src/data/faqs.ts:L56-86`) | F-1 (§8) | +40 |

```
[p eyebrow]  Mifune Console
[h2]         One brain plans. Hands do the work.
[ol]         Brain: your persistent workspace, 4 GB or larger, with an editor in the browser.
             Hands: the brain creates a 2 GB to 64 GB node for each task, then deletes it or keeps it for one repository.
             You: open each hand from the brain page. Pay while agents work; idle nodes pause.
[p]          No per-seat fee. Mifune runs its own development on this setup.
[links]      Brain and hands docs → /docs/console/nodes#create · Budget controls → /pricing#billing-mechanics-heading
```

77 words. Proof: F1–F5, A2, O2, `AC docs/principles.md:L144-145` (D12).

### 7.2 `/pricing`

**Today:** H1 "Pay for the time your node runs." (`src/app/pricing/page.tsx:L256`); limits Ceiling, Low balance, Extra disk (`copy.ts:L193-217`). No wake and no seat line.

| Element | Edit | Words |
| --- | --- | --- |
| Subline (`page.tsx:L259-260`) | Insert "Idle nodes pause, and compute stops." after sentence 1 | 15 → 21 |
| Free Beta summary, "Try the Console free. No card needed." (`copy.ts:L287`) | "Try before you buy: prove the value on your own work. No card needed." | 7 → 14 |
| PAYG bullet, "Share across members and multiple brains" (`copy.ts:L383`) | "No per-seat fee: invite your whole team free, one shared wallet" | 6 → 11 |
| PAYG footnote (D4) | "Each member joins through closed-beta review." | +6 |
| `billingLimits()` (`copy.ts:L205-217`) | Three new terms below | +54 |
| Example after the limits (D2) | "Example: a 4 GB brain that never pauses costs $35.19 a month. With auto-pause and 120 running hours, it costs $8.36: $5.78 running plus $2.58 paused disk after 3 free paused days." | +34 |
| Pricing FAQ (`faqs.ts:L114-158`) | F-2 (§8) | +50 |

- **Auto-pause:** "Idle nodes pause after 30 min by default; paid nodes set 5–1,440 min or off. An agent process keeps a node awake. Up to 3 paused nodes per org."
- **Wake on request:** "Opt in per node. A signed-in operator wakes a paused node from its terminal address."
- **Auto top-up limit:** "Set a monthly limit. At the limit, top-ups stop and admins get an email."

### 7.3 `/pricing/compare`

**Today:** "No fixed monthly fee and no per-seat fee: org members share one prepaid wallet." (`page.tsx:L71-72`). "Look elsewhere for" names the cheaper providers (`L85-110`).

| Element | Edit | Words |
| --- | --- | --- |
| Win `L71-72` | "No fixed monthly fee." and "No per-seat fee: invite your whole team free, one shared wallet." | 14 → 15 |
| New win (D5) | "Team example: three teammates on one 4 GB brain and 150 h of hands pay $42.42 on Mifune Console. boat seat fees alone cost $60." | +24 |
| New win | "Idle auto-pause: a paused node stops compute and keeps its disk." | +11 |

### 7.4 `/services`

**Today:** H1 "Hands-on Mifune engineering for your Console deployment." (`src/app/services/page.tsx:L86-90`). "Deployment planning" (`L21-23`).

| Element | Edit | Words |
| --- | --- | --- |
| "Deployment planning" text (`L22-23`) | "Plan your brain, hands, node sizes, and auto-pause settings for your workflow and budget." | 11 → 14 |

### 7.5 Docs links

**Today:** no site docs page explains brain and hands (`docs/nodes.md:L78`). Proof links: `/docs/console/nodes#lifecycle` (A2, A5), `/docs/console/billing#monthly-ceiling` (A8), `/docs/console/billing#low-balance-and-payment-attention` (A9), `/docs/console/organizations#invite-a-member-by-email` (O2), `/docs/console/free-tier` (O1), `/docs/console/nodes#create` (F2, F3). D8 adds a section.

## 8. Search and AI-engine optimization

**Terms (each page):** "auto-pause", "wake on request", "brain and hands", "no per-seat fee", "one shared wallet", "one-time free hours". Never "autopause", "idle sleep", "workers", or "seats" for members.

| Story | Target queries | Answering page |
| --- | --- | --- |
| A | "auto-pause idle VM coding agent", "coding agent cloud cost control" | `/pricing`; `/docs/console/nodes#lifecycle` |
| B | "brain and hands coding agents", "orchestrator agent create sandboxes" | `/`; `/docs/console/nodes#create` |
| Seats | "coding agent workspace no per-seat fee" | `/pricing/compare`; `/pricing` |

**Keep** each title (`src/app/page.tsx:L21`; `src/app/pricing/page.tsx:L39`; `compare/page.tsx:L27`; `services/layout.tsx:L8`) and canonical (`src/app/layout.tsx:L31-33`; `pricing/page.tsx:L48-50`; `compare/page.tsx:L35-37`; `services/layout.tsx:L10-12`).

**Descriptions:**

- Home (`copy.ts:L236-238`), D10: "Coding-agent workspaces: a brain plans, hands run the work, idle nodes auto-pause. Self-host AGRO (Apache-2.0), or use the Mifune Console: Free Beta, then Pay-As-You-Go from $10."
- `/pricing` (`copy.ts:L135`): after the first sentence, insert "Idle nodes auto-pause, and there is no per-seat fee."

**Structured data:** `cloudServiceSchema()` description (`src/lib/schema.ts:L79-80`): "A managed AGRO workspace for coding agents. A brain node plans, hand nodes run the work, and idle nodes auto-pause." FAQPage (`src/app/page.tsx:L47`; `pricing/page.tsx:L232`) adds:

- **F-1 (home)** "What is a brain and hands setup?" — "A brain is a persistent Console node where your orchestrator agent runs. The brain creates hand nodes and gives each one a task. A hand is disposable or keeps one repository. The brain token acts only on your hands."
- **F-2 (pricing)** "How do I control spend?" — "Credit is prepaid. Idle nodes auto-pause after 30 minutes by default. Admins get an email below 24 hours of balance. Auto top-up can have a monthly limit. The budget field shows projected spend and sends no alert. Only a persistent 8 GB node has a monthly ceiling."

**`llm.txt`:** insert after `scripts/generate-llm-txt.mjs:L101`, then regenerate:

```
Auto-pause is on by default: an idle node (no SSH session, no agent process, CPU below 10%) pauses after 30 minutes; paid nodes set 5 to 1,440 minutes or off; an org holds at most 3 paused nodes. Wake on request is opt-in per node. The monthly budget field sends no alert.
Brain and hands: a brain node runs the orchestrator agent and creates disposable or persistent hand nodes with a scoped token. No per-seat fee: invite your whole team free, one shared wallet.
```

## 9. Build checks

| ID | Pass when |
| --- | --- |
| S1 | `/` server HTML holds "One brain plans. Hands do the work." and "12 one-time free hours" |
| S2 | `/pricing` holds "Wake on request", "invite your whole team free", "$8.36", "Try before you buy" |
| S3 | `/pricing/compare` holds "$42.42" and "$60" in one list item |
| S4 | `/services` holds "auto-pause settings" |
| S5 | New home section ≤ 80 words; `/pricing` budget terms plus example ≤ 90 words |
| S6 | `git diff -U0 origin/master -- src public | grep '^+' | grep -i -E 'budget alert|spend alert|custom domain|public app|app url|monthly free hours|cheapest|\$0\.05'` prints nothing |
| S7 | `public/llm.txt` holds both §8 lines |
| S8 | JSON-LD on `/` and `/pricing` parses; FAQPage holds F-1 or F-2 |
| S9 | Estimator "Auto-paused" brain shows $8.36 |
| S10 | Screenshots at 1280 and 390 px show no sideways scroll |
| S11 | `npm test`, `check:pricing-drift`, `check:docs-drift`, `check:ste`, `lint` exit 0 |

**Pinned facts:** `src/config/pricing-copy.test.ts:L63-135` (limits, start paths); `src/data/faqs.test.ts`; `ctest:L32-75`, `L215-226`, `L273-279` (§6 figures); `src/config/monthly-plans-guard.test.ts`; `scripts/check-pricing-drift.mjs:L38-45`, `L54-90` (D2); `scripts/generate-llm-txt.test.mjs:L10-22`.

## 10. Open decisions

| ID | Recommendation (alternative) | Trade-off |
| --- | --- | --- |
| D1 | New home section after `AgroValueSection` (line in the hero) | Short hero; factory meets Q2 |
| D2 | Helper `autoPausedBrainExample()`; add its figures to `knownFigures` (new billing scenario) | Drift check covers the figures; a scenario changes the compare table |
| D3 | Estimator "Auto-paused" passes `pausedHours = 610` (keep `0`) | True cost; preset rises to $8.36 |
| D4 | Footnote "Each member joins through closed-beta review." (line alone) | True under L5; six words |
| D5 | Team example on `/pricing/compare` only (also `/pricing`) | `$60` is not a known figure; compare is outside `SCANNED_FILES` (`check-pricing-drift.mjs:L38-45`) |
| D6 | No cold price in new copy; agro-console settles L3 (remove $0.05 from docs now) | No new conflict; old docs keep $0.05 |
| D7 | Keep "one-time free hours" and the pinned "one-time starter hours" (one term) | No test churn; two terms |
| D8 | "Brain and hands" section in `docs/nodes.md` from `AC docs/use-cases/brain-and-hands.md:L5-48` (links only) | Site proof for B; one more section |
| D9 | Name the ceiling "8 GB only" (omit) | True; a weak control |
| D10 | Home description in §8 (keep) | Story terms, same length |
| D11 | No app or domain copy while F9 flags are off ("planned" line) | No promise; no "share a URL" |
| D12 | Dogfood line on home (omit) | Answers Q7; operator statement only |

## 11. Limitations

| ID | Limitation | Effect |
| --- | --- | --- |
| L1 | No visitor data | The Q-order is a hypothesis. Compare `checkout_start` per `comparison_view` (`src/lib/analytics-events.ts:L10-14`) for 28 days before and after |
| L2 | `AC README.md:L19-20`, `AC docs/principles.md:L157` and `AC config.yaml:L75` (`monthlySeconds`) say monthly free hours. Code says one-time (`AC free-tier.ts:L6-7`; `AC docs/cost.md:L763-765`) | Copy says one-time |
| L3 | `AC docs/architecture.md:L1873` says production admits no new cold demotion; `L1887` says cold pause is on. Site docs state $0.05 (`docs/billing.md:L42`) | D6 |
| L4 | Nobody observed live Console behavior for this spec | The build PR confirms A2 and A5 before launch |
| L5 | Each user, invited members included, needs closed-beta approval; cap 50 (`AC docs/access-control.md:L74-75`) | D4 |
| L6 | No external customer proof (`AC docs/principles.md:L143-144`) | Q7 rests on open source, prepaid terms, dogfooding |
| L7 | The org cap of 3 paused nodes limits auto-pause (A3) | Copy never says "every idle node"; limits name the cap |
