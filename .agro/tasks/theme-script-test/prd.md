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

All citations are to mifunedev/website at `6372153`.

Issue 58 asks for a test of the string that `buildTimeOfDayThemeScript()` returns. The script encodes the rule of the pure resolvers a second time by hand (`src/lib/time-of-day-theme.ts:20`, `:27`, `:51`). No test file reads the module (`git grep -n time-of-day-theme 6372153 -- src scripts`).

Two issue claims are no longer true:

- "No test framework at all": the `test` script runs `node --test` on 27 files (`package.json:18`).
- "No `test` script in `package.json`": the same line holds the script, and CI runs it on each pull request to master (`.github/workflows/ci.yml:3-6`, `:37-38`).

The plan adds one `node:test` file and adds its path to `package.json:18`. That path is the full CI wiring, because the script lists each file by path. No workflow edit is necessary.

The automatic path has zero storage writes today. The only write is the migration of a legacy explicit choice (`src/lib/time-of-day-theme.ts:43`). A changed value on the automatic path changes the theme of each other open tab (`.agro/tasks/strip-code-comments/prd.md:144`).

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/lib/time-of-day-theme.ts:30-61` | `buildTimeOfDayThemeScript` | The script under test. No committed change. |
| `src/lib/time-of-day-theme.ts:19-28` | `resolveTimeOfDayTheme`, `resolveAutoTheme` | The expected values of the agreement group |
| `src/lib/time-of-day-theme.ts:14-17` | `THEME_COLORS` | The expected `theme-color` content of the completion check |
| `src/lib/time-of-day-theme.test.ts` | New file | The four groups |
| `package.json:18` | `test` script | Add one path |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `npm test` | Extend | The output gains four group names |

## Storage

N/A. The test uses a stub of `localStorage` and keeps no state.

## Architectural Decisions

- The test runs the script with `vm.runInNewContext` from `node:vm`. The context is also its own `window`.
- The context supplies `localStorage`, `Date`, `matchMedia`, and `document`. JavaScript built-ins stay available. A browser global that the context does not supply makes the script stop early, so the completion check fails.
- `new Date().getHours()` returns the scenario hour. `matchMedia(query).matches` is true only for `(prefers-color-scheme: dark)` in a scenario with OS dark.
- `document.documentElement` has a class set that starts with `light` and `dark`, an attribute map, and a `style` object. The script calls `classList.remove`, `classList.add`, and `setAttribute`.
- `document.querySelector` returns a meta stub only for `meta[name="theme-color"]`. The meta stub has `setAttribute`. Its `content` starts as `#000000`, the value in `src/app/layout.tsx:87`. That value is not a theme color, so the completion check cannot pass before the script runs.
- `localStorage` is a `Proxy` over a map. The proxy records `setItem`, `removeItem`, `clear`, property assignment, and property deletion. The proxy never throws, because the script hides a throw.
- Completion check: in each run of the script, the `theme-color` content equals `THEME_COLORS` for the applied theme. The last statement of the script sets that content (`src/lib/time-of-day-theme.ts:57-58`). An error in the script reaches the outer catch (`:59`), and zero writes then have no meaning.
- The inner catch (`:38`) hides a storage access error, and the script continues with zero writes. S5 and S6 fail in that case, because each one requires one write.
- The four group names are `describe` titles. A `--test-name-pattern` with no match exits 0, so each check also requires the name in the output.

### Breaks for US-002

Each break is one uncommitted edit to `src/lib/time-of-day-theme.ts`. `git restore src/lib/time-of-day-theme.ts` removes it.

| Break | Edit | Only this group fails | Reason |
|---|---|---|---|
| B1 | Line 1: `7` → `8` | `resolved theme` | Hour 7 becomes dark. The resolvers use the same constant, so agreement stays green. |
| B2 | Delete line 52 | `data-theme-auto attribute` | The theme is right, and the attribute is absent. |
| B3 | After line 52, add `"if(s)s.setItem(C,t);",` | `storage writes` | The write restores the defect that commit `8bfe415` removed. |
| B4 | After line 52, add `"if(s)s[C]=t;",` | `storage writes` | The same defect with no `setItem` call. |
| B5 | Line 51: `h<DAY)` → `h<DAY\|\|h===12)` | `agreement with the resolvers` | Only the script changes, at an hour that S1 to S9 do not use. |

In B5, the table escapes each pipe. The source edit is `h<DAY||h===12)`.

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

## Design Principles

- Test the shipped string, not a copy of it.
- Pin the boundaries with literals, so that a wrong constant cannot move the test and the script together.
- A test that cannot fail is not a gate.
- Tracked code has no explanatory comments.

## Out of Scope

- jsdom, a browser layer, and an e2e layer.
- A change to `src/lib/time-of-day-theme.ts`, the theme rules, the CI workflow, or branch protection. A real defect in the script goes to the operator.
- A test of `ThemeProvider`, next-themes, or the script order in the HTML.
- A scenario for unavailable storage. The issue and PR 54 do not list it, and `s=null` skips each storage call (`src/lib/time-of-day-theme.ts:38-39`).
- The files of issue 86 (UTM tags on Console links).
- An agent-browser journey: the change has no screen. US-002 supplies the evidence.

## Open Questions

- OD-1: which runner does the test use? Item 1 of the issue says "Add vitest".
  - A. `node:test` (recommended). The issue asks for vitest because the repository had no runner. The repository now has one, and CI runs it.
  - B. vitest. Effect: one new development dependency, a lockfile change, a second runner next to 27 `node:test` files, and a second command in `npm test`. The operator then changes D1 to D8 of `target.md`.

## Acceptance Criteria

- [ ] Each criterion of US-001 and US-002 passes in the task worktree when the advisor runs it. (D1 to D6, D8)
- [ ] The `Test` step of the CI run on the PR head names the four groups, and the CI check is green. (D7)
- [ ] The PR body holds the output of each D-ID command under its D-ID. (D1 to D8)

## Lessons
