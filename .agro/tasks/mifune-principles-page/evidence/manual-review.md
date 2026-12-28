# US-002: proof on the production build

The advisor ran the commands on a separate test machine. The three long check commands are in [prd.md](../prd.md), section "## Test Plan (TDD)". The state before the change is in [baseline.md](baseline.md).

## Summary

| D-ID | Item | Result |
|---|---|---|
| D1 | Principle text on the built page | PASS: `28 of 28 fields` |
| D2 | Source statement, and no link to the private source | PASS: `source statement true, source links 0` |
| D3 | `npm run build` | PASS: exit 0 |
| D4 | `npm test`, `npm run lint`, and the PR check | PASS: exit 0 for each command, and the PR check passed |

| US-002 criterion | Result |
|---|---|
| The checkout is at the PR head | PASS: `ec77b55f68dc75861a25f91396c87d6fab81e49d` |
| `npm test` and `npm run lint` after `npm ci` | PASS: exit 0 for each command |
| `npm run build` | PASS: exit 0 |
| Page check | PASS: exit 0 |
| Entry check | PASS: exit 0 |
| Browser check | PASS: 7 headings and no horizontal overflow at each viewport. The desktop click passed in the [second run](#footer-link-second-run) |
| This record | Each command, its exit code, and its output are below |

Read the [items with no proof](#not-proven).

## Setup

- The test machine has 2 CPUs, 3.8 GiB of memory, and no swap.
- The tested commit was the PR head at the time of the run. Later commits change only `.agro/tasks`.
- The test machine has no registry token. The advisor seeded the npm cache with the one private-registry package, `@mifunedev/pricing` 1.31.0, from an existing install. Its sha512 equals the value that the repository pins. The advisor copied no token.

## Commands

| Command | Exit | Output |
|---|---|---|
| `git rev-parse HEAD` | 0 | `ec77b55f68dc75861a25f91396c87d6fab81e49d` |
| `npm ci --prefer-offline --no-audit --no-fund` | 0 | Completed in 77 s |
| `npm test` | 0 | 4659 tests, 4659 pass, 0 fail, in 23 s |
| `npm run lint` | 0 | 0 errors, 1 warning, in 31 s. The baseline has the same warning |
| `NODE_OPTIONS=--max-old-space-size=1800 npm run build` | 0 | Completed in 303 s |
| Data check | 0 | `28 of 28 fields` |
| Page check | 0 | `28 of 28 fields, source statement true, source links 0` |
| Entry check | 0 | `sitemap 1, footer true, canonical true, image true` |
| `git status --porcelain` | 0 | Empty |

The PR check `Test, lint, check, and build` passed on the tested commit, in [run 52264410392](https://github.com/mifunedev/website/actions/runs/52264410392).

## Browser

`npm start` served the build at `http://localhost:3000`. `/principles` returned HTTP 200. The advisor used `agent-browser` and ran these two expressions on `/principles`:

```js
document.querySelectorAll("main h2").length
document.documentElement.scrollWidth <= innerWidth
```

| Viewport | Headings | No horizontal overflow | Title |
|---|---|---|---|
| 1280x800 | `7` | `true` | `Principles \| Mifune` |
| 390x844 | `7` | `true` | `Principles \| Mifune` |

### Footer link, first run

The command was `agent-browser click 'footer a[href="/principles"]'` on `/`.

| Viewport | Output after the click |
|---|---|
| Desktop | Path `/`, with the `h1` of the home page |
| Mobile | `/principles \| Mifune principles` |

The desktop output shows `/` because the script read the URL before the navigation ended. This run also left the server process running: `port 3000 listeners after stop: 1`. The advisor stopped the process.

### Footer link, second run

The advisor repeated the click on the same commit, with a wait on the URL. The click command exited 0 at each viewport.

| Viewport | Before | After: path, `h1`, number of headings |
|---|---|---|
| 1280x800 | `/` | `/principles \| Mifune principles \| 7` |
| 390x844 | `/` | `/principles \| Mifune principles \| 7` |

After this run, port 3000 has no listener: `port 3000 listeners after stop: 0`.

![Footer link on the home page](footer-link.png)

Callouts: 1 is the new footer link.

### Full page at 1280x800

![Principles page at 1280x800](principles-desktop.png)

### Full page at 390x844

![Principles page at 390x844](principles-mobile.png)

## Not proven

- The page on the live site after the merge. This record covers only the local production build.
