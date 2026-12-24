# Review of the shipped playlist link

- Tested commit: `218657162189f7623b5d08a121dad3e37a21f265`
- Date: 2026-12-22
- Browser: `agent-browser` 0.38.1, session `yt-us006-shipped`, viewport height 844 pixels, no YouTube sign-in
- Build state: `DEMOS_PLAYLIST_URL` was not set, so the build used the committed default `https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_`

The link text is `Watch on YouTube`. The file `manual-review.md` and its images show the earlier text `Watch demos on YouTube`.

This review covers only the build with the variable not set.

## Checks, build, and server

The first six commands ran before the commit, with the same content of the five committed files. The build used the commit.

| Command | Observed result |
| --- | --- |
| `npm test` | Exit 0, 255 of 255 tests pass |
| `npm run lint` | Exit 0 |
| `npx tsc --noEmit` | Exit 0 |
| `npm run check:docs-drift` | Exit 0 |
| `npm run check:ste` | Exit 0 |
| `npm run check:pricing-drift` | Exit 0 |
| `env -u DEMOS_PLAYLIST_URL npm run build` | Exit 0 |
| `grep -rl DEMOS_PLAYLIST_URL .next/static \| wc -l` | `0` |
| `env -u DEMOS_PLAYLIST_URL npm run start` | The server answered on port 3000 |
| `curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/` | `200` |
| `curl -s http://localhost:3000/ \| grep -oF 'href="https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_"' \| wc -l` | `1` |
| `curl -s http://localhost:3000/ \| grep -o '<a [^>]*href="https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_"[^>]*>'` | One tag, with `target="_blank"` and `rel="noopener noreferrer"` |
| `curl -s http://localhost:3000/ \| grep -c 'Watch demos on YouTube'` | `0` |

## Homepage

Theme: Light, selected in the theme control of the navigation bar. In the tables, `link` is the playlist link element.

| Check | 390 pixels | 1280 pixels |
| --- | --- | --- |
| Name of the theme control | `Theme: Light` | `Theme: Light` |
| Accessible name of the link (`agent-browser snapshot`) | `Watch on YouTube (opens in a new tab)` | `Watch on YouTube (opens in a new tab)` |
| Count of links with this name in the snapshot of the page | `1` | `1` |
| Count of playlist links in the DOM of `#agents` | `1` | `1` |
| `document.documentElement.scrollWidth` | `390` | `1280` |
| `link.getBoundingClientRect().height` | `44` | `44` |
| `link.parentElement.lastElementChild === link` | `true` | `true` |

## Keyboard focus

Width: 1280 pixels. The command `agent-browser press Tab` moved the focus. The reviewer repeated the command until `document.activeElement === link` was `true`.

| Check | Light | Dark |
| --- | --- | --- |
| Name of the theme control | `Theme: Light` | `Theme: Dark` |
| `getComputedStyle(link).boxShadow` before focus | `none` | `none` |
| `document.activeElement === link` after the Tab presses | `true` | `true` |
| `link.getAnimations().length` with focus | `0` | `0` |
| `link.matches(":focus-visible")` | `true` | `true` |
| `getComputedStyle(link).boxShadow` with focus | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(255, 255, 255) 0px 0px 0px 2px, rgb(22, 101, 52) 0px 0px 0px 4px, rgba(0, 0, 0, 0) 0px 0px 0px 0px` | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(9, 9, 11) 0px 0px 0px 2px, rgb(134, 239, 172) 0px 0px 0px 4px, rgba(0, 0, 0, 0) 0px 0px 0px 0px` |
| `document.activeElement === link` after the capture | `true` | `true` |

## Click on the link

Width: 1280 pixels.

| Check | Observed result |
| --- | --- |
| `agent-browser click` on the link, then `agent-browser tab` | A second tab `t2` opened and became active. The homepage stayed open in `t1`. |
| `agent-browser get url` | `https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_` |
| `agent-browser get title` | `Coding - YouTube` |
| Playlist title on the page | `Coding`, by Ryan Eggleston |
| Videos | The header shows `7 videos`. The list shows 6 videos and the notice `1 unavailable video is hidden`. |
| Sign-in state | The page shows the `Sign in` link |
| Consent page | YouTube showed no consent page or dialog |

The reviewer did not play the videos.

## Screenshots

The script `annotate-screenshot.sh` of the `agent-browser` skill took each screenshot and printed each `Callouts:` line. The reviewer opened each file.

The file `shipped-playlist.png` comes from the review of the earlier commit `a2409563f78df826b44acf4c1c643fc318418c41`. The click in this review opened the same URL and the same playlist, so the image stays valid. The other four files show the tested commit.

| File | Page | Width | Theme | Observed result | Callouts line |
| --- | --- | --- | --- | --- | --- |
| `shipped-390.png` | Homepage | 390 | Light | The playlist link is the last item of the stacked row. | Callouts: 1 is the playlist link. |
| `shipped-1280.png` | Homepage | 1280 | Light | The playlist link is the last item on the line of the row. | Callouts: 1 is the playlist link. |
| `shipped-focus-light.png` | Homepage, link with focus | 1280 | Light | A dark green focus ring surrounds the playlist link. The red callout box touches the top and bottom edges of the ring. | Callouts: 1 is the factory row with the focus on the playlist link. |
| `shipped-focus-dark.png` | Homepage, link with focus | 1280 | Dark | A light green focus ring surrounds the playlist link. The red callout box touches the top and bottom edges of the ring. | Callouts: 1 is the factory row with the focus on the playlist link. |
| `shipped-playlist.png` | YouTube playlist, earlier commit | 1280 | YouTube default (light) | The page shows the title "Coding" and a list of videos. | Callouts: 1 is the playlist title. |
