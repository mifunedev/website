# Message architecture: budget control and the software factory

**Evidence.** `AC path:Lx-y` is `mifunedev/agro-console` at `51b0738`. A bare `path:Lx-y` is `mifunedev/website` at `8db8e26`. Short names: `copy.ts` = `src/config/pricing-copy.ts`; `v1.json` = `src/data/competitors.v1.json`; `ctest` = `src/data/competitors.test.ts`; `docs/` = `content/docs/console/`; `compare/page.tsx` = `src/app/pricing/compare/page.tsx`; `services/` = `src/app/services/`; `AC free-tier.ts` = `AC packages/shared/src/models/free-tier.ts`; `AC rates.v1.json` = `AC packages/pricing/src/rates.v1.json`. IDs: Q question, O operator decision, A/F claim, D open decision, L limitation, S build check.

**Live check** (`curl -s`, 2026-12-11) of the four §1 marketing pages. Titles match `8db8e26`; "brain" 0 on `/`; "Wake on request" 0 (docs: `docs/nodes.md:L303`); "no per-seat fee" only on `/pricing/compare`.

**Status.** SHIPPED: released. FLAGGED: behind a named `config.yaml` flag, default shown. NOT SHIPPED: no code path.

## 1. Goal, scope, non-goals

**Goal:** help the target audience choose Mifune Console. Two stories carry the choice while price cannot: budget control (§4) and the software factory (§5).

- **In scope:** copy, metadata, FAQ and `llm.txt` lines on `/`, `/pricing`, `/pricing/compare`, `/services`; links into `/docs/console/*`; one helper and one estimator fix.
- **Non-goals:** no rate, pack, free-tier or competitor-data change. A later PR builds §7. No FLAGGED or NOT SHIPPED feature as available. No `docs/internal/*` source. No agro-console change.

## 2. Audience and decision path

**Audience:** "Developers who use two or more harnesses and outgrow the vendor clouds" (`AC docs/principles.md:L154`), from solo developers to teams, agencies and orgs (`copy.ts:L397`).

Objections are **inferences** (L1).

| # | Question | Objection | Message (audience terms) | Proof (status) |
| --- | --- | --- | --- | --- |
| Q1 | Does it run my agents? | "I use more than one." | Keep every harness. Switch any time. | `AC docs/principles.md:L16-28`; `src/sections/AgentPickerSection.tsx:L197-204` (SHIPPED) |
| Q2 | Why not a plain VPS? | "A $24 Droplet does this." | Your agent plans the work and creates a clean machine for each task. | `AC docs/use-cases/brain-and-hands.md:L5-10`, `L41-48` (SHIPPED) |
| Q3 | Will an idle box drain my money? | Cost risk | Pay while your agents work, not while they wait. | `AC config.yaml:L89-90`; `AC README.md:L10-12` (SHIPPED) |
| Q4 | Can I try it first? | "I will not pay to find out." | Prove it on your own work: 12 one-time free hours, no card. | `AC docs/cost.md:L763-764`; `AC README.md:L17` (SHIPPED, personal space) |
| Q5 | What does my team cost? | "Seats add up." | No per-seat fee: invite your whole team free, one shared wallet. | `AC README.md:L9-10`; `compare/page.tsx:L71-72` (SHIPPED) |
| Q6 | Am I locked in? | Lock-in | Commit and push to your own remote; self-hosted AGRO runs the same work. Uncommitted changes, secrets and service data stay on the node. | `AC docs/principles.md:L53-70` (SHIPPED) |
| Q7 | Can I trust an early product? | Trust | Per-node rates, prepaid credit, documented limits. Mifune runs its own work on it. | `AC README.md:L9-14`; `AC docs/principles.md:L37`, `L144-145` (SHIPPED; dogfood operator-documented) |
| Q8 | Is it the cheapest? | Price | No. You see where it wins and where to look elsewhere. | `ctest:L215-226`; `compare/page.tsx:L85-110` (SHIPPED) |

## 3. Operator decisions already made

| ID | Decision (made) |
| --- | --- |
| O1 | Frame the free hours (A13) as "try before you buy": Mifune cannot yet win on price alone. |
| O2 | Carry the Q5 seat line with a team example from public math (`v1.json`) only. |
| O3 | In code, "seat" is a closed-beta access seat (`AC packages/db/src/repositories/beta-onboarding.repository.ts:L4-20`); copy uses it only in "no per-seat fee". |

## 4. Story A: budget control

**One line:** "Pay while your agents work, not while they wait: idle nodes pause on their own."

| ID | Claim | Proof | Status |
| --- | --- | --- | --- |
| A1 | Compute bills per second, 60 s minimum; running storage per started clock hour | `AC README.md:L9-14`; `AC packages/pricing/src/rates.v1.json:L5` | SHIPPED |
| A2 | Auto-pause is on by default. Idle: no SSH session, no agent process, CPU below 10%. Default 30 min; free 2–60 min; paid 5–1,440 min or off. An older node agent blocks idle pause until it updates (`AC CHANGELOG.md:L83`) | `AC config.yaml:L89-124`; `AC docs/architecture.md:L2036-2058`, `L2108-2113` | SHIPPED 1.26.0 (`AC CHANGELOG.md:L61`); L7 |
| A3 | No auto-pause for a disposable hand. The sweep skips a node when the org holds 3 paused nodes (a free user: 1) | `AC docs/architecture.md:L2068-2078`; `AC config.yaml:L81`, `L86` | SHIPPED |
| A4 | A pause keeps the disk; processes and RAM stop | `AC docs/principles.md:L46-50`; `public/llm.txt:L32` | SHIPPED |
| A5 | Wake on request: opt-in per node. Only a signed-in `operator` or an `operator` API token wakes a paused node (`AC docs/architecture.md:L2520`), never from cold storage (`409 NODE_WAKE_COLD`) | `AC docs/architecture.md:L2508-2546`; `AC CHANGELOG.md:L82` | SHIPPED 1.26.0 |
| A6 | Pause at node age (default off); delete after pause (paid default off) | `AC config.yaml:L100-124`; `docs/nodes.md:L297-308` | SHIPPED |
| A7 | 3 free paused days per node on pay-as-you-go each UTC month, then $0.14/GB-month ($3.50 for 25 GB) | `AC rates.v1.json:L70`, `L72`; `AC docs/cost.md:L1175-1181`; L8 | SHIPPED |
| A8 | Ceiling: a persistent hourly `n8` node only. Running charges stop at $56 per UTC month; the node keeps running | `AC rates.v1.json:L27-35`; `AC packages/shared/src/models/monthly-cap.ts:L12-14`; "keeps running": L9 | SHIPPED (narrow) |
| A9 | Prepaid wallet. Below 24 h of spend: email and banner. Below zero: 24 h grace, then paid nodes pause | `AC docs/cost.md:L572-595` | SHIPPED |
| A10 | Optional auto top-up monthly limit, $1–$10,000, with email and Slack at the limit | `AC docs/cost.md:L545-570` | SHIPPED |
| A11 | The monthly budget field shows month-to-date and projected spend; it never pauses and sends no message | `AC apps/web/components/billing-budget-field.tsx:L15-16`, `L29-34` | SHIPPED (display only) |
| A12 | Budget alerts; a ceiling on other sizes; a budget that stops spend | No alert, no stop: `AC apps/web/components/billing-budget-field.tsx:L15-16`. A ceiling needs a size cap: `AC packages/shared/src/models/monthly-cap.ts:L12-14`; only `n8` has one: `AC rates.v1.json:L14-64` | NOT SHIPPED |
| A13 | Try first: 12 one-time free hours, no card | §6 (O1) | SHIPPED |
**Worked example.** Inputs: `AC rates.v1.json:L17-25`, `L70`, `L72`. Method: `AC packages/pricing/src/estimate.ts:L69-79`. One 4 GB brain, 730-hour month:

| Schedule | Running | Paused disk | Total |
| --- | --- | --- | --- |
| Always on | 730 h × $0.0482 | $0 | **$35.19** (`ctest:L47`) |
| Auto-pause, 120 running hours (site preset, `src/config/cloud-pricing.ts:L148`) | $4.94 compute + $0.84 storage = $5.78 | (610 h − 72 free h) × 25 GB × $0.14 ÷ 730 h = $2.58 | **$8.36** |

Auto-pause saves $26.83 (76%), idle tails included. The estimator shows $5.78 (`src/config/cloud-pricing.ts:L200`; D3).

**Never say:** "budget alerts", "spend cap" without "8 GB", "free while paused", "every idle node" (A3 cap), or $0.05 (L3).

## 5. Story B: the software factory

**One line:** "One brain plans the work. Hands run each task on their own machine. You check every result from one console."

**Flow (shipped parts only):**

1. Pick a size per role: brain `n4` or larger, light hand `n2` (F1, F2).
2. The orchestrator agent on the brain runs `agro node create` (F4).
3. A hand runs one task, or holds one repository and its services (F3).
4. The operator opens each hand from the brain page, or reaches its service through a tunnel (F5, F6).
5. The brain deletes a disposable hand after its task (`AC docs/use-cases/brain-and-hands.md:L48`). An idle brain auto-pauses (§4). Keep a persistent hand on (`L70-72`; §7.5).

| ID | Part | Proof | Status |
| --- | --- | --- | --- |
| F1 | Six sizes, `n2` to `n64`, $0.0301–$0.4683/h all-in; `n4` default | `AC README.md:L24-31`; `public/llm.txt:L36-41` | SHIPPED |
| F2 | Brain: persistent workspace with Editor and T3 in the browser; `n4` or larger | `AC CHANGELOG.md:L223`; `AC docs/use-cases/brain-and-hands.md:L16-17` | SHIPPED |
| F3 | Hands: persistent, or disposable (no data volume, no pause, no fork) | `AC docs/use-cases/brain-and-hands.md:L10`, `L23-37` | SHIPPED |
| F4 | The brain creates hands. Its scoped token acts only on its owner's hands, not on brains, org or billing | `AC docs/use-cases/brain-and-hands.md:L41-46`; scope: `AC CHANGELOG.md:L223` | SHIPPED |
| F5 | The brain page lists hands with Terminal, Fork, Pause or Resume, Destroy | `AC CHANGELOG.md:L223` | SHIPPED |
| F6 | Reach a service: `sudo agro-port open`, a Cloudflare quick tunnel, or an SSH tunnel from the brain | `AC README.md:L54-58`; `AC docs/use-cases/brain-and-hands.md:L61-69` | SHIPPED (manual) |
| F7 | Roles `viewer`, `operator`, `admin`; one wallet for members and brains | `AC docs/access-control.md:L189-209`; `docs/billing.md:L18` | SHIPPED |
| F8 | Apps ("Preview", `docs/apps.md:L7`) | Flags `appAliases`, `publicApps`, `customDomains`, `appPromotion`, `multiApps`, each `false` (`AC config.yaml:L7-14`) | FLAGGED, default off |
| F9 | `agro node` pause verb; GPU; a second region | `AC docs/use-cases/brain-and-hands.md:L76-77`; `AC docs/use-cases/README.md:L53-56` | NOT SHIPPED |

The story holds without F8: F6 reaches results today (D10).

**Versus a single VPS** (`v1.json:L157`, `L172`): one box, one size, all month, run by you. Mifune sizes each role, pauses an idle brain, and creates and deletes hands. **Versus a hosted coding agent**, state only the Mifune side: a machine you enter, any harness, your own model account (`AC docs/principles.md:L31-39`, `L114-125`).

## 6. Price framing

**Stance:** Mifune does not win on price today. In each compare workload, 3 or 4 of 5 alternatives cost less (`ctest:L215-226`); two cost less in each workload (`ctest:L273-279`). The site says so (`src/app/pricing/compare/page.tsx:L85-110`); keep it.

**Try before you buy (O1), SHIPPED:** 12 one-time free hours (`AC free-tier.ts:L6`; `AC docs/cost.md:L763-769`) per approved user of a 50-seat beta (L5). Up to 2 free nodes, no card (`AC README.md:L17`), in a personal space only (`AC docs/use-cases/README.md:L57`). A team tries through one member; the org then pays per node from prepaid credit (`AC README.md:L9-10`).

**Seats (O2), SHIPPED:** the price is per node, not per person (`AC README.md:L9`); billing follows the org (`AC docs/access-control.md:L140-143`; `v1.json:L79`).

**Team example**, three teammates (spec arithmetic; `v1.json:L4` prices one operator). Workload: 730 h + 150 h on `n4` (`src/config/billing-scenarios.ts:L42-48`; `v1.json:L16-23`). Mifune: $42.42 for machines (880 h × $0.0482, `ctest:L55`), $0 per member (O2). boat: $20 per seat with 555 h (`v1.json:L123-125`, `L139-141`), pooling unknown (`v1.json:L145`). Other seat prices: "unknown" (`v1.json:L60`, `L167`, `L201`), or one person (`L107`).

**Result:** for this workload, 3 boat seats cost at least $60 and include 1,665 h (`v1.json:L147`). Mifune costs $42.42 for 880 h, no seat fee. For one person, boat costs $20 and Mifune $42.42 (`ctest:L55-57`).

**Look elsewhere** for the lowest cash cost: Agent 37 Cloud, or DigitalOcean with self-hosted AGRO. Also: exe.dev for many flat-fee VMs (`v1.json:L115`); boat for seats bought anyway (`v1.json:L147`). No fit: GPU, macOS, Windows, other regions, untrusted code (`AC docs/use-cases/README.md:L50-58`).

## 7. Placement map

**Visitor order:** agent picker (Q1, no edit), Console card (Q4), factory band (Q2, Q3), `/pricing` hero (Q3), plans (Q4, Q5), budget controls (Q3). Then `/pricing/compare` wins (Q5, Q8), `/services` planning (Q2, Q3), docs. Each message has one home; a repeat is one linked line with a reason. Seat line: `/pricing` (plan), `/pricing/compare` (seat fees). Auto-pause line: home (factory cost), `/pricing` (budget), `/pricing/compare` (idle cost).

### 7.1 Home `/`

**Today:** H1 "A portable home for autonomous coding agents." (`src/sections/HeroSection.tsx:L84`); Console card `copy.ts:L231-232`; sections in `src/app/page.tsx:L52-62`. No budget or factory message.

| Element | Edit | Words |
| --- | --- | --- |
| Console card summary (`copy.ts:L231`) | "Mifune runs dedicated VMs for your agents, and idle nodes pause. Try it on your own work first: 12 one-time free hours, no card." | 13 → 24 |
| New section after `AgroValueSection` (D1) | Below | ≤ 80 |
| Home FAQ (`src/data/faqs.ts:L56-86`) | F-1 (§8) | +35 |

```
[p eyebrow]  Mifune Console
[h2]         One brain plans. Hands do the work.
[ol]         Brain: your persistent workspace, 4 GB or larger, with an editor in the browser.
             Hands: the brain creates a 2 GB to 64 GB node for each task, then deletes it or keeps it for one repository.
             You: open each hand from the brain page. Pay while agents work: an idle brain pauses.
[links]      Brain and hands docs → /docs/console/nodes#create · Budget controls → /pricing#billing-mechanics-heading
```

69 words. Proof: F1–F5, A2. No dogfood line (D11).

### 7.2 `/pricing`

**Today:** H1 "Pay for the time your node runs." (`src/app/pricing/page.tsx:L256`); limits Ceiling, Low balance, Extra disk (`copy.ts:L193-217`); no wake or seat line.

| Element | Edit | Words |
| --- | --- | --- |
| Subline (`src/app/pricing/page.tsx:L259-260`) | Insert "Idle nodes pause, and compute stops." after sentence 1 | 15 → 21 |
| Free Beta summary, "Try the Console free. No card needed." (`copy.ts:L287`) | "Try before you buy: prove the value on your own work. No card needed." | 7 → 14 |
| PAYG bullet, "Share across members and multiple brains" (`copy.ts:L383`) | "No per-seat fee: invite your whole team free, one shared wallet" | 6 → 11 |
| PAYG footnote (D4) | "Each member joins through closed-beta review." | +6 |
| `billingLimits()` (`copy.ts:L205-217`) | Three new terms below | +54 |
| Example after the limits (D2) | "Example: a 4 GB brain that never pauses costs $35.19 a month. With auto-pause and 120 running hours, it costs $8.36: $5.78 running plus $2.58 paused disk after 3 free paused days." | +34 |
| Pricing FAQ (`src/data/faqs.ts:L114-158`) | F-2, F-3 (§8) | +75 |

- **Auto-pause:** "Idle nodes pause after 30 min by default; paid nodes set 5–1,440 min or off. An agent process keeps a node awake. Up to 3 paused nodes per org."
- **Wake on request:** "Opt in per node. A signed-in operator wakes a paused node from its terminal address, except from cold storage."
- **Auto top-up limit:** "Set a monthly limit. At the limit, top-ups stop and admins get an email."

**Proof links:** §7.5 anchors for A2, A5, A10, O1, O2.
### 7.3 `/pricing/compare`

**Today:** "No fixed monthly fee and no per-seat fee: org members share one prepaid wallet." (`compare/page.tsx:L71-72`). "Look elsewhere for" names the cheaper providers (`L85-110`).

| Element | Edit | Words |
| --- | --- | --- |
| Win `L71-72` | "No fixed monthly fee." and "No per-seat fee: invite your whole team free, one shared wallet." | 14 → 15 |
| New win (D5) | "Team example: three teammates on one 4 GB brain and 150 h of hands pay $42.42 for 880 h on Mifune Console, no per-seat fee. Three boat seats cost at least $60 and include 1,665 h." | +36 |
| Footnote (D4), seat win and team example | "Each member joins through closed-beta review." | +6 |
| New win | "Idle auto-pause: a paused node stops compute and keeps its disk." | +11 |

**Proof links:** §7.5 anchors for O2, A2; the team example links to its compare row.

### 7.4 `/services`

**Today:** H1 "Hands-on Mifune engineering for your Console deployment." (`src/app/services/page.tsx:L86-90`). "Deployment planning" (`L21-23`).

| Element | Edit | Words |
| --- | --- | --- |
| "Deployment planning" text (`L22-23`) | "Plan your brain, hands, node sizes, and auto-pause settings for your workflow and budget." Links (§7.5): F2, A2 | 11 → 14 |

### 7.5 Docs links

**Today:** `docs/nodes.md:L78` names the Brain and Hands roles; no page shows the hand lifecycle. Anchors (heading at `8db8e26`): `/docs/console/nodes#lifecycle` (A2, A5; `docs/nodes.md:L293`), `/docs/console/billing#monthly-ceiling` (A8; `docs/billing.md:L36`), `/docs/console/billing#low-balance-and-payment-attention` (A9; `L136`), `/docs/console/billing#set-auto-top-up` (A10; `L91`), `/docs/console/organizations#invite-a-member-by-email` (O2; `docs/organizations.md:L70`), `/docs/console/free-tier` (O1; `docs/free-tier.md:L5`), `/docs/console/nodes#create` (F2, F3; `docs/nodes.md:L74`), `/pricing#billing-mechanics-heading` (`src/app/pricing/page.tsx:L386`).

**D8:** a "Brain and hands" section in `docs/nodes.md` after Create; link text "Brain and hands docs". Copy, 104 words without citations (≤ 120; B = `AC docs/use-cases/brain-and-hands.md`):

```
## Brain and hands
A brain is a persistent n4 or larger node that runs your orchestrator agent [B:L8-9, L16; AC CHANGELOG.md:L223]. It creates hands: disposable for one task, or persistent for one repository [B:L5-6, L23-26].
1. On the brain, run `agro auth login` [B:L41-42].
2. Run `agro node create --spec n4`, or `--spec n2` for a light task [B:L43-44].
3. Give the hand one task over SSH and check the result [B:L47].
4. Run `agro node delete <id> --yes` [B:L48].
A disposable hand cannot pause or fork [B:L31-32]. Keep a persistent hand running: a pause stops each process [B:L70-71]. The brain token acts only on your hands [AC CHANGELOG.md:L223].
```

## 8. Search and AI-engine optimization

**Terms (each page):** "auto-pause", "wake on request", "brain and hands", "no per-seat fee", "one shared wallet", "one-time free hours". Never "autopause", "idle sleep", "workers", or "seats" for members.

| Story | Target queries | Answering page |
| --- | --- | --- |
| A | "auto-pause idle VM coding agent", "coding agent cloud cost control" | `/pricing`; `/docs/console/nodes#lifecycle` |
| B | "brain and hands coding agents", "orchestrator agent create sandboxes" | `/`; `/docs/console/nodes#create` |
| B vs VPS | "coding agent VPS alternative", "Droplet vs managed coding agent workspace" | `/pricing/compare`; `/` |
| Seats | "coding agent workspace no per-seat fee" | `/pricing/compare`; `/pricing` |
| Trial | "try coding agent cloud free no credit card" | `/pricing`; `/docs/console/free-tier` |

**Titles and canonicals: keep.** Each page keeps its focus: `/` on AGRO (`src/app/page.tsx:L21`; `src/app/layout.tsx:L31-33`), `/pricing` on price (`src/app/pricing/page.tsx:L39`, `L48-50`), `/pricing/compare` (`compare/page.tsx:L27`, `L35-37`), `/services` (`services/layout.tsx:L8`, `L10-12`).

**Descriptions:**

- Home (`copy.ts:L236-238`), D9: "Coding-agent workspaces: a brain plans, hands run the work, idle nodes auto-pause. Self-host AGRO (Apache-2.0), or use the Mifune Console: Free Beta, then Pay-As-You-Go from $10."
- `/pricing` (`copy.ts:L135`): after the first sentence, insert "Idle nodes auto-pause, and there is no per-seat fee."
- `/pricing/compare` (`compare/page.tsx:L29-30`): append "No per-seat fee."
- `/services` (`services/layout.tsx:L4-5`): keep (§7.4).

**Structured data:** `cloudServiceSchema()` description (`src/lib/schema.ts:L79-80`): "A managed AGRO workspace for coding agents: a brain plans, hands run the work, idle nodes auto-pause." FAQPage (`src/app/page.tsx:L47`; `pricing/page.tsx:L232`) adds:

- **F-1 (home)** "What is a brain and hands setup?" — "A brain is a persistent Console node that runs your orchestrator agent. It creates hand nodes for tasks; a hand is disposable or keeps one repository. Its token acts only on your hands."
- **F-2 (pricing)** "How do I control spend?" — "Credit is prepaid. Idle nodes auto-pause after 30 minutes by default. Admins get an email below 24 hours of balance. Auto top-up takes a monthly limit. The budget field sends no alert. Only a persistent 8 GB node has a monthly ceiling."
- **F-3 (pricing)** "Can my team try it first?" — "One member tries the free hours in a personal space. Then your org pays per node, with no per-seat fee."

**`llm.txt`:** insert this template after `scripts/generate-llm-txt.mjs:L101` and regenerate. Add the three named constants (none at `src/config/cloud-pricing.ts:L54-75`) from `AC config.yaml:L81`, `L90`, `L111`:

```
Auto-pause is on by default: an idle node pauses after ${AUTO_PAUSE_DEFAULT_IDLE_MINUTES} minutes; paid nodes set up to ${PAID_IDLE_MINUTES_MAX.toLocaleString("en-US")} minutes or off; an org holds at most ${PAUSED_NODE_CAP_PER_ORG} paused nodes. Wake on request is opt-in per node. The monthly budget field sends no alert.
Brain and hands: a brain node runs the orchestrator agent and creates disposable or persistent hand nodes with a scoped token. No per-seat fee: invite your whole team free, one shared wallet.
```

## 9. Build checks

| ID | Pass when |
| --- | --- |
| S1 | `/` server HTML holds "One brain plans. Hands do the work." and "12 one-time free hours" |
| S2 | `/pricing` holds "Wake on request", "invite your whole team free", "$8.36", "Try before you buy" |
| S3 | `/pricing/compare` holds "$42.42" and "$60" in one list item |
| S4 | `/services` holds "auto-pause settings" |
| S5 | New home section ≤ 80 words; `/pricing` budget terms plus example ≤ 90; D8 section ≤ 120 |
| S6 | `git diff -U0 origin/master -- src public | grep '^+' | grep -i -E 'budget alert|spend alert|custom domain|public app|app url|monthly free hours|cheapest|\$0\.05'` prints nothing |
| S7 | `public/llm.txt` holds both §8 lines |
| S8 | JSON-LD on `/` and `/pricing` parses; FAQPage holds F-1, or F-2 and F-3 |
| S9 | Estimator "Auto-paused" brain shows $8.36 |
| S10 | Screenshots at 1280 and 390 px show no sideways scroll |
| S11 | `npm test`, `check:pricing-drift`, `check:docs-drift`, `check:ste`, `lint` exit 0 |

**Pinned facts:** `src/config/pricing-copy.test.ts:L63-135`; `src/data/faqs.test.ts`; `ctest:L32-75`, `L215-279`; `src/config/monthly-plans-guard.test.ts`; `scripts/check-pricing-drift.mjs:L38-90` (D2); `scripts/generate-llm-txt.test.mjs:L10-22`.

## 10. Open decisions

| ID | Recommendation (alternative) | Trade-off |
| --- | --- | --- |
| D1 | New home section after `AgroValueSection` (one hero line) | Short hero; the factory answers Q2 |
| D2 | Helper `autoPausedBrainExample()`; its figures in `knownFigures` (a billing scenario) | Drift check covers them; a scenario changes the compare table |
| D3 | Estimator "Auto-paused" passes `pausedHours = 610` (keep `0`, which omits paused disk) | Shows the §4 total |
| D4 | Footnote "Each member joins through closed-beta review." (seat line alone) | Keeps the seat line true (L5) |
| D5 | Team example on `/pricing/compare` only (also `/pricing`) | The drift check scans `/pricing` and knows no `$60` (`scripts/check-pricing-drift.mjs:L38-45`) |
| D6 | No cold price in new copy; agro-console settles L3 (remove $0.05 from docs now) | No new conflict; old docs keep $0.05 |
| D7 | Keep "one-time free hours" and the pinned "one-time starter hours" (one term) | No test change; two terms |
| D8 | §7.5 copy (links only) | Site proof for B; one more section |
| D9 | Home description in §8 (keep today's) | Story terms, same length |
| D10 | No app or domain copy while F8 flags are off ("planned" line) | No promise of a flagged feature |
| D11 | Omit the dogfood line on home (add it) | Answers Q7; source `AC docs/principles.md:L144-145` |

## 11. Limitations

| ID | Limitation | Effect |
| --- | --- | --- |
| L1 | No visitor data | The Q-order is a hypothesis. Compare `checkout_start` per `comparison_view` (`src/lib/analytics-events.ts:L10-14`), 28 days before and after |
| L2 | `AC README.md:L19-20`, `AC docs/principles.md:L157`, `AC config.yaml:L75` say monthly free hours; code says one-time (§6) | Copy says one-time |
| L3 | `AC docs/architecture.md:L1873` says production admits no new cold demotion; `L1887` says cold pause is on. Site docs state $0.05 (`docs/billing.md:L42`) | D6 |
| L4 | No live Console behavior observed | The build PR confirms A2 and A5 before launch |
| L5 | Each user, invited members included, needs closed-beta approval; cap 50 (`AC docs/access-control.md:L74-75`) | D4 |
| L6 | No external customer proof (`AC docs/principles.md:L143-144`) | Q7 rests on open source, prepaid terms, dogfooding |
| L7 | Free idle 5–60 min, free auto-delete 14 days (`AC CHANGELOG.md:L83`) vs 2–60 and 7 (A2 sources) | A2 uses config and architecture |
| L8 | Plans give 7 free paused days (`AC docs/cost.md:L1172-1174`); the site hides plans (`src/config/monthly-plans-guard.test.ts:L31`) | A7 and copy say pay-as-you-go only |
| L9 | No agro-console source says the `n8` node keeps running at the ceiling; the site says so (`src/config/pricing-copy.test.ts:L42`; `src/components/pricing/FleetCalculator.tsx:L243`) | The build PR gets agro-console proof first |
