# Blog Pages `/grade` Flaw Register & Open Operator Decisions

This companion register tracks every verified UX, copy, factual, SEO/AEO, and conversion flaw across the 11 active blog posts and the shared `/blog/[slug]` template, cleanly separating autonomous fixes from operator-owned editorial decisions.

---

## Shared Template (`src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `src/lib/posts.ts`)

| ID | Severity | Location | Finding | Status |
| --- | --- | --- | --- | --- |
| T-1 | P1 | `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx` | Missing reading-time badge, copy buttons on fenced code blocks, responsive table/image wrappers, "Keep reading" related-posts section, and `44px+` touch targets. | Fixed in Stage 0 (`1b73bf6`). |
| T-2 | P2 | `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `src/lib/posts.ts` | Multi-section tutorials lacked heading anchor IDs (`scroll-mt-24`) and an in-page "On this page" jump nav; desktop `<article>` width `max-w-5xl` was wider than optimal reading measure; Next steps strip omitted `/services`. | Fixed in Post 1 Round 1 fix (`ce68280`). |
| T-3 | P0 | `src/components/ui/MermaidDiagram.tsx`, `src/components/ui/MarkdownContent.tsx` | Mermaid diagrams rendered concurrently with hardcoded dark styling, fragile regex sizing that could leave tall empty vertical containers or invisible visuals, and `String(children)` extraction in `MarkdownContent.tsx`. | Fixed in Post 2 Round 1 fix (serialized renders, `useTheme()` light/dark palettes, `DOMParser` `viewBox`/`preserveAspectRatio`/`aspect-ratio`/`max-height` sizing, `extractText`, scratch-DOM cleanup). |

---

## Post 1: `voice-control-coding-agents-tailscale-ssh`

### Verified Flaws (Autonomous Fixes)

| ID | Severity | Location | Finding | Fix Applied |
| --- | --- | --- | --- | --- |
| P1-1 | P1 | `posts/voice-control-coding-agents-tailscale-ssh.md:50` (was `:41` at `1b73bf6`) | Step 1 previously said "select the running Brain node and open **Connect → Browser terminal**", conflating the node page's **Connect** card **Terminal** tile (`content/docs/console/connect.md:7-11`) with the **Nodes** page **Connect** menu's **Browser terminal (Ghostty)** (`content/docs/console/connect.md:35`). | Updated line 50 to name both paths accurately and linked `/docs/console/connect`. |
| P1-2 | P1 | `posts/voice-control-coding-agents-tailscale-ssh.md:37,131` (was `:37,114` at `1b73bf6`) | Article body lacked contextual onboarding bridges to Mifune Console (`12 free hours`, no card, `/pricing`) and self-hosting AGRO (`curl` / `/docs/agro/intro`) at natural decision points. | Added contextual links at line 37 (`n4` Brain evaluation with 12 free hours + `/blog/run-agro-on-mifune-console` + `/docs/agro/intro`) and line 131 (self-host `curl` vs. Console 12 free hours + Pay-As-You-Go from `$10`). |
| P1-3 | P1 | `posts/voice-control-coding-agents-tailscale-ssh.md:39-44,48-72` | Missing self-contained Local vs. Mifune Console comparison table for AEO extraction; setup steps 1–4 used bold-prefixed paragraphs instead of semantic `###` headings. | Added 4-row comparison table (lines 39–44) using canonical `AGRO`, `Mifune Console`, `Brain`, `Hand`, `Herdr` names and promoted steps 1–4 to `###` subheadings (lines 48, 64, 68, 72). |
| P1-4 | P2 | `posts/voice-control-coding-agents-tailscale-ssh.md:12,33,66,115-117` | Opening paragraph 2 left RAM isolation benefit implicit; `mifunetu` was not labeled as an example project container; line 66 (was `:55`) shifted from `Grokbot` to `Grok Bot`; line 115 (was `:100`) had a mid-paragraph bare link in a dense paragraph. | Sharpened line 12, labeled `mifunetu` on line 33, normalized `Grokbot` on line 66 (keeping external doc title intact), and wove `[agent-browser]` inline across two short paragraphs (lines 115–117). |

### Open Operator-Owned Editorial Decisions (Not Changed Autonomously)

| ID | Topic | Location | Decision Needed |
| --- | --- | --- | --- |
| ED-1 | First-person voice & tooling examples | `posts/voice-control-coding-agents-tailscale-ssh.md:10,33,70,87` | Preserved the author's first-person voice, `Grokbot` / `Antigravity` harness examples, `mifunetu` project name, and `mifune` Linux account example. Operator to decide if any personal-setup names should ever be generalized. |
| ED-2 | External `Grok Bot` vs `Grokbot` brand casing | `posts/voice-control-coding-agents-tailscale-ssh.md:66` | Normalized prose to `Grokbot` for internal consistency while leaving the external documentation link title `[Grok Bot private network setup]` verbatim. Operator to confirm preferred spelling. |

---

## Post 2: `coding-agent-brain-and-hand`

### Verified Flaws (Autonomous Fixes)

| ID | Severity | Location | Finding | Fix Applied |
| --- | --- | --- | --- | --- |
| P2-1 | P1 | `posts/coding-agent-brain-and-hand.md:47,64` (was `:38,53` at `35338f2`) | Line 53 linked to a stale GitHub `development`-branch path (`.agro/skills/sandbox/references/hands.md#choose-when`), and line 38 linked to mutable `development`-branch `docs/lifecycle-commands.md`. | Replaced both with canonical on-site docs links (`/docs/agro/lifecycle-commands` and `/docs/console/nodes#brain-and-hands`). |
| P2-2 | P1 | `posts/coding-agent-brain-and-hand.md:12,72-77` (was `:15` at `35338f2`) | Opening omitted that only persistent Hands have a data volume and can pause/fork (disposable Hands cannot pause or fork per `content/docs/console/nodes.md:80,104`), and no concrete `agro hands` CLI commands were shown. | Clarified persistent vs. disposable Hand rules on line 12 and added copyable `agro hands fork/pause/resume/destroy` commands on lines 72–77. |
| P2-3 | P1 | `posts/coding-agent-brain-and-hand.md:90-100` (was `:72` at `35338f2`) | Post ended with an unframed bare link (`/blog/run-agro-on-mifune-console`) and lacked contextual bridges to Mifune Console (`12 free hours`, no card, Pay-As-You-Go from `$10`, `/pricing`) or self-hosted AGRO (`curl`, `/docs/agro/intro`). | Replaced bare trailing link with `## Start with Brain + Hands` (lines 90–100) linking Mifune Console (`12 free hours`, `/pricing`, `/blog/run-agro-on-mifune-console`, `/docs/console/nodes#brain-and-hands`) and self-hosted AGRO (`curl` block + `/docs/agro/intro` + `/blog/agro-getting-started`). |
| P2-4 | P1 | `posts/coding-agent-brain-and-hand.md:31-37,43-45,60-65` | Only two `##` headings (suppressing "On this page" TOC), no Brain-vs-Hand / Worktree-vs-Fork comparison table, prose-buried rehearsal steps, bare trailing links, and an unheaded pivot to parallel Herdr workflows. | Added 5-row canonical comparison table (lines 31–37), numbered 3-step rehearsal (lines 43–45), wove Anthropic link inline (line 29), and added `## Git worktrees vs. hand forks for parallel work` (line 60). |
| P2-5 | P2 | `posts/coding-agent-brain-and-hand.md:7` (was `:7-10` at `35338f2`) | Legacy inline `author:` frontmatter dropped `author.url` in `BlogPosting` JSON-LD and header byline. | Normalized to `authors: ["ryan"]` matching `src/config/authors.ts`. |

### Open Operator-Owned Editorial Decisions (Not Changed Autonomously)

| ID | Topic | Location | Decision Needed |
| --- | --- | --- | --- |
| ED-3 | First-person speculative workflow & `$120` invoice anecdote | `posts/coding-agent-brain-and-hand.md:43,58,62-64` | Preserved the author's first-person hypothetical workflow ("I'd use worktrees...", "One workflow I'd try...") and `$120` invoice rehearsal example verbatim. Operator to decide if speculative phrasing should later be updated once that workflow is standardized. |

---

## Post 3: `agro-getting-started`

### Verified Flaws (Autonomous Fixes)

| ID | Severity | Location | Finding | Fix Applied |
| --- | --- | --- | --- | --- |
| T-4 | P1 | `src/components/ui/MarkdownContent.tsx` | Embedded HTML `<video>` elements lacked a responsive component override and default `controls` enforcement. | Added responsive `video` component override (`my-6 h-auto w-full max-w-full rounded-lg border border-border`, `controls={controls ?? true}`). |
| T-5 | P2 | `src/app/blog/[slug]/page.tsx` | "On this page" TOC rendered `<ol>` with numeric indices, double-numbering posts with numbered `## 1.`–`## 10.` headings off-by-one. | Switched TOC list to `<ul>` with decorative bullet markers (`aria-hidden="true"`). |
| P3-1 | P1 | `posts/agro-getting-started.md:115-118` (was `:106-108` at `609a086`) | Raw `<video autoplay muted loop playsinline preload="none">` lacked `controls`, accessible label/fallback text, and `prefers-reduced-motion` safety. | Removed `autoplay` and `loop`, added `controls`, `preload="metadata"`, `aria-label`, and HTML5 fallback text. |
| P3-2 | P1 | `posts/agro-getting-started.md:14,170-178` (was `:17,158-163` at `609a086`) | Body mentioned Mifune Console without stating `12 free hours` (no card), Pay-As-You-Go from `$10`, or linking `/pricing` / `https://console.mifune.dev`; `## Where to go next` omitted `/blog/daily-work-with-agro`, `/blog/coding-agent-brain-and-hand`, and `/pricing`. | Added contextual Mifune Console bridge on line 14 and expanded `## Where to go next` (lines 170–178) with sequel, Brain + Hands, and pricing links. |
| P3-3 | P1 | `posts/agro-getting-started.md:7` (was `:7-10` at `609a086`) | Legacy inline `author:` frontmatter dropped `author.url` in `BlogPosting` JSON-LD and rendered an unlinked header byline. | Normalized to `authors: ["ryan"]`. |
| P3-4 | P1 | `posts/agro-getting-started.md:22-30,76,141` | Missing a structured quick-reference lifecycle table for standalone AEO quoting; Steps 4 and 8 opened abruptly with bare code blocks. | Added 7-row Host vs. Sandbox lifecycle table (lines 22–30) and 1-sentence lead-ins for Steps 4 (line 76) and 8 (line 141). |

### Open Operator-Owned Editorial Decisions (Not Changed Autonomously)

| ID | Topic | Location | Decision Needed |
| --- | --- | --- | --- |
| ED-4 | Release `0.18.1` screenshots vs. `v0.24.0` walkthrough text | `posts/agro-getting-started.md:10,70` | Preserved the transparent `0.18.1` screenshot disclosure and `v0.24.0` version banner. Operator to decide if/when to recapture screenshots on a newer release or remove the version pin. |

---

## Post 4: `daily-work-with-agro`

### Verified Flaws (Autonomous Fixes)

| ID | Severity | Location | Finding | Fix Applied |
| --- | --- | --- | --- | --- |
| P4-1 | P1 | `posts/daily-work-with-agro.md:77-82` (was `:78-80` at `89b2348`) | Raw `<video autoplay muted loop playsinline preload="none">` violated reduced-motion safety and lacked `controls`, `aria-label`, and fallback text; line 80 immediately duplicated the video poster image (`herdr-two-panes.png`). | Replaced with user-controlled `<video controls muted playsinline preload="metadata">` with `aria-label`, `<source>`, fallback text, and a 1-line italicized caption (removing the duplicate image). |
| P4-2 | P1 | `posts/daily-work-with-agro.md:4,7` (was `:4,7-10` at `89b2348`) | Excerpt was 189 chars (exceeding 120–160 target), and legacy inline `author:` frontmatter dropped `author.url` in `BlogPosting` JSON-LD and header byline. | Tightened excerpt to 141 chars and normalized to `authors: ["ryan"]`. |
| P4-3 | P1 | `posts/daily-work-with-agro.md:12,169-177` (was `:15,167-173` at `89b2348`) | Body lacked contextual onboarding bridges to Mifune Console (`12 free hours`, no card, Pay-As-You-Go from `$10`, `/pricing`, `https://console.mifune.dev`) and self-hosted AGRO (`curl` / `/docs/agro/intro`); Herdr and directory layout linked off-site to GitHub instead of `/docs/agro/*`, and `## Read more` omitted forward-journey posts. | Added intro self-host + Mifune Console (`Brain` + `Hands`) bridge on line 12, switched Herdr/directory-layout links to `/docs/agro/integrations/herdr` and `/docs/agro/agro-directory-layout`, and expanded `## Read more` (lines 169–177) with Brain + Hands, voice control, and pricing links. |
| P4-4 | P2 | `posts/daily-work-with-agro.md:14,65,84` | Opening left parallel-checkout collision / self-approval pain implicit; `$WORKTREES_ROOT` and `$BASE` lacked inline definitions; line 84 (was `:82`) repeated "The skill ..." three times. | Made collision/self-approval pain explicit on line 14, defined `$WORKTREES_ROOT` and `$BASE` on line 65, and tightened `/herdr` prose on line 84. |

### Open Operator-Owned Editorial Decisions (Not Changed Autonomously)

| ID | Topic | Location | Decision Needed |
| --- | --- | --- | --- |
| ED-5 | `v0.24.0` version banner & `feat/88-us-004` real-session meta-example | `posts/daily-work-with-agro.md:10,26,75,140` | Preserved the `v0.24.0` pin banner and the real-session `feat/88-us-004` / `agro-console-blog-refresh` meta-example framing verbatim. Operator to decide if/when to refresh the version banner. |

---

## Post 5: `run-agro-on-mifune-console`

### Verified Flaws (Autonomous Fixes)

| ID | Severity | Location | Finding | Fix Applied |
| --- | --- | --- | --- | --- |
| P5-1 | P1 | `posts/run-agro-on-mifune-console.md:105-109` (was `:99-104` at `aba8104`) | Connect card list separated **Mobile** from **T3** and omitted **Editor** from Hands, drifting from `content/docs/console/connect.md:13,19`. | Updated **T3** to describe its **Web** + **Mobile** menu (with a transparent note on the earlier `v1.26.0` screenshot) and updated Hands to list **Terminal**, **Editor**, **Desktop**, and **SSH** with a link to `/docs/console/connect`. |
| P5-2 | P1 | `posts/run-agro-on-mifune-console.md:83-86` (was `:80` at `aba8104`) | Raw `<video autoplay muted loop playsinline preload="none">` violated reduced-motion safety and lacked `controls` and HTML5 fallback text. | Replaced with `<video controls muted playsinline preload="metadata">` with `<source type="video/mp4" />` and fallback text. |
| P5-3 | P1 | `posts/run-agro-on-mifune-console.md:7,18` (was `:7-10,21` at `aba8104`) | Legacy inline `author:` frontmatter dropped `author.url` in `BlogPosting` JSON-LD and header byline; line 21 used a raw URL anchor. | Normalized to `authors: ["ryan"]` (line 7) and descriptive `[Mifune Console](https://console.mifune.dev)` anchor (line 18). |
| P5-4 | P1 | `posts/run-agro-on-mifune-console.md:12-14,194-201` (was `:15-17,127,189-194` at `aba8104`) | Opening deferred the `12 free hours` / no-card hook to Section 2; docs links pointed off-site to GitHub instead of `/docs/agro/*` and `/docs/console/*`; `## Further reading` omitted forward-journey posts and self-host `curl`. | Surfaced `12 free hours`, `$10` PAYG, and self-host `curl` in lines 12–14; switched docs links to on-site `/docs/agro/harnesses/overview`, `/docs/agro/lifecycle-commands`, and `/docs/console/*`; expanded `## Further reading` (lines 194–201). |
| P5-5 | P2 | `posts/run-agro-on-mifune-console.md:26-68` | Section 2 bundled free-tier limits, PAYG wallets/specs, and `n8` monthly ceiling under one free-tier heading without `###` subheadings. | Renamed heading to `## 2. Free-tier terms and Pay-As-You-Go pricing` and added three `###` subheadings while keeping every pricing figure verbatim. |

### Open Operator-Owned Editorial Decisions (Not Changed Autonomously)

| ID | Topic | Location | Decision Needed |
| --- | --- | --- | --- |
| ED-6 | `v1.26.0` / `v0.24.0` version banner & earlier Connect-card screenshot | `posts/run-agro-on-mifune-console.md:10,105,111` | Preserved the `v1.26.0` / `v0.24.0` pin banner and `connect-menu.png` screenshot (with an inline note that the screenshot reflects the earlier separate **Mobile** tile layout). Operator to decide if/when to recapture `connect-menu.png` and refresh the version pin. |

---

## Post 6: `first-sandbox-agent-auth`

### Verified Flaws (Autonomous Fixes)

| ID | Severity | Location | Finding | Fix Applied |
| --- | --- | --- | --- | --- |
| P6-1 | P1 | `posts/first-sandbox-agent-auth.md:16,247-251` (was `:16,238` at `58b6420`) | Body omitted self-host `curl` install and any contextual bridge to Mifune Console (`12 free hours`, no card, Pay-As-You-Go from `$10`, `/pricing`) and ended abruptly without a closing next-steps section. | Added self-host + Mifune Console (`Brain` + `Hands`) bridge on line 16 and added `## Where to go next` (lines 247–251) linking self-host, Console, `/pricing`, `/blog/daily-work-with-agro`, `/blog/coding-agent-brain-and-hand`, and `/docs/agro/harnesses/overview`. |
| P6-2 | P1 | `posts/first-sandbox-agent-auth.md:4,14-16` | Excerpt was 190 chars (exceeding 120–160 target) and teased second-sandbox login inheritance that Section 5 later retracts; opening deferred host-isolation and `/home/sandbox` persistence payoff. | Tightened excerpt to 146 chars accurately describing single-`/home/sandbox` isolation/sharing, and surfaced host-isolation + persistence payoff on lines 14–16. |
| P6-3 | P1 | `posts/first-sandbox-agent-auth.md:151,243` (was `:151,236` at `58b6420`) | Line 151 told readers to start `codex` even though Step 3 never installs `codex`; line 236 loosely said the image changes "the tools" rather than the base runtime. | Updated line 151 to `claude`, `pi`, or `hermes` and clarified line 243 to `the image version changes the base runtime, not your work or installed CLIs`. |
| P6-4 | P1 | `posts/first-sandbox-agent-auth.md:153-158,225` | Missing a structured credential-persistence summary table for AEO quoting; verbatim repeats of "The image contains no agent CLI"; plain-text data-loss warning on line 218. | Added 4-row credential-persistence table (lines 153–158), trimmed verbatim repeats, and formatted the data-loss warning as a blockquote (line 225). |

### Open Operator-Owned Editorial Decisions (Not Changed Autonomously)

| ID | Topic | Location | Decision Needed |
| --- | --- | --- | --- |
| ED-7 | `2026-10-08` update banner & July 2026 historical callouts | `posts/first-sandbox-agent-auth.md:10-12,130,162,179,206-217` | Preserved the `2026-10-08` Open Harness → AGRO update note and July 2026 historical callouts (including the Section 5 retraction warning) to maintain historical transparency. Operator to decide if those historical notes should eventually be folded into clean evergreen prose. |

---

## Post 7: `tokenmaxxing-openharness`

### Verified Flaws (Autonomous Fixes)

| ID | Severity | Location | Finding | Fix Applied |
| --- | --- | --- | --- | --- |
| P7-1 | P1 | `posts/tokenmaxxing-openharness.md:20-22,159-176` (was `:14-129` at `a6b0e18`) | Body contained zero internal links and zero contextual onboarding bridges to self-hosting AGRO (`curl` / docs) or evaluating Mifune Console (`12 free hours`, no card, Pay-As-You-Go from `$10`, `/pricing`), and ended at line 129 with no `## Where to go next` section. | Added an above-the-fold AGRO + Mifune Console (`Brain` + `Hands` nodes) bridge on lines 20–22 and appended `## Where to go next` (lines 159–176) linking self-host `curl`, `/docs/agro/intro`, Mifune Console (`12 free hours`, `$10` PAYG, `/pricing`), `/blog/agro-getting-started`, `/blog/daily-work-with-agro`, `/blog/compound-engineering`, `/blog/first-sandbox-agent-auth`, `/docs/model-selection`, and `/docs/agro/harnesses/overview`. |
| P7-2 | P1 | `posts/tokenmaxxing-openharness.md:4-5` (at `a6b0e18`) | Frontmatter `excerpt` was 195 chars (exceeding 120–160 target), and `categories` retained retired `"Open Harness"` despite the rename to AGRO. | Tightened `excerpt` to 154 chars (line 4) and replaced `"Open Harness"` with `"Model Routing"` in `categories` (line 5). |
| P7-3 | P1 | `posts/tokenmaxxing-openharness.md:65-109` (was `:61-82` at `a6b0e18`) | `## The AGRO split` presented the 5-part routing split only as bold-lead paragraphs without `###` subheadings or a quotable AEO summary table, omitted canonical `Mifune Console` / `Brain` / `Hands` framing, kept `agro harness install hermes` inline, and repeated noun phrases. | Added a 5-row routing summary table (lines 71–77), converted the five roles into `###` subheadings (lines 79–109), placed `agro harness install hermes` in a copyable `bash` block (lines 91–93), broadened line 67 to mention local or Mifune Console `Brain` and `Hands` nodes, trimmed noun repetition, and added contextual links to `/docs/model-selection`, `/docs/agro/harnesses/overview`, `/docs/agro/lifecycle-commands`, and `/blog/first-sandbox-agent-auth`. |
| P7-4 | P2 | `posts/tokenmaxxing-openharness.md:16-22` (was `:14-18` at `a6b0e18`) | Opening deferred naming AGRO and the 5-part routing split until lines 57–80 and repeated `"The leaderboard"` three times on line 16. | Trimmed `"The leaderboard"` repetition on line 16 and surfaced AGRO and the 5-part routing split on line 20. |
| P7-5 | P0 | `posts/tokenmaxxing-openharness.md:22,164,167` (introduced at `b816610`, fixed in R2) | R1 edit introduced broken self-host installer `curl -fsSL https://agro.sh/install.sh | sh` instead of canonical `https://mifune.dev/install.sh | bash`, used raw `[/pricing](/pricing)` anchor text, said `"Every account"` for personal-account free hours, and packed routing + CTA into one dense paragraph. | Replaced both commands with `curl -fsSL https://mifune.dev/install.sh | bash` (lines 22, 164), split lines 20 and 22 into two crisp paragraphs using `"Brain and Hands nodes"`, aligned free-tier wording to personal accounts after access review (line 167), and replaced raw `[/pricing](/pricing)` with `[Mifune Console pricing](/pricing)` (lines 22, 167). |

### Open Operator-Owned Editorial Decisions (Not Changed Autonomously)

| ID | Topic | Location | Decision Needed |
| --- | --- | --- | --- |
| ED-8 | Legacy slug `tokenmaxxing-openharness`, `2026-10-08` banner & personal model-routing opinions | `posts/tokenmaxxing-openharness.md:10-12,79-109` | Preserved the `tokenmaxxing-openharness` URL slug (to avoid breaking external links), the `2026-10-08` Open Harness → AGRO update note, and the author's first-person opinions on `Codex xhigh`, `Pi`, `Hermes`, `Claude`, and Haiku-class routing. Operator to decide if any redirect/slug rename or update-note cleanup is wanted later. |

---

## Post 8: `containers-microvms-vms`

### Verified Flaws (Autonomous Fixes)

| ID | Severity | Location | Finding | Fix Applied |
| --- | --- | --- | --- | --- |
| P8-1 | P1 | `posts/containers-microvms-vms.md:138-150` (was `:126,130` at `6a4ba3e`) | Line 126 claimed AGRO lists MicroSandbox in its runtime catalog as a planned microVM runtime, contradicting AGRO's current `docs/runtimes/overview.md:41-52` (Docker is the only runtime; any other runtime exits 1 with `unknown runtime "<runtime>" — the only runtime is docker`). Line 130 also said "Docker as its only dependency" instead of Docker, Git, and Node 22+. | Updated lines 138–142 to state current Docker-only runtime catalog truth with `[Runtimes Overview](/docs/agro/runtimes/overview)` and updated line 148 to list Docker, Git, and Node 22+ as host prerequisites. |
| P8-2 | P1 | `posts/containers-microvms-vms.md:144-168` (was `:128-134` at `6a4ba3e`) | `## Where to run it` and `## Try it` recommended an always-on VM host without bridging to Mifune Console (`Brain` + `Hands`, `12 free hours`, no card, Pay-As-You-Go from `$10`, `/pricing`, `/docs/console/nodes`) or giving the canonical self-host `curl` command, and linked zero related blog posts. | Added the Mifune Console (`Brain` and `Hands` nodes) bridge in `## Where to run it` (line 150) and upgraded `## Try it and where to go next` (lines 152–168) with a copyable `bash` block (`curl -fsSL https://mifune.dev/install.sh | bash` + `agro sandbox install docker`), `[Mifune Console pricing](/pricing)`, and four curated related posts. |
| P8-3 | P1 | `posts/containers-microvms-vms.md:4` (at `6a4ba3e`) | Frontmatter `excerpt` was 212 chars (exceeding 120–160 target). | Tightened `excerpt` to 141 chars on line 4 while keeping the core question and verdict. |
| P8-4 | P1 | `posts/containers-microvms-vms.md:16-18,62-70,77-79,87-89,99-109,138-150` (was `:16,60,67,75,85-87,126,130` at `6a4ba3e`) | Six dense 105–167-word paragraphs with repetitive noun starts slowed scanning, the comparison table's first header cell was blank, `## So which box?` was conversational, and CLI commands were inline instead of copyable fenced blocks. | Split all six dense paragraphs into crisp 2–4 sentence blocks, trimmed mechanical noun repetition, renamed the heading to `## How to choose: VM, container, or microVM` (line 99), added `Dimension` to the table header (line 101), and put `agro sandbox install docker --checkout <dir>` in a copyable `bash` block (lines 66–68). |

### Open Operator-Owned Editorial Decisions (Not Changed Autonomously)

| ID | Topic | Location | Decision Needed |
| --- | --- | --- | --- |
| ED-9 | `2026-10-08` update banner, first-person research framing & `v0.18.1` GitHub link | `posts/containers-microvms-vms.md:10-12,14-18,64` | Preserved the `2026-10-08` Open Harness → AGRO update note, the author's first-person Firecracker research voice, and the pinned `v0.18.1` `.devcontainer/docker-compose.yml` GitHub permalink. Operator to decide if/when to refresh the `v0.18.1` tag link or fold the update banner. |

---

## Post 9: `compound-engineering`

### Verified Flaws (Autonomous Fixes)

| ID | Severity | Location | Finding | Fix Applied |
| --- | --- | --- | --- | --- |
| P9-1 | P1 | `posts/compound-engineering.md:81-99` (was `:50-54` at `a986c54`) | `## Try it` lacked a copyable self-host install block (`curl -fsSL https://mifune.dev/install.sh | bash` + `agro sandbox install docker`), omitted any contextual Mifune Console bridge (`Brain` + `Hands` nodes, `12 free hours`, Pay-As-You-Go from `$10`, `/pricing`), and linked zero related blog posts. | Upgraded to `## Try it and where to go next` (lines 81–101) with a copyable `bash` block (lines 85–88), `[installation guide](/docs/agro/installation)` + `[quickstart](/docs/agro/quickstart)` (line 90), Mifune Console (`Brain` + `Hands` nodes, `/docs/console/nodes`, `12 free hours` after access review, no card, `$10` PAYG on `[Mifune Console pricing](/pricing)`) on line 92, and four curated `### Related reading` posts (lines 94–99) while preserving the closing punchline (line 101). |
| P9-2 | P1 | `posts/compound-engineering.md:26-79` (was `:26-48` at `a986c54`) | Four mechanisms and two failure modes sat in dense 73–115-word bold-lead paragraphs without `###` subheadings or a quotable AEO summary table; `## The part the hype skips` was conversational and paragraph 48 was a 115-word block. | Added a 4-row AEO summary table (lines 30–35), converted the four mechanisms into `###` subheadings (lines 37–59), renamed the failure-mode section to `## Two failure modes the hype skips` (line 63) with `###` subheadings (lines 67–79), and split dense paragraphs (including lines 77–79). |
| P9-3 | P1 | `posts/compound-engineering.md:28,39,51,57` (was `:28,30,34,36` at `a986c54`) | Line 28 promised a file pointer for each mechanism while Mechanism 3 had no pointer; line 30 omitted that agents never create follow-up issues autonomously; line 36 over-generalized worktree usage for single-story work. | Aligned line 28 and Mechanism 3 (lines 49–53) to state that load-bearing path checks live in AGRO's harness audit checks and root `AGENTS.md` rules; clarified operator-decided proposed follow-up issues (line 39); clarified parallel isolated worktrees vs. single-story main checkout per `/worktrees` with a link to `/blog/daily-work-with-agro` (lines 55–59). |
| P9-4 | P2 | `posts/compound-engineering.md:14-18` (at `a986c54`) | Opening deferred naming AGRO until line 26 and repeated `"The idea..."` and `"The post..."` stems. | Named **AGRO** and previewed the four mechanisms and two failure modes in lines 16–18 while trimming repetitive sentence stems. |

### Open Operator-Owned Editorial Decisions (Not Changed Autonomously)

| ID | Topic | Location | Decision Needed |
| --- | --- | --- | --- |
| ED-10 | `2026-10-08` update banner, Every/Klaassen personal narrative & `v0.18.1` GitHub permalinks | `posts/compound-engineering.md:10-12,14-24,39,45,77-79` | Preserved the `2026-10-08` Open Harness → AGRO update note, the author's first-person Every/Klaassen discovery story and "honest test" anecdote, and the pinned `v0.18.1` GitHub permalinks. Operator to decide if/when to refresh the `v0.18.1` links or fold the update banner. |

---

## Post 10: `four-words-multi-agent`

### Verified Flaws (Autonomous Fixes)

| ID | Severity | Location | Finding | Fix Applied |
| --- | --- | --- | --- | --- |
| P10-1 | P1 | `posts/four-words-multi-agent.md:10` (at `30a016d`) | Duplicate `# Four words that made multi-agent click...` `<h1>` in the markdown body clashed with the template's `<h1>` (`src/app/blog/[slug]/page.tsx:170-172`), and the body had zero internal links. | Removed the duplicate body `<h1>` (shifting the update note to lines 10–12) and added descriptive internal links across lines 76–107. |
| P10-2 | P1 | `posts/four-words-multi-agent.md:89-107` (was `:69-82` at `30a016d`) | Post ended with zero self-host `curl` install snippet, zero docs/glossary links, no contextual Mifune Console bridge (`Brain`/`Hands`, `12 free hours`, Pay-As-You-Go from `$10`, `/pricing`), and zero related-post links. | Added `## Try it and where to go next` (lines 89–107) with a copyable `bash` block (`curl -fsSL https://mifune.dev/install.sh | bash` + `agro sandbox install docker`, lines 93–96), `[AGRO intro docs](/docs/agro/intro)` + `[AGRO glossary](/docs/glossary)` + Mifune Console (`12 free hours` after access review, no card, `$10` PAYG on `[Mifune Console pricing](/pricing)`, lines 98–100), and four curated `### Related reading` posts (lines 102–107), keeping the closing challenge prose ahead of the CTA (lines 85–87). |
| P10-3 | P1 | `posts/four-words-multi-agent.md:18-25,76-81` (was `:20,73-76` at `30a016d`) | Missing a 4-role quick-reference summary table and canonical `Mifune Console`/`Brain`/`Hands` mapping; line 76 did not disambiguate the post's general `"Harness"` role from AGRO's `coding harness` vs. `/delegate` worker. | Previewed AGRO on line 18, added a 4-row AEO summary table (`Role` / `Job` / `Can touch code directly?` / `Example in AGRO`, lines 20–25), added Mifune Console `Brain`/`Hands` cloud VM mapping (`[Console nodes docs](/docs/console/nodes)`, line 79), and disambiguated general `"Harness"` vs. AGRO `coding harness` + `/delegate` worker (line 81). |
| P10-4 | P2 | `posts/four-words-multi-agent.md:27-49` (was `:22-45` at `30a016d`) | Consecutive repeated noun-led sentence starts across the four role definitions (e.g., 7× `"A/The sandbox"` in lines 30–32) slowed scanning. | Lightly smoothed consecutive sentence stems across lines 27–49 while preserving every bolded principle and crisp definition. |

### Open Operator-Owned Editorial Decisions (Not Changed Autonomously)

| ID | Topic | Location | Decision Needed |
| --- | --- | --- | --- |
| ED-11 | `2026-10-08` update banner, whiteboard first-person narrative & general `"Harness"` terminology | `posts/four-words-multi-agent.md:10-12,14-18,45-49,85-87` | Preserved the `2026-10-08` Open Harness → AGRO update note, the author's first-person whiteboard story and closing challenge, and the general `"Harness"` leaf-role framing (with an inline disambiguation against AGRO's `coding harness` on line 81). Operator to decide if/when to fold the update banner. |

---

## Post 11: `statusline-context-rot`

### Verified Flaws (Autonomous Fixes)

| ID | Severity | Location | Finding | Fix Applied |
| --- | --- | --- | --- | --- |
| P11-1 | P1 | `posts/statusline-context-rot.md:10` (at `cd7facd`) | Duplicate `# Claude Code hides your context window. /statusline is the fix.` `<h1>` in the markdown body clashed with the template's `<h1>` (`src/app/blog/[slug]/page.tsx:170-172`), and the body had zero internal links. | Removed the duplicate body `<h1>` (opening now starts at line 10 with a 4-word gloss for Ralph loops) and added descriptive internal links across lines 154–170. |
| P11-2 | P1 | `posts/statusline-context-rot.md:45-53,59-79,95-118` (was `:47-107` at `cd7facd`) | Full bash script had a `< 50`/`< 75` comment vs. `> 50`/`> 75` code threshold mismatch, broke on float percentages in bash integer arithmetic/`printf "%d"`, omitted the `jq` prerequisite, used a bare JSON fragment for the 5h Tiny snippet, and mixed UK/US spelling (`colour-coded` vs. `colors`). | Added `jq` prerequisite and 3-row Tiny/Lazy/Full table (lines 47–53); rounded `used_percentage` in `jq` across Tiny, 5h Tiny (wrapped in valid JSON), and Full scripts (lines 63, 76, 106–107); aligned comment and thresholds (`< 50`, `50-74`, `>= 75`, lines 109–110); normalized to `color-coded` (line 95); made `chmod +x ~/.claude/bin/statusline.sh` explicit (line 118). |
| P11-3 | P1 | `posts/statusline-context-rot.md:152-170` (was `:131-139` at `cd7facd`) | Body never mentioned canonical entities `AGRO`, `Mifune Console`, `Brain`, or `Hands` despite the `"AGRO"` frontmatter category, had no self-host `curl`/CLI install block or Console bridge (`12 free hours`, Pay-As-You-Go from `$10`, `/pricing`), and had zero curated related-reading links. | Added `## Running Claude Code in AGRO` (lines 152–163) explaining `/home/sandbox` persistence for `~/.claude/settings.json` and `statusline.sh`, copyable canonical self-host commands (`curl -fsSL https://mifune.dev/install.sh | bash` + `agro sandbox install docker`, lines 158–161), Mifune Console (`Brain` + `Hands`, `/docs/console/nodes`, `12 free hours` after access review, no card, `$10` PAYG on `[Mifune Console pricing](/pricing)`, line 163), and `### Related reading` (lines 165–170) while keeping the closing speedometer prose before the CTA (lines 148–150). |
| P11-4 | P2 | `posts/statusline-context-rot.md:10` (was `:12` at `cd7facd`) | Opening referenced `"Ralph loops"` without a brief inline gloss for readers unfamiliar with the term. | Added a 4-word parenthetical gloss (`long, iterative agent loops`) on line 10. |

### Open Operator-Owned Editorial Decisions (Not Changed Autonomously)

| ID | Topic | Location | Decision Needed |
| --- | --- | --- | --- |
| ED-12 | First-person "Ralph loops" framing & speedometer closing voice | `posts/statusline-context-rot.md:10,148-150` | Preserved the author's "Ralph loops" framing, personal color-tuning quip, and "Uncover the speedometer" closing voice verbatim. Operator to decide if any future framing changes are desired. |
