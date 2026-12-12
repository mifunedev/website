# Manual review: story pages (US-005, #152)

Verified head: `a9f4c042adb9547cbaab5b6c7eb1cad690367654` (`a9f4c04`). The site code last changed in `01b94ab`; `cd13e32` and `a9f4c04` change only task files. Production render on the hand `agro-sbx-dev-001.exe.xyz`, captured 2026-12-12. Earlier runs are in "Re-verification history".

Site changes since `d1add80` (the last full hand run):

- Home factory section: the lead "A lights-out software factory in the cloud."; the Brain item with "Agents work on after you close your laptop." and "Run Claude Code, Codex, Pi, or another agent on your own subscription or API key."; the You item with "Publish its app on your own custom domain."
- `/pricing/compare`: the win "Bring your own subscription or API key".
- `/services` Deployment planning: "... auto-pause settings, apps, and custom domains ...".
- `/docs/console/nodes` "Brain and hands": projects, laptop control, pause/resume/fork, the BYO sentence that links `/docs/agro/harnesses/overview`, "### A typical journey" (7 steps), "### How the factory runs" (supervisor, nesting, voice).
- The "not yet available in production" preview banners are gone from `/docs/console/apps`, `/docs/console/custom-domains`, `/docs/console/connect` and `/docs/console/nodes`.
- `/docs/console/connect`: the SSH and VS Code sections describe the managed SSH flow (`ssh <node-name>`).
- F-1 answer ("keeps your projects") and the `public/llm.txt` "Brain and hands:" line.

## Setup

0. Cleanup of the stopped earlier run, on the hand, before this run: the worktree `.worktrees/verify-152` (at `45441f7`, branch `verify/152`) and `/tmp/story-152.bundle` were left over. Removed with `git worktree remove --force .worktrees/verify-152`, `git branch -D verify/152` ("Deleted branch verify/152 (was 45441f7)") and `rm -f /tmp/story-152.bundle`. No `verify152-*` tmux session, no `/tmp/verify152-*` file, no listener on 3010 and no `story152` browser session existed. The old brain bundle in the scratchpad was deleted. Port 3005, its checkout and its untracked `.agro/tasks` files were not touched.
1. On the brain, bundle the branch: `git bundle create story-152.bundle 47e0f03..feat/152-story-pages`, then `scp` it to the hand `/tmp/story-152.bundle`.
2. On the hand, in `~/projects/mifunedev/website`: `git fetch /tmp/story-152.bundle feat/152-story-pages:verify/152` and `git worktree add .worktrees/verify-152 verify/152`.
   Expected: `git -C .worktrees/verify-152 rev-parse HEAD` prints "a9f4c042adb9547cbaab5b6c7eb1cad690367654" (brain HEAD). Observed: equal.
3. Copy `node_modules` from the brain checkout with `tar | ssh | tar` (no `npm install`).
4. Hand env: `PATH=$HOME/.local/share/fnm/node-versions/v22.23.5/installation/bin:$PATH`; `node -v` prints "v22.23.5".
5. Port check before the boot: `ss -ltn | grep -E ':(3010|3005|8766)\b'` listed only 3005 and 8766 (owned by others). Port 3010 was free.
6. Build in tmux `verify152-build` with a memory guard in tmux `verify152-guard` (kills `next build` below 400 MB available; it never fired: no guard log).
7. Serve in tmux `verify152-serve`: `npx next start -p 3010 -H 127.0.0.1`. Expected: `curl -sf http://127.0.0.1:3010/` exits 0. Observed: up.

| Item | Value |
| --- | --- |
| Head verified | `a9f4c042adb9547cbaab5b6c7eb1cad690367654` |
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
| S3 | `fetch('/pricing/compare')`, extract each `<li>`, keep those with both figures | PASS | 1 li: "Team example: three teammates on one 4 GB brain and 150 h of hands pay $42.42 for 880 h on Mifune Console, no per-seat fee. Three boat seats cost at least $60 and include 1,665 h. Each member joins through closed-beta review. See the compare table → Member invite docs →" |
| S4 | `fetch('/services')`, search HTML | PASS | `"auto-pause settings": true` |
| S5 | word count of rendered text in the browser (see below) | **Divergence (over budget, known)** | home section 127 > 80; pricing terms + example 101 (94 without the three term labels) > 90 (unchanged); docs Brain and hands section with both subsections 524 (515 without the three "Copy Anchor Link" labels) > 120 |
| S6 | brain: `git diff -U0 origin/master -- src public \| grep '^+' \| grep -i -E 'budget alert\|spend alert\|custom domain\|public app\|app url\|monthly free hours\|cheapest\|\$0\.05'` | **FAIL (literal)** | 8 lines print: 3 on `\$0\.05` (unchanged from `d1add80`) and 5 on `custom domain`. See "S6 detail" |
| S7 | brain: `grep -nE '^(Auto-pause is on\|Brain and hands:)' public/llm.txt`; hand: `fetch('/llm.txt')`, compare whole lines | **PASS (line 1); line 2 extended** | L34 "Auto-pause is on ..." equals spec §8 over HTTP. L35 "Brain and hands: ..." no longer equals the spec §8 template: it is the extended factory line (text below). It keeps every clause of the template ("a brain node runs the orchestrator agent", "creates disposable or persistent hand nodes with a scoped token", "No per-seat fee: invite your whole team free, one shared wallet.") |
| S8 | extract each `<script type="application/ld+json">`, `JSON.parse` in Node | PASS; F-1 text changed | `/`: 5 blocks, 5 parsed, types Organization, WebSite, Service, SoftwareSourceCode, FAQPage; F-1 question present. `/pricing`: 6 blocks, 6 parsed, + BreadcrumbList; F-2 and F-3 equal spec §8. The F-1 answer now says "a hand is disposable or keeps your projects" where spec §8 says "keeps one repository" |
| S9 | browser on `/pricing`: preset "Brain only", then "Auto-paused (120 h/mo)"; read `[aria-label="Estimated monthly spend"]` | PASS | at all 4 viewport and theme pairs: "Compute $4.94 Running storage $0.84 Paused disk $2.58 Estimated month $8.36". Unit test pin: `src/components/pricing/fleet-estimate.test.ts` "the auto-paused brain schedule pauses 610 hours and totals $8.36" |
| S10 | browser: `document.documentElement.scrollWidth <= window.innerWidth` on each page, 1280 and 390, light and dark | PASS | 28 of 28 true (table below) |
| S11 | hand: `npm test`, `npm run lint`, `npm run check:pricing-drift`, `npm run check:docs-drift`, `npm run check:ste`, `npm run build` | PASS | all exit 0 (detail below) |

### Added checks (a) to (j)

| ID | Command | Result | Observed output (trimmed) |
| --- | --- | --- | --- |
| (a) | `fetch('/services')`, list `<a>` with "docs" in the label; fetch each target, search `id="<anchor>"`; browser click each | PASS | "Brain and hands docs →" `/docs/console/nodes#brain-and-hands`: 200, anchor yes, click lands with element found. "Node lifecycle docs →" `/docs/console/nodes#lifecycle`: 200, anchor yes, click lands with element found |
| (b) | `fetch('/pricing/compare')`, keep each `<li>` that holds "Each member joins through closed-beta review." | PASS | 2 li: "No per-seat fee: invite your whole team free, one shared wallet. Each member joins through closed-beta review." and the "Team example: ... Each member joins through closed-beta review. See the compare table → Member invite docs →" li |
| (c) | hand: `curl -s http://127.0.0.1:3010$p \| grep -o "[^.>]\{0,30\}keeps running"` for each page | PASS | `/pricing` 0, `/pricing/compare` 0, `/docs/console/billing` 0, `/llm.txt` 0, `/docs/console/nodes` 2 matches, both "The source node keeps running" (the Fork sentence; once in the HTML, once in the RSC payload). The journey step 3 says "leaves the dev hand running" |
| (d) | browser on `/pricing`: preset "Custom"; read each `<p>` that holds "Running charges stop" | PASS | one note under the 8 GB row at all 4 viewport and theme pairs: "Running charges stop at $56 per UTC month". Screenshots `pricing-ceiling-*` |
| (e) | `fetch('/')`, search HTML and the text of `section[aria-labelledby="console-factory-heading"]` | PASS | "A lights-out software factory in the cloud.": true; "on your own subscription or API key": true; "custom domain": true; all three inside the factory section |
| (f) | `fetch('/pricing/compare')`, search HTML | PASS | "Bring your own subscription or API key": true; rendered as "Bring your own subscription or API key: no token markup, no model lock-in." |
| (g) | `fetch('/docs/console/nodes')`, search HTML; list every `<a>` between `id="brain-and-hands"` and the next `<h2`, fetch each target, search `id="<anchor>"`; browser click each | PASS | "A typical journey", "How the factory runs", "steer the brain by voice", "operator for the supervisor": all true. Subsection ids `a-typical-journey`, `how-the-factory-runs`. Links table in Scenario A |
| (h) | `fetch('/llm.txt')`, search text | PASS | "on your own subscription or API key", "lights-out software factory", "custom domain", "operator for the supervisor": all true |
| (i) | hand: `curl -s $U$p \| grep -c "not yet available in production"` | PASS | `/docs/console/apps` 200, 0; `/docs/console/custom-domains` 200, 0; `/docs/console/connect` 200, 0; `/docs/console/nodes` 200, 0 |
| (j) | hand: `curl -s $U/docs/console/connect`, `grep -c "VS Code tile"`; strip tags, unescape `&lt;`/`&gt;`, `grep -o` | PASS | "VS Code tile": 0. Text has "ssh <node-name>" (1), "SSH · <node-name>" (1), "Host <node-name>" (1). `id="connect-over-tailscale"` 1, `href="#connect-over-tailscale"` present; also `id="connect-with-ssh"`, `id="connect-with-vs-code"` |

### S5 detail

Counted from `innerText` in the browser at 1280 px on the production server. A word is a whitespace-separated token with a letter, a digit, or `$`. The 80 and 120 budgets are known to be exceeded at this head (PR body divergence 12: BYO and custom domain copy wins over the budget). Reported as measured; not a build failure.

- Home section (`section[aria-labelledby="console-factory-heading"]`): **127** words, including the eyebrow (2) and the two link labels (6). "MIFUNE CONSOLE One brain plans. Hands do the work. A lights-out software factory in the cloud. Brain: your persistent workspace, 4 GB or larger, with an editor in the browser. Agents work on after you close your laptop. Run Claude Code, Codex, Pi, or another agent on your own subscription or API key. Hands: the brain creates a 2 GB to 64 GB node for each task, so heavy work never starves the brain. Delete a hand, or keep it for your projects. You: control hands from the brain or your laptop, and share them with your team. Pause, resume, or fork a hand. Publish its app on your own custom domain. A paused hand stops compute, and idle nodes pause. Brain and hands docs Budget controls"
- `/pricing` three budget terms plus the example sentence: **101** words with the term labels, **94** without (unchanged since `827f5bb`).
  - Auto-pause card: 30 with label, 29 without.
  - Wake on request card: 22 with label, 19 without.
  - Auto top-up limit card: 17 with label, 14 without.
  - Example (32): "Example: a 4 GB brain that never pauses costs $35.19 a month. With auto-pause and 120 running hours, it costs $8.36: $5.78 running plus $2.58 paused disk after 3 free paused days."
- Docs section (`h2#brain-and-hands` to the next `h2`, both `h3` subsections included): **524** words, **515** without the three "Copy Anchor Link" labels. Full text is in the run log; the subsections are "A typical journey" (7 steps plus 2 sentences) and "How the factory runs" (one paragraph, 11 sentences).

### S6 detail

The 8 printed lines, by file:

| File | Match | Origin |
| --- | --- | --- |
| `public/llm.txt` | `$0.05` | the existing 8 GB ceiling line ("paused storage ($0.14/GB-month warm, $0.05 cold)"), re-added because the "keeps running" clause was removed (as at `d1add80`) |
| `src/config/pricing-copy.test.ts` | `$0.05` | the same sentence as a test string (as at `d1add80`) |
| `src/data/faqs.test.ts` | `$0.05` | the term list without `"keeps running"` (as at `d1add80`) |
| `public/llm.txt` | `custom domain` | the "Brain and hands:" line: "... publish it on your own custom domain ..." |
| `src/config/pricing-copy.ts` | `custom domain` (2) | the home You item "Publish its app on your own custom domain." and the `/services` Deployment planning "apps, and custom domains" |
| `src/config/pricing-copy.test.ts` | `custom domain` (2) | the pins of the same two strings |

The `$0.05` lines are the existing cold storage rate (`git grep '\$0.05 cold' origin/master -- src public` finds it on `origin/master`). The `custom domain` lines come from operator decision apps-domains = C (`operator-positioning.md`; PR body, D10 superseded), which presents Custom Domains as shipped. The S6 pattern predates that decision. The check fails as written; the advisor decides whether S6 needs an exception for both causes.

### S7 lines (from `/llm.txt`)

```
Auto-pause is on by default: an idle node pauses after 30 minutes; paid nodes set up to 1,440 minutes or off; an org holds at most 3 paused nodes. Wake on request is opt-in per node. The monthly budget field sends no alert.
Brain and hands: a lights-out software factory in the cloud. A brain node runs the orchestrator agent on your own subscription or API key and creates disposable or persistent hand nodes with a scoped token, so heavy work does not starve the brain. On the brain, a supervisor agent gives each task its own advisor tab, checks progress with bounded monitors, and directs a compaction at a clean seam when the context of an advisor fills, and one brain can act as the operator for the supervisor of another brain. A persistent hand holds many projects at ~/projects/<owner>/<repo>, and you can pause, resume, or fork it. A typical journey: build an MVP on a hand as your dev environment and serve it as an app, fork it into a prod hand, set up your own CI/CD, promote the app to the prod hand and publish it on your own custom domain, and move parts to managed services after light traction. Control hands from the brain or a laptop, and share them across your org. No per-seat fee: invite your whole team free, one shared wallet.
```

### S8 FAQ answers (from JSON-LD)

- `/` "What is a brain and hands setup?": "A brain is a persistent Console node that runs your orchestrator agent. It creates hand nodes for tasks; a hand is disposable or keeps your projects. Its token acts only on your hands."
- `/pricing` "How do I control spend?": "Credit is prepaid. Idle nodes auto-pause after 30 minutes by default. Admins get an email below 24 hours of balance. Auto top-up takes a monthly limit. The budget field sends no alert. Only a persistent 8 GB node has a monthly ceiling."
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
| `npm test` | 0 | "# pass 190 # fail 0 # cancelled 0 # skipped 0" |
| `npm run lint` | 0 | `eslint .` with no findings |
| `npm run check:pricing-drift` | 0 | "[pricing-drift] PASS — 16 file(s) match cloud-pricing.ts and the @mifunedev/pricing estimate() of src/config/billing-scenarios.ts, and the src/data/competitors.v1.json Mifune cells match it (CAP_PUBLISHED=true)" |
| `npm run check:docs-drift` | 0 | "[docs-drift] PASS — 146 file(s) under content/docs/, posts/, src/ (skipping content/docs/agro/), no retired references" |
| `npm run check:ste` | 0 | "ste-check: no findings in 33 file(s)." |
| `NODE_OPTIONS=--max-old-space-size=1536 npm run build` | 0 | "✓ Compiled successfully in 69s", "Generating static pages using 1 worker" (88 pages), routes `○ /`, `○ /pricing`, `○ /pricing/compare`, `○ /services`, then "EXIT 0" |

`check:pricing-drift` printed a `MODULE_TYPELESS_PACKAGE_JSON` warning; it did not fail. The esbuild and unrs-resolver install scripts caused no failure.

## Scenarios

**A. New links resolve**

Each link was clicked once in the browser at 1280 px at `a9f4c04`. Each target was also fetched from the server.

| From | Link | Browser after click | HTTP | Anchor id in target HTML |
| --- | --- | --- | --- | --- |
| `/` | Brain and hands docs `/docs/console/nodes#brain-and-hands` | `/docs/console/nodes#brain-and-hands`, element found | 200 | `id="brain-and-hands"` yes |
| `/` | Budget controls `/pricing#billing-mechanics-heading` | `/pricing#billing-mechanics-heading`, element found | 200 | yes |
| `/pricing` | Free Beta docs `/docs/console/free-tier` | `/docs/console/free-tier` | 200 | no anchor in link |
| `/pricing` | Member invite docs `/docs/console/organizations#invite-a-member-by-email` | element found | 200 | yes |
| `/pricing` | Node lifecycle docs `/docs/console/nodes#lifecycle` | element found | 200 | yes |
| `/pricing` | Auto top-up docs `/docs/console/billing#set-auto-top-up` | element found | 200 | yes |
| `/pricing/compare` | See the compare table `#compare-heading` | `/pricing/compare#compare-heading`, element found | 200 | yes |
| `/pricing/compare` | Member invite docs `/docs/console/organizations#invite-a-member-by-email` | element found | 200 | yes |
| `/pricing/compare` | Node lifecycle docs `/docs/console/nodes#lifecycle` | element found | 200 | yes |
| `/services` | Brain and hands docs `/docs/console/nodes#brain-and-hands` | element found | 200 | yes |
| `/services` | Node lifecycle docs `/docs/console/nodes#lifecycle` | element found | 200 | yes |
| `/docs/console/nodes` (BYO sentence) | harness you choose `/docs/agro/harnesses/overview` | `/docs/agro/harnesses/overview`, h1 "Harnesses Overview" | 200 | no anchor in link |
| `/docs/console/nodes` (journey step 2) | app `/docs/console/apps` | `/docs/console/apps`, h1 "Apps" | 200 | no anchor in link |
| `/docs/console/nodes` (journey step 5) | promote `#promote-a-fork` | `/docs/console/nodes#promote-a-fork`, element found | 200 | `id="promote-a-fork"` yes |
| `/docs/console/nodes` (journey step 6) | Publish `/docs/console/apps#publish-the-app` | element found, h1 "Apps" | 200 | `id="publish-the-app"` yes |
| `/docs/console/nodes` (journey step 6) | custom domain `/docs/console/custom-domains` | `/docs/console/custom-domains`, h1 "Custom domains" | 200 | no anchor in link |
| `/docs/console/nodes` (How the factory runs) | Herdr `/docs/agro/integrations/herdr` | `/docs/agro/integrations/herdr`, h1 "Herdr" | 200 | no anchor in link |

**B. Estimator Auto-paused brain (S9)**

1. Open `/pricing`, select the preset "Brain only", then "Auto-paused (120 h/mo)". Expected: "Estimated month $8.36". Observed: "$8.36".

<details><summary>Screenshot</summary>

![pricing estimator](screenshots/pricing-estimator-1280-light.png)

</details>

Callouts: 1 is Auto-paused preset. 2 is Total.

**C. Estimator 8 GB ceiling note (d)**

1. Open `/pricing`, select the preset "Custom". Expected: the 8 GB row note reads "Running charges stop at $56 per UTC month" with no "keeps running". Observed: as expected.

<details><summary>Screenshot</summary>

![pricing ceiling](screenshots/pricing-ceiling-1280-light.png)

</details>

Callouts: 1 is 8 GB ceiling note.

**D. Home factory section (e)**

1. Open `/`, scroll to "One brain plans. Hands do the work.". Expected: the lead "A lights-out software factory in the cloud.", the Brain item ends "on your own subscription or API key.", the You item holds "Publish its app on your own custom domain.". Observed: as expected.

<details><summary>Screenshot</summary>

![home factory](screenshots/home-factory-1280-light.png)

</details>

Callouts: 1 is Factory lead. 2 is Brain item with BYO. 3 is You item with custom domain.

**E. Docs journey and factory (g)**

1. Open `/docs/console/nodes#a-typical-journey`. Expected: 7 steps with the links app, promote, Publish, custom domain. Observed: as expected.
2. Scroll to "How the factory runs". Expected: one paragraph with "operator for the supervisor" and "steer the brain by voice". Observed: as expected.

<details><summary>Screenshots</summary>

![nodes journey](screenshots/nodes-journey-1280-light.png)
![nodes factory](screenshots/nodes-factory-1280-light.png)

</details>

Callouts: `nodes-journey`: 1 is A typical journey. 2 is Seven steps. `nodes-factory`: 1 is How the factory runs. 2 is Supervisor, nesting, voice.

**F. Connect SSH and apps without banner (i), (j)**

1. Open `/docs/console/connect#connect-with-ssh`. Expected: steps for the **SSH** tile, the token command, the setup command, and `ssh <node-name>`; no "VS Code tile". Observed: as expected.
2. Open `/docs/console/apps`. Expected: the first paragraph follows the heading directly, with no preview banner. Observed: as expected.

<details><summary>Screenshots</summary>

![connect ssh](screenshots/connect-ssh-1280-light.png)
![apps top](screenshots/apps-top-1280-light.png)

</details>

Callouts: `connect-ssh`: 1 is Connect with SSH. 2 is Managed SSH steps. `apps-top`: 1 is Apps heading. 2 is First paragraph, no banner.

## Screenshot index

68 annotated PNG files in `screenshots/`, each a 1280x720 or 390x844 viewport, scrolled to the changed area. All 68 were taken at `a9f4c04` (48 re-shot over the same names, 20 new). Each file name is `<area>-<width>-<theme>.png`; each area exists at 1280 and 390, light and dark. All files are under 1.5 MB (the largest is 226 KB; the folder is about 6.9 MB).

| Area (file prefix) | Page | What it shows | Callouts |
| --- | --- | --- | --- |
| `home-hero` | `/` | Hero Console card: summary with "12 one-time free hours" | 1 is Console card summary. |
| `home-factory` | `/` | Section "One brain plans. Hands do the work.": lead, three cards, two links | 1 is Factory lead. 2 is Brain item with BYO. 3 is You item with custom domain. |
| `pricing-subline` | `/pricing` | Hero heading and the subline "Idle nodes pause, and compute stops." | 1 is Heading. 2 is New subline. |
| `pricing-freebeta` | `/pricing` | Free Beta card "Try before you buy" summary and the Free Beta docs link | 1 is Free Beta summary. 2 is Free Beta docs link. |
| `pricing-payg` | `/pricing` | PAYG seat bullet, member review footnote, Member invite docs link | 1 is Seat bullet, footnote, invite docs link. |
| `pricing-limits` | `/pricing` | Three limit cards | 1 is Auto-pause. 2 is Wake on request. 3 is Auto top-up limit. |
| `pricing-example` | `/pricing` | Auto-paused brain example sentence and the two docs links | 1 is Auto-paused brain example. 2 is Docs links. |
| `pricing-estimator` | `/pricing` | Estimator on Brain only + Auto-paused, total $8.36 | 1 is Auto-paused preset. 2 is Total. |
| `pricing-ceiling` | `/pricing` | Estimator on Custom: 8 GB row note "Running charges stop at $56 per UTC month" | 1 is 8 GB ceiling note. |
| `compare-wins` | `/pricing/compare` | Seat win with its footnote; team example with footnote and links | 1 is Seat win footnote. 2 is Team example footnote. |
| `compare-byo` (new) | `/pricing/compare` | Win "Bring your own subscription or API key: no token markup, no model lock-in." | 1 is BYO win. |
| `services` | `/services` | Deployment planning card text ("apps, and custom domains") and the two docs links | 1 is Deployment planning text. 2 is Docs links. |
| `nodes` | `/docs/console/nodes` | Brain and hands section: heading, definition, BYO sentence with the harness link | 1 is Section heading. 2 is Brain definition. 3 is BYO sentence and link. |
| `nodes-journey` (new) | `/docs/console/nodes` | "A typical journey" heading and its 7 steps | 1 is A typical journey. 2 is Seven steps. |
| `nodes-factory` (new) | `/docs/console/nodes` | "How the factory runs" heading and paragraph | 1 is How the factory runs. 2 is Supervisor, nesting, voice. |
| `connect-ssh` (new) | `/docs/console/connect` | "Connect with SSH" heading, intro, managed SSH steps | 1 is Connect with SSH. 2 is Managed SSH steps. |
| `apps-top` (new) | `/docs/console/apps` | Page top: heading and first paragraph, no preview banner | 1 is Apps heading. 2 is First paragraph, no banner. |

## Visual observations

No overlap, clipping, sideways scroll, or contrast failure was seen in the changed areas. Minor items:

1. `/docs/console/nodes`, 390 px, light and dark: the inline code `agro hands create --spec n4` and `agro hands exec <hand> -- <command>` wrap inside the code span (unchanged since `827f5bb`).
2. `/docs/console/connect`, 390 px: the inline code `<node-name>` in the first paragraph of "Connect with SSH" breaks inside the span ("<node-" / "name>"). The fenced code block `read -rs MIFUNE_TOKEN && export MIFUNE_TOKEN` is wider than the column; it scrolls inside its own box (no page-level sideways scroll, S10 true), and the copy button sits over the end of the visible command text.
3. `/pricing/compare`, both widths: "No fixed monthly fee." stands alone as a bold lead with no detail, directly above "No per-seat fee: ...", and "Each member joins through closed-beta review." shows twice within a few lines (unchanged since `d1add80`).
4. Home factory section at 1280 px: the Hands card is shorter in text than the Brain and You cards; the three cards keep equal height, so the Hands card has empty space at the bottom. Not a defect.
5. `/pricing/compare` at 390 px and `/services` at 390 px: the two docs links stack with a 44 px (`min-h-11`) tap height each, which leaves a visible gap. This is the tap-target size, not a defect.
6. `/pricing`, Custom estimator: the 8 GB ceiling note shows even when the 8 GB count is 0. The note describes the size, so this reads as intended.
7. Annotation artifact only: a callout badge can cover the line above the marked element (for example the "A typical journey" heading under badge 2 on `nodes-journey-1280-*`). At 390 px on docs pages, the sticky "On this page" bar covers the line just under the header, so the marked heading sits partly under the bar and badge 1 in `nodes-factory-390-*`, `connect-ssh-390-*` and `apps-top-390-*`. The page itself is not affected.

## Re-verification history

- `a4b9439`: full run. S1 to S11, all 9 link clicks, all 44 screenshots.
- `169d592`: partial run after the docs steps changed to `agro hands`, the home link moved to `#brain-and-hands`, and a `pricing/page.tsx` refactor. S1 to S11, the home link click, and 14 re-shots (`home-factory-*`, `nodes-*`, and `pricing-freebeta`, `pricing-payg`, `pricing-limits` at 1280 light and 390 dark). Only the `nodes-*` files changed; the 10 home and pricing files were byte-identical, so the refactor renders the same.
- `827f5bb`: the docs section drops the `agro auth login` step (3 steps), and the estimator keeps a node with 0 running hours when it has paused hours. Re-ran S11 (all exit 0, 185 tests), S1 to S10 (all PASS except S5 pricing part), and re-shot `nodes-*` and `pricing-estimator-*` (8 files). Brain only with 0 brain hours showed "Paused disk $3.15, Estimated month $3.15".
- `d1add80`: full run. S1 to S11 (189 tests), added checks (a) to (d), all 11 link clicks, all 48 screenshots (44 re-shot, 4 new `pricing-ceiling-*`). S6 now fails as written (see "S6 detail").
- `a9f4c04` (this run): full run after an earlier round-2 run (at `45441f7`) was stopped mid-way and its leftovers removed. S1 to S11 (190 tests), added checks (a) to (j), all 17 link clicks, all 68 screenshots (48 re-shot, 20 new: `compare-byo-*`, `nodes-journey-*`, `nodes-factory-*`, `connect-ssh-*`, `apps-top-*`). S6 now also prints 5 `custom domain` lines; S7 line 2 and the F-1 answer are extended beyond spec §8; S5 home and docs are over budget (known).

## Cleanup

Each round ran these steps. Observed output below is from the `a9f4c04` round.

1. Close the agent-browser session `story152`. Observed: "✓ Browser closed"; `agent-browser session list` then prints "No active sessions".
2. Kill tmux sessions `verify152-serve`, `verify152-guard` and `verify152-build` if it still runs (it had exited). Observed: `tmux ls` lists only `pages-8990` and `pe-incubator-http`.
3. `git worktree remove --force .worktrees/verify-152`; `git branch -D verify/152`. Observed: "Deleted branch verify/152 (was a9f4c04)"; `git worktree list` shows only the main checkout on `feat/119-free-tier-closed-beta` at `00e9ce4`.
4. Delete `/tmp/story-152.bundle` and `/tmp/verify152-*` on the hand and the brain bundle. Observed: none remain.
5. Port check. Observed: 3010 not listening; 3005 and 8766 still listening.
