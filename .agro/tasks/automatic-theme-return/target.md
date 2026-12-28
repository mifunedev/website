# Target: a way back to the automatic theme, and an explanation of it

Issue: https://github.com/mifunedev/website/issues/57, with its comment of 2026-08-03.
Base: `origin/master` at `ba4e6d18bc6fb4c24d16a01c047f773bdd82a66e`.
This file is the reference for the spec, the plan, and both rubrics. A draft never changes this file. Only a decision of the operator, or of the supervisor under the general approval of the operator, changes it.

## Operator decision

The issue says that the first task is to decide whether the work is worth solving.
The operator decided on 2026-12-28 to build the work. No draft reopens this question.

Supervisor decision of 2026-12-28 on D6: "not worse than the original site" replaces "the theme class does not change after the first paint". The supervisor changed it, under the general approval of the operator. The original site at `ba4e6d1` has the late change too. `evidence/flash-comparison.md` gives the measurement.

## Outcome

1. A visitor who chose Light, Dark, or System can return to the automatic theme from the site (gap D).
2. The site tells the visitor that the site chose the theme, and on what basis (gap E).

## Terms

- **Mode**: what the visitor selected: Automatic, Light, Dark, or System.
- **Theme**: what the page shows: light or dark.
- **Automatic mode**: `localStorage` has no `theme-choice` key.
- **Return**: the action that moves the site from another mode to Automatic mode.

## Definition of Done

| ID | Item | Expected result |
|---|---|---|
| D1 | Return from each of Light, Dark, and System | The `theme-choice` key is absent. The page shows the theme that the automatic rule gives for the current hour and the device preference, with no reload |
| D2 | Reload after a return | The mode stays Automatic. This result also holds for a visitor with an explicit choice in the legacy `theme` key |
| D3 | A second open tab | After a return in one tab, the `theme-choice` key stays absent, and both tabs report Automatic mode |
| D4 | Screen-reader state | In each mode, exactly one option has `aria-checked="true"`, and that option names the mode. The name of the closed control gives the mode. In Automatic mode and in System mode, the name also gives the current theme |
| D5 | Keyboard | A visitor can open the control, reach each option, select an option, and get the focus back on the control with the keyboard only |
| D6 | No new flash and no hydration error | On loads in each mode, a theme change after the first paint is not worse than on the original site (the supervisor changed it on 2026-12-28, under the general approval of the operator). The console shows no hydration error |
| D7 | Explanation | The site shows copy that says that the site chooses the theme, and gives each input of the rule. The hours in the copy come from the constants in the code |
| D8 | System keeps its behavior | System stores `system`, follows a change of the device preference with no reload, and ignores the clock |
| D9 | Each theme control of the site meets D1 to D7 | No page has a control that ends Automatic mode without a way back |
| D10 | Repository checks | `npm test`, `npm run lint`, and `npm run build` exit 0, and the CI check is green |

## Non-goals

- Grace windows, hysteresis, and smoothing of the 07:00/18:00 boundary.
- A change of the automatic rule, or a theme change at the boundary with no reload.
- A change of the `System` option.
- Measurement of how many visitors make a choice.
