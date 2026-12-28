# Operator decisions: console-utm-links

Source: the supervisor relayed these decisions and constraints on 2026-12-28. The relay is not plan approval.
The four questions are in `target.md`, section "Decisions that the operator owns". The operator keeps issue 86 as written.

| # | Question | Decision |
|---|---|---|
| 1 | Naming scheme of `utm_campaign` | Option A: the page path, with each `/` as `-`. The home page gives `home` |
| 2 | Campaign of shared links: navigation, footer, and consent banner | Option A: the campaign of the page of the click |
| 3 | Links to the Console legal pages | Option A: the links carry the tags |
| 4 | Plain-text Console URL in `llm.txt` and `llms.txt` | Option A: the files stay unchanged |

## Constraints

- The GitHub sign-in on this VM has `read:packages`, so the HTTP 401 prerequisite is addressed.
- The operator runs `npm ci` in the main website clone. The advisor and each worker run no `npm ci` and no `npm install`.
- No lint and no build runs until the supervisor confirms that the install is complete.
- No work uses the Hand `glad-rain-1ietk4` until the supervisor relays that it is free.
- The operator approves the plan in a separate message.
