# PRD: YouTube demos playlist link

Status: DRAFT

## User Stories

### US-001: Add the playlist URL config

**Description:** As a maintainer, I want one config value for the demos playlist URL so that the launch is a one-line edit.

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

**Acceptance Criteria:**

- [ ] With the value `""`, the homepage HTML does not contain `Watch demos on YouTube`.
- [ ] With the value `https://www.youtube.com/playlist?list=PLtest_demo-000`, the homepage HTML contains exactly one link with that `href`, `target="_blank"`, and `rel="noopener noreferrer"`.
- [ ] With the value `https://www.youtube.com/@ryaneggz`, `npm run build` exits with a nonzero code and prints `DEMOS_PLAYLIST_URL must match`.
- [ ] The worker restores the value `""` after each check, and `git diff --exit-code src/config/demos.ts` exits 0.
- [ ] `git grep -n "youtube.com/playlist" -- src content posts public scripts ':!src/config/demos.ts' ':!src/config/demos.test.ts'` prints nothing.
- [ ] `npm test`, `npm run lint`, `npm run check:docs-drift`, `npm run check:ste`, `npm run check:pricing-drift`, and `npm run build` each exit 0 with the value `""`.
- [ ] Verify in browser using agent-browser skill.

### US-003: Launch the playlist (external)

**Description:** As the operator, I want a setup guide and a one-line launch edit so that visitors reach a playlist with videos.

The operator owns this story. This story does not block the merge of US-001, US-002, and US-004.

**Set up the playlist on YouTube:**

1. Sign in to the `@ryaneggz` channel on a desktop browser.
2. Upload the first demo. Set the visibility of the video to **Public** when the video is ready.
3. Open the video.
4. Click **More**.
5. Click **Save**.
6. Click **Create new playlist**.
7. Enter the name `Mifune Demos`.
8. Set the privacy to **Private**. Only the owner can view a private playlist.
9. Click **Create**.
10. Open the playlist.
11. Click **Edit**.
12. Add this description: `Short product demos of Mifune Console and AGRO, the open-source workspace for coding agents. Published by Ryan Eggleston, founder of Mifune. Start at https://mifune.dev`
13. Add two or more demos to the playlist.
14. Drag the videos into this order: overview, first workspace, brain and hands.
15. Confirm that each video in the playlist is **Public**.
16. Change the playlist privacy to **Public**. A public playlist can appear in search and on the channel. An unlisted playlist does not.

**Launch the link:**

1. Copy the `list` value from the address of the playlist page. Do not copy another parameter, for example `&si=<value>`.
2. Open `https://www.youtube.com/playlist?list=<playlist-id>` in a private browser window with no YouTube sign-in.
3. Confirm that the playlist shows three or more videos.
4. Play each video.
5. Change one line in `src/config/demos.ts`:

```diff
-export const DEMOS_PLAYLIST_URL: string = "";
+export const DEMOS_PLAYLIST_URL: string = "https://www.youtube.com/playlist?list=<playlist-id>";
```

6. Open a pull request to `master`. CI runs the tests and the build. A value with the wrong shape fails the build.
7. Merge the pull request.
8. Wait for the Vercel deployment.
9. Open `https://mifune.dev`.
10. Select **Watch demos on YouTube**. The playlist opens in a new tab.

**Roll back the link:** Before you make the playlist private or remove its videos, set the value to `""` and deploy. The site cannot detect an empty playlist.

**Acceptance Criteria:**

- [ ] `external`: A signed-out browser shows three or more playable videos at the playlist URL before the launch edit merges.
- [ ] `external`: `git diff --stat` of the launch pull request shows one file, one insertion, and one deletion.
- [ ] `external`: The link on `https://mifune.dev` opens the public playlist after the deployment.

### US-004: Capture the manual review evidence

**Description:** As the operator, I want screenshots of both states so that I can review the change before launch.

Do these steps in the task worktree:

1. Confirm that port 3000 is free. If the port is busy, report `BLOCKED`. Do not stop the process that holds the port.
2. Run `npm run build` with the value `""`.
3. Start the server with `npm run start`.
4. Capture the factory row.
5. Stop the server.
6. Set the value to `https://www.youtube.com/playlist?list=PLtest_demo-000`. Do not commit this value.
7. Run `npm run build` again.
8. Start the server again.
9. Capture the factory row. Do not open the test link, because the playlist does not exist.
10. Stop the server.
11. Restore the value `""`.

**Acceptance Criteria:**

- [ ] `.agro/tasks/youtube-demos-playlist/evidence/` holds annotated agent-browser screenshots of both states. Each state has one screenshot at each of these widths: 390, 768, and 1280 pixels.
- [ ] In the set state, the page has no horizontal scroll at the three widths. The link is the last item in the row.
- [ ] In the set state, the accessible name of the link contains `Watch demos on YouTube` and `(opens in a new tab)`.
- [ ] In the set state, the Tab key moves the focus to the link. The focus ring is visible in the light theme and in the dark theme.
- [ ] In the set state, the link height is 44 pixels or more.
- [ ] `evidence/manual-review.md` lists each command, each screenshot, and each observed result.
- [ ] `git diff --exit-code src/config/demos.ts` exits 0 after the capture.

## Summary

The site needs one link to a "Mifune Demos" playlist. The playlist and its videos do not exist yet. This plan ships the code now and keeps the link hidden until the operator sets the playlist URL.

`council.md` in this folder holds the option comparison, the evidence, and the dissent. The two release options compare as follows:

| Question | Option A: hidden until set (selected) | Option B: channel link now |
| --- | --- | --- |
| What does a visitor see before launch? | No demo link | A demo link to a channel with no Mifune demo |
| Can a visitor reach an empty playlist? | No, if the operator does the launch check | No, but the channel shows no Mifune demo |
| What is the launch edit? | One line | One line |
| Does the option add a new destination today? | No | No. The footer already links the channel. |

Rollout order:

| Phase | Owner | Action | Visitor sees | Start condition |
| --- | --- | --- | --- | --- |
| 1. Ship hidden | Worker, then operator merge | US-001, US-002, and US-004 | No demo link | Operator approval. No video is necessary. |
| 2. Prepare | Operator | Record three demos and build the private playlist (US-003, setup steps) | No demo link | None. Phase 2 can start before phase 1 ends. |
| 3. Publish | Operator | Make the videos and the playlist public, then do the signed-out check | No demo link on the site | Three demos are ready |
| 4. Launch | Operator | Merge the one-line edit (US-003, launch steps) | The demo link | Phases 1 and 3 are complete |

Phase 1 has no deadline that depends on the videos. If the videos are late, the site stays correct.

Current state at `b1cfc04`:

- The channel URL is in `src/config/app.ts:14`, `src/app/socials/page.tsx:20`, and `src/lib/youtube.ts:2`. No playlist URL is in the site source.
- The homepage factory row has one solid Console button and text links (`src/sections/ConsoleFactorySection.tsx:111-119`).
- The homepage order is hero, factory, open source, FAQ, call to action, and footer (`src/app/page.tsx:51-62`).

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
| `public/llm.txt`, `public/llms.txt` | None | A test compares both files with the generator output (`scripts/generate-llm-txt.test.mjs:28-40`). A link there would add files to the launch edit. |
| Docs | None | See decision D4 |

## Storage

N/A. The site stores no new data. The URL is a constant in the source.

## Architectural Decisions

- **Source of truth:** `src/config/demos.ts` is the only file with the playlist URL. The module has no imports, so `node --test` can load it.
- **Visibility rule:** The link renders only when `demosPlaylistUrl()` returns a string. There is no separate flag.
- **Failure behavior:** A value with the wrong shape throws. The homepage calls the function during the build, so the build fails and the error names the required shape. US-002 verifies this behavior.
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

The repository has no component test runner in its `test` script, so the build and browser checks cover the rendered link. CI runs test, lint, docs-drift, STE, pricing-drift, build, and pricing-package in `.github/workflows/ci.yml:37-62`. The STE check reads only `posts` and `content/docs` (`scripts/check-ste.mjs:12-13`), so that check does not cover the label.

Prerequisite: `npm ci` needs read access to the `@mifunedev/pricing` package. CI supplies a token (`.github/workflows/ci.yml:32-35`). If the install fails for lack of access, set `blocked` and ask the operator. Do not read a credential file.

## Design Principles

- Show a demo link only when demos exist.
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
| D1 | What is the exact playlist URL? | `""` until the playlist exists, then `https://www.youtube.com/playlist?list=<playlist-id>` | At launch |
| D2 | Which release option applies? | Option A, hidden until set | At approval |
| D3 | How many public videos must exist before launch? | Three. This number is a judgment, not a measurement. | Before launch |
| D4 | Does the docs introduction also get the link? | No. Decide again after launch. | After launch |
| D5 | Does the playlist stay on the personal `@ryaneggz` channel? | Yes. The description names Mifune. | Before launch |
| D6 | Does the task need a GitHub issue and a numbered branch? | Keep `feat/youtube-demos-playlist`, as the brief requires. The operator can open an issue at approval. | At approval |

## Acceptance Criteria

- [ ] The merged site shows no demo link while `DEMOS_PLAYLIST_URL` is `""`.
- [ ] A one-line change to `src/config/demos.ts` makes the link appear, and no other file changes.
- [ ] The site source holds the playlist URL in no file other than `src/config/demos.ts` and its test.
- [ ] All CI checks pass on the pull request.
- [ ] The evidence folder holds the screenshots and `manual-review.md`.

## Lessons
