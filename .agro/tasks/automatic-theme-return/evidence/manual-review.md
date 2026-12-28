# Browser runs

Status: BLOCKED. Row B8 failed in run 2 and in run 3. No row is accepted as final proof yet.

Tested commit for each run: `7c17295590ae84717c7c59955c024debb478575b`, on the Hand. At this commit, `npm test` exits 0 (4660 of 4660), `npm run lint` exits 0, and `npm run build` exits 0. `npm run start` served the build.

## Runs

| Run | Result | Use as proof |
|---|---|---|
| 1 | Stopped on purpose. The script opened one browser session for each hour and page, and closed none. At 8 sessions, the Hand had 370 MiB of free memory | None |
| 2 | 29 of 31 rows pass. B1 on `/` at 1280x720 and B8 on `/docs` at 1280x720 fail | See below |
| 3 | 29 of 31 rows pass. B8 on `/` at 1280x720 and B8 on `/docs` at 414x896 fail | See below |

In run 1, most rows also gave a false FAIL, because the script compared object keys in a fixed order.

After runs 2 and 3, no session, browser process, or server of this task remained.

## Failed rows

| Run | Row | Output |
|---|---|---|
| 2 | B1 `/` 1280x720, reload step (B4) | Each value was correct, except `copyVisible: false` |
| 2 | B8 `/docs` 1280x720, System | Class change at 225 ms, first paint at 224 ms |
| 3 | B8 `/` 1280x720, Light, load 2 | Class change at 520.8 ms, first frame at 486.6 ms, first paint at 512 ms |
| 3 | B8 `/docs` 414x896, Automatic, load 1 | Class change at 318.1 ms, first frame at 171.0 ms, first paint at 204 ms |

## Changes to the method after run 2

- **B1:** run 2 read the menu 200 ms after it opened. Run 3 reads the menu when its position is equal in two reads and no animation runs. B1 passes in run 3 at each page and size.
- **B8:** each first-paint time in run 2 is a multiple of 4 ms. Run 3 accepts a class change less than 4 ms after the first paint, but only if no frame came before the change. Run 3 also loads each mode three times. No load of run 3 used this exception. Both failures of run 3 also fail the original check.

## B8: each load of run 3

A row stops at its first failure, so the later modes of the two failed rows did not run.

| Page and size | Mode | Load | Class change (ms) | First frame (ms) | First paint (ms) | Result |
|---|---|---|---|---|---|---|
| `/` 1280x720 | Automatic | 1 | 111.0 | 143.0 | 548 | pass |
| `/` 1280x720 | Automatic | 2 | 238.0 | 249.5 | 272 | pass |
| `/` 1280x720 | Automatic | 3 | 183.0 | 166.4 | 200 | pass |
| `/` 1280x720 | Light | 1 | 366.6 | 297.6 | 492 | pass |
| `/` 1280x720 | Light | 2 | 520.8 | 486.6 | 512 | FAIL |
| `/docs` 1280x720 | Automatic | 1 | 97.4 | 155.2 | 320 | pass |
| `/docs` 1280x720 | Automatic | 2 | 179.1 | 249.6 | 368 | pass |
| `/docs` 1280x720 | Automatic | 3 | 80.3 | 143.7 | 332 | pass |
| `/docs` 1280x720 | Light | 1 | 137.0 | 142.2 | 156 | pass |
| `/docs` 1280x720 | Light | 2 | 58.0 | 196.1 | 468 | pass |
| `/docs` 1280x720 | Light | 3 | 148.7 | 204.9 | 368 | pass |
| `/docs` 1280x720 | Dark | 1 | 75.5 | 171.8 | 376 | pass |
| `/docs` 1280x720 | Dark | 2 | 101.8 | 137.7 | 236 | pass |
| `/docs` 1280x720 | Dark | 3 | 95.1 | 146.8 | 356 | pass |
| `/docs` 1280x720 | System | 1 | 97.7 | 139.1 | 308 | pass |
| `/docs` 1280x720 | System | 2 | 76.1 | 193.4 | 364 | pass |
| `/docs` 1280x720 | System | 3 | 147.5 | 225.2 | 388 | pass |
| `/docs` 414x896 | Automatic | 1 | 318.1 | 171.0 | 204 | FAIL |

## Control: a deliberate break

The control is void. It does not prove that the B8 check of run 3 can fail.

On a copy of the build, a second script after the page script had to flip the theme class. One variant waited for two frames. The other variant waited for the first paint. B8 gave PASS for both variants, at 12 loads each. Each of the 24 loads recorded one class change, and a working break gives two. Thus the break did not take effect. The cause is not known.

The check did report FAIL on the unchanged build in run 3. This result is not a replacement for the control.

## Comparison with the base commit

None. The base build no longer exists, because the next build used the same folder.
