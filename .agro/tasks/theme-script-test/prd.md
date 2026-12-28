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

**Files:** `src/lib/time-of-day-theme.test.ts`, `package.json`

**Depends on:** none

### US-002: Prove that each group can fail

**Description:** As a reviewer, I want one red run for each group so that I know that each group is a gate.

**Acceptance Criteria:**

- [ ] For each break B1 to B5, `node --test src/lib/time-of-day-theme.test.ts` exits 1, and only the group that the break names fails. (D6)
- [ ] After each restore, `git diff --exit-code src/lib/time-of-day-theme.ts` exits 0. (D6)
- [ ] `.agro/tasks/theme-script-test/evidence/red-runs.md` holds the source diff, the command, the failing group, and the exit code of each break. (D6)
- [ ] `git log --oneline origin/master..HEAD -- src/lib/time-of-day-theme.ts` prints nothing. (D6)

**Files:** `.agro/tasks/theme-script-test/evidence/red-runs.md`

**Depends on:** US-001

## Summary

Issue 58 asks for a test of the string that `buildTimeOfDayThemeScript()` returns. The issue asks for vitest. The repository now has a `node --test` suite, and CI runs it. The plan adds one test file to that suite.

## Test Plan (TDD)

Each row is a scenario of `src/lib/time-of-day-theme.test.ts`. S1 to S4 are the automatic path.

| # | Stored keys | OS | Hour | Theme | Attribute | Writes |
|---|---|---|---|---|---|---|
| S1 | none | light | 3, 6, 18, 21 | dark | present | 0 |
| S2 | none | light | 7, 14, 17 | light | present | 0 |
| S3 | none | dark | 14 | dark | present | 0 |
| S4 | `theme=dark`, `theme-auto=dark` | light | 14 | light | present | 0 |
| S5 | `theme=dark`, `theme-auto=light` | light | 14 | dark | absent | 1: `theme-choice=dark` |
| S6 | `theme=light` | light | 21 | light | absent | 1: `theme-choice=light` |
| S7 | `theme-choice=dark` | light | 14 | dark | absent | 0 |
| S8 | `theme-choice=system` | dark | 14 | dark | absent | 0 |
| S9 | `theme-choice=system` | light | 21 | light | absent | 0 |

| Group | Assertions |
|---|---|
| `resolved theme` | S1 to S9. The class set holds exactly the literal theme. `style.colorScheme` equals the literal theme. |
| `data-theme-auto attribute` | S1 to S9. A present attribute equals the applied theme, not a literal. |
| `storage writes` | Zero entries for 24 hours × 2 OS preferences with no stored key, for S4, and for S7 to S9. One `setItem` of `theme-choice` for S5 and for S6. A probe script performs `setItem`, `removeItem`, `clear`, a property assignment, and a property deletion, and the recorder holds five entries. |
| `agreement with the resolvers` | 48 rows against `resolveAutoTheme(hour, prefersDark)`. The 24 OS-light rows also match `resolveTimeOfDayTheme(hour)`. |

## Open Questions

- OD-1: which runner does the test use? A. `node:test`. B. vitest. Recommendation: A.

## Lessons
