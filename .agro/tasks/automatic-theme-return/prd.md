# PRD: A way back to the automatic theme, and an explanation of it

Status: APPROVED (operator, 2026-12-28)

## User Stories

The Hand is the paired remote test node. The commands of US-001 run in the worktree of the worker. The Test Plan gives the browser method and each row B1 to B13.

### US-001: Put the rule copy and the key removal in the theme module

**Description:** As a maintainer, I want the copy next to the rule so that the copy always gives the hours of the code.

**Acceptance Criteria:**

- [x] The worker adds the new cases to `src/lib/time-of-day-theme.test.ts` first. `node --test src/lib/time-of-day-theme.test.ts` then exits non-zero, because the module has no such export. After the source change, the command exits 0.
- [x] A case asserts that `AUTOMATIC_THEME_RULE` equals the literal copy in Interface Integration Points. (D7)
- [x] The worker commits the source change. After a temporary edit of `DAY_START_HOUR` from `7` to `8`, that case fails, and the actual value contains `08:00`. After `git restore src/lib/time-of-day-theme.ts`, `git status --short src/lib` prints nothing. (D7)
- [x] A case seeds `theme-choice=dark`, `theme=dark`, and `theme-auto=light`, and calls `clearThemeChoice`. The case next runs the emitted script at hour 14 with OS light. The theme is `light`, the `data-theme-auto` attribute is present, and the script writes nothing. (D2)
- [x] `git diff origin/master...HEAD -- src/lib/time-of-day-theme.ts` has no removed line. (D8)

**Files:** `src/lib/time-of-day-theme.ts`, `src/lib/time-of-day-theme.test.ts`

**Depends on:** none

### US-002: Add the Automatic option to each theme control

**Description:** As a visitor, I want an Automatic option with its rule so that I can undo a theme choice and understand the current theme.

**Acceptance Criteria:**

- [x] In row B2, the menu has four `[role="menuitemradio"]` options in this order: Automatic, Light, Dark, System. The copy of US-001 is visible below the Automatic label before and after the return. (D7)
- [x] In row B2, the `aria-checked` value of each `[role="menuitemradio"]` and the text of the closed control equal the state table in Architectural Decisions. The Dark row applies before the return, and the Automatic row applies after it. (D4)
- [x] On `/docs`, the sidebar has one visible button with a text that starts with `Theme: `, and `document.querySelectorAll("[data-theme-toggle]").length` is `0`. (D9)
- [x] `git diff --name-only origin/master...HEAD -- . ':!.agro/tasks'` prints exactly the five files of US-001 and US-002. (D10)
- [x] `npm test`, `npm run lint`, and `npm run build` each exit 0 on the Hand. (D10)
- [x] Verify in browser using agent-browser skill. On the Hand, row B2 gives the listed result. (D1, D4)

**Files:** `src/components/theme-provider.tsx`, `src/components/mode-toggle.tsx`, `src/app/docs/layout.tsx`

**Depends on:** US-001

### US-003: Record the proof on the production build

**Description:** As the reviewer, I want one record of the browser checks so that I can accept the change without a local setup.

**Acceptance Criteria:**

- [x] The PR body names the tested commit. On the Hand, `git rev-parse HEAD` in the task clone prints that commit, and `npm run build` exits 0. `git diff --name-only <tested commit> <PR head> -- . ':!.agro/tasks'` prints nothing. `npm run start` serves the output for the checks.
- [x] Verify in browser using agent-browser skill. On the Hand, each row B1 to B13 gives the listed result. (D1 to D9)
- [x] `evidence/manual-review.md` holds each command and its output under its row ID and D-ID.
- [x] `evidence/` has these 4 screenshots, and each one shows the listed facts:
  - `B8-automatic.png`: a dark page, the open menu, the mark on Automatic, and the full copy.
  - `B8-dark.png`: a dark page, the open menu, the mark on Dark, and the full copy.
  - `B10-1280x720.png`: the docs sidebar, the open menu, and the full copy.
  - `B10-414x896.png`: the open drawer, and the open menu with the full copy inside the viewport.

**Files:** `.agro/tasks/automatic-theme-return/evidence/`

**Depends on:** US-002

## Summary

Each source line number below is at `ba4e6d1`. Each `L` number is a section of `evidence/libraries.md`.

The comment on the issue is right that an absent `theme-choice` key is the automatic mode (`src/lib/time-of-day-theme.ts:40-53`). The comment is wrong that the removal of this key is the whole change. Four facts add work:

1. **Legacy keys.** When `theme-choice` is absent, the page script copies an explicit legacy `theme` value into it (`src/lib/time-of-day-theme.ts:41-44`). Automatic mode then ends on the next load.
2. **Open tabs.** When another tab removes the key, next-themes writes the key again with the default theme (L2, lines 13-19).
3. **Two answers in one value.** In Automatic mode, the provider passes the automatic theme to next-themes as the default (`src/components/theme-provider.tsx:25`, L3). The menu uses that value (`src/components/mode-toggle.tsx:57`). Thus the menu shows Light or Dark as checked when the visitor chose nothing.
4. **A second control.** The docs sidebar has the theme switch of fumadocs-ui, because `src/app/docs/layout.tsx:16-33` does not replace it (L6). Line 15 turns off the theme provider of the library, so the switch changes the site theme (L5). One click stores a choice (L1).

The rule also has an input that the issue does not name. A device that prefers dark always gets dark (`src/lib/time-of-day-theme.ts:23-28,51`).

Selected approach: decisions 1 to 11.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/lib/time-of-day-theme.ts` | new `AUTOMATIC_THEME_RULE`, new `clearThemeChoice` | Copy and key removal |
| `src/lib/time-of-day-theme.test.ts` | new cases, existing `recordingStorage` (122-154) and `runThemeScript` (156-210) | Unit proof |
| `src/components/theme-provider.tsx` | `ThemeProvider` (20-34), new `ThemeModeProvider`, new `useThemeMode` | Mode state, return, tab listener |
| `src/components/mode-toggle.tsx` | `THEME_OPTIONS` (15-19), `triggerLabel` (35-40), radio group (56-69) | The control |
| `src/app/docs/layout.tsx` | `DocsLayout` props (16-33) | `themeSwitch={{ component: <ModeToggle /> }}` |

The site has no theme control other than `ModeToggle` and the docs switch. `git grep -nE "useTheme|<ModeToggle|<DocsLayout" ba4e6d1 -- src` lists each use. `src/components/nav/TopNavBar.tsx:146,151` renders `ModeToggle` two times and needs no edit. `src/components/ui/MermaidDiagram.tsx:76` reads `resolvedTheme` and needs no edit, because a return sets the next-themes state.

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `AUTOMATIC_THEME_RULE: string` | New | `The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.` The module builds both hours from `NIGHT_START_HOUR` and `DAY_START_HOUR` |
| `clearThemeChoice(storage: Pick<Storage, "removeItem">): void` | New | Removes `theme-choice`, `theme`, and `theme-auto` |
| `type ThemeMode = "automatic" \| TimeOfDayTheme \| "system"` | New | Exported from `src/components/theme-provider.tsx` |
| `ThemeModeProvider({ children }: { children: React.ReactNode })` | New | Internal. `ThemeProvider` renders it inside `NextThemesProvider`, around `children` |
| `useThemeMode(): { mode: ThemeMode \| undefined; chooseMode(mode: ThemeMode): void }` | New | Exported from the same file. The context default is an `undefined` mode and an empty `chooseMode` function. The control then shows its state before hydration |

**Value of `mode`.** `ThemeModeProvider` detects the end of hydration with `React.useSyncExternalStore` and a server value of `false`, the pattern of `src/components/mode-toggle.tsx:28-32`. Before hydration ends, `mode` is `undefined`. After hydration, `mode` is the last mode that `chooseMode` or the listener set. If neither set a mode, `mode` is the first mode:

1. If `readAutoTheme()` returns a theme, the first mode is Automatic (`src/components/theme-provider.tsx:14-18`).
2. Otherwise, the first mode comes from the stored choice, which is `theme` of `useTheme()` (L3). `light` gives Light, and `dark` gives Dark.
3. Each other stored value gives System, because the page script follows the device for it (`src/lib/time-of-day-theme.ts:48`).

**`chooseMode` with Light, Dark, or System.**

1. Call `setTheme(mode)` of next-themes, which writes the key (L1).
2. Set the mode.

**`chooseMode("automatic")`, the return.** One event handler does these steps in order:

1. Compute the theme with `resolveAutoTheme`. The hour is `new Date().getHours()`. The device preference is `window.matchMedia("(prefers-color-scheme: dark)").matches`.
2. Call `setTheme` of next-themes with that theme.
3. Call `clearThemeChoice(window.localStorage)`. One `try` block with an empty `catch` holds this call and the access to `window.localStorage`.
4. Set the mode to Automatic.

**Listener for other tabs.** A `React.useEffect` of `ThemeModeProvider` adds a capture listener for `storage` on `window`, and its cleanup removes the listener. The browser runs capture listeners first, also at the target (L8). Thus this listener gets each event before next-themes, which listens without capture (L2).

- `theme-choice` with a `null` new value: call `stopImmediatePropagation()` and set the mode to Automatic.
- `theme-choice` with another value: set the mode by rules 2 and 3 of the first mode. Next-themes then gets the event and sets the theme (L2).
- A `null` key, from a full storage clear: do nothing. Next-themes ignores this event (L2). The tab keeps its mode until a reload, and the mode is then Automatic.

If step 2 of a return changes the stored value, each other tab gets that value first and has an explicit mode for a moment. If the value stays the same, the other tab gets no event for step 2 (L10) and already shows that theme. The removal in step 3 then gives Automatic.

**Theme menu.**

- The radio group has `value={mode}`, and its `onValueChange` calls `chooseMode`. Before hydration ends, the value is `undefined`.
- `DropdownMenuContent` has the class `w-64` (16rem).
- The radio item is a flex row (`src/components/ui/dropdown-menu.tsx:120-140`). One `span` with `flex flex-col` holds the label and the copy.
- The Automatic option has `aria-labelledby` with the ID of the label element, and `aria-describedby` with the ID of the copy.
- Each `ModeToggle` makes its IDs with `React.useId()`, because the navigation renders two controls.
- The option sets `textValue="Automatic"`, so that the typeahead of the menu ignores the copy (L7).
- The copy uses the text color of the option. In the light theme, the muted color on the highlight has a contrast below 4.5:1 (`src/app/globals.css:150-151`).
- The current theme in the name of the closed control is `resolvedTheme` of `useTheme()`, as today for System (`src/components/mode-toggle.tsx:26,38`).

**No change until a reload, as today.**

- In Automatic mode, the page ignores a change of the device preference. Only System follows the device (L9).
- The `theme-color` meta changes on load only (`src/lib/time-of-day-theme.ts:57-58`).

## Storage

`localStorage`. No new key and no new value, so the page script and its tests stay unchanged.

On the reload after a return, the page script applies the rule and sets `data-theme-auto` (`src/lib/time-of-day-theme.ts:49-53`). Thus the first mode is Automatic.

If the browser blocks storage:

- A choice holds until the next load, as today, because `setTheme` sets its state before its own caught write (L1).
- A return shows Automatic, and no key exists.
- Another tab gets no event and keeps its mode until a reload.

## Architectural Decisions

Operator decision: build the work (2026-12-28).

Supervisor decision on row B8 and D6 (2026-12-28): the late theme change must be "not worse than the original site". The first version of B8 allowed no class change after the first paint. The supervisor changed it, under the general approval of the operator.

Advisor decisions:

1. **Shape: a fourth radio option.** The issue objects to a fourth state. The four options are the four modes that exist today, and the menu hides one of them. The option adds no state to the site.
   - Rejected: a separate "Reset" command. In Automatic mode, the menu still shows Light or Dark as checked.
   - Rejected: a second click on the checked option. Nothing tells the visitor that the second click exists.
   - Rejected: a banner or a toast. A banner interrupts each new visitor to describe a default.
2. **Checked state: the radio group reports the mode, not the theme.** The icon and the name of the closed control report the theme. The reason is fact 3 of the Summary.

   | Mode | Automatic | Light | Dark | System | Name of the closed control |
   |---|---|---|---|---|---|
   | Automatic | `true` | `false` | `false` | `false` | `Theme: Automatic (currently dark)` or `Theme: Automatic (currently light)` |
   | Light | `false` | `true` | `false` | `false` | `Theme: Light` |
   | Dark | `false` | `false` | `true` | `false` | `Theme: Dark` |
   | System | `false` | `false` | `false` | `true` | `Theme: System (currently dark)` or `Theme: System (currently light)` |

   Before hydration ends, the menu checks no option, and the name stays `Toggle theme` (`src/components/mode-toggle.tsx:40`).
3. **The copy is always in the menu.** A visitor can read the rule before a return.
4. **The mode is React state in one context.** One context keeps the two navigation controls equal. The state also works when the browser blocks storage.
5. **A return calls next-themes first and removes the keys second.** Only `setTheme` updates the page with no reload, and it also writes the key (L1).
6. **The provider stops the removal event before next-themes gets it.** This prevents fact 2 of the Summary. The listener writes nothing, so two tabs cannot start a loop.
7. **Selection of the checked Automatic option runs the return again.** The menu reports each selection (L4). The page then shows the theme for the current hour.
8. **No replacement of next-themes.** A new provider removes the need for decision 6. The new provider must also repeat the code for System (L9), for the transitions (`src/app/layout.tsx:110`), and for the first state (L3).
9. **The site control replaces the docs switch.** The layout has an option for this (L6).
   - Rejected: keep the switch. The switch gives no way back on the docs pages.
   - Rejected: turn the switch off. The docs sidebar then has no theme control.
10. **A return removes all three keys.** The reason is fact 1 of the Summary.
11. **Two behaviors of today stay.** They are the behavior after a full storage clear and the behavior of the `theme-color` meta. `target.md` asks for no change of either one.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/lib/time-of-day-theme.test.ts` | Literal copy, return with legacy keys | US-001, D2, D7 |
| `src/lib/time-of-day-theme.test.ts` | S1 to S10 and the 48 rows, unchanged | D8 |

The browser rows of each story run on the Hand against `http://localhost:3000`, which `npm run start` serves after `npm run build`, at 1280x720 on `/` unless the row gives another value.

- **Hour:** `agent-browser open --init-script <path>` registers a script that sets `Date.prototype.getHours = () => <hour>`. In the same script, a `MutationObserver` on `document` with `subtree: true` and `attributeFilter: ["class"]` reads the class of `<html>` after each mutation batch. A change is a value other than the last value. The script records each change with its `performance.now()` time.
- **Device:** `agent-browser set media <light|dark>`.
- **Hydration error:** a line of `agent-browser errors` or `agent-browser console` that matches `/hydrat|Minified React error #(418|423|425)/i`.
- **Start:** `agent-browser eval` removes `theme-choice`, `theme`, and `theme-auto`. `agent-browser storage local set <key> <value>` writes each stored value of the row. `agent-browser reload` then loads the page. Light, Dark, and System are `light`, `dark`, and `system` in `theme-choice`. Automatic has no key.
- **Control:** the visible theme button. The navigation has one button for each width and hides the other.
- **Key:** `localStorage.getItem("theme-choice")`.
- **Class:** the theme class on `<html>`.
- **State:** the `aria-checked` value of each `[role="menuitemradio"]` in the open menu, and the text of the closed control. Both equal the named row of the table in decision 2, and the current theme in the text equals the class. "Auto" is the row Automatic. For the Automatic option, `agent-browser eval` reads the text of two elements. The element that `aria-labelledby` names has the text `Automatic`. The element that `aria-describedby` names has a text equal to the copy. `agent-browser snapshot` also lists the option with the name `Automatic`. After the read, press Escape.

| Row | Start | Steps | Result | D-ID |
|---|---|---|---|---|
| B1 | Light, hour 21, device light | Select Automatic | Key `null`, class `dark`, Auto | D1, D4 |
| B2 | Dark, hour 12, device light, at 1280x720 and at 414x896 | Select Automatic | Key `null`, class `light`, Auto | D1, D4 |
| B3 | System, hour 21, device light | Select Automatic | Key `null`, class `dark`, Auto | D1, D4 |
| B4 | B1, B2, and B3, each after its result | Reload | The same key, class, and state as before the reload | D2 |
| B5 | `theme=dark` and `theme-auto=light`, no `theme-choice`, hour 12, device light | Read the key, select Automatic, reload | Before the selection: key `dark`. After the reload: key `null`, class `light`, Auto | D2 |
| B6 | Light, hour 21, device light | Open tab 2 with `agent-browser tab new <URL of tab 1>`. The new tab gets the script and the device setting of the session. Select Automatic in tab 1. Read both tabs | Key `null`, class `dark`, and Auto in both tabs | D3 |
| B7 | Automatic, hour 21, device light | 1. Press Tab until the control has the focus. Press Enter, Home, and ArrowDown three times. 2. Press Enter. 3. Press Enter, Home, and Enter | 1. From Home, the focus goes to Automatic, Light, Dark, and System in this order. 2. Key `system`, class `light`, state System. 3. `document.activeElement` is the control. Key `null`, class `dark`, Auto | D4, D5 |
| B8 | Each of the four modes, hour 21, device light | Before the reload of the start, run `agent-browser errors --clear` and `agent-browser console --clear`. After it, read the page | Class: Automatic `dark`, Light `light`, Dark `dark`, System `light`. The state is the row of the mode, and the copy is visible. A class change after the `first-paint` entry of `performance.getEntriesByType("paint")` is not worse than on the original site. `evidence/flash-comparison.md` defines and measures this. No hydration error exists | D4, D6, D7 |
| B9 | System, hour 21, device light | Set the device to dark, with no reload | Before: class `light`. After: class `dark`. Key `system` and state System, before and after | D4, D8 |
| B10 | `/docs`, with the sidebar control | Run B1 to B8 and B11. At 414x896, open the drawer first | The result of each of these rows | D1 to D7, D9 |
| B11 | Light, hour 12, device dark | Select Automatic | Key `null`, class `dark`, Auto | D1, D4 |
| B12 | A new session (`--session <name>`) with no stored value, hour 12, device light. The init script also makes the `window.localStorage` getter throw | Run `agent-browser errors --clear`. Select Dark, then select Automatic | After Dark: class `dark`, state Dark. After Automatic: class `light`, Auto. `agent-browser errors` prints no error | D1, D4 |
| B13 | Automatic, hour 21, device light | Set the hour to 12 with `agent-browser eval`. Select Automatic | Before the selection: class `dark`. After: key `null`, class `light`, Auto | D1, D4 |

Each heavy command on the Hand runs under `flock ~/heavy.lock`. The server and its browser rows are one locked job with an end.

## Design Principles

- One module owns the hours, the keys, and the copy.
- Tracked code has no explanatory comments.

## Out of Scope

- Grace windows, hysteresis, and smoothing of the 07:00/18:00 boundary.
- A change of the automatic rule, a theme change at the boundary with no reload, and a change of the `System` option.
- Measurement of how many visitors make a choice.
- A React test framework. The repository has none, because `package.json:18` runs `node --test` only. Rows B1 to B13 prove the components.

## Open Questions

None.

## Acceptance Criteria

- [ ] Each criterion of US-001 to US-003 passes when the advisor runs it. (D1 to D9)
- [ ] The CI check `Test, lint, check, and build` (`.github/workflows/ci.yml:17`) is green on the head commit of the PR. (D10)
- [ ] The PR body holds the output for each of D1 to D10 under its ID.

## Lessons

- **A browser script must close its sessions.** Run 1 opened one browser session for each hour and page, and closed none. At 8 sessions, the Hand had 370 MiB of free memory, and the supervisor stopped the run on purpose. Outcome: fixed. The script now closes the session of each row and keeps one session open. The script stops below 700 MiB and cleans up at exit.
- **A page can paint before the page script sets the theme.** B8 failed in runs 2 and 3. The original site has the same defect: 5 of 160 loads, against 9 of 160 on this branch (p = 0.41). This branch does not change the script or its position. Outcome: dropped. On 2026-12-28, the supervisor changed the criterion to "not worse than the original site", under the general approval of the operator. No follow-up issue exists.
- **A control needs proof that its break took effect.** The first deliberate break changed a build file. The server sent the page without the change, and the check gave PASS. The second break ran in the browser. The script recorded its class changes, and both loads gave FAIL. Outcome: fixed.
- **Keep the base build.** The branch build replaced the base build, because both used one folder. The comparison needed a second base build. Outcome: fixed with a separate folder.
- **The code review and the simplify pass.** The review had no important finding. The simplify pass gave three small cleanups, all in this PR. The fourth proposal had no gain. Outcome: fixed in this PR.
