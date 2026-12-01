# Manual review evidence — website free-tier policy update

- **Branch:** `task/116-free-tier-policy-update`
- **Tested revision:** `1bc83a9`
- **Shape:** Server, CLI, or API

## A. Unit and script test suite

- **Prerequisites:** Checkout of `mifunedev/website` on `task/116-free-tier-policy-update` with dependencies installed (`node_modules/` present).
- **Location:** sandbox, local (`/home/exedev/.agro/workspaces/harness/projects/mifunedev/website/.worktrees/task/116-free-tier-policy-update`).

1. Run the test suite:

   ```bash
   npm test
   ```

   Observed output (trimmed):

   ```text
   > client@0.1.0 test
   > node --test src/lib/analytics-consent.test.ts scripts/oh-source.test.mjs scripts/sync-agro-docs.test.mjs scripts/sync-external-scripts.test.mjs scripts/build-oh-cli.test.mjs scripts/prebuild.test.mjs scripts/check-docs-drift.test.mjs scripts/check-ste.test.mjs
   ...
   ℹ tests 101
   ℹ suites 0
   ℹ pass 101
   ℹ fail 0
   ℹ cancelled 0
   ℹ skipped 0
   ℹ todo 0
   ℹ duration_ms 1296.131907
   ```

   Expected exit status: `0`.

## B. ESLint check

- **Prerequisites:** Same checkout with dependencies installed.
- **Location:** sandbox, local.

1. Run the linter:

   ```bash
   npm run lint
   ```

   Observed output:

   ```text
   > client@0.1.0 lint
   > eslint .
   ```

   Expected exit status: `0`.

## C. Docs drift check

- **Prerequisites:** Same checkout with dependencies installed.
- **Location:** sandbox, local.

1. Run the retired-reference docs drift checker:

   ```bash
   npm run check:docs-drift
   ```

   Observed output:

   ```text
   > client@0.1.0 check:docs-drift
   > node scripts/check-docs-drift.mjs

   [docs-drift] PASS — 128 file(s) under content/docs/, posts/, src/ (skipping content/docs/agro/), no retired references
   ```

   Expected exit status: `0`.

## D. Simplified Technical English (STE) check and failure path

- **Prerequisites:** Same checkout with dependencies installed, network access for `npm run check:ste` to download the pinned STE checker from `mifunedev/agro@v0.41.1`, and the local STE checker at `/home/exedev/.agro/workspaces/harness/.agro/skills/ste/scripts/ste-check.sh` for the temp-file failure path.
- **Location:** sandbox, local.

1. Run the repository STE check:

   ```bash
   npm run check:ste
   ```

   Observed output:

   ```text
   > client@0.1.0 check:ste
   > node scripts/check-ste.mjs

   [ste] https://raw.githubusercontent.com/mifunedev/agro/v0.41.1/.agro/skills/ste/scripts/ste-check.sh
   [ste] 30 file(s) under posts/, content/docs/ (skipping content/docs/agro/)
   ste-check: no findings in 30 file(s). Two defects escape every detector: a condition that trails the action it guards (question 4), and a sentence that opens with a pronoun naming no antecedent (question 7). Run the 10-question check in /tmp/website-ste-FGDLae/SKILL.md.
   ```

   Expected exit status: `0`.

2. Failure path. Create a fresh temporary Markdown file under `/tmp` containing hedges, non-approved wording, and passive voice, then run the STE checker against it:

   ```bash
   printf '# Test\n\nThis feature should probably be utilized in order to facilitate better outcomes.\n' > /tmp/website-ste-fail-test.md && bash /home/exedev/.agro/workspaces/harness/.agro/skills/ste/scripts/ste-check.sh /tmp/website-ste-fail-test.md
   ```

   Observed error output:

   ```text
   /tmp/website-ste-fail-test.md:3: HEDGE remove the hedge "probably"
   /tmp/website-ste-fail-test.md:3: HEDGE remove the hedge "should probably"
   /tmp/website-ste-fail-test.md:3: WORD replace the non-approved word "facilitate"
   /tmp/website-ste-fail-test.md:3: WORD replace the non-approved word "in order to"
   /tmp/website-ste-fail-test.md:3: PASSIVE rewrite in the active voice with a named actor
   ste-check: 5 finding(s) in 1 file(s). Standard: /home/exedev/.agro/workspaces/harness/.agro/skills/ste/SKILL.md
   ```

   Expected exit status: `1`.

3. Cleanup. Remove the temporary file and verify that it is gone:

   ```bash
   rm -f /tmp/website-ste-fail-test.md && test ! -e /tmp/website-ste-fail-test.md && echo "CLEANUP_OK: /tmp/website-ste-fail-test.md removed"
   ```

   Observed output:

   ```text
   CLEANUP_OK: /tmp/website-ste-fail-test.md removed
   ```

   Expected exit status: `0`.

## E. Production build and working-tree check

- **Prerequisites:** Same checkout with dependencies installed and network access for `prebuild` (`mifunedev/agro@v0.41.1`).
- **Location:** sandbox, local.

1. Run the production build (including `prebuild` regeneration of `public/llm.txt`):

   ```bash
   npm run build
   ```

   Observed output (trimmed):

   ```text
   > client@0.1.0 prebuild
   > node scripts/prebuild.mjs

   [prebuild] pinned AGRO_SCRIPTS_REF=v0.41.1
   Generated llm.txt at /home/exedev/.agro/workspaces/harness/projects/mifunedev/website/.worktrees/task/116-free-tier-policy-update/public/llm.txt
   [sync-agro-docs] wrote content/docs/agro/ <- https://github.com/mifunedev/agro/archive/v0.41.1.tar.gz (mifunedev/agro@v0.41.1, 35 pages)
   [sync-scripts] wrote public/install.sh <- https://github.com/mifunedev/agro/releases/download/v0.41.1/install.sh (mifunedev/agro@v0.41.1, 10537 bytes)
   [sync-scripts] wrote public/get-agro.sh <- https://github.com/mifunedev/agro/releases/download/v0.41.1/install.sh (mifunedev/agro@v0.41.1, 10537 bytes)
   [build-oh-cli] wrote agro.js <- https://github.com/mifunedev/agro/releases/download/v0.41.1/agro.js (mifunedev/agro@v0.41.1, 440151 bytes)

   > client@0.1.0 build
   > next build --webpack

   ▲ Next.js 16.4.6 (webpack)
   [MDX] generated files in 10.41636299999982ms
   ✓ Compiled successfully in 18.4s
   ✓ Finished TypeScript in 3.9s
   ✓ Collecting page data using 1 worker in 1207ms
   ✓ Generating static pages using 1 worker (84/84) in 4.1s
   ✓ Collecting build traces in 6.7s
   ✓ Finalizing page optimization in 6.7s
   ```

   Expected exit status: `0`.

2. Confirm `git status` shows no unintended dirty files from the build:

   ```bash
   git status
   ```

   Observed output:

   ```text
   On branch task/116-free-tier-policy-update
   Your branch is ahead of 'origin/task/116-free-tier-policy-update' by 5 commits.
     (use "git push" to publish your local commits)

   nothing to commit, working tree clean
   ```

   Expected exit status: `0`.
