# Advisor Brief (Design Council + Graded Spec): YouTube Demos Playlist Placement (`mifunedev/website`)

## Mission
Determine the highest-leverage, cleanest place and design on `mifunedev/website` to link visitors to a **Mifune Demos playlist** on **`https://www.youtube.com/@ryaneggz`** (where the operator will publish product demos), using a **3-worker `/council`** for design consensus followed by a **`/grade`** loop until the advisor's convergence threshold is satisfied.

## Requirements
1. **3-Worker Design Council (`/council`):**
   - Spawn **3 independent workers** with distinct lenses grounded in the current `mifunedev/website` codebase (`src/app/`, `src/components/`, `src/config/`, `content/docs/`, navigation, homepage, footer):
     - **Worker 1 — Conversion & Developer UX Designer:** Where do developers evaluating Mifune want to watch a 2-minute real demo, and what placement maximizes activation without adding clutter or competing with primary Sign-Up / Console CTAs?
     - **Worker 2 — Brand, Trust & Social-Proof Strategist:** How should the playlist link be framed (copy, visual treatment, icon/badge, channel/playlist attribution, accessibility, external-link affordance, STE/tone alignment with existing `mifunedev/website` voice)?
     - **Worker 3 — Minimalist / YAGNI Systems Engineer:** Single-source-of-truth config for the URL (so swapping `https://www.youtube.com/@ryaneggz` → the exact `https://www.youtube.com/playlist?list=...` URL later is a 1-line edit in one config module, zero hardcoded duplicates across components/docs/llms.txt, passing all existing `check:docs-drift`, `check:ste`, `check:pricing-drift`, `npm test`, and `npm run build` gates).
   - Synthesize one grounded **Council Brief** at `.agro/tasks/youtube-demos-playlist/council.md`.
2. **Spec Artifacts (`/prd`):**
   - Based on the 3-worker council consensus, write:
     - `.agro/tasks/youtube-demos-playlist/prd.md` (STE-clean, `.agro/skills/ste/scripts/ste-check.sh` exit `0`, clear user stories, binary acceptance criteria, manual visual evidence story, and open operator decisions — e.g., exact playlist URL once created).
     - `.agro/tasks/youtube-demos-playlist/prd.json` (valid JSON, `jq empty` exit `0`, `branchName: "feat/youtube-demos-playlist"`).
3. **Grade to Convergence (`/grade`):**
   - Run `/grade` on the spec artifacts (`council.md`, `prd.md`, `prd.json`) in measured rounds until the `/grade` convergence threshold is satisfied (keep `prd.md` STE-clean and `prd.json` valid).

## Hard Constraints
- Work from this harness folder ON `projects/mifunedev/website/.worktrees/feat/youtube-demos-playlist` (branch `feat/youtube-demos-playlist` from `origin/master`).
- **Spec + Council + Grade only:** Do **NOT** edit website application code or open a PR yet.
- **Stop condition:** When the 3-worker council is synthesized and `/grade` has converged, stop at:
  `Outcome: STOP-GRADED — YouTube demos spec converged, awaiting operator approval`
