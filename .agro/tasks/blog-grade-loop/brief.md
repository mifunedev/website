# Advisor Brief — Individual Blog Pages `/grade` Loop (One by One)

## 1. Contract and files

- **Procedure:** `.agro/skills/grade/SKILL.md` (read before starting).
- **Frozen rubric (v1):** `.agro/tasks/blog-grade-loop/rubric.md` at commit `45f09b0d828c5103d192379134b1cd5a4deec613` on branch `feat/website-grade-loop`.
- **Task folder (outputs):** `projects/mifunedev/website/.worktrees/feat/website-grade-loop/.agro/tasks/blog-grade-loop/` (`grades.md`, `flaw-register.md`, `reports/<slug>/r<k>/`).
- **Owned worktree and branch:** `projects/mifunedev/website/.worktrees/feat/website-grade-loop` on branch `feat/website-grade-loop`.
- **Live preview destination:** `https://agro-sbx-dev-001.exe.xyz:3000` (hand `agro-sbx-dev-001`, worktree `~/projects/mifunedev/website/.worktrees/demo-152`, tmux session `demo152-serve`).

## 2. Ordered queue (Stage 0 template + 11 active posts, one by one)

Process in this exact order. Do **not** edit `archived: true` legacy posts.

- **Stage 0 — Shared template (`src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`):**
  Upgrade the shared post template once before post-by-post grading so every post inherits high-contrast light/dark reading typography, reading-time badge, copy buttons on fenced code blocks, responsive table/image wrappers (zero mobile overflow), a "Keep reading" related-posts section (selecting 3 relevant active posts), and clean `44px+` touch targets + reduced-motion safety. Gate, deploy to `agro-sbx-dev-001`, verify HTTP `200`, and commit Stage 0.
- **Posts (one by one, newest to oldest):**
  1. `voice-control-coding-agents-tailscale-ssh`
  2. `coding-agent-brain-and-hand`
  3. `agro-getting-started`
  4. `daily-work-with-agro`
  5. `run-agro-on-mifune-console`
  6. `first-sandbox-agent-auth`
  7. `tokenmaxxing-openharness`
  8. `containers-microvms-vms`
  9. `compound-engineering`
  10. `four-words-multi-agent`
  11. `statusline-context-rot`

## 3. Per-post `/grade` loop and commit discipline

For each post `<slug>` in order:

1. **Round 0 (Baseline):** Pin the current `HEAD` SHA. Dispatch 10 independent read-only graders (`<slug>-R0-G1` to `<slug>-R0-G10`, two batches of 5) via `invoke_subagent` (`TypeName: "research"`). Instruct every grader to read the rubric via `git show 45f09b0d828c5103d192379134b1cd5a4deec613:.agro/tasks/blog-grade-loop/rubric.md` and read `posts/<slug>.md`, `src/app/blog/[slug]/page.tsx`, and `src/components/ui/MarkdownContent.tsx` via `git show <pinned-sha>:<path>` (never the working tree). Save each report byte-for-byte to `reports/<slug>/r0/<grader>.txt`. Validate with `node /home/exedev/.agro/workspaces/harness/.agro/skills/grade/scripts/reports.mjs` and `stats.mjs`. Record in `grades.md` and commit with `git add -f`.
2. **Fix round (when `mean < 0.900` or any `P0`/`P1` flaw exists):**
   - Verify findings in source files. Preserve the author's authentic voice and personal anecdotes; log editorial-only questions in `flaw-register.md` rather than rewriting personal voice silently.
   - Assign tracked edits to `posts/<slug>.md` (and any small shared template fixes) to a bounded worker (`invoke_subagent`).
   - Run brain gates yourself: `npm test`, `npx eslint .`, `npm run check:docs-drift`, `npm run check:pricing-drift`.
   - Sync updated files to `agro-sbx-dev-001` (`demo-152`), run `NODE_OPTIONS="--max-old-space-size=1536" npx next build --webpack` with `PATH="$HOME/.local/share/fnm/node-versions/v22.23.5/installation/bin:$PATH"`, restart `demo152-serve` on port `3000`, and verify HTTP `200` on `/blog` and `/blog/<slug>`.
   - Commit the post edits on `feat/website-grade-loop` BEFORE re-grading.
3. **Re-grade (Round 1, up to Round 2 max per post):**
   - Grade the new committed SHA with 10 fresh read-only graders, validate with `reports.mjs` and `stats.mjs --prev-scores`, record in `grades.md`, and commit `grades.md` + `reports/<slug>/r<k>/` (`git add -f`).
   - Move to the next post once `mean >= 0.900` with no criterion `< 0.800` and zero `P0` flaws (or after Round 2 max per post, logging any operator-gated editorial items in `flaw-register.md`).

## 4. Definition of Done

- Stage 0 template upgrade and all 11 active posts completed in order, each committed cleanly between rounds on `feat/website-grade-loop`.
- `grades.md` contains every post's Round 0 baseline, fix round(s), stats, and verified flaws; `flaw-register.md` lists any remaining operator-owned editorial decisions.
- Latest verified build is live on `https://agro-sbx-dev-001.exe.xyz:3000` with HTTP `200` verified on `/blog` and all 11 `/blog/<slug>` routes.
- Do **not** merge to `master`; stop and report the final per-post scorecard table, commit SHAs, preview verification, and any open operator decisions.

## 5. Environment, guard, and communication rules

- **Brain RAM limit (3.9 GB, no swap):** Never run `next build`, `next dev`, `agent-browser`, or `npm install` on `agro-supervisor`. Run builds and previews only on hand `agro-sbx-dev-001`.
- **Protected hand services:** Never touch `agro-console` on port `3005`, the gateway on port `8788`, or hand main checkout `~/projects/mifunedev/website`. Use only `~/projects/mifunedev/website/.worktrees/demo-152` and tmux `demo152-serve` on port `3000`.
- **No secrets:** Never read `.env`, `.npmrc`, `/proc/*/environ`, or run `gh auth token`.
- **No explanatory code comments:** Follow `AGENTS.md` § 5.
- **Operator rule:** Always call the human "operator", never a personal name.
- **Pricing parity:** Never leak monthly-plan terms into posts or templates (`monthly-plans-guard.test.ts` must stay green).

You are the advisor. Assign every tracked edit to a bounded worker through
/delegate (or bounded worker subagents). Keep goal interpretation, verification,
and acceptance. Run each gate command yourself.

You and your workers must not send Herdr messages back to the supervisor.
Do not use direct sends, /escalate --supervisor, AGRO_SUPERVISOR_PANE,
other inherited destinations, or relays. Do not invoke /escalate to notify
this supervisor. Do not bypass the supervisor through Slack.
Workers report to you through native worker output only. Report progress,
blockers, and decisions in grades.md, flaw-register.md, and your normal output.
Required decisions remain blocked until supervisor direction. The supervisor
owns operator escalation.

Pass this guard rule to every worker:

Do not route around a guard. Do not encode, split, pipe, or relocate text,
commands, or secret reads to get past a hook. This covers scripts on stdin,
docker exec, remote exec, and base64. Use only the remedy that the guard
names, or set blocked with the need and stop. Disclose any earlier
workaround in your report and in Lessons.
