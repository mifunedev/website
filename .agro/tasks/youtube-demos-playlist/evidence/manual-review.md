# Manual review of the demos link

- Tested commit: `9feedbe2df6fcc716564cebfb0c60a4a2886c515`
- Date: 2026-12-22 (UTC)
- Browser: `agent-browser` 0.38.1, viewport height 844 pixels
- Unset state: line 1 of `src/config/demos.ts` holds the committed value `""`.
- Set state: line 1 held the temporary test value `https://www.youtube.com/playlist?list=PLtest_demo-000`. No commit contains this value. The playlist does not exist, and the reviewer did not open the link.

In the tables, `link` is the demos link element and `row` is the parent element of the links in the section `#agents`.

## Build and server

| State | Command | Observed result |
| --- | --- | --- |
| Before the review | `ss -ltn` | No process listened on port 3000 |
| Unset | `npm run build` | Exit 0 |
| Unset | `npm run start` | The server answered on port 3000 |
| Unset | `curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/` | `200` |
| Unset | `curl -s http://localhost:3000/ \| grep -c 'Watch demos on YouTube'` | `0` |
| Set | `npm run build` | Exit 0 |
| Set | `npm run start` | The server answered on port 3000 |
| Set | `curl -s http://localhost:3000/ \| grep -o 'href="https://www.youtube.com/playlist?list=PLtest_demo-000"' \| wc -l` | `1` |
| After the review | `git diff --exit-code src/config/demos.ts` | Exit 0 |

The reviewer discarded the first build of the set state, because the server of the unset state still ran during that build. The reviewer stopped that server, deleted the build output, and ran the build again. All set results come from the second build.

## Unset state

Session: `yt-us004-unset`. Theme: Light, selected in the theme control of the navigation bar.

| Check | 390 pixels | 768 pixels | 1280 pixels |
| --- | --- | --- | --- |
| Name of the theme control (`agent-browser snapshot -i`) | `Theme: Light` | `Theme: Light` | `Theme: Light` |
| Count of elements in `body` with the text `Watch demos on YouTube` | `0` | `0` | `0` |
| `document.documentElement.scrollWidth` | `390` | `768` | `1280` |

At each width, `row.innerText` contained only `Start free`, `(opens in a new tab)`, `Brain and hands docs`, and `Budget controls`.

## Set state

Session: `yt-us004-set`. Theme: Light, selected in the theme control of the navigation bar.

| Check | 390 pixels | 768 pixels | 1280 pixels |
| --- | --- | --- | --- |
| Name of the theme control (`agent-browser snapshot -i`) | `Theme: Light` | `Theme: Light` | `Theme: Light` |
| Count of demos links in `#agents` | `1` | `1` | `1` |
| Accessible name of the link (`agent-browser snapshot -i`) | `Watch demos on YouTube (opens in a new tab)` | `Watch demos on YouTube (opens in a new tab)` | `Watch demos on YouTube (opens in a new tab)` |
| `document.documentElement.scrollWidth` | `390` | `768` | `1280` |
| `link.getBoundingClientRect().height` | `44` | `44` | `44` |
| `link.parentElement.lastElementChild === link` | `true` | `true` | `true` |

## Keyboard focus in the set state

Width: 1280 pixels. The command `agent-browser press Tab` moved the focus. The reviewer repeated the command until `document.activeElement === link` was `true`.

| Check | Light | Dark |
| --- | --- | --- |
| Name of the theme control | `Theme: Light` | `Theme: Dark` |
| `getComputedStyle(link).boxShadow` before focus | `none` | `none` |
| `document.activeElement === link` after the Tab presses | `true` | `true` |
| `link.getAnimations().length` before the measurement | `0` | `0` |
| `link.matches(":focus-visible")` | `true` | `true` |
| `getComputedStyle(link).boxShadow` with focus | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(255, 255, 255) 0px 0px 0px 2px, rgb(22, 101, 52) 0px 0px 0px 4px, rgba(0, 0, 0, 0) 0px 0px 0px 0px` | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(9, 9, 11) 0px 0px 0px 2px, rgb(134, 239, 172) 0px 0px 0px 4px, rgba(0, 0, 0, 0) 0px 0px 0px 0px` |
| `document.activeElement === link` after the capture | `true` | `true` |

## Screenshots

The script `annotate-screenshot.sh` of the `agent-browser` skill took each screenshot and printed each `Callouts:` line. The reviewer opened each file.

| File | State | Width | Theme | Observed result | Callouts line |
| --- | --- | --- | --- | --- | --- |
| `unset-390.png` | Unset | 390 | Light | The row stacks one button and two links. It shows no demos link. | Callouts: 1 is the factory row with no demos link. |
| `unset-768.png` | Unset | 768 | Light | The row shows one button and two links on one line. It shows no demos link. | Callouts: 1 is the factory row with no demos link. |
| `unset-1280.png` | Unset | 1280 | Light | The row shows one button and two links on one line. It shows no demos link. | Callouts: 1 is the factory row with no demos link. |
| `set-390.png` | Set | 390 | Light | The demos link is the last item of the stacked row. | Callouts: 1 is the demos link. |
| `set-768.png` | Set | 768 | Light | The demos link wraps to a second line below the button. | Callouts: 1 is the demos link. |
| `set-1280.png` | Set | 1280 | Light | The demos link is the last item on the line of the row. | Callouts: 1 is the demos link. |
| `set-focus-light.png` | Set, link with focus | 1280 | Light | A dark green focus ring surrounds the demos link. The red callout box touches the top and bottom edges of the ring. | Callouts: 1 is the factory row with the focus on the demos link. |
| `set-focus-dark.png` | Set, link with focus | 1280 | Dark | A light green focus ring surrounds the demos link. The red callout box touches the top and bottom edges of the ring. | Callouts: 1 is the factory row with the focus on the demos link. |
