# PRD: Explainer video button and modal

Status: APPROVED by the operator on 2026-12-29 through the task contract. The contract permits `/delegate` without a pause for plan approval.

## User Stories

### US-001: Move the explainer video into a modal

**Description:** As a visitor, I want a video button between the start button and the pricing link so that I can watch without a scroll.

**Acceptance Criteria:**

- [ ] The home page shows no inline explainer video. The page has no `video` element before the visitor opens the modal.
- [ ] The hero action row shows, in DOM order: `Start free`, the video button, `See pricing`.
- [ ] The video button has a soft green glow in the light theme and in the dark theme. The start button stays the strongest action.
- [ ] A click on the video button opens one modal dialog with a page overlay and one `video` element that plays.
- [ ] The modal closes on the close button, on a backdrop click, and on the Escape key. Each close removes the `video` element, and focus returns to the video button.
- [ ] A second open starts the video at time 0.
- [ ] The modal keeps the landscape file at 768 px and wider, and the portrait file below 768 px. The modal fits in the viewport at 1280x720 and at 414x896.
- [ ] With `prefers-reduced-motion: reduce`, the glow does not pulse.
- [ ] `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` each exit with code 0.
- [ ] Verify in browser using agent-browser skill.

### US-002: Capture evidence and get the design approval

**Description:** As the operator, I want visual evidence and an independent design approval so that I inspect a finished design.

**Acceptance Criteria:**

- [ ] `evidence/` holds desktop and mobile screenshots of the closed state and the open state.
- [ ] An independent expert designer reviews the evidence and issues the verdict `APPROVED` on the final commit.
- [ ] The dev server runs in a Herdr tab with the prefix `dev-website-video` in workspace `wJ`, and the home page returns HTTP 200.

### US-003: Shorten the label and clear the hero animation

**Description:** As a visitor, I want a short video label and clear space around the hero animation so that the hero reads cleanly.

**Acceptance Criteria:**

- [ ] The visible label and the accessible name of the video button are `Watch Video`.
- [ ] From 1024 px, the brain node stays 28 px or more from the hero subline and from the AGRO card.
- [ ] A layout test fails when the brain node is less than 28 px below the hero text column.
- [ ] At 1280 px and 1440 px, the three actions stay on one row. At 1024 px, the left edge of the `See pricing` text aligns with the left edge of `Start free`.
- [ ] The glow of the video button pulses slowly, and the difference between rest and peak is visible in both themes. The start button stays the strongest action.
- [ ] With `prefers-reduced-motion: reduce`, the pulse stops and a static glow stays.
- [ ] `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` each exit with code 0.
- [ ] Verify in browser using agent-browser skill.

## Summary

The home page is `src/app/page.tsx`. `src/sections/HeroSection.tsx` renders `HeroExplainerVideo` below the hero grid. The operator does not want the video in that position.

The selected approach replaces `HeroExplainerVideo` with one client component that owns the button and the modal. The modal uses `Dialog` of `@headlessui/react`, which the repository uses in `src/components/ui/ImageWithPreview.tsx`. That `Dialog` supplies the focus trap, the Escape key, the outside click, the scroll lock, and the focus return.

State-machines check: not eligible. The change is only in the user interface. The only state is one local open or closed value in one component. The change has no persisted state, no external resource, no concurrency, no retry, and no payment or lease lifecycle.

The operator added US-003 after a live inspection on 2026-12-29. `layoutHero` puts the brain node 14 px below the hero text, and the hero reserves 80 px of bottom padding for a node of 52 px. The node therefore crowds the subline and the AGRO card. US-002 runs after US-003.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/components/HeroExplainerVideo.tsx` | `HeroExplainerVideo` | Current inline video. The change replaces this file. |
| `src/sections/HeroSection.tsx` | `HeroSection` | Holds the action row and the old placement |
| `src/components/ConsoleStartButton.tsx` | `ConsoleStartButton` | Shape and height reference for the button |
| `src/lib/hero-terminal/heroLayout.ts` | `layoutHero` | Position of the brain node on desktop |
| `src/app/globals.css` | `--oh-accent`, `--oh-focus`, reduced-motion rule | Theme tokens |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| Home page hero | Changed | New video button, removed inline video |
| Video modal | New | Overlay, close button, video player |

## Storage

N/A. The change stores no data.

## Architectural Decisions

- The component keeps the open state. No other component reads that state.
- The modal mounts the `video` element only when open. A close removes the element, so playback stops and resets.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/lib/hero-terminal/heroLayout.test.ts` | Brain node below the hero text | Clearance on desktop |
| Existing `npm test` suite | All | No regression |
| agent-browser session on the dev server | Open, three close paths, second open, two viewports | Modal behavior |

The repository has no component test runner. This task adds none.

## Design Principles

- Reuse the existing dialog library and theme tokens.
- Add no dependency.
- Add no code comment.

## Out of Scope

- A new video file or a change to the video content.
- A new analytics event.
- A push, a pull request, an issue, or a merge.

## Open Questions

None.

## Acceptance Criteria

- [ ] US-001, US-002, and US-003 pass.
- [ ] The branch exists only on the local machine.

## Lessons

- Parallel heavy checks can stop the session. The build, the tests, and four browsers together reached the limit of 1024 processes. Outcome: fixed in this branch, because the checks ran again in sequence.
- `npm ci` fails without package read access. The registry returned 401 for `@mifunedev/pricing`, so the advisor built tag `v1.31.0` from source. Outcome: dropped, because the cause is a node credential.
- The guard blocked four commands. Two advisor commands named a credential file or a token variable, and the advisor removed them. One worker command and one advisor command used the remedy that the guard named. Outcome: dropped, because no change is necessary.
- Headless Chrome does not render the hover style. Outcome: dropped, because the operator can check the style with a mouse.
- `BrainAndHandsGraphic` has a hydration mismatch with reduced motion. The dev overlay shows it, and this branch does not change that file. Outcome: dropped from this branch, because the file is out of scope. The final report tells the operator.
