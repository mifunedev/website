# Review of the shipped demos link

- Tested commit: `a2409563f78df826b44acf4c1c643fc318418c41`
- Date: 2026-12-22
- Browser: `agent-browser` 0.38.1, session `yt-us005-shipped`, viewport height 844 pixels, no YouTube sign-in
- Committed value: `https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_`

The link opens the public playlist "Coding" as a placeholder. The playlist name "Coding" does not match the link text `Watch demos on YouTube` yet.

## Checks, build, and server

The first five commands ran before the commit, with the same content of `src/config/demos.ts`. The build used the commit.

| Command | Observed result |
| --- | --- |
| `npm test` | Exit 0, 241 of 241 tests pass |
| `npm run lint` | Exit 0 |
| `npm run check:docs-drift` | Exit 0 |
| `npm run check:ste` | Exit 0 |
| `npm run check:pricing-drift` | Exit 0 |
| `npm run build` | Exit 0 |
| `npm run start` | The server answered on port 3000 |
| `curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/` | `200` |
| `curl -s http://localhost:3000/ \| grep -oF 'href="https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_"' \| wc -l` | `1` |
| `curl -s http://localhost:3000/ \| grep -o '<a [^>]*href="https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_"[^>]*>'` | One tag, with `target="_blank"` and `rel="noopener noreferrer"` |

## Homepage

Theme: Light, selected in the theme control of the navigation bar. In the table, `link` is the demos link element.

| Check | 390 pixels | 1280 pixels |
| --- | --- | --- |
| Name of the theme control | `Theme: Light` | `Theme: Light` |
| Accessible name of the link (`agent-browser snapshot -s '#agents'`) | `Watch demos on YouTube (opens in a new tab)` | `Watch demos on YouTube (opens in a new tab)` |
| Count of demos links in the DOM of `#agents` | `1` | `1` |
| `document.documentElement.scrollWidth` | `390` | `1280` |
| `link.getBoundingClientRect().height` | `44` | `44` |
| `link.parentElement.lastElementChild === link` | `true` | `true` |

The snapshot with `-s '#agents'` printed each link of the row two times with the same ref. At 1280 pixels, `agent-browser snapshot` of the full page printed the demos link one time, in the region of `#agents`.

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

| File | Page | Width | Theme | Observed result | Callouts line |
| --- | --- | --- | --- | --- | --- |
| `shipped-390.png` | Homepage | 390 | Light | The demos link is the last item of the stacked row. | Callouts: 1 is the demos link. |
| `shipped-1280.png` | Homepage | 1280 | Light | The demos link is the last item on the line of the row. | Callouts: 1 is the demos link. |
| `shipped-playlist.png` | YouTube playlist | 1280 | YouTube default (light) | The page shows the title "Coding" and a list of videos. | Callouts: 1 is the playlist title. |
