# Deviations in Phase 1, for the PR Lessons section

- The secret guard denied two advisor commands. The first held a check for whether `NODE_AUTH_TOKEN` was set. The second was a `gh api` deployments query with a jq filter on the environment field. The advisor removed each denied part. `gh pr checks` gave the preview state.
- A hook denied one read command of PRD grader R1-G3, because the script read an environment variable. The grader removed that read and used `git show`.
- The PRD baseline round and the full PRD draft came before the spec converged.
- The task has two grading folders, `grading/spec` and `grading/prd`, because it has two artifacts.
- The operator decided the 4 questions during the loop, so both rubrics moved to version 2 with a new baseline.
