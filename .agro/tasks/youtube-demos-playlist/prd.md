# PRD: YouTube demos playlist link

Status: APPROVED by the operator on 2026-12-22, with each recommended default (D1 to D6). Amended by the operator on 2026-12-22.

## Amendment: placeholder playlist, 2026-12-22

The operator decided to show the link now. The link opens the public playlist "Coding" of the operator. This placeholder stays until the Mifune Demos playlist exists.

- The shipped value is `https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_`. The value has no `si` parameter, because the guard rejects that parameter.
- This decision replaces the empty committed value and the ban on a placeholder URL.
- D1 and D3 are no longer conditions to show the link.
- An empty value still hides the link, and a test still proves that behavior.
- The link text stays `Watch demos on YouTube`. The playlist name is "Coding", so the name does not match the text yet.
- The advisor accepted US-001, US-002, and US-004 with the value `""`. Their text records that state. US-005 sets the shipped value.
- US-003 is now the later swap to the Mifune Demos playlist. The operator owns US-003.

## User Stories

### US-001: Add the playlist URL config

**Description:** As a maintainer, I want one config value for the demos playlist URL so that the launch is a one-line edit.

**Depends on:** none. Commit US-001 before US-002 starts, so that the `git diff` check in US-002 compares with a committed file.

Create `src/config/demos.ts` with no imports. Use this code:

```ts
export const DEMOS_PLAYLIST_URL: string = "";

const PLAYLIST_URL_PATTERN =
  /^https:\/\/www\.youtube\.com\/playlist\?list=[\w-]+$/;

export function demosPlaylistUrl(
  value: string = DEMOS_PLAYLIST_URL,
): string | null {
  if (value === "") return null;
  if (!PLAYLIST_URL_PATTERN.test(value)) {
    throw new Error(
      `DEMOS_PLAYLIST_URL must match https://www.youtube.com/playlist?list=<id> with no other parameter. Received: ${value}`,
    );
  }
  return value;
}
```

**Acceptance Criteria:**

- [ ] `src/config/demos.ts` exports `DEMOS_PLAYLIST_URL` with the value `""` and exports `demosPlaylistUrl`.
- [ ] `src/config/demos.test.ts` proves that `demosPlaylistUrl("")` returns `null`.
- [ ] `src/config/demos.test.ts` proves that `demosPlaylistUrl("https://www.youtube.com/playlist?list=PLtest_demo-000")` returns the same string.
- [ ] `src/config/demos.test.ts` proves that `demosPlaylistUrl` throws for each of these values: `https://www.youtube.com/@ryaneggz`, `https://www.youtube.com/watch?v=abc`, `http://www.youtube.com/playlist?list=PLabc`, `https://www.youtube.com/playlist?list=...`, and `https://www.youtube.com/playlist?list=PLabc&si=xyz`.
- [ ] `src/config/demos.test.ts` proves that a call to `demosPlaylistUrl()` with no argument returns without an error. The tests do not assert that the shipped value is empty.
- [ ] The `test` script in `package.json` lists `src/config/demos.test.ts`, and `npm test` exits 0.

### US-002: Show the demos link in the homepage factory row

**Description:** As a developer who evaluates Mifune, I want a demos link after the brain-and-hands explanation so that I can see the product work.

**Depends on:** US-001.

In `src/sections/ConsoleFactorySection.tsx`, add this element after the `links.map` block. The insertion point is line 118 at `b1cfc04`. Import `ExternalLink` from `lucide-react` and `demosPlaylistUrl` from `@/config/demos`. Call `demosPlaylistUrl()` one time in the component and store the result in `demosUrl`.

```tsx
{demosUrl ? (
  <a
    href={demosUrl}
    target="_blank"
    rel="noopener noreferrer"
    className={linkClassName}
  >
    Watch demos on YouTube
    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
    <span className="sr-only">(opens in a new tab)</span>
  </a>
) : null}
```

**Design:** The row is a column below the `sm` breakpoint and a wrapped row from `sm` (`src/sections/ConsoleFactorySection.tsx:111`). The solid Console button is first and is full width below `sm` (`src/components/ConsoleStartButton.tsx:5`). The demos link is last. `linkClassName` supplies the 44-pixel minimum height (`min-h-11`), the underline, and the focus ring (`src/sections/ConsoleFactorySection.tsx:22-23`).

**Build and serve cycles:** The site uses port 3000. The port rule in US-004 step 1 applies.

1. Set `DEMOS_PLAYLIST_URL` to `""`.
2. Run `npm run build`.
3. Start the server with `npm run start`.
4. Run the checks for this value.
5. Stop the server.
6. Set the value to `https://www.youtube.com/playlist?list=PLtest_demo-000`. Do not commit this value.
7. Run `npm run build`.
8. Start the server with `npm run start`.
9. Run the `curl` checks for this value.
10. Run the agent-browser check of the last criterion.
11. Stop the server.
12. Set the value to `https://www.youtube.com/@ryaneggz`. Do not commit this value.
13. Run `npm run build`. The build fails, so do not start the server.
14. Restore the value `""`.

**Acceptance Criteria:**

- [ ] With the value `""`, `curl -s -o /dev/null -w '%{http_code}' http://localhost:3000/` prints `200`. After that result, `curl -s http://localhost:3000/ | grep -c 'Watch demos on YouTube'` prints `0`.
- [ ] With the value `https://www.youtube.com/playlist?list=PLtest_demo-000`, `curl -s http://localhost:3000/ | grep -o 'href="https://www.youtube.com/playlist?list=PLtest_demo-000"' | wc -l` prints `1`.
- [ ] With the value `https://www.youtube.com/playlist?list=PLtest_demo-000`, `curl -s http://localhost:3000/ | grep -o '<a [^>]*href="https://www.youtube.com/playlist?list=PLtest_demo-000"[^>]*>'` prints one tag that contains `target="_blank"` and `rel="noopener noreferrer"`.
- [ ] With the value `https://www.youtube.com/@ryaneggz`, `npm run build` exits with a nonzero code and prints `DEMOS_PLAYLIST_URL must match`.
- [ ] After the last check, `git diff --exit-code src/config/demos.ts` exits 0.
- [ ] `git grep -n "youtube.com/playlist" -- src content posts public scripts ':!src/config/demos.ts' ':!src/config/demos.test.ts'` prints nothing.
- [ ] `npm test`, `npm run lint`, `npm run check:docs-drift`, `npm run check:ste`, `npm run check:pricing-drift`, and `npm run build` each exit 0 with the value `""`. CI runs `npm run check:pricing-package` (`.github/workflows/ci.yml:59-62`). The check needs a package token and the worker reads no credential, so the worker omits the check.
- [ ] Verify in browser using agent-browser skill (cycle step 10). With the value `https://www.youtube.com/playlist?list=PLtest_demo-000`, a snapshot of `http://localhost:3000` shows exactly one link named `Watch demos on YouTube (opens in a new tab)` in the section with the ID `agents`.

### US-003: Swap to the Mifune Demos playlist (external)

**Description:** As the operator, I want a setup guide and a one-line swap so that visitors reach Mifune demos in place of the placeholder playlist.

**Depends on:** US-005 for the swap. The setup can start earlier.

The operator owns this story. This story does not block the merge of the other stories.

The steps use the YouTube Help pages for [playlist creation](https://support.google.com/youtube/answer/57792), [playlist visibility](https://support.google.com/youtube/answer/3127309), and [playlist edits](https://support.google.com/youtube/answer/6083634).

**Minimum content of each demo:** This content is a recommendation that the operator can change. Each line uses claims that the site source already makes.

- **Overview:** Show that a brain plans and hands do the work, and that agents keep running after you close your laptop (`src/config/pricing-copy.ts:351-374`).
- **First workspace:** Show a new node, its browser editor, and the start of an agent (`content/docs/console/getting-started.md:42-96`).
- **Brain and hands:** Show a brain that creates a hand, gives it one task, checks the result, and destroys it (`content/docs/console/nodes.md:108-116`).

**Set up the playlist (phase 2):**

1. Sign in to the `@ryaneggz` channel on a desktop browser.
2. Upload each of the three demos with the visibility **Private**.
3. Open the first video.
4. Click **More**.
5. Click **Save**.
6. Click **Create new playlist**.
7. Enter the name `Mifune Demos`.
8. Set the privacy to **Private**. Only the owner can view a private playlist.
9. Click **Create**.
10. Open the second video.
11. Click **More**.
12. Click **Save**.
13. Select `Mifune Demos`.
14. Repeat steps 10 to 13 for the third video.
15. Open the playlist.
16. Click **Edit**.
17. Add this description: `Short product demos of Mifune Console and AGRO, the open-source workspace for coding agents. Published by Ryan Eggleston, founder of Mifune. Start at https://mifune.dev`
18. Drag the videos into this order: overview, first workspace, brain and hands.

**Publish the playlist (phase 3):**

1. Set the visibility of each video to **Public**.
2. Set the playlist privacy to **Public**. A public playlist can appear in search and on the channel. An unlisted playlist does not.

**Swap the link (phase 4):**

1. Copy the `list` value from the address of the playlist page. Do not copy another parameter, for example `&si=<value>`.
2. Open `https://www.youtube.com/playlist?list=<playlist-id>` in a private browser window with no YouTube sign-in.
3. Confirm that the playlist shows three or more videos. Three is the recommended number for the swap (D3).
4. Play each video.
5. Run `git fetch origin`.
6. Run `git switch --no-track -c <branch-name> origin/master`.
7. Change one line in `src/config/demos.ts`:

```diff
-export const DEMOS_PLAYLIST_URL: string = "https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_";
+export const DEMOS_PLAYLIST_URL: string = "https://www.youtube.com/playlist?list=<playlist-id>";
```

8. Run `node --test src/config/demos.test.ts`. The no-argument test in US-001 checks the shape of the new value.
9. Run `git add src/config/demos.ts`.
10. Run `git commit -m "feat: link the Mifune Demos playlist"`.
11. Run `git push -u origin <branch-name>`.
12. Open a pull request to `master`. CI runs the tests and the build. A value with the wrong shape fails the build.
13. Merge the pull request.
14. Wait for the Vercel deployment.
15. Open `https://mifune.dev` in a new private browser window.
16. Select **Watch demos on YouTube**. The playlist opens in a new tab.

The guard does not check the playlist content. After each change to the playlist or its videos, repeat the signed-out check in swap steps 2 to 4. If the playlist is private or has no video that plays, roll back the link. This rule also applies to the placeholder playlist.

The service worker can hold a cached page. After a swap or a rollback, a returning visitor can see the cached page for a time.

**Roll back the link:** The site cannot detect an empty playlist, so remove the link first. The value `""` hides the link.

1. Run `git fetch origin`.
2. Run `git switch --no-track -c <branch-name> origin/master`.
3. Change one line in `src/config/demos.ts`:

```diff
-export const DEMOS_PLAYLIST_URL: string = "<current-playlist-url>";
+export const DEMOS_PLAYLIST_URL: string = "";
```

4. Run `git add src/config/demos.ts`.
5. Run `git commit -m "fix: remove the demos playlist link"`.
6. Run `git push -u origin <branch-name>`.
7. Open a pull request to `master`.
8. Merge the pull request.
9. Wait for the Vercel deployment.
10. In a new private browser window, confirm that `https://mifune.dev` shows no demos link.
11. Only after step 10 passes, make the playlist private or remove its videos.

**Acceptance Criteria:**

- [ ] `external`: A signed-out browser shows three or more playable videos at the Mifune Demos playlist URL before the swap merges.
- [ ] `external`: On the swap branch, after `git fetch origin`, `git diff --stat origin/master...HEAD` shows only `src/config/demos.ts`, with one insertion and one deletion.
- [ ] `external`: The link on `https://mifune.dev` opens the Mifune Demos playlist after the deployment.

### US-004: Capture the manual review evidence

**Description:** As the operator, I want screenshots of both states so that I can review the change before launch.

**Depends on:** US-002.

Do these steps in the task worktree. Use a new agent-browser session for each state, and save each screenshot in `.agro/tasks/youtube-demos-playlist/evidence/`. Do not open the test link, because the playlist does not exist.

1. Confirm that port 3000 is free. If the port is busy, report `BLOCKED`. Do not stop the process that holds the port.
2. Run `npm run build` with the value `""`.
3. Start the server with `npm run start`.
4. Open `http://localhost:3000` at a width of 390 pixels.
5. Select **Light** in the theme control of the navigation bar (`src/components/mode-toggle.tsx:42-71`). All six width captures use this theme.
6. Capture the factory row as `unset-390.png`.
7. Repeat steps 4 and 6 at 768 and 1280 pixels, with the width in the file name.
8. Stop the server.
9. Set the value to `https://www.youtube.com/playlist?list=PLtest_demo-000`. Do not commit this value.
10. Run `npm run build` again.
11. Start the server again.
12. Start a new agent-browser session. The production build enables a service worker (`next.config.mjs:8-16`), so the earlier session can show a page from the earlier build.
13. Open `http://localhost:3000` at a width of 390 pixels.
14. Select **Light** in the theme control, because a new session has no stored theme.
15. Confirm that the name of the theme control is `Theme: Light`.
16. Capture the factory row as `set-390.png`.
17. Measure the page scroll width with `document.documentElement.scrollWidth`.
18. Measure the link height with `getBoundingClientRect().height`.
19. Repeat steps 13 and 16 to 18 at 768 and 1280 pixels, with the width in the file name. Keep the width at 1280 pixels for the focus captures.
20. Record `getComputedStyle(link).boxShadow` before the link has the focus. In these steps, `link` is the demos link element.
21. Press Tab until `document.activeElement` is the demos link.
22. Wait until `link.getAnimations().length` is `0`, because the link has a CSS color transition.
23. Record `link.matches(":focus-visible")` and `getComputedStyle(link).boxShadow`.
24. Capture the link as `set-focus-light.png`.
25. Select **Dark** in the theme control.
26. Repeat steps 20 to 23.
27. Capture the link as `set-focus-dark.png`.
28. Stop the server.
29. Restore the value `""`.

**Acceptance Criteria:**

- [ ] `.agro/tasks/youtube-demos-playlist/evidence/` holds these agent-browser screenshots: `unset-390.png`, `unset-768.png`, `unset-1280.png`, `set-390.png`, `set-768.png`, `set-1280.png`, `set-focus-light.png`, and `set-focus-dark.png`. Each number is the page width in pixels. The two focus captures use 1280 pixels.
- [ ] In the set state, the page scroll width is not more than the viewport width at 390, 768, and 1280 pixels.
- [ ] In the set state, `link.parentElement.lastElementChild === link` is `true`, where `link` is the demos link element.
- [ ] In the set state, the accessible name of the link contains `Watch demos on YouTube` and `(opens in a new tab)`.
- [ ] In the set state, the Tab key moves the focus to the link in the light theme and in the dark theme. In each theme, `document.activeElement` is the link and `link.matches(":focus-visible")` is `true`.
- [ ] In the set state, `getComputedStyle(link).boxShadow` before focus is different from its value with focus, in the light theme and in the dark theme. The link classes supply this ring (`src/sections/ConsoleFactorySection.tsx:22-23`).
- [ ] In the set state, the link height is 44 pixels or more at 390, 768, and 1280 pixels.
- [ ] `evidence/manual-review.md` lists each command with its result. The file has one line for each of the eight screenshots. Each line gives the file name, the state, the width, the theme, and the observed result.
- [ ] `git diff --exit-code src/config/demos.ts` exits 0 after the capture.

### US-005: Show the placeholder playlist

**Description:** As the operator, I want the link to open my public playlist now so that visitors see videos before the Mifune Demos playlist exists.

**Depends on:** US-004.

Change line 1 of `src/config/demos.ts` only. The component and the tests stay the same, so the evidence for the hidden state stays valid.

**Acceptance Criteria:**

- [ ] Line 1 of `src/config/demos.ts` is `export const DEMOS_PLAYLIST_URL: string = "https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_";`. The commit changes no other line in `src`.
- [ ] With a build of the committed value, `http://localhost:3000/` returns `200`, and the HTML contains `href="https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_"` one time, on a tag with `target="_blank"` and `rel="noopener noreferrer"`.
- [ ] Verify in browser using agent-browser skill. A snapshot of `http://localhost:3000` shows exactly one link named `Watch demos on YouTube (opens in a new tab)` in the section with the ID `agents`.
- [ ] In agent-browser with no YouTube sign-in, a click on the link opens a new tab. The address of the tab is `https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_`, and the page shows the playlist "Coding" with one or more videos.
- [ ] `evidence/` holds `shipped-390.png`, `shipped-1280.png`, `shipped-playlist.png`, and `shipped-review.md`. The review file lists each command with its result and one line for each screenshot.
- [ ] `npm test`, `npm run lint`, `npm run check:docs-drift`, `npm run check:ste`, `npm run check:pricing-drift`, and `npm run build` each exit 0 with the committed value.

## Summary

The site needs one link to a "Mifune Demos" playlist. That playlist does not exist yet, so the link opens the public playlist "Coding" as a placeholder (see the amendment).

The first approval used Option A: ship the code and keep the link hidden until the operator sets the playlist URL. The amendment sets the placeholder URL now, so the link is visible after the merge. The reasons for Option A follow for the record. The footer already links the channel (`src/sections/FooterSection.tsx:142-157`), and the channel has no Mifune demo, so an earlier link adds nothing. `council.md` in this folder holds the full comparison, the evidence, and the dissent.

Rollout order:

| Phase | Owner | Action | Visitor sees | Start condition |
| --- | --- | --- | --- | --- |
| 1. Ship with the placeholder | Worker, then operator merge | US-001, US-002, US-004, and US-005 | The demo link to "Coding" | Operator approval |
| 2. Prepare | Operator | Record three demos, upload them as **Private**, and build the private playlist (US-003, phase 2 steps) | The demo link to "Coding" | None. Phase 2 can start before phase 1 ends. |
| 3. Publish | Operator | Make the videos and the playlist public (US-003, phase 3 steps) | The demo link to "Coding" | Phase 2 is complete |
| 4. Swap | Operator | Do the signed-out check, then merge the one-line edit (US-003, phase 4 steps) | The demo link to "Mifune Demos" | Phases 1 and 3 are complete |

Current state at `b1cfc04`:

- The channel URL is in `src/config/app.ts:14`, `src/app/socials/page.tsx:20`, and `src/lib/youtube.ts:2`. No playlist URL is in the site source: `git grep -n "youtube.com/playlist" b1cfc04 -- src content posts public scripts` prints nothing.
- The homepage factory row has one solid Console button and text links (`src/sections/ConsoleFactorySection.tsx:111-119`).
- The homepage order is hero, factory, open source, FAQ, call to action, and footer (`src/app/page.tsx:51-62`).
- Vercel builds `master` and serves the site (`docs/deployment.md:3-5`). A rebuild workflow also calls a Vercel deploy hook (`.github/workflows/rebuild.yml:18-30`).

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/config/demos.ts` (new) | `DEMOS_PLAYLIST_URL`, `demosPlaylistUrl` | The only source of the playlist URL, and its guard |
| `src/config/demos.test.ts` (new) | `node:test` cases | Proof of the unset, set, and rejected values |
| `package.json:18` | `scripts.test` | Explicit list of test files |
| `src/sections/ConsoleFactorySection.tsx:111-119` | `ConsoleFactorySection`, `linkClassName` | The row that shows the link |
| `src/components/ConsoleStartButton.tsx:21-30` | `ConsoleStartButton` | External-link pattern to copy. Do not change this file. |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| Homepage factory row | Conditional addition | The row shows one text link in the last position when the URL has a value |
| `/socials`, footer icons, navigation, hero | None | This plan does not change the channel link |
| `public/llm.txt`, `public/llms.txt` | None | A test compares both files with the generator output (`scripts/generate-llm-txt.test.mjs:28-40`). A link there would add two files to the launch edit. |
| Docs | None | See decision D4 |

## Storage

N/A. The site stores no new data. The URL is a constant in the source.

## Architectural Decisions

- **Source of truth:** `src/config/demos.ts` is the only file with the playlist URL. The module has no imports, so `node --test` can load it.
- **Visibility rule:** The link renders only when `demosPlaylistUrl()` returns a string. There is no separate flag.
- **Failure behavior:** A value with the wrong shape throws. The expected result is a failed build with an error that names the required shape, because the homepage sets no dynamic route option (`src/app/page.tsx:1-65`). The channel-URL build criterion in US-002 verifies this expectation.
- **Limit of the guard:** The guard checks the shape of the URL only. The operator checks the content of the playlist in US-003.
- **Copy location:** The label stays in the component. A `deepEqual` test pins `homeFactoryCopy()` (`src/config/pricing-copy.test.ts:197-246`), so do not add the link there.
- **Social data:** Do not add the playlist to `socialIcons`. Each `http` entry there enters the Organization `sameAs` list (`src/lib/schema.ts:17-19`).
- **Authentication:** N/A. The link is public.

## Test Plan (TDD)

Write the US-001 tests first and confirm that they fail before you create the module.

| Test File | Case(s) | Validates |
|---|---|---|
| `src/config/demos.test.ts` | Empty value | The link stays hidden |
| `src/config/demos.test.ts` | Exact playlist URL | The value passes unchanged |
| `src/config/demos.test.ts` | Channel, watch, `http:`, `list=...`, and `&si=` values | The guard rejects each wrong shape |
| `src/config/demos.test.ts` | Shipped value | The committed value is empty or valid |
| Build checks in US-002 | Empty, valid, and channel values | Rendered output and build failure |
| Browser checks in US-004 | Both states at three widths | Layout, focus, and accessible name |

The `test` script lists only `node:test` files (`package.json:18`) and has no component test runner, so the build and browser checks cover the rendered link. CI runs test, lint, docs-drift, STE, pricing-drift, build, and pricing-package in `.github/workflows/ci.yml:37-62`. The STE check reads only `posts` and `content/docs` (`scripts/check-ste.mjs:12-13`), so that check does not cover the label.

Prerequisite: `npm ci` needs read access to the `@mifunedev/pricing` package. CI supplies a token (`.github/workflows/ci.yml:32-35`). If the install fails for lack of access, set `blocked` and ask the operator. Do not read a credential file.

Prerequisite: `npm run check:ste` and `npm run build` read the latest AGRO release from GitHub (`scripts/check-ste.mjs:8`, `scripts/prebuild.mjs:5`), so both need network access to GitHub. CI supplies a token. Without a token, a GitHub rate limit can fail either command. That failure is not a code failure. Run the command again after the limit resets.

## Design Principles

- Show the link only when the configured playlist has public videos.
- Keep the Console button as the only solid button in the row.
- Use the link style and the external-link pattern that the site already has.
- Change four files or fewer.

## Out of Scope

- An embedded player, a thumbnail, or a video feed.
- A demo link in the hero, the navigation, the final call to action, or the footer.
- Consolidation of the three channel URL copies.
- Removal of `WatchSection`, `WatchShowcase`, and `VideoSection`.
- A new analytics event. The three current events do not cover homepage clicks (`src/lib/analytics-events.ts:10-14`), so the effect on sign-ups stays unmeasured.
- Video production.

## Open Questions

No question blocks US-001, US-002, or US-004. Each decision has a default that applies if the operator approves the plan without a change.

| ID | Operator decision | Recommended default | When |
|---|---|---|---|
| D1 | What is the exact playlist URL? | Replaced by the amendment: `https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_` now, then the Mifune Demos URL | At the swap |
| D2 | Which release option applies? | Option A, hidden until set. The amendment sets the value now. | At approval |
| D3 | How many public videos must exist before launch? | Not a condition for the placeholder (amendment). Three for the swap. This number is a judgment, not a measurement. | Before phase 2 starts |
| D4 | Does the docs introduction also get the link? | No. Decide again after launch. | After launch |
| D5 | Does the playlist stay on the personal `@ryaneggz` channel? | Yes. The description names Mifune. | Before phase 2 starts |
| D6 | Does the task need a GitHub issue and a numbered branch? | Keep `feat/youtube-demos-playlist`, as `brief.md` in this folder requires. The operator can open an issue at approval. | At approval |

## Acceptance Criteria

- [ ] The merged site shows the demo link with the placeholder URL. A build with the value `""` shows no demo link.
- [ ] A one-line change to `src/config/demos.ts` swaps or hides the link, and no other file changes.
- [ ] The site source holds the playlist URL in no file other than `src/config/demos.ts` and its test.
- [ ] All CI checks pass on the pull request.
- [ ] The evidence folder holds the screenshots and `manual-review.md`.

## Lessons

- **The independent review found no defect.** Evidence: the review of `a3468ba` reports no required fix and no optional finding. Outcome: dropped, because no fix is necessary.
- **Two pairs of images are byte-identical.** Evidence: the review compared `shipped-390.png` with `set-390.png`, and `shipped-1280.png` with `set-1280.png`. Only the invisible `href` differs between the two states. The `curl` and click results in `evidence/shipped-review.md` prove the shipped URL. Outcome: dropped, because the record states the correct proof.
- **The placeholder does not match the link text.** Evidence: the playlist name is "Coding", and its videos are not Mifune demos. YouTube also hides 1 of its 7 videos as unavailable. Outcome: dropped, because the operator chose the placeholder. US-003 replaces it.
- **A production build needs more memory than the host had.** Evidence: the kernel stopped three builds and two installs with exit 137. The builds passed after the supervisor added a temporary 2 GB swap file. Outcome: dropped, because the cause is a host limit and not a code defect.
- **A leftover server can make browser evidence invalid.** Evidence: the US-004 worker recorded the wrong process ID. The server of the hidden state continued to run during the next build. The worker discarded that build and ran it again. Outcome: dropped, because the retained evidence comes from the clean run.
- **The secret guard blocked two advisor commands.** Evidence: one command included `.npmrc`, and the advisor dropped that read. The other command was a script on stdin with a quoted configuration line that names the process environment. The advisor removed the quotation and wrote plain files. No command read a secret. Outcome: dropped, because the block is a process observation. This Lessons entry is the disclosure.
