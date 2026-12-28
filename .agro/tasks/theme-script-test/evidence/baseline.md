# Baseline

- CI baseline of the unchanged code: green at the plan commit `1aa22b6`. The job runs the test, lint, check, and build steps. Run: https://github.com/mifunedev/website/actions/runs/52243554210
- Local baseline: `npm test` and `npm run lint` have not run. They need installed dependencies. The operator runs the install, and the supervisor confirms it.
