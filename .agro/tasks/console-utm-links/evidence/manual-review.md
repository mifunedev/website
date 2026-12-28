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

Output: `76 pages, 221 links, 0 mismatches`.

<details>
<summary>D3 command</summary>

```bash
node -e '
const fs=require("fs"),root=".next/server/app/";let pages=0,links=0,bad=0;
for(const f of fs.readdirSync(root,{recursive:true}).filter(f=>f.endsWith(".html"))){
  const want=f.replace(/\.html$/,"").replace(/^index$/,"home").toLowerCase().replace(/[^a-z0-9._-]+/g,"-");
  const hrefs=[...fs.readFileSync(root+f,"utf8").matchAll(/href="(https:\/\/console\.mifune\.dev[^"]*)"/g)];
  if(hrefs.length)pages++;
  for(const [,h] of hrefs){links++;const got=new URL(h.replaceAll("&amp;","&")).searchParams.get("utm_campaign");if(got!==want){bad++;console.log(f,h)}}
}
console.log(pages+" pages, "+links+" links, "+bad+" mismatches")'
```

</details>

## D4: links in the browser

The advisor used `agent-browser` 0.38.1. The command is the link expression below. The advisor replaced `#faq` with the scope of each state in the Test Plan.

<details>
<summary>D4 link expression</summary>

```js
((scope) => {
  const links = (root) => [...root.querySelectorAll('a[href^="https://console.mifune.dev"]')];
  const campaign = location.pathname.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").replace(/^(index)?$/, "home");
  const untagged = links(document).filter((a) => {
    const tags = new URL(a.href).searchParams;
    return tags.get("utm_source") !== "mifune.dev" || tags.get("utm_medium") !== "website" || tags.get("utm_campaign") !== campaign;
  });
  return `${links(document.querySelector(scope)).length} links, ${untagged.length} untagged`;
})('#faq')
```

</details>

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

The advisor followed the D5 steps in the Test Plan and ran these three expressions.

<details>
<summary>D5 terms link expression</summary>

```js
(() => {
  const urls = [...document.querySelectorAll('a[href^="https://console.mifune.dev"]')].map((a) => new URL(a.href));
  const found = urls.filter((url) => url.hash === "#charges-and-metering");
  const tags = (url) => ["utm_source", "utm_medium", "utm_campaign"].map((name) => url.searchParams.get(name)).join();
  return found.length === 1 && tags(found[0]) === "mifune.dev,website,pricing";
})()
```

</details>

<details>
<summary>D5 compare link expression</summary>

```js
(() => {
  const urls = [...document.querySelectorAll('a[href^="https://console.mifune.dev"]')].map((a) => new URL(a.href));
  const found = urls.filter((url) => url.searchParams.get("src") === "compare" && url.searchParams.get("scenario"));
  const tags = (url) => ["utm_source", "utm_medium", "utm_campaign"].map((name) => url.searchParams.get(name)).join();
  return found.length === 1 && tags(found[0]) === "mifune.dev,website,pricing-compare";
})()
```

</details>

<details>
<summary>D5 event expression</summary>

```js
(() => {
  const events = [...(window.dataLayer ?? [])].filter((entry) => entry[0] === "event" && entry[1] === "checkout_start");
  return events.length === 1 && events[0][2].link_url === document.querySelector('a[href*="src=compare"]').href;
})()
```

</details>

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

Output: `true` on the build, and `true` on the live site.

<details>
<summary>Sidebar expression</summary>

```js
(() => {
  const item = (text) => [...document.querySelectorAll("#nd-sidebar a")].find((a) => a.textContent.trim() === text);
  const style = (a) => { const s = getComputedStyle(a); return [s.fontSize, s.color, s.padding].join(); };
  const link = item("Open Console");
  return style(link) === style(item("Blog")) && getComputedStyle(link.querySelector("svg")).width === "16px";
})()
```

</details>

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

A code review found this limit. The tagged `link_url` in D5 has 133 characters. Before the change, `link_url` had 63 characters. A [GA4 help page](https://support.google.com/analytics/answer/9267744) gives 100 characters as the limit of an event parameter value on a standard property. D5 requires that `link_url` equals the tagged `href`. Thus the code stays. No check against a live GA4 property ran.

- The help page does not say whether GA4 cuts or drops a longer value.
- If GA4 cuts the value at 100 characters, the report keeps the source `mifune.dev`, cuts `utm_medium` to `web`, and loses `utm_campaign`.
- The limit does not affect the separate `scenario_id` parameter or the link that the visitor follows.

## Not proven

- The arrival of the event in a live GA4 property.
- The storage of the tags in the Console.
