# Manual review: story pages (US-005, #152)

Verified head: `53650686b3f58f7d1a5f99cc9b5c53eb950f15d6` (`5365068`). The site code last changed in `36ac0e5`; the commits after it change only task files. Production render on the hand `agro-sbx-dev-001.exe.xyz`, captured 2026-12-12. Earlier runs are in "Re-verification history".

Site changes since `a9f4c04` (the last full hand run):

- `a4d5a82` (LAUNCH-COPY).
- `d79b6bd` and `1cf31f5` (CONVERT-R1): `ConsoleStartButton`; the home factory section CTA; `CTASection` free hours first; the VPS and hosted-agent sentence on home; the budget terms with "Spend alerts"; the plan renamed "Free tier" with the CTA "Start free"; `START_PATH_NOTE`; `PAYMENT_METHOD_SENTENCE`; the D4 footnote; FAQs; `llm.txt`; docs free-tier, getting-started, connect, snapshots, index.
- `36ac0e5` (FRICTION): `START_PATH_NOTE` describes the review; `buyCreditLink()` as a secondary button on the PAYG card, at the estimator result and at the compare table end; `/pricing/compare` ends with "Start free"; the contact-form submit is an outline button when the free-hours box shows.

## Setup

0. Leftovers of this task on the hand, before this run: none. `git worktree list` showed only the main checkout; no `verify/152` branch, no `verify152-*` tmux session, no `/tmp/story-152.bundle`, no `/tmp/verify152-*` file, no listener on 3010, no `story152` browser session, and no brain bundle in the scratchpad. Nothing was removed.
1. On the brain, bundle the branch: `git bundle create story-152.bundle 47e0f03..feat/152-story-pages`, then `scp` it to the hand `/tmp/story-152.bundle`.
2. On the hand, in `~/projects/mifunedev/website`: `git fetch /tmp/story-152.bundle feat/152-story-pages:verify/152` and `git worktree add .worktrees/verify-152 verify/152`.
   Expected: `git -C .worktrees/verify-152 rev-parse HEAD` prints "53650686b3f58f7d1a5f99cc9b5c53eb950f15d6" (brain HEAD). Observed: equal.
3. Copy `node_modules` from the brain checkout with `tar | ssh | tar` (no `npm install`).
4. Hand env: `PATH=$HOME/.local/share/fnm/node-versions/v22.23.5/installation/bin:$PATH`; `node -v` prints "v22.23.5".
5. Port check before the boot: `ss -ltn` listed 3005, 8766 and 8788 (owned by others). Port 3010 was free.
6. Build in tmux `verify152-build` with a memory guard in tmux `verify152-guard` (kills `next build` below 400 MB available; it never fired: no guard log).
7. Serve in tmux `verify152-serve`: `npx next start -p 3010 -H 127.0.0.1`. Expected: `curl -sf http://127.0.0.1:3010/` exits 0. Observed: up.

| Item | Value |
| --- | --- |
| Head verified | `53650686b3f58f7d1a5f99cc9b5c53eb950f15d6` |
| Base | `origin/master` `0b1cd3bbb46ae38d362ac14800f8aa15072ef89b` |
| Node | v22.23.5 |
| Server | `next start`, `127.0.0.1:3010` |
| Browser | agent-browser, session `story152`, on the hand |

## Build checks S1 to S11

The HTML checks ran on the hand with one Node script that fetches each page from `http://127.0.0.1:3010` and searches the server HTML (raw and with tags stripped). Every fetched page returned 200: `/`, `/pricing`, `/pricing/compare`, `/services`, `/docs/console/nodes`, `/docs/console/billing`, `/docs/console/apps`, `/docs/console/custom-domains`, `/docs/console/connect`, `/llm.txt`.

| ID | Command | Result | Observed output (trimmed) |
| --- | --- | --- | --- |
| S1 | `fetch('/')`, search HTML | PASS | `"One brain plans. Hands do the work.": true`; `"12 one-time free hours": true` |
| S2 | `fetch('/pricing')`, search HTML | PASS | `"Wake on request": true`; `"invite your whole team free": true`; `"$8.36": true`; `"Try before you buy": true` |
| S3 | `fetch('/pricing/compare')`, extract each `<li>`, keep those with both figures | PASS | 1 li: "Team example: three teammates on one 4 GB brain and 150 h of hands pay $42.42 for 880 h on Mifune Console, no per-seat fee. Three boat seats cost at least $60 and include 1,665 h. See the compare table → Member invite docs →" |
| S4 | `fetch('/services')`, search HTML | PASS | `"auto-pause settings": true` |
| S5 | word count of rendered text in the browser (see below) | **Divergence (over budget, known)** | home section 196 > 80; `/pricing` three original terms + example 96 with labels, 89 without (≤ 90); with "Spend alerts" added 126 / 117 > 90; docs section 524 (515 without the anchor labels) > 120 |
| S6 | brain: `git diff -U0 origin/master -- src public \| grep '^+' \| grep -i -E 'budget alert\|spend alert\|custom domain\|public app\|app url\|monthly free hours\|cheapest\|\$0\.05'` | **FAIL (literal)** | 13 lines print: 3 on `\$0\.05`, 5 on `custom domain` (both as at `a9f4c04`), and 5 new on `spend alert`. See "S6 detail" |
| S7 | brain: `grep -nE '^(Auto-pause is on\|Brain and hands:)' public/llm.txt`; hand: `fetch('/llm.txt')`, compare whole lines | **Divergence: both lines extended** | Line 1 no longer equals spec §8: "The monthly budget field sends no alert." is replaced by the "Spend alerts: ..." sentence (operator decision Spend alerts, PR body decision 8). Line 2 is the extended factory line, as at `a9f4c04`. Both lines keep every other clause of the template. Text below |
| S8 | extract each `<script type="application/ld+json">`, `JSON.parse` in Node | PASS (parse); F-2 text changed | `/`: 5 blocks, 5 parsed, types Organization, WebSite, Service, SoftwareSourceCode, FAQPage; F-1 question present. `/pricing`: 6 blocks, 6 parsed, + BreadcrumbList; F-2 and F-3 questions present; F-3 equals spec §8. F-1 answer "keeps your projects" (as at `a9f4c04`). F-2 answer drops "Admins get an email below 24 hours of balance." and "The budget field sends no alert." and adds the Spend alerts sentence. Answers below |
| S9 | browser on `/pricing`: preset "Brain only", then "Auto-paused (120 h/mo)"; read `[aria-label="Estimated monthly spend"]` | PASS | at all 4 viewport and theme pairs: "Compute $4.94 Running storage $0.84 Paused disk $2.58 Estimated month $8.36". Unit test pin: `src/components/pricing/fleet-estimate.test.ts` "the auto-paused brain schedule pauses 610 hours and totals $8.36" |
| S10 | browser: `document.documentElement.scrollWidth <= window.innerWidth` on each page, 1280 and 390, light and dark | PASS | 28 of 28 true (table below) |
| S11 | hand: `npm test`, `npm run lint`, `npm run check:pricing-drift`, `npm run check:docs-drift`, `npm run check:ste`, `npm run build` | PASS | all exit 0 (detail below) |

### Added checks (a) to (k)

| ID | Command | Result | Observed output (trimmed) |
| --- | --- | --- | --- |
| (a) | `fetch('/services')`, list `<a>` with "docs" in the label; fetch each target, search `id="<anchor>"`; browser click each | PASS | "Brain and hands docs →" `/docs/console/nodes#brain-and-hands`: 200, anchor yes, click lands with element found. "Node lifecycle docs →" `/docs/console/nodes#lifecycle`: 200, anchor yes, click lands with element found |
| (b) | `fetch('/pricing/compare')`, keep each `<li>` that holds "Each member joins through closed-beta review." | **Divergence (copy changed)** | 0 li. The text is now "Each member joins through a short access review." and shows once, in the seat win: "No fixed monthly fee and no per-seat fee: invite your whole team free, one shared wallet. Each member joins through a short access review." The team example li no longer has a footnote (S3 text). `/pricing` PAYG card shows the same sentence under the seat bullet |
| (c) | hand: `fetch(p)`, match `[^.>]{0,30}keeps running` for each page | PASS | `/pricing` 0, `/pricing/compare` 0, `/docs/console/billing` 0, `/llm.txt` 0, `/docs/console/nodes` 2 matches, both "The source node keeps running" (the Fork sentence; once in the HTML, once in the RSC payload) |
| (d) | browser on `/pricing`: preset "Custom"; read each `<p>` that holds "Running charges stop" | PASS | one note at all 4 viewport and theme pairs: "Running charges stop at $56 per UTC month". Screenshots `pricing-ceiling-*` |
| (e) | `fetch('/')`, search HTML and the text of `section[aria-labelledby="console-factory-heading"]` | PASS | "A lights-out software factory in the cloud.": true; "on your own subscription or API key": true; "custom domain": true; all three inside the factory section |
| (f) | `fetch('/pricing/compare')`, search HTML | PASS | "Bring your own subscription or API key": true |
| (g) | `fetch('/docs/console/nodes')`, search HTML; fetch each subsection link target, search `id="<anchor>"`; browser click each | PASS | "A typical journey", "How the factory runs", "steer the brain by voice", "operator for the supervisor": all true. Links table in Scenario A |
| (h) | `fetch('/llm.txt')`, search text | PASS | "on your own subscription or API key", "lights-out software factory", "custom domain", "operator for the supervisor": all true |
| (i) | `fetch(p)`, count "not yet available in production" | PASS | `/docs/console/apps` 0, `/docs/console/custom-domains` 0, `/docs/console/connect` 0, `/docs/console/nodes` 0 (all 200) |
| (j) | hand: `curl -s $U/docs/console/connect`, `grep -c "VS Code tile"`; strip tags, unescape `&lt;`/`&gt;`, `grep -o` | PASS | "VS Code tile": 0. Text has "ssh <node-name>" (1), "SSH · <node-name>" (1), "Host <node-name>" (1). `id="connect-over-tailscale"` 1. "Connect with SSH" is now an `h3` (`id="connect-with-ssh"`) |
| (k) | S5 word counts as measured | **Divergence (over budget, known)** | see "S5 detail" |

### Added checks (l) to (o)

**(l) Funnel.** Browser at 1280 px: every visible `a` and `button` in `<main>` with a solid, non-page background; "primary" means the class `bg-oh-solid` (green `rgb(34, 197, 94)`). The nav "Open Console" sits outside `<main>` and is excluded.

| Page | Primary buttons in `<main>` | Section | Label | href |
| --- | --- | --- | --- | --- |
| `/` | 3 | hero Console card | Start free | `https://console.mifune.dev` |
| | | factory section (`console-factory-heading`) | Start free | `https://console.mifune.dev` |
| | | last section (`#deploy`) | Start free | `https://console.mifune.dev` |
| `/pricing` | 2 | hero | Start free | `https://console.mifune.dev` |
| | | last section (`#deploy`) | Start free | `https://console.mifune.dev` |
| `/pricing/compare` | 2 | compare table (`compare-heading`), above the rows | Start free | `https://console.mifune.dev/?src=compare&scenario=brain-4gb-730h` |
| | | last section (`other-fits-heading`) | Start free | `https://console.mifune.dev` |

Result: **Divergence.** Each page has one primary action, the Console sign-up entry "Start free", but the button repeats 3, 2 and 2 times. No other primary exists. Secondary (outline) controls: "Estimate your month" (`/pricing` hero), the Free tier card "Start free" (outline, `/pricing`), "Add a payment method and buy credit from $10" (PAYG card, estimator, compare table end), and "Discuss my deployment" (`/` and `/pricing` contact form: `border border-oh-rule bg-oh-paper`, an outline).

**(m) Start path note.** `fetch(p)`, count the text in the tag-stripped HTML.

| Page | "Short review: a closed-beta application about how you plan to use the Console." | Result |
| --- | --- | --- |
| `/` | 2 (hero Console card, factory section) | PASS |
| `/pricing` | 1 (hero) | PASS |
| `/pricing/compare` | 1 (compare table, above the rows) | PASS |
| `/pricing` "Adding a payment method ends free-hour use" | 1 | PASS |

**(n) Buy-credit link.** `fetch(p)`, list each `<a>` whose text holds "Add a payment method and buy credit from $10"; browser for location.

| Page | Location | href | Sign-up href nearby | Result |
| --- | --- | --- | --- | --- |
| `/pricing` | PAYG card (`plans-heading`) | `https://console.mifune.dev` | hero and page-end "Start free": `https://console.mifune.dev` | PASS |
| `/pricing` | estimator result (`node-pricing-heading`) | `https://console.mifune.dev` | same | PASS |
| `/pricing/compare` | table end, after "How we estimate" (`compare-heading`) | `https://console.mifune.dev` | table "Start free": `https://console.mifune.dev/?src=compare&scenario=brain-4gb-730h`; page-end "Start free": `https://console.mifune.dev` | **Divergence**: equal to the page-end button, not to the table button (the table button carries the `src` and `scenario` query) |

**(o) Page ends and terms.**

| Check | Command | Result | Observed |
| --- | --- | --- | --- |
| Last section of `<main>` has a Console link | browser: last top-level `section` in `<main>` (it is `main.lastElementChild` on each page), list `a`/`button` with `href` starting `https://console.mifune.dev` | `/`, `/pricing`, `/pricing/compare` PASS; **`/services` FAIL** | `/` `#deploy`: "Start free"; `/pricing` `#deploy`: "Start free"; `/pricing/compare` `other-fits-heading`: "Start free". `/services` `#deploy` ("Discuss your AGRO deployment", contact form) holds only the "Discuss my deployment" submit; `<main>` on `/services` has no Console link at all |
| "Spend alerts" next to "Ceiling" on `/pricing` | `fetch('/pricing')`; browser | PASS | both terms in "How billing works"; DOM order Ceiling, Auto top-up limit, Spend alerts (one grid row at 1280 px). Screenshots `pricing-limits-*` |
| Forbidden strings | `fetch(p)`, count raw HTML for "sends no alert", "free beta", "Free Beta", "no review", "keeps running" | PASS | `/`, `/pricing`, `/pricing/compare`, `/services`, `/llm.txt`: 0 for each string. `/docs/console/nodes` "keeps running": only "The source node keeps running" (Fork sentence) |

### S5 detail

Counted from `innerText` in the browser at 1280 px on the production server. A word is a whitespace-separated token with a letter, a digit, or `$`. Reported as measured; not a build failure.

- Home section (`section[aria-labelledby="console-factory-heading"]`): **196** words. This includes the new VPS and hosted-agent sentences, the "Start free (opens in a new tab)" label (7) and `START_PATH_NOTE` (29); without the CTA and the note, 160. "Mifune Console One brain plans. Hands do the work. A lights-out software factory in the cloud. Unlike one VPS, Mifune sizes each role, pauses an idle brain, and gives each task a clean machine. Unlike a hosted agent, you pick the harness and keep your own key and projects. Brain: ... Hands: ... You: ... Start free Brain and hands docs Budget controls Short review: a closed-beta application about how you plan to use the Console. Then 12 free hours. When they run out, add a card and buy credit from $10."
- `/pricing` budget terms plus the example sentence (with / without the term label):
  - Auto-pause: 30 / 29.
  - Wake on request: 22 / 19.
  - Auto top-up limit: 12 / 9 (was 17 / 14; now "Set a monthly limit. At the limit, top-ups stop.").
  - Spend alerts (new): 30 / 28.
  - Example: 32.
  - The three original terms plus the example: **96 / 89**. With Spend alerts: **126 / 117**.
- Docs section (`h2#brain-and-hands` to the next `h2`, both `h3` subsections included): **524** words, **515** without the three "Copy Anchor Link" labels (unchanged since `a9f4c04`).

### S6 detail

The 13 printed lines, by file:

| File | `$0.05` | `custom domain` | `spend alert` |
| --- | --- | --- | --- |
| `public/llm.txt` | 1 (8 GB ceiling line, cold storage rate) | 1 ("Brain and hands:" line) | 1 (Auto-pause line, "Spend alerts: ...") |
| `src/config/pricing-copy.ts` | 0 | 2 (home You item; `/services` Deployment planning) | 1 (`term: "Spend alerts"`) |
| `src/config/pricing-copy.test.ts` | 1 | 2 | 1 |
| `src/data/faqs.ts` | 0 | 0 | 1 (F-2 answer) |
| `src/data/faqs.test.ts` | 1 | 0 | 1 |

The `$0.05` lines are the existing cold storage rate on `origin/master`. The `custom domain` lines come from operator decision apps-domains = C. The `spend alert` lines come from the operator decision "Spend alerts exist" (`operator-positioning.md` L20; PR body decision 8), sourced to agro-console `51b0738` `docs/cost.md` L562 and L572-577. The S6 pattern predates both decisions. The check fails as written; the advisor decides whether S6 needs exceptions.

### S7 lines (from `/llm.txt`)

```
Auto-pause is on by default: an idle node pauses after 30 minutes; paid nodes set up to 1,440 minutes or off; an org holds at most 3 paused nodes. Wake on request is opt-in per node. Spend alerts: each org admin and each verified billing account manager gets an email when the balance covers less than 24 hours of spend, and when auto top-up reaches its monthly limit.
Brain and hands: a lights-out software factory in the cloud. A brain node runs the orchestrator agent on your own subscription or API key and creates disposable or persistent hand nodes with a scoped token, so heavy work does not starve the brain. On the brain, a supervisor agent gives each task its own advisor tab, checks progress with bounded monitors, and directs a compaction at a clean seam when the context of an advisor fills, and one brain can act as the operator for the supervisor of another brain. A persistent hand holds many projects at ~/projects/<owner>/<repo>, and you can pause, resume, or fork it. A typical journey: build an MVP on a hand as your dev environment and serve it as an app, fork it into a prod hand, set up your own CI/CD, promote the app to the prod hand and publish it on your own custom domain, and move parts to managed services after light traction. Control hands from the brain or a laptop, and share them across your org. No per-seat fee: invite your whole team free, one shared wallet.
```

### S8 FAQ answers (from JSON-LD)

- `/` "What is a brain and hands setup?": "A brain is a persistent Console node that runs your orchestrator agent. It creates hand nodes for tasks; a hand is disposable or keeps your projects. Its token acts only on your hands."
- `/pricing` "How do I control spend?": "Credit is prepaid. Idle nodes auto-pause after 30 minutes by default. Auto top-up takes a monthly limit. Spend alerts email each org admin and verified billing account manager when the balance covers less than 24 hours of spend, and when auto top-up reaches its monthly limit. Only a persistent 8 GB node has a monthly ceiling."
- `/pricing` "Can my team try it first?": "One member tries the free hours in a personal space. Then your org pays per node, with no per-seat fee."

### S10 detail

| Page | 1280 light | 1280 dark | 390 light | 390 dark |
| --- | --- | --- | --- | --- |
| `/` | 1280 ≤ 1280 | 1280 ≤ 1280 | 390 ≤ 390 | 390 ≤ 390 |
| `/pricing` | 1280 ≤ 1280 | 1280 ≤ 1280 | 390 ≤ 390 | 390 ≤ 390 |
| `/pricing/compare` | 1280 ≤ 1280 | 1280 ≤ 1280 | 390 ≤ 390 | 390 ≤ 390 |
| `/services` | 1280 ≤ 1280 | 1280 ≤ 1280 | 390 ≤ 390 | 390 ≤ 390 |
| `/docs/console/nodes` | 1280 ≤ 1280 | 1280 ≤ 1280 | 390 ≤ 390 | 390 ≤ 390 |
| `/docs/console/connect` | 1280 ≤ 1280 | 1280 ≤ 1280 | 390 ≤ 390 | 390 ≤ 390 |
| `/docs/console/apps` | 1280 ≤ 1280 | 1280 ≤ 1280 | 390 ≤ 390 | 390 ≤ 390 |

The theme came from `localStorage["theme-choice"]` and a reload. The `dark` class on `<html>` matched the requested theme in all 28 loads.

### S11 detail

| Command | Exit | Output (trimmed) |
| --- | --- | --- |
| `npm test` | 0 | "# pass 194 # fail 0 # cancelled 0 # skipped 0" |
| `npm run lint` | 0 | `eslint .` with no findings |
| `npm run check:pricing-drift` | 0 | "[pricing-drift] PASS — 16 file(s) match cloud-pricing.ts and the @mifunedev/pricing estimate() of src/config/billing-scenarios.ts, and the src/data/competitors.v1.json Mifune cells match it (CAP_PUBLISHED=true)" |
| `npm run check:docs-drift` | 0 | "[docs-drift] PASS — 147 file(s) under content/docs/, posts/, src/ (skipping content/docs/agro/), no retired references" |
| `npm run check:ste` | 0 | "ste-check: no findings in 33 file(s)." |
| `NODE_OPTIONS=--max-old-space-size=1536 npm run build` | 0 | "✓ Compiled successfully in 72s", "✓ Generating static pages using 1 worker (88/88)", routes `○ /pricing`, `○ /pricing/compare`, `○ /services`, then "EXIT 0" |

`check:pricing-drift` printed a `MODULE_TYPELESS_PACKAGE_JSON` warning; it did not fail. The esbuild and unrs-resolver install scripts caused no failure.

## Scenarios

**A. New links resolve**

Each link was clicked once in the browser at 1280 px at `5365068`. Each target was also fetched from the server.

| From | Link | Browser after click | HTTP | Anchor id in target HTML |
| --- | --- | --- | --- | --- |
| `/` | Brain and hands docs `/docs/console/nodes#brain-and-hands` | element found, h1 "Nodes" | 200 | yes |
| `/` | Budget controls `/pricing#billing-mechanics-heading` | element found | 200 | yes |
| `/pricing` | Free tier docs `/docs/console/free-tier` | h1 "Free tier" | 200 | no anchor in link |
| `/pricing` | Member invite docs `/docs/console/organizations#invite-a-member-by-email` | element found | 200 | yes |
| `/pricing` | Node lifecycle docs `/docs/console/nodes#lifecycle` | element found | 200 | yes |
| `/pricing` | Auto top-up docs `/docs/console/billing#set-auto-top-up` | element found | 200 | yes |
| `/pricing/compare` | See the compare table `#compare-heading` | element found | 200 | yes |
| `/pricing/compare` | Member invite docs `/docs/console/organizations#invite-a-member-by-email` | element found | 200 | yes |
| `/pricing/compare` | Node lifecycle docs `/docs/console/nodes#lifecycle` | element found | 200 | yes |
| `/services` | Brain and hands docs `/docs/console/nodes#brain-and-hands` | element found | 200 | yes |
| `/services` | Node lifecycle docs `/docs/console/nodes#lifecycle` | element found | 200 | yes |
| `/docs/console/nodes` (BYO sentence) | harness you choose `/docs/agro/harnesses/overview` | h1 "Harnesses Overview" | 200 | no anchor in link |
| `/docs/console/nodes` (journey) | app `/docs/console/apps` | h1 "Apps" | 200 | no anchor in link |
| `/docs/console/nodes` (journey) | promote `#promote-a-fork` | element found | 200 | yes |
| `/docs/console/nodes` (journey) | Publish `/docs/console/apps#publish-the-app` | element found, h1 "Apps" | 200 | yes |
| `/docs/console/nodes` (journey) | custom domain `/docs/console/custom-domains` | h1 "Custom domains" | 200 | no anchor in link |
| `/docs/console/nodes` (How the factory runs) | Herdr `/docs/agro/integrations/herdr` | h1 "Herdr" | 200 | no anchor in link |

The Console links ("Start free", "Add a payment method and buy credit from $10") open `https://console.mifune.dev` in a new tab; they were checked by href only (no click to production).

**B. Estimator Auto-paused brain (S9) and buy-credit link (n)**

1. Open `/pricing`, select the preset "Brain only", then "Auto-paused (120 h/mo)". Expected: "Estimated month $8.36". Observed: "$8.36".
2. Look under the result. Expected: an outline button "Add a payment method and buy credit from $10". Observed: as expected.

<details><summary>Screenshots</summary>

![pricing estimator](screenshots/pricing-estimator-1280-light.png)
![pricing estimator buy](screenshots/pricing-estimator-buy-1280-light.png)

</details>

Callouts: `pricing-estimator`: 1 is Auto-paused preset. 2 is Total. `pricing-estimator-buy`: 1 is Estimate result. 2 is Buy-credit link.

**C. Estimator 8 GB ceiling note (d)**

1. Open `/pricing`, select the preset "Custom". Expected: the 8 GB row note reads "Running charges stop at $56 per UTC month". Observed: as expected.

<details><summary>Screenshot</summary>

![pricing ceiling](screenshots/pricing-ceiling-1280-light.png)

</details>

Callouts: 1 is 8 GB ceiling note.

**D. Start path on `/pricing` (m), (n)**

1. Open `/pricing`. Expected: under the hero "Start free" button, the note "Short review: a closed-beta application about how you plan to use the Console. Then 12 free hours. When they run out, add a card and buy credit from $10." Observed: as expected.
2. Scroll to the PAYG card. Expected: "From $10" and the outline button "Add a payment method and buy credit from $10". Observed: as expected.
3. Scroll to "How billing works". Expected: "Spend alerts" in the same grid as "Ceiling". Observed: as expected.

<details><summary>Screenshots</summary>

![pricing hero note](screenshots/pricing-hero-note-1280-light.png)
![pricing payg buy](screenshots/pricing-payg-buy-1280-light.png)
![pricing limits](screenshots/pricing-limits-1280-light.png)

</details>

Callouts: `pricing-hero-note`: 1 is Start free. 2 is Start path note. `pricing-payg-buy`: 1 is PAYG price. 2 is Buy-credit link. `pricing-limits`: 1 is Ceiling. 2 is Spend alerts. 3 is Auto top-up limit. 4 is Auto-pause. 5 is Wake on request.

**E. Compare table end (n)**

1. Open `/pricing/compare`, scroll past the table to "How we estimate". Expected: the outline button "Add a payment method and buy credit from $10" directly under it. Observed: as expected.

<details><summary>Screenshot</summary>

![compare end](screenshots/compare-end-1280-light.png)

</details>

Callouts: 1 is Table end: How we estimate. 2 is Buy-credit link.

**F. Home factory section and CTA (e), (m)**

1. Open `/`, scroll to "One brain plans. Hands do the work.". Expected: the lead "A lights-out software factory in the cloud." with the VPS and hosted-agent sentences, the Brain item with "on your own subscription or API key.", the You item with "Publish its app on your own custom domain.". Observed: as expected.
2. Look under the three cards. Expected: "Start free", the two docs links, and the start path note. Observed: as expected.

<details><summary>Screenshots</summary>

![home factory](screenshots/home-factory-1280-light.png)
![home factory cta](screenshots/home-factory-cta-1280-light.png)

</details>

Callouts: `home-factory`: 1 is Factory lead. 2 is Brain item with BYO. 3 is You item with custom domain. `home-factory-cta`: 1 is Start free. 2 is Start path note.

**G. Docs journey, factory, connect and apps (g), (i), (j)**

1. Open `/docs/console/nodes#a-typical-journey`. Expected: 7 steps. Observed: as expected.
2. Scroll to "How the factory runs". Expected: one paragraph with "operator for the supervisor" and "steer the brain by voice". Observed: as expected.
3. Open `/docs/console/connect#connect-with-ssh`. Expected: managed SSH steps and `ssh <node-name>`; no "VS Code tile". Observed: as expected.
4. Open `/docs/console/apps`. Expected: no preview banner. Observed: as expected.

<details><summary>Screenshots</summary>

![nodes journey](screenshots/nodes-journey-1280-light.png)
![nodes factory](screenshots/nodes-factory-1280-light.png)
![connect ssh](screenshots/connect-ssh-1280-light.png)
![apps top](screenshots/apps-top-1280-light.png)

</details>

Callouts: `nodes-journey`: 1 is A typical journey. 2 is Seven steps. `nodes-factory`: 1 is How the factory runs. 2 is Supervisor, nesting, voice. `connect-ssh`: 1 is Connect with SSH. 2 is Managed SSH steps. `apps-top`: 1 is Apps heading. 2 is First paragraph, no banner.

## Screenshot index

88 annotated PNG files in `screenshots/`, each a 1280x720 or 390x844 viewport, scrolled to the changed area. All 88 were taken at `5365068` (68 re-shot over the same names, 20 new). Each file name is `<area>-<width>-<theme>.png`; each area exists at 1280 and 390, light and dark. All files are under 1.5 MB (the largest is 317 KB; the folder is about 9.1 MB).

| Area (file prefix) | Page | What it shows | Callouts |
| --- | --- | --- | --- |
| `home-hero` | `/` | Hero Console card: summary with "12 one-time free hours", "Start free", start path note | 1 is Console card summary. 2 is Start path note. |
| `home-factory` | `/` | Factory section: lead with VPS and hosted-agent sentences, three cards | 1 is Factory lead. 2 is Brain item with BYO. 3 is You item with custom domain. |
| `home-factory-cta` (new) | `/` | Factory section CTA: "Start free", docs links, start path note | 1 is Start free. 2 is Start path note. |
| `pricing-subline` | `/pricing` | Hero heading and subline "Idle nodes pause, and compute stops." | 1 is Heading. 2 is Subline. |
| `pricing-hero-note` (new) | `/pricing` | Hero "Start free" and the start path note | 1 is Start free. 2 is Start path note. |
| `pricing-freebeta` | `/pricing` | Free tier card "Try before you buy" summary and the Free tier docs link | 1 is Free tier summary. 2 is Free tier docs link. |
| `pricing-payg` | `/pricing` | PAYG seat bullet, "short access review" note, Member invite docs link | 1 is Seat bullet, review note, invite docs link. |
| `pricing-payg-buy` (new) | `/pricing` | PAYG card "From $10" and the buy-credit button | 1 is PAYG price. 2 is Buy-credit link. |
| `pricing-limits` | `/pricing` | "How billing works" terms incl. Ceiling and Spend alerts | 1 is Ceiling. 2 is Spend alerts. 3 is Auto top-up limit. 4 is Auto-pause. 5 is Wake on request. |
| `pricing-example` | `/pricing` | Auto-paused brain example sentence and the two docs links | 1 is Auto-paused brain example. 2 is Docs links. |
| `pricing-estimator` | `/pricing` | Estimator on Brain only + Auto-paused, total $8.36 | 1 is Auto-paused preset. 2 is Total. |
| `pricing-estimator-buy` (new) | `/pricing` | Estimator result row and the buy-credit button | 1 is Estimate result. 2 is Buy-credit link. |
| `pricing-ceiling` | `/pricing` | Estimator on Custom: 8 GB row note | 1 is 8 GB ceiling note. |
| `compare-wins` | `/pricing/compare` | Seat win with the review note; team example with links | 1 is Seat win and review note. 2 is Team example. |
| `compare-byo` | `/pricing/compare` | Win "Bring your own subscription or API key" | 1 is BYO win. |
| `compare-end` (new) | `/pricing/compare` | Table end: "How we estimate" and the buy-credit button | 1 is Table end: How we estimate. 2 is Buy-credit link. |
| `services` | `/services` | Deployment planning card text and the two docs links | 1 is Deployment planning text. 2 is Docs links. |
| `nodes` | `/docs/console/nodes` | Brain and hands section: heading, definition, BYO sentence | 1 is Section heading. 2 is Brain definition. 3 is BYO sentence and link. |
| `nodes-journey` | `/docs/console/nodes` | "A typical journey" and its 7 steps | 1 is A typical journey. 2 is Seven steps. |
| `nodes-factory` | `/docs/console/nodes` | "How the factory runs" heading and paragraph | 1 is How the factory runs. 2 is Supervisor, nesting, voice. |
| `connect-ssh` | `/docs/console/connect` | "Connect with SSH" heading and managed SSH steps | 1 is Connect with SSH. 2 is Managed SSH steps. |
| `apps-top` | `/docs/console/apps` | Page top: heading and first paragraph, no preview banner | 1 is Apps heading. 2 is First paragraph, no banner. |

## Visual observations

No overlap, clipping, sideways scroll, or contrast failure was seen in the changed areas. Minor items:

1. `/pricing/compare`: the start path note and the table "Start free" sit above the table rows, not at the table end; the table end shows only the buy-credit button after "How we estimate". The page end ("When another provider fits better") has the second "Start free".
2. `/services` ends with the contact form and has no Console link in `<main>` (check (o)).
3. `/` and `/pricing` at 390 px: "Brain and hands docs" and "Budget controls" stack with a 44 px tap height each, which leaves a visible gap above the start path note. This is the tap-target size, not a defect.
4. `/docs/console/connect`, 390 px: the fenced code blocks are wider than the column and scroll inside their own box (S10 true), as at `a9f4c04`.
5. Annotation artifact only: at 390 px and on dense areas, a callout badge can cover the line above the marked element (for example "Each member joins through a short access review." under badge 2 in `compare-wins-1280-*` and the "Try before you buy" line under badge 2 in `pricing-freebeta-390-*`). In `pricing-limits-390-*`, callouts 4 and 5 fall below the viewport (the grid is one column). The page itself is not affected.

## Re-verification history

- `a4b9439`: full run. S1 to S11, all 9 link clicks, all 44 screenshots.
- `169d592`: partial run after the docs steps changed to `agro hands`, the home link moved to `#brain-and-hands`, and a `pricing/page.tsx` refactor. S1 to S11, the home link click, and 14 re-shots.
- `827f5bb`: the docs section drops the `agro auth login` step, and the estimator keeps a node with 0 running hours when it has paused hours. Re-ran S11 (185 tests), S1 to S10, and re-shot `nodes-*` and `pricing-estimator-*` (8 files).
- `d1add80`: full run. S1 to S11 (189 tests), added checks (a) to (d), all 11 link clicks, all 48 screenshots. S6 fails as written.
- `a9f4c04`: full run after a stopped round-2 run (at `45441f7`) and its leftovers were removed. S1 to S11 (190 tests), added checks (a) to (j), all 17 link clicks, all 68 screenshots (20 new). S6 also printed 5 `custom domain` lines (8 in all); S7 line 2 and the F-1 answer extended beyond spec §8; S5 home 127 and docs 524 over budget (known).
- `5365068` (this run): full run, no leftovers found. S1 to S11 (194 tests), added checks (a) to (o), all 17 link clicks, all 88 screenshots (68 re-shot, 20 new: `home-factory-cta-*`, `pricing-hero-note-*`, `pricing-payg-buy-*`, `pricing-estimator-buy-*`, `compare-end-*`). New results: S6 prints 13 lines (5 new `spend alert`); S7 line 1 and F-2 changed for Spend alerts; (b) the review note now reads "a short access review" and shows once; (l) one primary action per page, repeated 3/2/2 times; (n) the compare buy-credit href lacks the table button's query; (o) `/services` ends without a Console link.

## Cleanup

Each round ran these steps. Observed output below is from the `5365068` round.

1. Close the agent-browser session `story152`. Observed: "✓ Browser closed"; `agent-browser session list` then prints "No active sessions".
2. Kill tmux sessions `verify152-serve` and `verify152-guard` (`verify152-build` had exited). Observed: `tmux ls` lists no `verify152-*` session. The sessions `pages-8990`, `pe-incubator-http`, `demo152-guard` and `demo152-serve` belong to others and were not touched.
3. `git worktree remove --force .worktrees/verify-152`; `git branch -D verify/152`. Observed: "Deleted branch verify/152 (was 5365068)"; `git worktree list` shows no `verify-152` (the main checkout on `feat/119-free-tier-closed-beta` at `00e9ce4` and a `demo-152` worktree of another session remain).
4. Delete `/tmp/story-152.bundle` and `/tmp/verify152-*` on the hand and the brain bundle. Observed: none remain.
5. Port check. Observed: 3010 not listening; 3005, 8766 and 8788 still listening.
