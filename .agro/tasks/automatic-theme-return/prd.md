# PRD: A way back to the automatic theme, and an explanation of it

Status: DRAFT

## User Stories

### US-001: Put the rule copy and the key removal in the theme module

**Description:** As a maintainer, I want the copy next to the rule so that the copy always gives the hours of the code.

**Acceptance Criteria:**

- [ ] The worker adds the new cases to `src/lib/time-of-day-theme.test.ts` first. `node --test src/lib/time-of-day-theme.test.ts` then exits non-zero, because the module has no such export. After the source change, the command exits 0.
- [ ] A case asserts that `AUTOMATIC_THEME_RULE` equals the literal copy in Interface Integration Points. (D7)
- [ ] After a temporary edit of `DAY_START_HOUR` from `7` to `8`, that case fails, and the actual value contains `08:00`. `git restore src/lib/time-of-day-theme.ts` removes the edit. (D7)
- [ ] A case seeds `theme-choice=dark`, `theme=dark`, and `theme-auto=light`, and calls `clearThemeChoice`. The case next runs the emitted script at hour 14 with OS light. The theme is `light`, the `data-theme-auto` attribute is present, and the script writes nothing. (D2)
- [ ] `git diff origin/master...HEAD -- src/lib/time-of-day-theme.ts` has no removed line. (D8)

**Files:** `src/lib/time-of-day-theme.ts`, `src/lib/time-of-day-theme.test.ts`

**Depends on:** none

### US-002: Add the Automatic option to each theme control

**Description:** As a visitor, I want an Automatic option with its rule so that I can undo a theme choice and understand the current theme.

**Acceptance Criteria:**

- [ ] The menu has four `menuitemradio` options in this order: Automatic, Light, Dark, System. The copy of US-001 shows below the Automatic label in each mode. (D7)
- [ ] The control follows the state table in Architectural Decisions. (D4)
- [ ] The docs sidebar renders `ModeToggle`. On `/docs`, `document.querySelectorAll("[data-theme-toggle]").length` is `0`. (D9)
- [ ] `git diff --name-only origin/master...HEAD -- . ':!.agro/tasks'` prints exactly the five files of US-001 and US-002. (D10)
- [ ] `npm test`, `npm run lint`, and `npm run build` each exit 0 on the Hand. (D10)
- [ ] Verify in browser using agent-browser skill. US-003 records the journey.

**Files:** `src/components/theme-provider.tsx`, `src/components/mode-toggle.tsx`, `src/app/docs/layout.tsx`

**Depends on:** US-001

### US-003: Record the proof on the production build

**Description:** As the reviewer, I want one record of the browser checks so that I can accept the change without a local setup.

**Acceptance Criteria:**

- [ ] On the Hand, `git rev-parse HEAD` in the task clone equals the head commit of the branch, and `npm run build` exits 0. `npm run start` serves the output for the checks.
- [ ] Verify in browser using agent-browser skill. Each row B1 to B10 of the Test Plan gives the listed result. (D1 to D9)
- [ ] `evidence/manual-review.md` holds each command and its output under its row ID and D-ID. The file has 4 annotated screenshots: the open menu in Automatic mode, in Dark mode, at 414x896, and in the docs sidebar.

**Files:** `.agro/tasks/automatic-theme-return/evidence/`

**Depends on:** US-002

## Summary

The operator decided on 2026-12-28 to build this work. Each source line number below is at `ba4e6d1`. Each `L` number is a section of `evidence/libraries.md`.

The comment on the issue is right that an absent `theme-choice` key is the automatic mode (`src/lib/time-of-day-theme.ts:40-53`). The comment is wrong that the removal of this key is the whole change. Four facts add work:

1. **Legacy keys.** When `theme-choice` is absent, the page script copies an explicit legacy `theme` value into it (`src/lib/time-of-day-theme.ts:41-44`). A visitor with that value loses Automatic mode again on the next load.
2. **Open tabs.** When another tab removes the key, next-themes writes the key again with the default theme (L2, lines 13-19).
3. **Two answers in one value.** In Automatic mode, next-themes holds `light` or `dark` as its theme. The provider passes the automatic theme as the default (`src/components/theme-provider.tsx:25`, L3). The menu uses that value (`src/components/mode-toggle.tsx:57`). Thus the menu shows Light or Dark as checked when the visitor chose nothing.
4. **A second control.** The docs sidebar has the theme switch of fumadocs-ui, because `src/app/docs/layout.tsx:16-33` does not replace it (L6). One click stores a choice (L5, L1).

The rule also has an input that the issue does not name. A device that prefers dark always gets dark (`src/lib/time-of-day-theme.ts:23-28,51`).

Selected approach: a fourth radio option, Automatic, with the rule as its description. A small context in the theme provider holds the mode apart from the theme.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/lib/time-of-day-theme.ts` | new `AUTOMATIC_THEME_RULE`, new `clearThemeChoice` | Copy and key removal |
| `src/lib/time-of-day-theme.test.ts` | new cases, existing `recordingStorage` (122-154) and `runThemeScript` (156-210) | Unit proof |
| `src/components/theme-provider.tsx` | `ThemeProvider` (20-34), new `ThemeModeProvider`, new `useThemeMode` | Mode state, return, tab listener |
| `src/components/mode-toggle.tsx` | `THEME_OPTIONS` (15-19), `triggerLabel` (35-40), radio group (56-69) | The control |
| `src/app/docs/layout.tsx` | `DocsLayout` props (16-33) | `themeSwitch={{ component: <ModeToggle /> }}` |

The site has two kinds of theme control: `ModeToggle` and the docs switch. `git grep -nE "useTheme|<ModeToggle|<DocsLayout" ba4e6d1 -- src` lists each use. `src/components/nav/TopNavBar.tsx:146,151` renders `ModeToggle` two times and needs no edit. `src/components/ui/MermaidDiagram.tsx:76` reads `resolvedTheme` and needs no edit, because a return sets the next-themes state.

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `AUTOMATIC_THEME_RULE: string` | New | `The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.` The module builds both hours from `NIGHT_START_HOUR` and `DAY_START_HOUR` |
| `clearThemeChoice(storage: Pick<Storage, "removeItem">): void` | New | Removes `theme-choice`, `theme`, and `theme-auto` |
| `type ThemeMode = "automatic" \| TimeOfDayTheme \| "system"` | New | Exported from `src/components/theme-provider.tsx` |
| `ThemeModeProvider({ children }: { children: React.ReactNode })` | New | Internal. `ThemeProvider` renders it inside `NextThemesProvider`, around `children` |
| `useThemeMode(): { mode: ThemeMode \| undefined; chooseMode(mode: ThemeMode): void }` | New | Exported from `src/components/theme-provider.tsx`. The context default is an `undefined` mode and an empty `chooseMode` function. The control then shows its state before hydration |
| Theme menu | Changed | Four options and the copy. See "Theme menu" below |
| Docs sidebar | Changed | The site control replaces the library switch |

**Value of `mode`.** `ThemeModeProvider` detects the end of hydration with `React.useSyncExternalStore` and a server value of `false`, the pattern of `src/components/mode-toggle.tsx:28-32`. Before hydration ends, `mode` is `undefined`. After hydration, `mode` is the last mode that `chooseMode` or the listener set. If neither set a mode, `mode` is the first mode:

1. If `readAutoTheme()` returns a theme, the first mode is Automatic (`src/components/theme-provider.tsx:14-18`).
2. Otherwise, the first mode comes from the stored choice that next-themes reads (L3). `light` gives Light, and `dark` gives Dark.
3. Each other stored value gives System, because the page script follows the device for it (`src/lib/time-of-day-theme.ts:48`).

**`chooseMode` with Light, Dark, or System.**

1. Call `setTheme(mode)` of next-themes, which writes the key (L1).
2. Set the mode.

**`chooseMode("automatic")`, the return.** One event handler does these steps in order:

1. Compute the theme with `resolveAutoTheme`. The hour is `new Date().getHours()`. The device preference is `window.matchMedia("(prefers-color-scheme: dark)").matches`.
2. Call `setTheme` of next-themes with that theme. This call updates the page and writes `theme-choice` (L1).
3. Call `clearThemeChoice(window.localStorage)`. One `try` block with an empty `catch` holds this call and the access to `window.localStorage`.
4. Set the mode to Automatic.

**Listener for other tabs.** `ThemeModeProvider` adds a capture listener for `storage` on `window`, which gets each event before next-themes. The listener writes nothing.

- `theme-choice` with a `null` new value: call `stopImmediatePropagation()` and set the mode to Automatic.
- `theme-choice` with another value: set the mode by rules 2 and 3 of the first mode. Next-themes then gets the event and sets the theme (L2).
- A `null` key, from a full storage clear: do nothing. Next-themes ignores this event (L2). The tab keeps its mode until a reload, and the mode is then Automatic.

A return in one tab sends two events to each other tab. The write in step 2 gives an explicit mode for a moment. The removal in step 3 then gives Automatic.

**Theme menu.**

- `DropdownMenuContent` has the class `w-64` (16rem).
- The radio item is a flex row (`src/components/ui/dropdown-menu.tsx:120-140`). One `span` with `flex flex-col` holds the label and the copy.
- The accessible name of the option is `Automatic`. The option has `aria-labelledby` with the ID of the label element.
- The copy is the accessible description. The option has `aria-describedby` with the ID of the copy.
- Each `ModeToggle` makes its IDs with `React.useId()`, because the navigation renders two controls.
- The option sets `textValue="Automatic"`, so that the typeahead of the menu ignores the copy.
- The copy uses the text color of the option. In the light theme, the muted color on the highlight has a contrast below 4.5:1 (`src/app/globals.css:150-151`).
- The current theme in the name of the closed control is `resolvedTheme` of `useTheme()`, as today for System (`src/components/mode-toggle.tsx:26,38`).

**No change until a reload, as today.**

- In Automatic mode, the page does not follow a change of the device preference. Only System does.
- The page script changes the `theme-color` meta on load only (`src/lib/time-of-day-theme.ts:57-58`). A return or a choice does not change it.

## Storage

`localStorage`. No new key and no new value. Automatic mode stays the absence of `theme-choice`. A return removes the three keys of `clearThemeChoice`.

On the reload after a return, no key and no legacy key exist. The page script applies the rule and sets `data-theme-auto` (`src/lib/time-of-day-theme.ts:49-53`). Thus the first mode is Automatic.

If the browser blocks storage:

- A choice holds until the next load, as today, because `setTheme` sets its state before its own caught write (L1).
- A return shows Automatic, and no key exists.
- Another tab gets no event and keeps its mode until a reload.

## Architectural Decisions

Operator decision: build the work (2026-12-28).

Advisor decisions:

1. **Shape: a fourth radio option.** The issue objects to a fourth state. The four options are the four modes that exist today, and the menu hides one of them. The option adds no state to the site. The option names a mode that each visitor already starts in.
   - Rejected: a separate "Reset" command. In Automatic mode, the menu still shows Light or Dark as checked.
   - Rejected: a second click on the checked option. Nothing tells the visitor that the second click exists.
   - Rejected: a banner or a toast. A banner interrupts each new visitor to describe a default.
2. **Checked state: the radio group reports the mode, not the theme.** The icon and the name of the closed control report the theme.

   | Mode | Automatic | Light | Dark | System | Name of the closed control |
   |---|---|---|---|---|---|
   | Automatic | `true` | `false` | `false` | `false` | `Theme: Automatic (currently dark)` or `Theme: Automatic (currently light)` |
   | Light | `false` | `true` | `false` | `false` | `Theme: Light` |
   | Dark | `false` | `false` | `true` | `false` | `Theme: Dark` |
   | System | `false` | `false` | `false` | `true` | `Theme: System (currently dark)` or `Theme: System (currently light)` |

   Before hydration ends, the menu checks no option, and the name stays `Toggle theme` (`src/components/mode-toggle.tsx:40`).
3. **The copy is always in the menu.** A visitor can read the rule before a return.
4. **The mode is React state in one context.** One context keeps the two navigation controls equal. The state also works when the browser blocks storage.
5. **A return calls next-themes first and removes the keys second.** `setTheme` updates the page with no reload, but it also writes the key. Thus the removal comes after it.
6. **The provider stops the removal event before next-themes gets it.** Otherwise, next-themes writes the key again (fact 2 of the Summary). The other tab already has the automatic theme from step 2 of the return. The listener has nothing to write, so two tabs cannot start a loop.
7. **Selection of the checked Automatic option runs the return again.** The menu reports each selection (L4). The page then shows the theme for the current hour.
8. **No replacement of next-themes.** A new provider removes the need for decision 6. The new provider must also repeat the code for System, for the transitions, and for the first state.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/lib/time-of-day-theme.test.ts` | Literal copy, return with legacy keys | US-001, D2, D7 |
| `src/lib/time-of-day-theme.test.ts` | S1 to S10 and the 48 rows, unchanged | D8 |

The browser rows run on the Hand against `http://localhost:3000`. An init script (`agent-browser open --init-script <path>`) sets the hour with `Date.prototype.getHours = () => <hour>`. It also records each change of the theme class on `<html>` with its time. `agent-browser set media <light|dark>` sets the device preference. "Key" is `localStorage.getItem("theme-choice")`. "Auto" is the state row Automatic of decision 2.

| Row | Start | Steps | Result | D-ID |
|---|---|---|---|---|
| B1 | Light, hour 21, device light | Select Automatic | Key `null`, class `dark`, Auto | D1, D4 |
| B2 | Dark, hour 12, device light | Select Automatic | Key `null`, class `light`, Auto | D1, D4 |
| B3 | System, hour 21, device light | Select Automatic | Key `null`, class `dark`, Auto | D1, D4 |
| B4 | B1, B2, and B3, each after its result | Reload | The same key, class, and state as before the reload | D2 |
| B5 | `theme=dark` and `theme-auto=light`, no key, hour 12, device light | Load, select Automatic, reload | After the load: key `dark`. After the reload: key `null`, class `light`, Auto | D2 |
| B6 | Two tabs, Light, hour 21, device light | Select Automatic in tab 1. Read both tabs | Key `null` and Auto in both tabs, class `dark` in both tabs | D3 |
| B7 | Automatic, hour 21, device light | Focus the control. Press Enter, then ArrowDown until Dark has the focus, then Enter. Open the menu again, press Home, then Enter | After the first Enter on an option: key `dark`, state row Dark. At the end: key `null`, Auto, and the focus is on the control | D4, D5 |
| B8 | Each of the four modes, hour 21, device light | Load | No class change after `first-paint`. `agent-browser errors` and `agent-browser console` print no hydration error | D6 |
| B9 | System, hour 21, device light | Set the device to dark, with no reload | Before: class `light`. After: class `dark`. Key `system`, state row System | D4, D8 |
| B10 | `/docs`, Dark, hour 12, device light, at 1280x720 and at 414x896 with the sidebar open | Run the steps of B2, then a reload | The result of B2, before and after the reload. The menu shows the copy | D7, D9 |

Each heavy command on the Hand runs under `flock ~/heavy.lock`. The server and its browser rows are one locked job with an end.

## Design Principles

- The menu reports what the visitor chose. The page shows the result.
- One module owns the hours, the keys, and the copy.
- Tracked code has no explanatory comments.

## Out of Scope

- Grace windows, hysteresis, and smoothing of the 07:00/18:00 boundary.
- A change of the automatic rule, a theme change at the boundary with no reload, and a change of the `System` option.
- Measurement of how many visitors make a choice.
- A React test framework. The repository has none, and rows B1 to B10 prove the components.

## Open Questions

None.

## Acceptance Criteria

- [ ] Each criterion of US-001 to US-003 passes when the advisor runs it. (D1 to D9)
- [ ] The CI check `Test, lint, check, and build` is green on the head commit of the PR. (D10)
- [ ] The PR body holds the output for each of D1 to D10 under its ID.

## Lessons
