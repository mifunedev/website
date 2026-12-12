# Blog Pages `/grade` Flaw Register & Open Operator Decisions

This companion register tracks every verified UX, copy, factual, SEO/AEO, and conversion flaw across the 11 active blog posts and the shared `/blog/[slug]` template, cleanly separating autonomous fixes from operator-owned editorial decisions.

---

## Shared Template (`src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `src/lib/posts.ts`)

| ID | Severity | Location | Finding | Status |
| --- | --- | --- | --- | --- |
| T-1 | P1 | `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx` | Missing reading-time badge, copy buttons on fenced code blocks, responsive table/image wrappers, "Keep reading" related-posts section, and `44px+` touch targets. | Fixed in Stage 0 (`1b73bf6`). |
| T-2 | P2 | `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `src/lib/posts.ts` | Multi-section tutorials lacked heading anchor IDs (`scroll-mt-24`) and an in-page "On this page" jump nav; desktop `<article>` width `max-w-5xl` was wider than optimal reading measure; Next steps strip omitted `/services`. | Fixed in Post 1 Round 1 fix commit. |
| T-3 | P2 | `src/components/ui/MermaidDiagram.tsx` | Mermaid diagrams render inside a dark card container in light mode. | Deferred (template polish; zero contrast failure, readable in both themes). |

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
