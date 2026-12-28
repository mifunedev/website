# PRD: Test the pre-paint theme script

Status: DRAFT

## User Stories

### US-001: Execute the theme script in the test suite

**Description:** As a maintainer, I want `npm test` to execute the emitted theme script so that a wrong theme, a wrong attribute, a storage write, or a drift from the resolvers fails the suite.

**Acceptance Criteria:**

- [ ] `node --test src/lib/time-of-day-theme.test.ts` exits 0 with `fail 0`, `skipped 0`, and `todo 0`. (D1)
- [ ] The output names the groups `resolved theme`, `data-theme-auto attribute`, `storage writes`, and `agreement with the resolvers`. (D2, D3, D4, D5)
- [ ] `npm test` exits 0, and its output names the four groups. (D7)
- [ ] The diff outside `.agro/tasks` holds only `package.json` and `src/lib/time-of-day-theme.test.ts`. (D8)

### US-002: Prove that each group can fail

**Description:** As a reviewer, I want one red run for each group so that I know that each group is a gate.

**Acceptance Criteria:**

- [ ] For each break of the plan, `node --test src/lib/time-of-day-theme.test.ts` exits 1 and names the expected group. (D6)
- [ ] After each restore, `git diff --exit-code src/lib/time-of-day-theme.ts` exits 0. (D6)

## Summary

Issue 58 asks for a test of the string that `buildTimeOfDayThemeScript()` returns. The issue asks for vitest. The repository now has a `node --test` suite, and CI runs it. The plan adds one test file to that suite.

## Open Questions

- OD-1: which runner does the test use? A. `node:test`. B. vitest. Recommendation: A.

## Lessons
