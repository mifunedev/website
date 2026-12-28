# PRD: Test the pre-paint theme script

Status: APPROVED

The operator approved this plan on 2026-12-28. The supervisor relayed the approval. The approval covers Phase 2 of this task only. The merge stays with the operator.

## User Stories

### US-001: Execute the theme script in the test suite

**Description:** As a maintainer, I want `npm test` to execute the emitted theme script so that a theme defect fails the suite.

**Acceptance Criteria:**

- [x] `node --test src/lib/time-of-day-theme.test.ts` exits 0 with `fail 0`, `skipped 0`, and `todo 0`. (D1)
- [x] The test file imports `buildTimeOfDayThemeScript` and runs its return value. `grep -c "function(){try" src/lib/time-of-day-theme.test.ts` prints `0`. (D1)
- [x] For each group name `G` in `resolved theme`, `data-theme-auto attribute`, `storage writes`, and `agreement with the resolvers`, `node --test --test-name-pattern="G" src/lib/time-of-day-theme.test.ts` exits 0, and the output names `G`. (D2, D3, D4, D5)
- [x] Each scenario test title starts with its ID. (D2, D3, D4)
- [x] The output of `node --test src/lib/time-of-day-theme.test.ts` names S1 to S10 under `resolved theme`. (D2)
- [x] The output of `node --test src/lib/time-of-day-theme.test.ts` names S1 to S10 under `data-theme-auto attribute`. (D3)
- [x] The output of `node --test src/lib/time-of-day-theme.test.ts` names S4 to S10, `48 rows`, and `recorder probe` under `storage writes`. (D4)
- [x] The output of `node --test src/lib/time-of-day-theme.test.ts` names `48 rows` under `agreement with the resolvers`. (D5)
- [x] `npm test` exits 0, and the output names the four groups. `npm run lint` exits 0. (D7)
- [x] `git diff --name-only origin/master...HEAD -- . ':!.agro/tasks'` prints exactly `package.json` and `src/lib/time-of-day-theme.test.ts`. The `package.json` diff changes only the `test` script. (D8)

**Files:** `src/lib/time-of-day-theme.test.ts`, `package.json`

**Depends on:** none

### US-002: Prove that each group can fail

**Description:** As a reviewer, I want one red run for each group so that I know that each group is a gate.

**Acceptance Criteria:**

- [x] For each break B1 to B5, `node --test src/lib/time-of-day-theme.test.ts` exits 1, and only the group that the break names fails. (D6)
- [x] After each restore, `git diff --exit-code src/lib/time-of-day-theme.ts` exits 0. (D6)
- [x] `.agro/tasks/theme-script-test/evidence/red-runs.md` holds the source diff, the command, the failing group, and the exit code of each break. (D6)
- [x] `git log --oneline origin/master..HEAD -- src/lib/time-of-day-theme.ts` prints nothing. (D6)

**Files:** `.agro/tasks/theme-script-test/evidence/red-runs.md`

**Depends on:** US-001

## Summary

All citations are to mifunedev/website at `6372153`.

Issue 58 asks for a test of the string that `buildTimeOfDayThemeScript()` returns. The script encodes the rule of the pure resolvers a second time by hand (`src/lib/time-of-day-theme.ts:20`, `:27`, `:51`). No test file reads the module (`git grep -n time-of-day-theme 6372153 -- src scripts`).

Two issue claims are no longer true:

- "No test framework at all": the `test` script runs `node --test` on 27 files (`package.json:18`).
- "No `test` script in `package.json`": the same line holds the script, and CI runs it on each pull request to master (`.github/workflows/ci.yml:3-6`, `:37-38`).

The plan adds one `node:test` file and adds its path to `package.json:18`. The edit inserts `src/lib/time-of-day-theme.test.ts` after `src/lib/analytics-events.test.ts`. That path is the full CI wiring, because the script lists each file by path. No workflow edit is necessary.

The automatic path has zero storage writes today. The only write is the migration of a legacy explicit choice (`src/lib/time-of-day-theme.ts:43`). A changed value on the automatic path changes the theme of each other open tab (`.agro/tasks/strip-code-comments/prd.md:144`).

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/lib/time-of-day-theme.ts:30-61` | `buildTimeOfDayThemeScript` | The script under test |
| `src/lib/time-of-day-theme.ts:19-28` | `resolveTimeOfDayTheme`, `resolveAutoTheme` | The expected values of the agreement group |
| `src/lib/time-of-day-theme.ts:14-17` | `THEME_COLORS` | The expected values of the completion check |
| `src/lib/time-of-day-theme.test.ts` | New file | The test |
| `package.json:18` | `test` script | The list of suite files |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `npm test` | Extend | The suite runs 28 files |

## Storage

N/A. The test uses a stub of `localStorage` and keeps no state.

## Architectural Decisions

- The test runs the script with `vm.runInNewContext` from `node:vm`. The context is also its own `window`.
- The context supplies `localStorage`, `Date`, `matchMedia`, and `document`. JavaScript built-ins stay available. An unguarded use of a browser global that the context does not supply throws, so the completion check fails. A guarded read, such as `window.foo && ...`, continues with `undefined`.
- `new Date().getHours()` returns the scenario hour. `matchMedia(query).matches` is true only for `(prefers-color-scheme: dark)` in a scenario with OS dark.
- `document.documentElement` has a class set that starts with `light` and `dark`, an attribute map, and a `style` object. The script calls `classList.remove`, `classList.add`, and `setAttribute`.
- `document.querySelector` returns a meta stub only for `meta[name="theme-color"]`. The meta stub has `setAttribute`. Its `content` starts as `#000000`, the value in `src/app/layout.tsx:87`. That value is not a theme color, so the completion check cannot pass before the script runs.
- `localStorage` is a `Proxy` over a map. `getItem` returns `null` for an absent key, because the script compares with `null` (`src/lib/time-of-day-theme.ts:41`, `:43`). The proxy records `setItem`, `removeItem`, `clear`, property assignment, and property deletion. The proxy never throws, because the script hides a throw.
- Applied theme: the one theme class that remains in the class set after the run. `style.colorScheme` is a separate assertion of `resolved theme`.
- Completion check: in each run of the script, the `theme-color` content equals `THEME_COLORS` for the applied theme. The last statement of the script sets that content (`src/lib/time-of-day-theme.ts:57-58`). An error in the script reaches the outer catch (`:59`), and zero writes then have no meaning.
- The inner catch (`:38`) hides a storage access error, and the script continues with zero writes. S5 and S6 fail in that case, because each one requires one write.
- The four group names are `describe` titles. Each `--test-name-pattern` check also requires the name in the output, because a pattern can match no group.

### Breaks for US-002

Each break is one uncommitted edit to `src/lib/time-of-day-theme.ts`. `git restore src/lib/time-of-day-theme.ts` removes it.

| Break | Edit | Only this group fails | Reason |
|---|---|---|---|
| B1 | Line 1: `7` → `8` | `resolved theme` | Hour 7 becomes dark. The resolvers use the same constant, so agreement stays green. The attribute follows the applied theme, so its group stays green too. |
| B2 | Delete line 52 | `data-theme-auto attribute` | The theme is right, and the attribute is absent. |
| B3 | After line 52, add `"if(s)s.setItem(C,t);",` | `storage writes` | Commit `8bfe415` removed writes of `theme` and `theme-auto` on the automatic path. B3 restores that class of defect with a write of `theme-choice`. |
| B4 | After line 52, add `"if(s)s[C]=t;",` | `storage writes` | The same class of defect with no `setItem` call. |
| B5 | Line 51: `h<DAY)` → `h<DAY\|\|h===12)` | `agreement with the resolvers` | Only the script changes, at an hour that S1 to S10 do not use. |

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
| S10 | `theme-choice=light` | dark | 21 | light | absent | 0 |

Without S10, a loss of the `c==='light'` test (`src/lib/time-of-day-theme.ts:47`) passes each group.

Every run of the emitted script in every group includes the completion check. The recorder probe is not a run of the emitted script.

| Group | Assertions |
|---|---|
| `resolved theme` | S1 to S10. The class set holds exactly the literal theme. `style.colorScheme` equals the literal theme. |
| `data-theme-auto attribute` | S1 to S10. A present attribute equals the applied theme, not a literal. |
| `storage writes` | Zero entries for 24 hours × 2 OS preferences with no stored key, for S4, and for S7 to S10. One `setItem` of `theme-choice` for S5 and for S6. The `recorder probe` test runs a probe script. The recorder then holds exactly five entries: `setItem` of `theme-choice`, `removeItem` of `theme-choice`, `clear` with no key, property assignment of `theme-choice`, and property deletion of `theme-choice`. |
| `agreement with the resolvers` | 48 rows with no stored key: the applied theme equals `resolveAutoTheme(hour, prefersDark)`. The 24 OS-light rows also match `resolveTimeOfDayTheme(hour)`. |

## Design Principles

- Pin the boundaries with literals, so that a wrong constant cannot move the test and the script together.
- Tracked code has no explanatory comments.

## Out of Scope

- jsdom, a browser layer, and an e2e layer.
- A change to `src/lib/time-of-day-theme.ts`, the theme rules, the CI workflow, or branch protection. A real defect in the script goes to the operator.
- A test of `ThemeProvider`, next-themes, or the script order in the HTML.
- A scenario for unavailable storage. The issue and PR 54 do not list it, and `s=null` skips each storage call (`src/lib/time-of-day-theme.ts:38-39`).
- The files of issue 86 (UTM tags on Console links).
- An agent-browser journey: the change has no screen. US-002 supplies the evidence.

## Open Questions

None.

Decided by the operator on 2026-12-28:

- OD-1: the test uses the built-in `node:test` runner (option A). Item 1 of the issue says "Add vitest", because the repository had no runner. The repository now has one, and CI runs it. The rejected option B was vitest. D1 to D8 of `target.md` stand unchanged.

## Acceptance Criteria

- [x] Each criterion of US-001 and US-002 passes in the task worktree when the advisor runs it. (D1 to D6, D8)
- [x] The `Test` step of the CI run on the PR head names the four groups. The CI check is green, and its `Test`, `Lint`, and `Build` steps are green. (D7)
- [x] The PR body holds the output of each D-ID command under its D-ID. (D1 to D8)

## Lessons

1. **Two claims of the issue were out of date.** Evidence: `package.json:18` already ran `node --test` on 27 files, and CI ran that script. The operator chose `node:test` over vitest (OD-1). Outcome: fixed in this PR. The test uses the existing runner, and no dependency changes.
2. **Zero writes can pass with no meaning, because the script hides its own errors.** Evidence: the outer catch at `src/lib/time-of-day-theme.ts:59` stops the script in silence. Outcome: fixed in this PR. Each run checks that the script reached its last statement.
3. **A table can hold expectations that no test reads.** Evidence: the first version left S1 to S3 out of the `storage writes` loop. Their `writes` values had no effect. The simplification review found this defect. Outcome: fixed in this PR in `d9bc894`. All breaks ran again after the repair.
4. **The types `Scenario` and `Conditions` repeated two fields.** The simplification review found the repetition. Outcome: fixed in this PR in `d9bc894`.
5. **The proxy traps can use `Reflect`.** The simplification review proposed it. Outcome: dropped, because the change is cosmetic. The code review and the security check reported no important findings.
6. **A local build does not fit on this VM.** Evidence: `next build` used 2.2 GiB. The VM had 284 MiB available and no swap. The supervisor stopped the process with SIGTERM (exit 143) after the compile step. Outcome: dropped. The CI build is the evidence, as D7 requires.
7. **The run differed from the task procedures in four places.** Acceptance ran in the task worktree. The first brief forbids a branch switch in the main clone. No `pnpm install` ran, because the operator owned the install. US-002 ran before the acceptance of US-001. At that time, `npm test` and lint waited for the install. No `/escalate` ran, because the brief forbids that command. Outcome: dropped. The brief of this task set each difference.
8. **A guard blocked one planning command that named `.npmrc`.** The advisor removed that file from the command and did not read the file. Outcome: dropped. No workaround ran.
9. **One grader wrote a scratch file against its read-only brief.** The file held one `git show` output. No repository file changed. Outcome: dropped.
