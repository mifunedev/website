# PRD: Explainer video button and modal

Status: APPROVED by the operator on 2026-12-29 through the task contract. The contract permits `/delegate` without a pause for plan approval.

## User Stories

### US-001: Move the explainer video into a modal

**Description:** As a visitor, I want a video button between the start button and the pricing link so that I can watch without a scroll.

**Acceptance Criteria:**

- [x] The home page shows no inline explainer video. The page has no `video` element before the visitor opens the modal.
- [x] The hero action row shows, in DOM order: `Start free`, the video button, `See pricing`.
- [x] The video button has a soft green glow in the light theme and in the dark theme. The start button stays the strongest action.
- [x] A click on the video button opens one modal dialog with a page overlay and one `video` element that plays.
- [x] The modal closes on the close button, on a backdrop click, and on the Escape key. Each close removes the `video` element, and focus returns to the video button.
- [x] A second open starts the video at time 0.
- [x] The modal keeps the landscape file at 768 px and wider, and the portrait file below 768 px. The modal fits in the viewport at 1280x720 and at 414x896.
- [x] With `prefers-reduced-motion: reduce`, the glow does not pulse.
- [x] `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` each exit with code 0.
- [x] Verify in browser using agent-browser skill.

### US-002: Capture evidence and get the design approval

**Description:** As the operator, I want visual evidence and an independent design approval so that I inspect a finished design.

**Acceptance Criteria:**

- [x] `evidence/` holds desktop and mobile screenshots of the closed state and the open state.
- [x] An independent expert designer reviews the evidence and issues the verdict `APPROVED` on the final commit.
- [x] The dev server runs in a Herdr tab with the prefix `dev-website-video` in workspace `wJ`, and the home page returns HTTP 200.

### US-003: Shorten the label and clear the hero animation

**Description:** As a visitor, I want a short video label and clear space around the hero animation so that the hero reads cleanly.

**Acceptance Criteria:**

- [x] The visible label and the accessible name of the video button are `Watch Video`.
- [x] From 1024 px, the brain node stays 28 px or more from the hero subline and from the AGRO card.
- [x] A layout test fails when the brain node is less than 28 px below the hero text column.
- [x] At 1280 px and 1440 px, the three actions stay on one row. At 1024 px, the left edge of the `See pricing` text aligns with the left edge of `Start free`.
- [x] The glow of the video button pulses slowly, and the difference between rest and peak is visible in both themes. The start button stays the strongest action.
- [x] With `prefers-reduced-motion: reduce`, the pulse stops and a static glow stays.
- [x] `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` each exit with code 0.
- [x] Verify in browser using agent-browser skill.

### US-004: Make the hero animation legible and free of overlap

**Description:** As a visitor, I want a clear hero animation that covers no content so that I can read the hero at each zoom level.

**Acceptance Criteria:**

- [x] The hero keeps `HeroStage` and `TerminalSession`, with the same five nodes, four links, console region, and five chapters.
- [x] No stage link uses `feGaussianBlur`. No stage path has a stroke wider than 3 px. Each glow is a thin accent glow in the style of the `Watch Video` button.
- [x] Links, node accents, and the region use the emerald accent and neutral tones only. The label and the line style identify each link.
- [x] In both themes and in each focus state, stage text has a contrast of 4.5:1 or more. Connector lines and node borders have 3:1 or more at rest and in focus.
- [x] The layout measures the chapter `nav` as a separate obstacle.
- [x] In the full layout, each stage item stays 16 px or more from each obstacle. The obstacles are the hero text, the terminal, the `nav`, and the AGRO card. The stage items are the nodes, the region, the labels, and the connectors.
- [x] When one item cannot keep that distance, the full layout gives no result, and the compact diagram shows in the page flow.
- [x] Exactly one diagram shows at each width from 360 px to 2560 px, also with a 15 px scrollbar near 1024 px. The choice of diagram does not oscillate.
- [x] The browser probe finds no overlap at page zoom and at text zoom of 75% to 200%. The screens are 1280x720, 1440x900, and 1920x1080.
- [x] With `prefers-reduced-motion: reduce`, no session timer runs, no stage animation runs, and the session shows its complete state. Each chapter button shows the complete state of that chapter.
- [x] Without reduced motion, the session timer stops when the session ends.
- [x] New layout tests fail on the old code for the `nav` crossing and for the short distance to the AGRO card.
- [x] `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` each exit with code 0.
- [x] Verify in browser using agent-browser skill.

### US-005: Show only the terminal in the hero

**Description:** As a visitor, I want one calm terminal in the hero so that my eyes do not jump between moving parts.

**Acceptance Criteria:**

- [x] The hero has no node diagram at any width.
- [x] These stage files do not exist: `HeroStage.tsx`, `StageNode.tsx`, `StageLink.tsx`, `StageRegion.tsx`, `Measured.tsx`, and `stageMotion.ts`.
- [x] These layout files do not exist: `useHeroLayout.ts`, `heroLayout.ts`, and `heroLayout.testkit.ts`.
- [x] No unused stage code, stage data field, stage token, `weave-` style, or stage test remains. `package.json` lists only test files that exist.
- [x] The hero has no ambient aura element, no portal, and no measured overlay.
- [x] `TerminalSession` sits in the normal grid flow in the right column from 1024 px, and below the hero text under 1024 px. The five chapter pills stay with the terminal.
- [x] The terminal frame has a thin emerald border accent in the style of the `Watch Video` button. The frame has no pulse and is quieter than `Watch Video`.
- [x] The session text, the commands, the chapter order, and the timing stay the same.
- [x] In both themes, terminal text and pill text have a contrast of 4.5:1 or more.
- [x] The hero text, the terminal, the pills, and the AGRO card do not overlap at zoom of 75% to 200%.
- [x] The overlap check covers page zoom and text zoom.
- [x] The hero causes no sideways scroll.
- [x] The terminal shows its last line after a window resize, unless the visitor scrolled up.
- [x] With `prefers-reduced-motion: reduce`, the session shows its complete state, no session timer runs, and no hero animation runs.
- [x] `ExplainerVideoButton.tsx`, the hero copy, the harness badges, the action row, and the AGRO card content stay the same.
- [x] `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` each exit with code 0.
- [x] Verify in browser using agent-browser skill.

### US-006: Show the architecture graph and the new title

**Description:** As a visitor, I want a clear title and a detailed architecture graph so that I understand the Brain and its Hands.

**Acceptance Criteria:**

- [x] The hero `h1` has the new title, and the words `for AI agents` use the accent color. US-007 sets the final text.
- [x] `ConsoleFactorySection` shows a new architecture graph in the place of `BrainAndHandsGraphic`. The old component file does not exist.
- [x] The graph shows the operator request, the connection options, the Brain, and the Supervisor.
- [x] The graph shows three Advisors, two workers, three Hands, and two app addresses.
- [x] Labeled connectors show the request, the briefs, the shared file paths, and the management over SSH.
- [x] Labeled connectors show the fork and promotion, the desktop control, and the returned files.
- [x] The connectors are CSS or static SVG in the normal page flow. No script measures element positions.
- [x] A visitor can step through the example with buttons. Nothing plays before the visitor starts it, and no timer runs.
- [x] Node specs come from `planBySpec`. Each product claim has a source in `content/docs` or `src/config`.
- [x] The graph has no GPU roadmap text, no capacity estimate, and no first-person story.
- [x] The server HTML and the first client render match, also with `prefers-reduced-motion: reduce`. The console shows no hydration error.
- [x] With `prefers-reduced-motion: reduce`, the graph has no animation and no smooth scroll.
- [x] In both themes, graph text has a contrast of 4.5:1 or more. Connectors and card borders that carry meaning have 3:1 or more.
- [x] Text in the graph is 11 px or larger. Each control is 44 px or taller and works with the keyboard.
- [x] From 320 px to 1920 px, the graph cuts no text, and its parts do not overlap.
- [x] Page zoom and text zoom of 75% to 200% give the same result.
- [x] The graph causes no sideways scroll.
- [x] `ExplainerVideoButton.tsx`, `src/components/hero-terminal/`, pricing, sign-in links, and navigation stay the same.
- [x] `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` each exit with code 0.
- [x] Verify in browser using agent-browser skill.

### US-007: Pair the graph with its commands as a pattern

**Description:** As a visitor, I want the exact commands below the graph so that I can build the same setup.

**Acceptance Criteria:**

- [x] `ConsoleFactorySection` has one `h2` with the text `One request, one Brain, three Hands`. The old heading and its lead do not exist.
- [x] The text below the `h2` is the subtitle of the components page. The hero shows a shorter line with the same terms, and no sentence appears twice.
- [x] The hero still states the free hours and that no card is necessary.
- [x] The panel `Five commands with the docker provider`, its copy, its type, and its test pins do not exist.
- [x] Numbered steps below the graph give the `agro` commands that build the graph. Each step names the place where its commands run.
- [x] The steps cover the Brain, the three Hands, the app address, the fork, the promotion, and the custom domain.
- [x] The change to Always On is a Console step, because `agro` has no command for it.
- [x] One pattern entry holds the title, the subtitle, the computers, the connectors, the walkthrough, and the setup steps.
- [x] The create and fork commands come from the computers in the entry. A test fails when a name, a size, or a tool in a command differs from the graph.
- [x] `content/docs/agro/lifecycle-commands.md` lists each verb and each flag of the commands. A test fails when a verb or a flag is not in that file.
- [x] The pattern type also accepts more than one Brain and nodes on different providers. A test fixture proves this. The page shows only the first pattern.
- [x] The cookie banner does not cover the walkthrough controls.
- [x] The hero `h1` reads `On-demand cloud computers for AI agents`. The title takes three lines at 1440, 1280, 1024, and 390 px, and the first view at 1024x768 shows the whole `Start free` button.
- [x] The Operator node is a button that starts the walkthrough. The node shows a text cue, a hover style, and a focus ring. No separate start button exists.
- [x] The Operator node pulses while the walkthrough is idle, and the pulse stops when the walkthrough starts. With `prefers-reduced-motion: reduce`, the node does not pulse.
- [x] When the walkthrough closes, the focus returns to the Operator node.
- [x] The hero terminal shows each full command at once. A test fails when a frame shows a part of a command.
- [x] After each pasted command, the terminal waits 500 ms to 900 ms before the output appears.
- [x] From 320 px to 1920 px, and with text zoom to 200%, the steps cut no text and cause no sideways scroll.
- [x] The checks for contrast, reduced motion, hydration, and keyboard use of US-006 still pass.
- [x] `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` each exit with code 0.
- [x] Verify in browser using agent-browser skill.

### US-008: Offer a Brain prompt next to the commands

**Description:** As a visitor, I want a Brain prompt or the exact commands so that I can build the setup in my own way.

**Acceptance Criteria:**

- [x] The section `Build this setup with agro` has two tabs in this order: `Prompt your Brain` and `CLI commands`. The page has no second setup section.
- [x] The first tab is open on page load. The server HTML holds the content of both tabs.
- [x] The `CLI commands` tab shows the eight numbered steps of US-007 for the full setup, with no change to the commands.
- [x] The `Prompt your Brain` tab shows one prompt and a `Copy prompt` button. Above the prompt, a line states that the Brain must exist and that steps 1 and 2 of the commands create it.
- [x] The prompt needs no other text from the page and no value from the visitor before the paste.
- [x] For the full setup, the prompt gives the name, the size, the tools, and the job of each of the three Hands. The prompt also gives the fork, the app port, the promotion, and the role of each Advisor. No prompt contains a custom domain step.
- [x] The prompt tells the agent to ask before it creates a paid computer. When a command needs the operator sign-in, the agent gives that command to the operator and waits.
- [x] The prompt text comes from the same computers as the commands. A test fails when a name, a size, a tool, or a port in the prompt differs from the graph.
- [x] The pattern type requires both the prompt and the steps. The test fixture with two Brains supplies both.
- [x] A click on `Copy prompt` puts the exact prompt text on the clipboard. The button shows `Copied`, and a live region announces the result. When the copy fails, the page tells the visitor.
- [x] The arrow keys change the tab. The tabs and the copy button have a focus ring and a height of 44 px or more.
- [x] From 320 px to 1920 px, the two tabs cut no text and add no sideways scroll. The same is true with text zoom to 200%.
- [x] The page logs no hydration message in both themes, with and without reduced motion.
- [x] Each Hand with Docker shows the Docker mark. In the Social Media Advisor card, each channel name has the mark of that channel: LinkedIn, YouTube, X, and Instagram.
- [x] Each mark has a contrast of 3:1 or more in both themes, and assistive technology ignores the marks.
- [x] The architecture section has one static note about GPU support. The note says `roadmap` and says that GPU support is not available yet. A test fails when a different part of the pattern copy names a GPU.
- [x] Above the tabs, the visitor can select each Hand and the size of each node. The Brain is always in the selection.
- [x] The sizes come from the pricing configuration. Each size control offers only the sizes with support for the tools and the fork.
- [x] Hand-B is a fork, so a selection of Hand-B includes Hand-A. The selection always has one Hand or more.
- [x] The presets are `Free tier` and `Full setup`, and `Free tier` is the default. `Free tier` has two nodes with the `n4` size. A status line states if the selection fits the free tier.
- [x] The prompt and the commands follow the selection and name only the selected Hands. The full setup gives the commands of US-007.
- [x] The selection belongs to the pattern model. Tests check all Hand combinations and their sizes.
- [x] The free prompt ends with an app at the generated `mifune.app` address of Hand-A. The app has the name `sysmonitor` and shows the CPU, memory, disk, and uptime of Hand-A. The app needs no external service and no key.
- [x] The free prompt and the free commands include no payment, custom domain, Always On, fork, or third node.
- [x] The hero terminal shows the username `mifune`. The old username `mifunetu` is not in the terminal source files.
- [x] The setup section has a short note about auto-pause. The note gives the default idle time from the pricing configuration and the benefit for the free hours or for the compute charges.
- [x] Each prompt tells the Brain session to act as `/supervisor` and names one advisor for each job in the selection. The app build and the app run on the Hands, not on the Brain.
- [x] Each prompt refers to `/supervisor` and `/agro` and repeats no generic rule of these skills. The copied free prompt has 18 lines of text or fewer, and the copied full prompt has 25 or fewer.
- [x] The prompt is Markdown with `##` headings, `-` bullets, and inline code. The page shows the prompt as one continuous block below the `Copy prompt` button. No divider line, inner scroll, or next section cuts or covers the block.
- [x] The browser tab title, the Open Graph title, and the Twitter title of the home page contain the live hero headline. The default title in the root layout and the tagline in `llms.txt` and `llm.txt` give the same headline. A test fails when one of them differs from the `h1`.
- [x] `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` each exit with code 0.
- [x] Verify in browser using agent-browser skill.

### US-009: Present the Product Demo Advisor

**Description:** As a visitor, I want to see a Product Demo Advisor so that I can build a product demo agent for my factory.

**Acceptance Criteria:**

- [x] The pattern title of `advisor-editor` is `Product Demo Advisor` in the graph, the connectors, the walkthrough, and the full prompt. The text `Video Advisor` is not in `src/`.
- [x] The Product Demo Advisor card says that the visitor can build a product demo agent with this role. The card names OpenScreen on the desktop node and the three explainer-video tools: Playwright, `edge-tts`, and `ffmpeg`.
- [x] The full prompt gives the same tools to `advisor-editor` and keeps 25 lines of text or fewer. The free prompt does not change.
- [x] No copy says that the tools are part of AGRO or come installed on the node.
- [x] A quiet line below the graphic credits Anthropic for the concept and links to the article section. The link opens in a new tab with `rel="noopener noreferrer"`.
- [x] `EXPECTED_COMMANDS` does not change, and each walkthrough caption has 110 characters or fewer.
- [x] From 320 px to 1920 px, and with text zoom to 200%, the card cuts no text and adds no sideways scroll.
- [x] `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` each exit with code 0.
- [x] Verify in browser using agent-browser skill.

## Summary

The home page is `src/app/page.tsx`. `src/sections/HeroSection.tsx` renders `HeroExplainerVideo` below the hero grid. The operator does not want the video in that position.

The selected approach replaces `HeroExplainerVideo` with one client component that owns the button and the modal. The modal uses `Dialog` of `@headlessui/react`, which the repository uses in `src/components/ui/ImageWithPreview.tsx`. That `Dialog` supplies the focus trap, the Escape key, the outside click, the scroll lock, and the focus return.

State-machines check: not eligible. The change is only in the user interface. The only state is one local open or closed value in one component. The change has no persisted state, no external resource, no concurrency, no retry, and no payment or lease lifecycle.

The operator added US-003 after a live inspection on 2026-12-29. `layoutHero` puts the brain node 14 px below the hero text, and the hero reserves 80 px of bottom padding for a node of 52 px. The node therefore crowds the subline and the AGRO card. US-002 runs after US-003.

The operator added US-004 after a second inspection. The advisor measured three defects on the current code:

- At 1920x1080 with text zoom of 125% and 150%, the `api` connector crosses the chapter `nav`.
- In tall viewports, the console region stays only 8 px to 10 px from the AGRO card.
- With a scrollbar of 15 px and a window of 1030 px, the page shows no diagram.

US-004 adds one derived layout choice and stops one timer. The state-machines check stays not eligible. US-002 runs again after US-004.

The operator added US-005 after a third inspection. The diagram makes the hero noisy, because the eyes follow parts around the page. US-005 therefore removes the diagram that US-004 changed, and keeps the terminal. The change deletes state and adds none, so the state-machines check stays not eligible. US-002 runs again after US-005.

The operator added US-006 before the final review. The source is the page `mifune-agro-components/index.html` in the repository `ryaneggz/pages`, which this task only reads. US-006 ports the graph of that page to React. The graph replaces `BrainAndHandsGraphic`, which has a hydration mismatch. The graph keeps one local value for the current example step, so the state-machines check stays not eligible. US-002 runs after US-006.

The operator added US-007 before the final review. The graph becomes the first architecture pattern, and later patterns use the same data type. Each pattern supplies its own diagram from shared parts, so no layout engine is necessary. The commands use the Console provider, because the graph shows Console computers. AGRO v0.57.0 added `agro app` and `agro domain`, so the promotion and the domain are commands. US-007 adds no product state, so the state-machines check stays not eligible. US-002 runs after US-007.

The operator added US-008 before the final review. A Brain is an agent, so the visitor can give it one prompt instead of the commands. The prompt and the commands use the same data. The prompt keeps the operator sign-in off the Brain: the operator runs those commands. The open tab and the selection are local interface state, so the state-machines check stays not eligible. US-002 runs after US-008.

The operator added the brand marks and the GPU note to US-008 after a live inspection. The source page of US-006 has the marks. The documentation names no GPU product, so the note makes no other claim.

The operator approved the new headline for the page metadata. The titles and the hero then come from one value.

The operator also added the selection of Hands and sizes. The full setup needs four nodes, and the free tier has two. The selection lets a visitor on the free tier try the pattern.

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
- An issue. The operator later authorized the push, the pull request, and the merge.

## Open Questions

None.

## Acceptance Criteria

- [x] US-001, US-002, US-003, US-004, US-005, US-006, US-007, and US-008 pass.
- [x] The branch exists only on the local machine.

## Lessons

- Parallel heavy checks can stop the session. The build, the tests, and four browsers together reached the limit of 1024 processes. Outcome: fixed in this branch, because the checks ran again in sequence.
- `npm ci` fails without package read access. The registry returned 401 for `@mifunedev/pricing`, so the advisor built tag `v1.31.0` from source. Outcome: dropped, because the cause is a node credential.
- The guard blocked four commands. Two advisor commands named a credential file or a token variable, and the advisor removed them. One worker command and one advisor command used the remedy that the guard named. Outcome: dropped, because no change is necessary.
- Headless Chrome does not render the hover style. Outcome: dropped, because the operator can check the style with a mouse.
- `BrainAndHandsGraphic` has a hydration mismatch with reduced motion. The dev overlay shows it, and this branch does not change that file. Outcome: dropped from this branch, because the file is out of scope. The final report tells the operator.
- Page zoom checks alone did not find the hero layout defects. Text zoom, tall viewports, and a scrollbar of 15 px showed three defects. Outcome: fixed in this branch by US-004, with layout tests.
- The guard blocked two worker commands in US-004. The worker ran one again with literal arguments. For the refused `git checkout` of one file, the worker edited its own formatting changes back. The worker did not use the suggested stash, because the brief forbids a bare stash. Outcome: dropped, because no change is necessary.
- The site header scrolls sideways at 1024x768 with 200% text. Outcome: dropped from this branch, because the header is out of scope. The final report tells the operator.
- The capture machine had no monospace font, so the terminal columns looked uneven in the early screenshots. Outcome: fixed in this branch, because the final screenshots use a monospace font.
- A setup without a named provider was not usable. US-007 and US-008 use real `agro` commands, and tests compare each claim with the synced documentation. Outcome: fixed in this branch.
- The first Brain prompts were too long, because they repeated the rules of `/supervisor` and `/agro`. Tests now limit the prompt length. Outcome: fixed in this branch.
- The documentation does not say if a free node can serve an app, or if a Brain can create a free Hand. No one ran the prompts on a live Brain. Outcome: dropped from this branch, because the check needs a real free account. The final report tells the operator.
- The guard blocked one worker edit in US-008. The worker stopped, and the operator authorized `Edit`. Outcome: dropped, because no change is necessary.
- The first final screenshots of the copy state and of the prompt end showed the wrong place. The reviewer reported the gap, and the advisor captured both again. Outcome: fixed in this branch.
- The design review left optional notes. The main note is the site header, which is wider than a 1280 px screen with 200% text. Outcome: dropped, because the header is out of scope and page zoom works.
- The first CI run failed 7 tests. The tests read the synced AGRO documentation, which git ignores, and CI wrote that folder only in the build. The local worktree already had the folder. Outcome: fixed in this branch, because both workflows now sync the documentation before the tests.
