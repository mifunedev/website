# Manual review: story pages (US-005, #152)

Production render on the hand `agro-sbx-dev-001.exe.xyz`, captured 2026-12-11 at `a4b9439` and re-verified at `169d592` (see "Re-verification at 169d592").

## Setup

1. On the brain, bundle the branch: `git bundle create story-152.bundle 47e0f03..feat/152-story-pages`, then `scp` it to the hand `/tmp/story-152.bundle`.
2. On the hand, in `~/projects/mifunedev/website`: `git fetch /tmp/story-152.bundle feat/152-story-pages:verify/152` and `git worktree add .worktrees/verify-152 verify/152`.
   Expected: `git -C .worktrees/verify-152 rev-parse HEAD` prints "169d592aff1ad4fb30f490d8621f2c705637317f" (brain HEAD). Observed: equal.
3. Copy `node_modules` from the brain checkout with `tar | ssh | tar` (no `npm install`).
4. Hand env: `PATH=$HOME/.local/share/fnm/node-versions/v22.23.5/installation/bin:$PATH`; `node -v` prints "v22.23.5".
5. Port check before the boot: `ss -ltn | grep -E ':(3010|3005|8766)\b'` listed only 3005 and 8766 (owned by others). Port 3010 was free.
6. Build in tmux `verify152-build` with a memory guard in tmux `verify152-guard` (kills `next build` below 400 MB available; it never fired: no guard log).
7. Serve in tmux `verify152-serve`: `npx next start -p 3010 -H 127.0.0.1`. Expected: `curl -sf http://127.0.0.1:3010/` exits 0. Observed: up.

| Item | Value |
| --- | --- |
| Head verified | `169d592aff1ad4fb30f490d8621f2c705637317f` (first round: `a4b9439b5d80949d091af5cdab36a52253a6913c`) |
| Base | `origin/master` `0b1cd3bbb46ae38d362ac14800f8aa15072ef89b` |
| Node | v22.23.5 |
| Server | `next start`, `127.0.0.1:3010` |
| Browser | agent-browser 0.38.1, session `story152`, on the hand |

## Build checks S1 to S11

The HTML checks ran on the hand with one Node script that fetches each page from `http://127.0.0.1:3010` and searches the server HTML (raw and with tags stripped).

| ID | Command | Result | Observed output (trimmed) |
| --- | --- | --- | --- |
| S1 | `fetch('/')`, search HTML | PASS | `"One brain plans. Hands do the work.": true`; `"12 one-time free hours": true` |
| S2 | `fetch('/pricing')`, search HTML | PASS | `"Wake on request": true`; `"invite your whole team free": true`; `"$8.36": true`; `"Try before you buy": true` |
| S3 | `fetch('/pricing/compare')`, extract each `<li>`, keep those with both figures | PASS | 1 li: "Team example: three teammates on one 4 GB brain and 150 h of hands pay $42.42 for 880 h on Mifune Console, no per-seat fee. Three boat seats cost at least $60 and include 1,665 h. Each member joins through closed-beta review. See the compare table → Member invite docs →" |
| S4 | `fetch('/services')`, search HTML | PASS | `"auto-pause settings": true` |
| S5 | word count of rendered HTML text (see below) | **FAIL (pricing part)** | home section 68 ≤ 80; pricing terms + example 101 (94 without the three term labels) > 90; D8 section 98 (95 without the "Copy Anchor Link" button text) ≤ 120 |
| S6 | brain: `git diff -U0 origin/master -- src public \| grep '^+' \| grep -i -E 'budget alert\|spend alert\|custom domain\|public app\|app url\|monthly free hours\|cheapest\|\$0\.05'` | PASS | no output; pipeline exit 1 (grep found nothing) |
| S7 | brain: `grep -nE '^(Auto-pause is on\|Brain and hands:)' public/llm.txt`; hand: `fetch('/llm.txt')` | PASS | both lines present in the file (L34, L35) and over HTTP, text below |
| S8 | extract each `<script type="application/ld+json">`, `JSON.parse` in Node | PASS | `/`: 5 blocks, 5 parsed, types Organization, WebSite, Service, SoftwareSourceCode, FAQPage; F-1 present. `/pricing`: 6 blocks, 6 parsed, + BreadcrumbList; F-2 and F-3 present |
| S9 | browser on `/pricing`: preset "Brain only", then "Auto-paused (120 h/mo)"; read `[aria-label="Estimated monthly spend"]` | PASS | "Compute $4.94, Running storage $0.84, Paused disk $2.58, Estimated month $8.36". Unit test pin: `src/components/pricing/fleet-estimate.test.ts:31` "the auto-paused brain schedule pauses 610 hours and totals $8.36" (`assert.equal(... totalUsd, 8.36)`) |
| S10 | browser: `document.documentElement.scrollWidth <= window.innerWidth` on each page, 1280 and 390, light and dark | PASS | 20 of 20 true (table below) |
| S11 | hand: `npm test`, `npm run lint`, `npm run check:pricing-drift`, `npm run check:docs-drift`, `npm run check:ste`, `npm run build` | PASS | all exit 0 (detail below) |

### S5 detail

Counted from the rendered HTML text of the production server. A word is a whitespace-separated token with a letter, a digit, or `$`.

- Home section (`section[aria-labelledby="console-factory-heading"]`, eyebrow, heading, three cards, two link labels): **68** words. "Mifune Console One brain plans. Hands do the work. Brain: your persistent workspace, 4 GB or larger, with an editor in the browser. Hands: the brain creates a 2 GB to 64 GB node for each task, then deletes it or keeps it for one repository. You: open each hand from the brain page. Pay while agents work: an idle brain pauses. Brain and hands docs Budget controls"
- `/pricing` three new budget terms plus the example sentence: **101** words with the term labels, **94** without. Over the ≤ 90 budget either way.
  - Auto-pause (30 with label): "Idle nodes pause after 30 min by default; paid nodes set 5–1,440 min or off. An agent process keeps a node awake. Up to 3 paused nodes per org."
  - Wake on request (22): "Opt in per node. A signed-in operator wakes a paused node from its terminal address, except from cold storage."
  - Auto top-up limit (17): "Set a monthly limit. At the limit, top-ups stop and admins get an email."
  - Example (32): "Example: a 4 GB brain that never pauses costs $35.19 a month. With auto-pause and 120 running hours, it costs $8.36: $5.78 running plus $2.58 paused disk after 3 free paused days."
- D8 docs section (`h2#brain-and-hands` to the next `h2`): **98** words at `169d592` including the heading and the "Copy Anchor Link" button text, 95 without the button text (94 and 91 at `a4b9439`). "Brain and hands Copy Anchor Link A brain is a persistent n4 or larger node that runs your orchestrator agent. It creates hands: disposable for one task, or persistent for one repository. On the brain, run agro auth login . Run agro hands create --spec n4 , or --spec n2 for a light task. Give the hand one task with agro hands exec <hand> -- <command> and check the result. Run agro hands destroy <hand> --yes . A disposable hand cannot pause or fork. Keep a persistent hand running: a pause stops each process. The brain token acts only on your hands."

### S7 lines (from `/llm.txt`)

```
Auto-pause is on by default: an idle node pauses after 30 minutes; paid nodes set up to 1,440 minutes or off; an org holds at most 3 paused nodes. Wake on request is opt-in per node. The monthly budget field sends no alert.
Brain and hands: a brain node runs the orchestrator agent and creates disposable or persistent hand nodes with a scoped token. No per-seat fee: invite your whole team free, one shared wallet.
```

### S8 FAQ answers (from JSON-LD)

- `/` "What is a brain and hands setup?": "A brain is a persistent Console node that runs your orchestrator agent. It creates hand nodes for tasks; a hand is disposable or keeps one repository. Its token acts only on your hands."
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

The theme came from `localStorage["theme-choice"]` and a reload. The `dark` class on `<html>` matched the requested theme in all 20 loads.

### S11 detail

| Command | Exit | Output (trimmed) |
| --- | --- | --- |
| `npm test` | 0 | "# tests 184 # pass 184 # fail 0" (same at `169d592`) |
| `npm run lint` | 0 | `eslint .` with no findings |
| `npm run check:pricing-drift` | 0 | "[pricing-drift] PASS — 16 file(s) match cloud-pricing.ts and the @mifunedev/pricing estimate() of src/config/billing-scenarios.ts, and the src/data/competitors.v1.json Mifune cells match it (CAP_PUBLISHED=true)" |
| `npm run check:docs-drift` | 0 | "[docs-drift] PASS — 146 file(s) under content/docs/, posts/, src/ (skipping content/docs/agro/), no retired references" |
| `npm run check:ste` | 0 | "ste-check: no findings in 33 file(s)." |
| `NODE_OPTIONS=--max-old-space-size=1536 npm run build` | 0 | "✓ Compiled successfully in 76s", "✓ Generating static pages using 1 worker (88/88) in 6.8s", routes `○ /`, `○ /pricing`, `○ /pricing/compare`, `○ /services`, `/docs/[[...slug]]`, then "EXIT 0". At `169d592`: "✓ Compiled successfully in 91s", "(88/88) in 7.3s", "EXIT 0" |

The build printed webpack cache warnings for `fumadocs-mdx` and a `MODULE_TYPELESS_PACKAGE_JSON` warning; neither failed the build. The esbuild and unrs-resolver install scripts caused no failure.

## Scenarios

**A. New links resolve**

Each link was clicked once in the browser at 1280 px. Each target was also fetched with `curl`.

| From | Link | Browser after click | HTTP | Anchor id in target HTML |
| --- | --- | --- | --- | --- |
| `/` | Brain and hands docs `/docs/console/nodes#brain-and-hands` (at `169d592`; was `#create`) | `/docs/console/nodes#brain-and-hands`, element found | 200 | `id="brain-and-hands"` yes |
| `/` | Budget controls `/pricing#billing-mechanics-heading` | `/pricing#billing-mechanics-heading`, element found | 200 | yes |
| `/pricing` | Free Beta docs `/docs/console/free-tier` | `/docs/console/free-tier` | 200 | no anchor in link |
| `/pricing` | Member invite docs `/docs/console/organizations#invite-a-member-by-email` | element found | 200 | yes |
| `/pricing` | Node lifecycle docs `/docs/console/nodes#lifecycle` | element found | 200 | yes |
| `/pricing` | Auto top-up docs `/docs/console/billing#set-auto-top-up` | element found | 200 | yes |
| `/pricing/compare` | See the compare table `#compare-heading` | `/pricing/compare#compare-heading`, element found | 200 | yes |
| `/pricing/compare` | Member invite docs `/docs/console/organizations#invite-a-member-by-email` | element found | 200 | yes |
| `/pricing/compare` | Node lifecycle docs `/docs/console/nodes#lifecycle` | element found | 200 | yes |

**B. Estimator Auto-paused brain (S9)**

1. Open `/pricing`, select the preset "Brain only", then "Auto-paused (120 h/mo)". Expected: "Estimated month $8.36". Observed: "$8.36".

<details><summary>Screenshot</summary>

![pricing estimator](screenshots/pricing-estimator-1280-light.png)

</details>

Callouts: 1 is Auto-paused preset. 2 is Total 8.36.

## Screenshot index

44 annotated PNG files in `screenshots/`, each a 1280x720 or 390x844 viewport, scrolled to the changed area. Each file name is `<area>-<width>-<theme>.png`; each area exists at 1280 and 390, light and dark. All files are under 1.5 MB (the folder is 4.0 MB).

| Area (file prefix) | Page | What it shows | Callouts |
| --- | --- | --- | --- |
| `home-hero` | `/` | Hero Console card: new summary with "12 one-time free hours" | 1 is Console card summary. |
| `home-factory` | `/` | New section "One brain plans. Hands do the work.", three cards, two links | 1 is New brain and hands section. |
| `pricing-subline` | `/pricing` | Hero heading and the new subline "Idle nodes pause, and compute stops." | 1 is Heading. 2 is New subline. |
| `pricing-freebeta` | `/pricing` | Free Beta card "Try before you buy" summary and the Free Beta docs link | 1 is Free Beta summary. 2 is Free Beta docs link. |
| `pricing-payg` | `/pricing` | PAYG seat bullet, member review footnote, Member invite docs link | 1 is Seat bullet, footnote, invite docs link. |
| `pricing-limits` | `/pricing` | Three new limit cards | 1 is Auto-pause. 2 is Wake on request. 3 is Auto top-up limit. |
| `pricing-example` | `/pricing` | Auto-paused brain example sentence and the two docs links | 1 is Auto-paused brain example. 2 is Docs links. |
| `pricing-estimator` | `/pricing` | Estimator on Brain only + Auto-paused, total $8.36 | 1 is Auto-paused preset. 2 is Total 8.36. |
| `compare-wins` | `/pricing/compare` | Mifune wins list: seat win, team example with footnote and links, auto-pause win | 1 is Mifune wins list. |
| `services` | `/services` | Deployment planning card text with "auto-pause settings" | 1 is Deployment planning text. |
| `nodes` | `/docs/console/nodes` | Brain and hands section: heading, definition, steps, hand rules | 1 is Section heading. 2 is Brain definition. 3 is Hand rules. |

## Visual observations

No overlap, clipping, sideways scroll, or contrast failure was seen in the changed areas. Minor items:

1. `/docs/console/nodes`, 390 px, light and dark: the inline code `--spec n2` in step 2 breaks across two lines ("--" at the end of one line, "spec n2" on the next). At `169d592` the inline code `agro hands exec <hand> -- <command>` in step 3 also wraps inside the code span.
2. `/pricing/compare`, both widths: "No fixed monthly fee." now stands alone as a bold lead with no detail, directly above "No per-seat fee: ...". It reads as intended, but the two adjacent leads look similar.
3. `/pricing/compare`, 390 px: the "See the compare table" and "Member invite docs" links stack on two lines with a 44 px (`min-h-11`) tap height each, which leaves a visible gap between the two links. This is the tap-target size, not a defect.
4. Annotation artifact only: in some shots a callout badge covers the line above the marked element (for example the "Deployment planning" heading on `/services` at 390 px). The page itself is not affected.

## Re-verification at 169d592

Changes to site files since `a4b9439` (`git diff --stat a4b9439 169d592 -- src content public scripts`: 3 files, 22 insertions, 21 deletions):

- `content/docs/console/nodes.md`: steps 2 to 4 now use `agro hands create`, `agro hands exec <hand> -- <command>`, and `agro hands destroy <hand> --yes`.
- `src/sections/ConsoleFactorySection.tsx`: the "Brain and hands docs" link now targets `/docs/console/nodes#brain-and-hands`.
- `src/app/pricing/page.tsx`: refactor with no intended output change.

The same recipe ran again on the hand: bundle, worktree `verify-152` at `169d592aff1ad4fb30f490d8621f2c705637317f` (confirmed with `rev-parse`), `node_modules` by tar, port 3010 checked free (only 3005 and 8766 listened), build with the guard (no kill), serve on 3010.

| Check | Result at `169d592` |
| --- | --- |
| S11 | `npm test` (184 pass), `lint`, `check:pricing-drift`, `check:docs-drift`, `check:ste`, `build` all exit 0 |
| S1 to S4, S6 to S8 | Same observed output as the first round |
| S5 | Home 68, pricing 101 (still over 90), D8 98 (was 94) |
| S9 | Brain only + Auto-paused: "Estimated month $8.36" |
| S10 | 20 of 20 `scrollWidth <= innerWidth` true |
| Link | Home "Brain and hands docs" lands on `/docs/console/nodes#brain-and-hands`; the element exists; HTTP 200; `id="brain-and-hands"` in the HTML |
| Shots | Re-shot `home-factory-*` and `nodes-*` (8 files) and `pricing-freebeta`, `pricing-payg`, `pricing-limits` at 1280 light and 390 dark (6 files). The 4 `nodes-*` files changed (new step text). The 10 home and pricing files came out byte-identical to the first round, so the `pricing/page.tsx` refactor renders the same |

## Cleanup

Both rounds ran these steps. Observed output below is from the `169d592` round.

1. Close the agent-browser session `story152`. Observed: "✓ Browser closed"; `agent-browser session list` prints "No active sessions".
2. Kill tmux sessions `verify152-serve`, `verify152-guard` and `verify152-build` if it still runs. Observed: `tmux ls` lists only `pages-8990` and `pe-incubator-http`.
3. `git worktree remove --force .worktrees/verify-152`; `git branch -D verify/152`. Observed: "Deleted branch verify/152 (was 169d592)"; `git worktree list` shows only the main checkout on `feat/119-free-tier-closed-beta` at `00e9ce4`.
4. Delete `/tmp/story-152.bundle` and `/tmp/verify152-*` on the hand and the brain bundle. Observed: none remain.
5. Port check. Observed: 3010 not listening; 3005 and 8766 still listening.
