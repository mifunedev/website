# W8 hero terminal — branch notes

This branch ports the approved hero mock (`projects/ryaneggz/pages/agro-website-hero`). The "Mock — placeholder output" badge is gone, and `PLACEHOLDER_OUTPUT` no longer exists.

## Session output

- The hero plays the session of the approved mock step for step: the commands, the output lines, the scene events, the focus, the timing, and the Fleet chapter. `src/lib/hero-terminal/mockSession.json` holds the mock session, and a test compares the hero to it.
- `DIRECTION_LINES` in `src/data/heroTerminal.ts` lists each prompt, command, and output line that is not verbatim v0.53.0 output, with the real v0.53.0 output or behavior beside it. The source of the real output is the host run of 2026-12-24 with `@mifune/agro@0.53.0` (`.agro/tasks/graduation-walkthrough/host-run-2026-12-24.md` in the harness) and the v0.53.0 CLI source.

## Decisions

- The hero follows the site theme. The operator asked for this on 2026-12-26. This decision replaces the acceptance of 2026-12-17 (always dark). `hero-terminal.css` holds the stage colors of each theme, and `palette.test.ts` measures the contrast of each theme.
- The hero uses the mock grid: `max-w-7xl`, columns `0.9fr 1.1fr`, and a 72px gap from 1024px. From 1024px, the diagram frame has 144px top padding and 128px bottom padding. The eyebrow and the h1 together are the headline for the layout.
- The port removes the story-only code: the fork and prod nodes, the fork edge, the story events, and the story timings. W8a adds this code again.
- The port removes the `?step=` dev URL. The chapter markers jump the session.
- The terminal uses the site system mono font. The mock README keeps this as open decision 2.
- The compact diagram reserves 486px before the first measure. The reserved height prevents a layout shift on load below 1024px.
- The faint text color is the `--stage-faint` token in `hero-terminal.css`: `#5c5c65` in the light theme and `hsl(240 4% 56%)` in the dark theme. The site has no matching token.
- The session speed is 1.532, from the mock code. The mock README states 1.331.
- `motion@15` is the only added dependency.
- The hero keeps the site headline, subtitle, and CTAs. The port does not include the mock line "give each repository an isolated hand" (spec open item 7).

## Known limits

- Under reduced motion, the text column fade and the open-source card slide-in play once after hydration.
- From 1024px to 1039px with a classic scrollbar, no diagram shows. The mock has the same gap.
- The layout tests use the mock dimensions, not measured site dimensions.
- Under reduced motion, `BrainAndHandsGraphic` causes a hydration mismatch. The mismatch exists on master. `BrainAndHandsGraphic` is a W1 surface.

## Verification

- The 5 hero test files pass: 4330 tests, 0 failures.
- The agent-browser recordings below show the mock session with the placeholder badge.
- `npm run lint` passes.
- `node scripts/check-docs-drift.mjs` reports PASS.
- The advisor recorded the hero with agent-browser at 1280x720 and 414x896, with normal motion and with reduced motion. The recordings are local evidence that the advisor holds. In each recording:
  - Each chapter marker gets `aria-current="step"`.
  - The session ends with Replay.
  - Replay restarts the session from step 0.
  - CLS is 0.0.
  - The page shows no errors, except the `BrainAndHandsGraphic` mismatch under reduced motion.
