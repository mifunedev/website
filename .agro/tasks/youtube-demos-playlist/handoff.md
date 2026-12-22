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
