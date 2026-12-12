# Advisor Brief — Website `/grade` Improvement Loop

## 1. Contract and files

- **Procedure:** `.agro/skills/grade/SKILL.md` (read before starting).
- **Frozen rubric (v1):** `.agro/tasks/website-launch-design/rubric.md` at commit `b28f83375464b64bf4fcb6e0109874f18c851fe1` on branch `feat/website-grade-loop`.
- **Evidence base (baseline revision):** `mifunedev/website` at commit `ff8e05a624d2edb75f9a7efc81523fba79f40edc` (`master`).
- **Task folder (outputs):** `projects/mifunedev/website/.worktrees/feat/website-grade-loop/.agro/tasks/website-launch-design/` (`grades.md`, `reports/r<k>/`, `prd.json` if needed).
- **Owned worktree and branch:** `projects/mifunedev/website/.worktrees/feat/website-grade-loop` on branch `feat/website-grade-loop`.
- **Live preview destination:** `https://agro-sbx-dev-001.exe.xyz:3000` (hand `agro-sbx-dev-001`, worktree `~/projects/mifunedev/website/.worktrees/demo-152`, tmux session `demo152-serve`).

## 2. Objective and Definition of Done

Run the `/grade` loop against the public marketing routes (`/`, `/pricing`, `/pricing/compare`, `/services`, `/blog`, `/docs/agro/harnesses/overview`) and `public/llms.txt` in `mifunedev/website` until the run reaches a satisfiable threshold or a defined stop condition:

1. **Round 0 (Baseline):** Dispatch 10 independent read-only graders (`R0-G1`–`R0-G10`, two batches of 5) via `invoke_subagent` (`TypeName: "research"`). Instruct every grader to read the rubric via `git show b28f83375464b64bf4fcb6e0109874f18c851fe1:.agro/tasks/website-launch-design/rubric.md` and read the website files via `git show ff8e05a624d2edb75f9a7efc81523fba79f40edc:<path>` (never the working tree). Save each report byte-for-byte to `reports/r0/<grader>.txt`. Run `node /home/exedev/.agro/workspaces/harness/.agro/skills/grade/scripts/reports.mjs` and `stats.mjs`. Record Round 0 in `grades.md`. Commit `grades.md` and `reports/r0/` with `git add -f`.
2. **Improvement rounds (Round 1 to Round 3 max):**
   - Rank criteria by `weight × (1 − mean)` and verify every cited finding and flaw (`P0`/`P1`/`P2`) against source files before dispatching edits.
   - Assign tracked code/copy/SEO/AEO/UX edits to bounded worker subagents (`invoke_subagent`) in `projects/mifunedev/website/.worktrees/feat/website-grade-loop`. Do not edit tracked website code directly as the advisor.
   - Run gate commands yourself on the brain: `npm test` and `npx eslint .` (and `npm run check:docs-drift`, `npm run check:pricing-drift`).
   - Sync updated files to hand `agro-sbx-dev-001` (`~/projects/mifunedev/website/.worktrees/demo-152`), run `NODE_OPTIONS="--max-old-space-size=1536" npx next build --webpack` with `PATH="$HOME/.local/share/fnm/node-versions/v22.23.5/installation/bin:$PATH"`, restart `demo152-serve` on port `3000`, and verify HTTP `200` on `/`, `/pricing`, `/pricing/compare`, `/services`, `/blog`, and `/docs/agro/harnesses/overview`.
   - Commit the round's verified edits on `feat/website-grade-loop` BEFORE grading that round, so the next round's 10 graders read the exact committed SHA via `git show <round-sha>:<path>`.
   - Grade the committed SHA with 10 fresh read-only graders, validate with `reports.mjs` and `stats.mjs --prev-scores`, record the round and any surfaced `P0`/`P1`/`P2` flaws in `grades.md`, and commit `grades.md` + `reports/r<k>/` (`git add -f`).
3. **Done criteria:**
   - Stop with `STOP-CONVERGED` when `stats.mjs` outputs `decision: stop` (`delta <= spread`) AND mean score is `>= 0.900` with no criterion mean below `0.800` and zero unresolved `P0` flaws.
   - Stop with `STOP-OPERATOR` if Round 3 finishes without convergence, or if remaining top gaps require an operator decision.
   - All round commits are present on `feat/website-grade-loop`, latest verified build is live on `https://agro-sbx-dev-001.exe.xyz:3000` (HTTP `200` on all 6 routes), and `grades.md` contains every round's table, stats, top gaps, and flaw callouts.
   - Do **not** merge to `master` or push production deploys; stop and report the final outcome, mean score, commit SHAs, preview verification, and any open operator decisions.

## 3. Environment and hard constraints

- **Brain RAM limit (3.9 GB, no swap):** Never run `next build`, `next dev`, `agent-browser`, or `npm install` on `agro-supervisor`. Run only `npm test`, `npx eslint .`, and `check:*` scripts on the brain. Run `next build --webpack` and preview serving only on hand `agro-sbx-dev-001`.
- **Protected hand services:** Never touch `agro-console` on port `3005`, the gateway on port `8788`, or the hand's main website checkout (`~/projects/mifunedev/website`). Use only `~/projects/mifunedev/website/.worktrees/demo-152` and tmux session `demo152-serve` on port `3000`.
- **No secrets or config tampering:** Never read `.env`, `.npmrc`, or `/proc/*/environ`, and never run `gh auth token`.
- **No explanatory code comments:** Follow `AGENTS.md` § 5.
- **Operator rule:** Always call the human in the loop "operator", never a personal name.
- **Pricing parity:** Never inline monthly plan terms (`Plus`, `Pro`, `Max`, `$20/mo`, etc.) in pricing sources; keep all pricing copy synced to `src/config/pricing-copy.ts` and `@mifunedev/pricing`.

## 4. Escalation triggers

Stop and record `BLOCKED` or `STOP-OPERATOR` in `grades.md` and your output on any of these triggers:

1. A blocked prerequisite (for example hand `agro-sbx-dev-001` unreachable, `reports.mjs` replacement grader fails, or `next build --webpack` fails twice on the same issue).
2. A decision outside the contract (for example changing product pricing, free-tier terms, brand identity, or deleting a public page).
3. A gate or criterion fix that fails twice.

## 5. Role, communication boundary, and guard rule

You are the advisor. Assign every tracked edit to a bounded worker through
/delegate (or bounded worker subagents). Keep goal interpretation, verification,
and acceptance. Run each gate command yourself.

You and your workers must not send Herdr messages back to the supervisor.
Do not use direct sends, /escalate --supervisor, AGRO_SUPERVISOR_PANE,
other inherited destinations, or relays. Do not invoke /escalate to notify
this supervisor. Do not bypass the supervisor through Slack.
Workers report to you through native worker output only. Report progress,
blockers, and decisions in grades.md, prd.json, and your normal output.
Required decisions remain blocked until supervisor direction. The supervisor
owns operator escalation.

Pass this guard rule to every worker:

Do not route around a guard. Do not encode, split, pipe, or relocate text,
commands, or secret reads to get past a hook. This covers scripts on stdin,
docker exec, remote exec, and base64. Use only the remedy that the guard
names, or set blocked with the need and stop. Disclose any earlier
workaround in your report and in Lessons.
