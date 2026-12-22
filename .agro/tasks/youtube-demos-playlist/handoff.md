# Handoff: YouTube demos playlist spec

Contract: `brief.md` in this folder. All sections stay in force, including Hard Constraints and the stop condition. This file adds state and context only.

## State
- The previous advisor (Antigravity) stopped on a provider quota limit. All 3 council workers stopped before they returned a report. No council finding exists. `council.md`, `prd.md`, `prd.json`, `rubric.md`, and `grades.md` do not exist.
- Worktree: `projects/mifunedev/website/.worktrees/feat/youtube-demos-playlist`, branch `feat/youtube-demos-playlist`, at `b1cfc0427c4d279e156cd3fc3952a1185ea97b95` (equal to `origin/master` at handoff). No commits and no code edits.
- The previous advisor found no ADR or RFC issues in `mifunedev/website`.

## Operator context added after the brief
The operator has not created any videos or a playlist yet. The operator wants guidance on the optimal configuration for the change to land. The council and the spec must:
1. Compare Option A (single-source config, link not rendered until `playlistUrl` is set) with Option B (link to `https://www.youtube.com/@ryaneggz` now, one-line swap to the playlist URL later). Other options are allowed.
2. Prevent a visitor from reaching an empty playlist.
3. Give the operator a YouTube playlist setup guide and the one-line launch flip.

## Starting points for the council (unverified leads, not conclusions)
`src/config/app.ts`, `src/config/static.ts`, `src/config/offerings.ts`, `src/lib/youtube.ts`, `src/app/page.tsx`, `src/app/socials/page.tsx`, `src/components/nav/TopNavBar.tsx`, `src/sections/{HeroSection,CTASection,FooterSection,ConsoleFactorySection}.tsx`, `scripts/generate-llm-txt.mjs`, `scripts/check-docs-drift.mjs`, `scripts/check-ste.mjs`.

## Reuse of the earlier council setup
Same question, 3 lenses, read-only workers, reads pinned to the SHA above through `git show`, 500-word reports, no embedded player unless strongly justified. Run all 3 workers again with fresh contexts and give each the operator context above.

## Git
Local commits of task artifacts on the feature branch are allowed because `/grade` requires them. Do not push, open a PR, or edit application code.

## Advisor state after grading round 1

- Complete: `council.md`, `prd.md`, `prd.json`, `rubric.md` (v1, frozen at `1dce44e`), and rounds 0 and 1 in `grades.md`. The graded revision is `97b2a53`.
- Gates at that revision: `ste-check.sh` on `prd.md` exits 0, and `jq empty` on `prd.json` exits 0.
- Scores: round 0 mean 0.902 with 10 graders, round 1 mean 0.945 with 3 graders. The stop rule says continue. Two improvement rounds remain under the default cap of 3.
- Operator decision: each round after round 0 uses 3 graders in 1 batch.
- Next step: send one bounded worker the round 2 fix brief from the verified findings of round 1. The worker edits `council.md` and `prd.md` only. Then the advisor regenerates `prd.json`, runs the gates, commits, and grades round 2 with `--prev-scores 0.942,0.952,0.941`.
- Scratch files in `/tmp/claude-1000/s/229386665579/scratchpad`: `tojson.py` (`prd.md` to `prd.json`; run with the task folder as its argument), `extract.py` (grader reports to files), `fix-r1.md` (fix brief shape), and `grader-brief-r1.md` (replace the artifact SHA for round 2).
- Deviations to report: `branchName` has no issue number, because `brief.md` sets it. The fix rounds are not stories in `prd.json`. The secret guard blocked one advisor command that included `.npmrc`. The advisor dropped that read and did not retry it.
- No push, no pull request, and no application code edit.

## Advisor state after convergence

- `/grade` outcome: `STOP-CONVERGED` in round 3. Final mean 0.960, rubric v1, one baseline and three improvement rounds. The graded revision is `df7c390`.
- The spec waits for operator approval. No implementation started.
- Added deviation: the secret guard blocked one advisor command, because a fix brief sent through a Python stdin script quoted a configuration line that names the process environment. The command read no secret. The advisor removed the quotation and wrote plain files. One worker started without its brief and was stopped before any edit.
- `grades.md` lists the remaining completeness gaps from round 3.

## Operator approval, 2026-12-22

- The supervisor relayed the operator approval of the spec with each recommended default (D1 to D6). The approval ends the spec-only limit and the STOP-GRADED stop condition of `brief.md`.
- Scope: build US-001, US-002, and US-004 through `/delegate`. Ship with `DEMOS_PLAYLIST_URL` empty. Never commit a placeholder or test URL.
- US-003 stays open. The operator must first create the playlist and three videos.
- Approved: the push of this branch and one non-draft pull request to `master`. Not approved: a merge or a deployment.
- Still in force: the communication boundary and the guard rule, for the advisor and each worker.
- The advisor does not run `next.sh --claim`. The claim arms a Stop hook that escalates to the supervisor, and the communication boundary forbids that message.
- After approval, the advisor closed these round 3 gaps in `prd.md`: the commit and push steps, the GitHub access prerequisite, and the numbered browser check in US-002. This edit is not graded.

## Blocked: production build memory, 2026-12-22

- US-001 is accepted at `d59b42e`. The US-002 code is at `4744273` and is not accepted. US-004 did not start.
- `npm run build` was killed for memory three times (exit 137): two worker runs with a 1536 MB heap cap, and one advisor run with a 1024 MB heap cap. The kernel log shows `next-build` at 1.5 GB to 1.8 GB. The host has 3.9 GB and no swap, and other sessions hold about 1.4 GB.
- This is not a code failure. The checks that need no build pass.
- Needed decision: allow temporary swap, free memory on the host, or name a larger machine for the build and browser checks.
- Next step after the decision: run the US-002 build and serve cycles on `4744273`, then US-004, the review, and the pull request.
- Nothing is pushed.

## Resolved: production build memory, 2026-12-22

- The supervisor added a temporary 2 GB swap file (`/swapfile-advisors-temp`) and freed disk. The supervisor owns that file. Do not remove it.
- The advisor removed `blocked` from `prd.json`. The next step is the US-002 build and serve cycles on `4744273`.

## Operator decision: placeholder playlist, 2026-12-22

- The supervisor relayed this decision during the US-004 check. Ship `https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_`, the public playlist "Coding" of the operator, until the Mifune Demos playlist exists. The `si` parameter is removed on purpose.
- The decision replaces the empty committed value, the ban on a placeholder URL, and D1 and D3 as conditions to show the link. The link is visible when the pull request merges.
- The hidden behavior for an empty value stays, with its test. The link text stays.
- US-003 is now the later swap to the Mifune Demos playlist, and stays open for the operator. US-005 is the config edit and its evidence.
- The communication boundary, the guard rule, and the limit on a merge or a deployment stay in force.

## State at close, 2026-12-22

- US-001, US-002, US-004, and US-005 are accepted. The independent review of `a3468ba` has no finding.
- Pull request 169 to `master` holds the work. The operator owns the merge.
- US-003 stays open for the operator.

## Operator decision: environment variable and link text, 2026-12-22

- The supervisor relayed the operator approval of pull request 169 for production with two changes, both in this pull request.
- The link text is `Watch on YouTube` while the placeholder playlist is in use.
- `DEMOS_PLAYLIST_URL` sets the URL. The operator fixed this name and adds the variable in Vercel. The advisor changes no Vercel setting.
- Not set: the committed default. Empty: no link. A playlist URL: the reduced URL. Any other value: a failed build.
- The swap is a variable change and a redeploy. The rollback is an empty value and a redeploy. US-006 holds the work.
- The supervisor verifies and merges. The communication boundary and the guard rule stay in force.

## State at second close, 2026-12-22

- US-006 is accepted. The second independent review confirmed each repair at `740673f`.
- The supervisor verifies and merges pull request 169. The operator adds `DEMOS_PLAYLIST_URL` in Vercel.
- US-003 stays open for the operator.
