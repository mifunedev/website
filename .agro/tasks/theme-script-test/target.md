# Target: theme-script-test

Contract: mifunedev/website issue 58, "Suggested scope" items 1 to 3, "Not in scope", and the issue comment.
Evidence base: mifunedev/website at `63721532bbbd268526112c34c01420c3749b010b` (master).
Frozen before the first draft of the spec and the plan. Only the operator changes this file.

## Outcome

`npm test` executes the string that `buildTimeOfDayThemeScript()` returns. The command fails when the script applies a wrong theme or sets a wrong `data-theme-auto` attribute. The command also fails when the script writes to storage on the automatic path, or disagrees with the pure resolvers.

## Definition of Done

Each command runs from the root of the task worktree. `$T` is `src/lib/time-of-day-theme.test.ts`.

| ID | Requirement | Command or observation | Expected result |
|---|---|---|---|
| D1 | The test executes the emitted script under stub globals | `node --test $T` | Exit 0. `fail 0`, `skipped 0`, `todo 0`. The test imports `buildTimeOfDayThemeScript` and runs its return value. The test holds no copy of the script text |
| D2 | Group `resolved theme` pins literal themes | `node --test --test-name-pattern="resolved theme" $T` | Exit 0. The group covers OS light at hours 3, 6, 7, 14, 17, 18, and 21, and OS dark at hour 14. The group also covers the explicit, `system`, and legacy scenarios of PR 54 |
| D3 | Group `data-theme-auto attribute` pins the attribute | `node --test --test-name-pattern="data-theme-auto attribute" $T` | Exit 0. The attribute equals the theme on the automatic path. The attribute is absent for an explicit choice, for `system`, and for a migrated legacy choice |
| D4 | Group `storage writes` pins the key invariant | `node --test --test-name-pattern="storage writes" $T` | Exit 0. Zero writes for 24 hours × 2 OS preferences, and for the legacy automatic seed. The recorder sees `setItem`, `removeItem`, `clear`, property assignment, and property deletion. A legacy explicit choice records exactly one write, so the recorder is not blind |
| D5 | Group `agreement with the resolvers` compares both encodings of the rule | `node --test --test-name-pattern="agreement with the resolvers" $T` | Exit 0. The applied theme equals `resolveAutoTheme(hour, prefersDark)` in 48 of 48 rows, and equals `resolveTimeOfDayTheme(hour)` in the 24 OS-light rows |
| D6 | Each group can fail | For each group, apply a deliberate, uncommitted break to `src/lib/time-of-day-theme.ts`, run `node --test $T`, and restore the file | Each run exits 1 and names the group of that break. After each restore, `git diff --exit-code src/lib/time-of-day-theme.ts` exits 0 |
| D7 | The suite and CI run the new test | `npm test`, and the `Test` step of the CI run on the PR head | `npm test` exits 0. The CI log shows the four group names. The CI check is green, with its lint and build steps |
| D8 | The change stays minimal | `git diff --name-only origin/master...HEAD -- . ':!.agro/tasks'` | Exactly `package.json` and `src/lib/time-of-day-theme.test.ts`. The `package.json` diff changes only the `test` script. No dependency changes |

A run in which the script stops early in its own `catch` records zero writes. For that reason, each D4 row also proves that the script ran to its last statement.

D8 depends on operator decision OD-1: item 1 of the issue names vitest, and the repository already has a `node --test` suite that CI runs. If the operator chooses vitest, the operator changes D1 to D8.

## Non-goals

- No jsdom, no browser layer, and no e2e layer.
- No change to `src/lib/time-of-day-theme.ts` or to the theme rules.
- No test of `ThemeProvider`, next-themes, or the script order in the HTML.
- No change to a file that issue 86 owns (UTM tags on Console links).
- No change to branch protection or to the CI workflow.
