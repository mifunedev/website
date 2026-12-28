# US-002: proof on the production build

The advisor ran the commands on a separate test machine. The expressions are in [prd.md](../prd.md), section "## Test Plan (TDD)".

## Summary

| D-ID | Item | Result |
|---|---|---|
| D2 | Prerendered Console links without a tag | PASS: `0` of 221 lines |
| D3 | Each link names its own page | PASS: `76 pages, 221 links, 0 mismatches` |
| D4 | Links that only the browser renders | PASS: 5 states, `0 untagged` in each |
| D5 | Existing link data survives | PASS: three expressions print `true` |
| D7 | Build | PASS: exit 0 |
| D8 | `npm test` | PASS: 4625 of 4625. This run did not include `npm run lint` or the PR check |
| Sidebar | `Open Console` style on `/docs` | PASS: `true`, no visible change |

Read the [known limit](#known-limit) and the [items with no proof](#not-proven).

## Setup

- The test machine has 3.8 GiB of memory and no swap.
- The checkout was at `eddd16c9f2224b369f68c129fbb362f57a9d1c7c`. This commit was the PR head at that time.
- The source has no change after `00eb65b`. The later commits change only `.agro/tasks`.
- `git status -s` printed nothing after the build.
- `npm ci`: exit 0, 1026 packages.
- The test machine has no registry token. The advisor seeded an npm cache folder with the one private-registry package, `@mifunedev/pricing` 1.31.0. The advisor copied the package from an authenticated clone. Its sha512 matches `package-lock.json`. The advisor copied no token.

## D8: tests

`npm test`: exit 0, 4625 tests, 4625 pass, 0 fail.

## D7: build

`NEXT_PUBLIC_GA_ID=G-TEST00000 npm run build`, with `NODE_OPTIONS=--max-old-space-size=1800`: exit 0 in 256 s. The lowest available memory was 522 MiB.

`npm run start` served `http://localhost:3000`.

## D2: prerendered links

Output: `0`. The first `grep` alone prints 221 lines.

<details>
<summary>D2 command</summary>

```bash
grep -rhoE 'href="https://console\.mifune\.dev[^"]*"' .next/server/app --include='*.html' | grep -vcE 'utm_source=mifune\.dev&amp;utm_medium=website&amp;utm_campaign=[a-z0-9._-]{1,64}["#]'
```

</details>

## D3: page campaigns

Command: the "D3 command" block in the Test Plan.

Output: `76 pages, 221 links, 0 mismatches`.

## D4: links in the browser

The advisor used `agent-browser` 0.38.1. Command: the "Link expression" in the Test Plan, with the scope of each state.

| State | Page and viewport | Output |
|---|---|---|
| Consent banner | `/`, 1280x800 | `1 links, 0 untagged` |
| FAQ after `Expand all` | `/`, 1280x800 | `3 links, 0 untagged` |
| FAQ after `Expand all` | `/pricing`, 1280x800 | `3 links, 0 untagged` |
| Mobile menu | `/`, 390x844 | `1 links, 0 untagged` |
| Docs mobile sidebar | `/docs`, 390x844 | `1 links, 0 untagged` |

The first click on the mobile menu used a wrong selector in the script of the advisor. The selector `button[aria-label="Toggle navigation menu"]` worked. The source did not change.

![Consent banner](banner.png)

Callouts: 1 is the tagged privacy link.

![FAQ on the home page](faq-home.png)

Callouts: 1 is the tagged FAQ link.

![Mobile menu](mobile-menu.png)

Callouts: 1 is the tagged menu link.

![Docs mobile sidebar](docs-mobile.png)

Callouts: 1 is the tagged sidebar link.

## D5: existing link data

Commands: the "D5 steps" in the Test Plan.

| Expression | Output |
|---|---|
| Terms link | `true` |
| Compare link | `true` |
| Event | `true` |

The compare `href` and the event `link_url` are both this URL:

```text
https://console.mifune.dev/?src=compare&scenario=brain-4gb-730h&utm_source=mifune.dev&utm_medium=website&utm_campaign=pricing-compare
```

The data layer holds exactly one event: `["checkout_start", {scenario_id: "brain-4gb-730h", link_url: <that URL>}]`.

![Compare link](compare.png)

Callouts: 1 is the compare link.

## Docs sidebar at 1280x800

Command: the "Sidebar expression" in the Test Plan.

Output: `true` on the build, and `true` on the live site.

| Site | `href` of `Open Console` |
|---|---|
| Live | `https://console.mifune.dev/` |
| Build | `https://console.mifune.dev/?utm_source=mifune.dev&utm_medium=website&utm_campaign=docs` |

The two images are byte-identical. There is no visible change. The sha256 of each image is `8c822bb416b8031d85ee068d01074618d17ae033ba479c9e64f01fae1bf54658`.

![Live /docs](docs-sidebar-before.png)

Callouts: 1 is the Open Console link.

![Build /docs](docs-sidebar-after.png)

Callouts: 1 is the Open Console link.

## Known limit

A code review found this limit. The event `link_url` in D5 has 133 characters. A [GA4 help page](https://support.google.com/analytics/answer/9267744) gives 100 characters as the limit of an event parameter value on a standard property. D5 requires that `link_url` equals the tagged `href`. Thus the code stays. No check against a live GA4 property ran.

## Not proven

- The arrival of the event in a live GA4 property.
- The storage of the tags in the Console.
