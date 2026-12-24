# W8 hero terminal — branch notes

This branch ports the approved hero mock (`projects/ryaneggz/pages/agro-website-hero`). The session shows real AGRO v0.53.0 output. The placeholder output and the "Mock — placeholder output" badge are gone, and `PLACEHOLDER_OUTPUT` no longer exists.

## Session output

- Source: the host run of 2026-12-24 with `@mifune/agro@0.53.0` (`.agro/tasks/graduation-walkthrough/host-run-2026-12-24.md` in the harness).
- Each command is v0.53.0 syntax: `--name <name>`, `--provider docker` or `--provider console --operator`, and the profiles of each provider.
- Each output line is verbatim from the transcript. The session omits lines but adds and rewords none.
- Substitutions: the host `serene-hill-5kkggw` is `host`. The host prompt user is `operator`. The node names drop the `-e7` suffix: `agro-brain-e7` is `agro-brain`, `agro-hand-e7` is `agro-hand`, and the matching container and SSH host names follow. The table rows keep the header columns, so the shorter names get more padding.
- Omitted lines: `spec: n4` from the hand create, because the list shows the real size `2c/640m`, and the known-hosts warning of `agro node exec`.
- These steps show the command with no output, because the transcript has none: `npm install -g @mifune/agro`, the brain create, `agro node shell agro-brain`, the base create, `agro auth login`, and the console create. A scene event that has no output line rides on an output line with empty text.
- The Fleet chapter is removed. The only real list output is a two-row docker list from the moment after the hand create. At the end of the session, that list would contradict the four nodes on the stage. The list now plays in the Hand chapter, and the console create ends the session.
- Not used: the hand banner (it ran on the host after the operator left the brain) and the step 5 brain destroy (it removes the brain the stage shows).

## Decisions

- The hero is always dark. The operator accepted this on 2026-12-17. The mock contrast model uses a dark backing. In the light theme, the node names and the region title are not readable.
- The hero uses the mock grid: `max-w-7xl`, columns `0.9fr 1.1fr`, and a 72px gap from 1024px. From 1024px, the diagram frame has 144px top padding and 128px bottom padding. The eyebrow and the h1 together are the headline for the layout.
- The port removes the story-only code: the fork and prod nodes, the fork edge, the story events, and the story timings. W8a adds this code again.
- The port removes the `?step=` dev URL. The chapter markers jump the session.
- The terminal uses the site system mono font. The mock README keeps this as open decision 2.
- The compact diagram reserves 486px before the first measure. The reserved height prevents a layout shift on load below 1024px.
- The faint text color is an inline value, `hsl(240 4% 56%)`. The site has no matching token.
- The session speed is 1.532, from the mock code. The mock README states 1.331.
- `motion@15` is the only added dependency.
- The hero keeps the site headline, subtitle, and CTAs. The port does not include the mock line "give each repository an isolated hand" (spec open item 7).

## Known limits

- Under reduced motion, the text column fade and the open-source card slide-in play once after hydration.
- From 1024px to 1039px with a classic scrollbar, no diagram shows. The mock has the same gap.
- The layout tests use the mock dimensions, not measured site dimensions.
- Under reduced motion, `BrainAndHandsGraphic` causes a hydration mismatch. The mismatch exists on master. `BrainAndHandsGraphic` is a W1 surface.

## Verification

- The 5 hero test files pass with the real output: 4258 tests, 0 failures.
- The agent-browser recordings below predate the real output.
- `npm run lint` passes.
- `node scripts/check-docs-drift.mjs` reports PASS.
- The advisor recorded the hero with agent-browser at 1280x720 and 414x896, with normal motion and with reduced motion. The recordings are local evidence that the advisor holds. In each recording:
  - Each chapter marker gets `aria-current="step"`.
  - The session ends with Replay.
  - Replay restarts the session from step 0.
  - CLS is 0.0.
  - The page shows no errors, except the `BrainAndHandsGraphic` mismatch under reduced motion.
