# PRD: Test the pre-paint theme script

Status: DRAFT

## User Stories

### US-001: Execute the theme script in the test suite

**Description:** As a maintainer, I want `npm test` to execute the emitted theme script so that a theme defect fails the suite.

**Acceptance Criteria:**

- [ ] `node --test src/lib/time-of-day-theme.test.ts` exits 0 with `fail 0`, `skipped 0`, and `todo 0`. (D1)
- [ ] The test file imports `buildTimeOfDayThemeScript`, runs its return value, and holds no copy of the script text. (D1)
- [ ] For each group name `G` in `resolved theme`, `data-theme-auto attribute`, `storage writes`, and `agreement with the resolvers`, `node --test --test-name-pattern="G" src/lib/time-of-day-theme.test.ts` exits 0, and the output names `G`. (D2, D3, D4, D5)
- [ ] The test file holds each scenario and each row of the Test Plan. (D2, D3, D4, D5)
- [ ] `npm test` exits 0, and the output names the four groups. `npm run lint` exits 0. (D7)
- [ ] `git diff --name-only origin/master...HEAD -- . ':!.agro/tasks'` prints exactly `package.json` and `src/lib/time-of-day-theme.test.ts`. The `package.json` diff changes only the `test` script. (D8)

### US-002: Prove that each group can fail

**Description:** As a reviewer, I want one red run for each group so that I know that each group is a gate.

**Acceptance Criteria:**

- [ ] For each break B1 to B5, `node --test src/lib/time-of-day-theme.test.ts` exits 1, and only the group that the break names fails. (D6)
- [ ] After each restore, `git diff --exit-code src/lib/time-of-day-theme.ts` exits 0. (D6)
- [ ] `.agro/tasks/theme-script-test/evidence/red-runs.md` holds the source diff, the command, the failing group, and the exit code of each break. (D6)
- [ ] `git log --oneline origin/master..HEAD -- src/lib/time-of-day-theme.ts` prints nothing. (D6)

## Summary

Issue 58 asks for a test of the string that `buildTimeOfDayThemeScript()` returns. The issue asks for vitest. The repository now has a `node --test` suite, and CI runs it. The plan adds one test file to that suite.

## Open Questions

- OD-1: which runner does the test use? A. `node:test`. B. vitest. Recommendation: A.

## Lessons
