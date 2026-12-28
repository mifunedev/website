# Baseline

- CI baseline of the unchanged code: green at the plan commit `1aa22b6`. The job runs the test, lint, check, and build steps. Run: https://github.com/mifunedev/website/actions/runs/52243554210
- No local baseline ran before US-001, because the install was not complete. After US-001, `npm test` and `npm run lint` exit 0 in the task worktree, so no baseline failure exists.
