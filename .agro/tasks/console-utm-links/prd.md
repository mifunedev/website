# PRD: UTM tags on each link into the Console

Status: APPROVED. The operator approved the plan on 2026-12-28, with option A, a separate test machine, as the build location (`operator-decisions.md`).

## User Stories

### US-001: Tag each Console link with the campaign of its page

**Description:** As the operator, I want each Console link to name its page so that the Console can attribute a visit to the website.

**Acceptance Criteria:**

- [x] The worker adds the guard case to `src/lib/analytics-events.test.ts` first. The guard reads each `.tsx` file under `src` and fails on a match of `/<a\s(?:[^>]*\s)?href=\{OFFERING_URLS\.(cloud|terms|freeTierTerms|privacy|refunds)\}/`. `node --test src/lib/analytics-events.test.ts` then fails, and the guard reports 8 matches in 7 files.
- [x] The worker adds the rule cases second. The same command exits non-zero, because the functions do not exist. After the source change, the command exits 0 (D1), and the guard reports 0 matches.
- [x] The cases cover the three tags, `home` for `/` and for `/index`, and `pricing-compare` for `/pricing/compare`. The cases also cover a kept query, a kept fragment, a replaced `utm_campaign`, and an unchanged relative, `mailto:`, non-Console, missing, and unparsable `href` (D1).
- [x] Kept query: `https://console.mifune.dev/?src=compare&scenario=brain-4gb-730h` at `/pricing/compare` gives `https://console.mifune.dev/?src=compare&scenario=brain-4gb-730h&utm_source=mifune.dev&utm_medium=website&utm_campaign=pricing-compare` (D1).
- [x] Kept fragment: `https://console.mifune.dev/legal/terms#charges-and-metering` at `/pricing` gives `https://console.mifune.dev/legal/terms?utm_source=mifune.dev&utm_medium=website&utm_campaign=pricing#charges-and-metering` (D1).
- [x] Replaced `utm_campaign` in front of another value: `https://console.mifune.dev/?utm_campaign=old&src=compare` at `/pricing` gives `https://console.mifune.dev/?src=compare&utm_source=mifune.dev&utm_medium=website&utm_campaign=pricing` (D1).
- [x] `git diff --stat origin/master...HEAD -- content posts public scripts src/config src/lib/schema.ts package.json package-lock.json` prints nothing (D6).
- [x] `npm test` and `npm run lint` each exit 0 on this VM (D8).
- [x] The step `Build` of the PR check `Test, lint, check, and build` is green on the head commit of the draft PR (D7).

### US-002: Record the proof on the production build

**Description:** As the reviewer, I want one short record of the tagged links so that I can accept the change without opening each page.

**Acceptance Criteria:**

- [x] On the test machine, `git rev-parse HEAD` in the checkout equals the head commit of the PR.
- [x] In that checkout, after `npm ci`, `npm test` exits 0 (D8).
- [x] In that checkout, `NEXT_PUBLIC_GA_ID=G-TEST00000 npm run build` exits 0. Then `npm run start` serves the output at `http://localhost:3000` on the test machine. The consent banner renders only when the build has this variable (`src/app/layout.tsx:114-116`, `src/config/app.ts:6`). The placeholder sends no event to the live property.
- [x] From the root of that checkout, the D2 command of `target.md` prints `0`. Its first `grep` alone prints 1 line or more (D2).
- [x] From the same root, the D3 command in the Test Plan prints counts above 0 and `0 mismatches` (D3).
- [x] Verify in browser using agent-browser skill. The session opens `http://localhost:3000` on the test machine. In each browser state of the Test Plan, the link expression prints the listed count and `0 untagged` (D4).
- [x] In the same session, the compare link keeps `src=compare` and `scenario`, and the terms link keeps `#charges-and-metering`. The `link_url` of the event equals the `href` of the link. Each of the three D5 expressions in the Test Plan prints `true` (D5).
- [x] On `/docs` at 1280x800, the sidebar expression of the Test Plan prints `true`.
- [x] Both screenshot files exist as a record: `evidence/docs-sidebar-before.png` from the live site and `evidence/docs-sidebar-after.png` from the build on the test machine.
- [x] `.agro/tasks/console-utm-links/evidence/manual-review.md` holds each command and its output under its D-ID.

## Summary

At `6372153` no Console link carries a UTM tag: 0 of 174 links over the 68 sitemap pages of the live site (`evidence/inventory.md:113-181`).
One config object holds the Console URLs (`src/config/offerings.ts:2,10-14`), and each component writes a URL into its own `<a>` element.
Shared parts such as the navigation render the same link on many pages (`src/components/nav/TopNavBar.tsx:134,221`), so only the render step knows the page.

Selected approach: two client components, `ConsoleLink` and `DocsLink`, read the page path and apply one tag rule to a Console URL.
Each place that renders a Console link uses one of the two components.

The Console does not read or store UTM tags today (`evidence/external.md:6-7`).

## Key Integration Points

US-001 owns each file in this table. US-002 depends on US-001 and owns only the files that it adds under `.agro/tasks/console-utm-links/evidence/`. The `origin/master` line numbers are at `6372153`.

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/lib/analytics-events.ts` | new `consoleCampaign`, new `consoleLinkUrl`, beside `checkoutUrl` (61-68) | Tag rule |
| `src/lib/analytics-events.test.ts` | new cases | D1 and the raw-link guard |
| `src/components/ConsoleLink.tsx` | new `ConsoleLink`, new `DocsLink` | Link components |
| `src/components/ConsoleStartButton.tsx` | `<a>` (22-23) | Shared start button. `git grep -n '<ConsoleStartButton' 6372153 -- src` prints 11 lines |
| `src/components/buttons/RegisterButton.tsx` | `<a>` (25-26) | No file imports the button (`evidence/external.md:69-72`). A deletion is outside the issue, and the edit keeps the guard free of exceptions |
| `src/components/consent/AnalyticsConsent.tsx` | `<a>` (117-118) | Privacy link in the banner |
| `src/components/nav/TopNavBar.tsx` | `<a>` (133-134, 220-221) | Desktop link and mobile menu link. The menu link sits in `DropdownMenuItem asChild` (219), which passes a `ref` (`src/components/ui/dropdown-menu.tsx:78-85`) |
| `src/components/pricing/CompareTable.tsx` | `<a>` and `onClick` (296-305) | Link with a query. `link_url` reads `event.currentTarget.href` |
| `src/components/ui/MarkdownContent.tsx` | `a` renderer (223-237) | Links in posts |
| `src/sections/FAQSection.tsx` | `renderInlineLink` (140-142), answer links (246-248) | FAQ links |
| `src/sections/FooterSection.tsx` | `<a>` (36-37, 143-144) | Console link and 3 legal links |
| `src/app/pricing/page.tsx` | `PolicyLinkAnchor` (168-169), plan card (249-250) | Terms, refund, and plan links |
| `src/app/services/page.tsx` | `<a>` (172-173) | Start link |
| `src/app/docs/layout.tsx` | `links` (18) | Sidebar link through `DocsLink` |
| `src/app/docs/[[...slug]]/page.tsx` | `createRelativeLink` (55), `<a>` (75-76) | Links in docs through `DocsLink` as the third argument (`evidence/external.md:14-23`). Overview link through `ConsoleLink` |

These sources hold a Console URL and need no edit:

- `src/config/offerings.ts`, `src/config/pricing-copy.ts:533,538,705`, and `src/data/faqs.ts:99` are data for the components above. `src/config/pricing-copy.test.ts:164,197,275,531-533` pins the untagged values and stays valid.
- `content/docs` and `posts` hold 7 Markdown links: `git grep -nE '\]\(https://console\.mifune\.dev' 6372153 -- content posts` prints 7 lines. The two renderers above tag them. The other Console URLs in those folders are inline code or a `curl` command.
- `src/lib/schema.ts:81` is an identifier. `scripts/generate-llm-txt.mjs:111` and its two output files are plain text (operator decision 4).

These tests read edited source and stay unchanged:

- `src/config/pricing-copy.test.ts:539-542,547-550` needs `LEGAL_LINKS.map` and the copyright line in the footer. The test also needs one `{PRICE_CURRENCY_SENTENCE}` and both `<PolicyLinkAnchor link={...}` calls on the pricing page. The edits there change only `<a>` elements and imports.
- `src/config/monthly-plans-guard.test.ts:21-31` rejects plan copy in the pricing page and in `CompareTable.tsx`. `scripts/check-pricing-drift.test.mjs:33` checks the dollar figures of the pricing page. The edits add neither.

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| Console links | Changed `href` | The three tags |
| `checkout_start` event | Changed value | `link_url` holds the tagged URL |
| `consoleCampaign(pathname: string): string` | New | Lower case. Each run of characters outside `[a-z0-9._-]` becomes one `-`. A `-` at the start or the end goes away. An empty result or `index` becomes `home`, because Next.js prerenders the home page with the path `/index` (`evidence/external.md:73-76`). Other pages get their correct path: `TopNavBar` already calls `usePathname` at prerender (`src/components/nav/TopNavBar.tsx:47`, `evidence/external.md:77-80`) |
| `consoleLinkUrl(href: string \| undefined, pathname: string): string \| undefined` | New | On the host `console.mifune.dev`, removes each existing `utm_source`, `utm_medium`, and `utm_campaign`. The function appends the three tags in that order at the end of the query, because the D2 pattern needs this order. No other query value moves, and the fragment stays. Each other, missing, or unparsable value passes through unchanged |
| `ConsoleLink`, `DocsLink` | New | Client components. Props: `ComponentProps<"a">`. Both set `href` to `consoleLinkUrl(href, usePathname())` and pass each other prop through, which includes `ref`, `target`, and `rel`. `ConsoleLink` renders `<a>`. `DocsLink` renders `fumadocs-core/link` |

## Storage

N/A. The change stores nothing.

## Architectural Decisions

Operator decisions (2026-12-28, `operator-decisions.md`):

1. `utm_campaign` is the page path, with each `/` as `-`. Examples: `home`, `pricing-compare`, `blog-agro-getting-started`, `docs-console-connect`. A new page needs no work, and a renamed page starts a new value. Rejected: the site section, and a hand-written name for each page.
2. Links in the navigation, the footer, and the consent banner carry the campaign of the page of the click. A report cannot separate a navigation click from a click in the page body. Rejected: fixed values such as `nav`, and a fourth tag, `utm_content`.
3. Links to the Console legal pages carry the tags. The rule needs no exception. Rejected: legal links without tags.
4. The Console URL in `llm.txt` and `llms.txt` stays unchanged. A visit from an AI assistant stays unattributed. Rejected: tags with `utm_campaign=llms-txt`.

Advisor decisions:

- Tag at render time. A click listener would leave the tags out of the HTML and out of a copied link. A campaign argument would need an edit on each page. One fixed URL in `src/config/offerings.ts` cannot name the page, and D6 forbids the edit.
- Put the rule in `src/lib/analytics-events.ts`. Its test file is already in the `npm test` list (`package.json:18`), so `package.json` stays unchanged. Open issue 58 proposes vitest (`evidence/external.md:65-68`), so the plan expects another edit of that file. That edit is not certain.
- Replace the docs sidebar item. A URL item of the library takes only one fixed URL (`evidence/external.md:29-37`). The new item has `type: "custom"` and renders its children (`evidence/external.md:24-28`). The child is a `DocsLink` with the external icon. Its classes are the base and `link` classes in `evidence/external.md:39-41`, without the `data-[active=true]` classes.
- Add `DocsLink` for the links in docs. Internal URLs need client navigation, and external URLs need the `target` and `rel` of the library (`evidence/external.md:50-62`).
- Add the raw-link guard, because the guard fails in `npm test` without a build. The guard finds only a direct `OFFERING_URLS` `href`, and D2 and D4 cover each other link.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/lib/analytics-events.test.ts` | Tag rule cases, raw-link guard | US-001, D1 |
| `src/lib/analytics-events.test.ts` | Existing `checkoutUrl` cases (61-77), unchanged | D5 |
| `src/config/pricing-copy.test.ts` | Existing cases, unchanged | D6 |

D3 command, from the root of the checkout on the test machine after the build:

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

Browser states, each on the server on the test machine:

| State | Page and viewport | Scope | Console links |
|---|---|---|---|
| FAQ after `Expand all` | `/`, 1280x800 | `#faq` | 3 (`src/sections/FAQSection.tsx:68,83`, `src/data/faqs.ts:99`) |
| FAQ after `Expand all` | `/pricing`, 1280x800 | `#faq` | 3 (`src/sections/FAQSection.tsx:106,116-117`) |
| Mobile menu open | `/`, 390x844 | `[role="menu"]` | 1 (`src/components/nav/TopNavBar.tsx:221`) |
| Banner with no stored consent | `/`, 1280x800 | `[aria-label="Cookie consent"]` | 1 (`src/components/consent/AnalyticsConsent.tsx:118`) |
| Docs mobile sidebar open | `/docs`, 390x844 | `#nd-sidebar-mobile` (`evidence/external.md:83-84`) | 1 (`src/app/docs/layout.tsx:18`) |

Link expression for `agent-browser eval`. Replace `#faq` with the scope of the state. The count covers the scope, and the untagged count covers the whole page. A wrong campaign counts as untagged. A missing scope throws an error:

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

D5 steps. Do these steps after the browser states, because the accepted choice removes the banner. Each expression prints `true`.

1. Open `/pricing`.
2. Run the terms link expression:

```js
(() => {
  const urls = [...document.querySelectorAll('a[href^="https://console.mifune.dev"]')].map((a) => new URL(a.href));
  const found = urls.filter((url) => url.hash === "#charges-and-metering");
  const tags = (url) => ["utm_source", "utm_medium", "utm_campaign"].map((name) => url.searchParams.get(name)).join();
  return found.length === 1 && tags(found[0]) === "mifune.dev,website,pricing";
})()
```

3. Open `/pricing/compare`.
4. Run the compare link expression:

```js
(() => {
  const urls = [...document.querySelectorAll('a[href^="https://console.mifune.dev"]')].map((a) => new URL(a.href));
  const found = urls.filter((url) => url.searchParams.get("src") === "compare" && url.searchParams.get("scenario"));
  const tags = (url) => ["utm_source", "utm_medium", "utm_campaign"].map((name) => url.searchParams.get(name)).join();
  return found.length === 1 && tags(found[0]) === "mifune.dev,website,pricing-compare";
})()
```

5. Click `Accept` in the banner (`src/components/consent/AnalyticsConsent.tsx:142`).
6. Click the compare link, `a[href*="src=compare"]`. The link opens a new tab.
7. In the original tab, run the event expression. Each `dataLayer` entry is an `arguments` object (`src/lib/analytics-events.ts:31-35`):

```js
(() => {
  const events = [...(window.dataLayer ?? [])].filter((entry) => entry[0] === "event" && entry[1] === "checkout_start");
  return events.length === 1 && events[0][2].link_url === document.querySelector('a[href*="src=compare"]').href;
})()
```

Sidebar expression. The ID is in `evidence/external.md:81-82`. The item `Blog` has the library classes, and `size-4` gives the icon 16px:

```js
(() => {
  const item = (text) => [...document.querySelectorAll("#nd-sidebar a")].find((a) => a.textContent.trim() === text);
  const style = (a) => { const s = getComputedStyle(a); return [s.fontSize, s.color, s.padding].join(); };
  const link = item("Open Console");
  return style(link) === style(item("Blog")) && getComputedStyle(link.querySelector("svg")).width === "16px";
})()
```

## Design Principles

- The change adds no CI step, because the PR check already runs `npm test` (`.github/workflows/ci.yml:38`).

## Out of Scope

- A change to the Console repository, which includes storage or reports of the tags.
- UTM tags on links to other hosts, or on internal links.
- `utm_content`, `utm_term`, or a new analytics event.
- A new test framework or dependency.
- A change to link text, style, or position.
- Tags on a Console URL outside a link: JSON-LD, inline code, a `curl` example, and the plain text of `llm.txt` and `llms.txt`.

## Open Questions

No question is open. The operator decided on 2026-12-28 where the production build for D2 to D5 runs: option A.

- **A (selected):** the test machine, which the operator released, with permission to run `npm ci` there. The D2 to D5 commands run as `target.md` states. No repository or Vercel setting changes.
- **B:** a new test machine. The proof is the same with no wait, at the cost of one more node.
- **C:** a CI artifact. `.github/workflows/ci.yml` gets an upload step and the GA variable, and this VM serves the artifact with `npm run start`. The plan otherwise excludes a CI change.
- **D:** a Vercel preview. Vercel cancels the PR builds today (`evidence/external.md:85-96`), so the operator changes the Ignored Build Step setting. D2 and D3 then read served HTML in place of `.next/server/app`.

The operator rejected B, C, and D. US-002 states option A. The operator released the test machine, and the US-002 run is complete (`evidence/manual-review.md`). No other node replaced the test machine.

These prerequisites applied before the run:

- Packages: the install in the main website clone is complete (`operator-decisions.md`). `npm test` and `npm run lint` read the packages from the parent folder, so the worktree needs no `node_modules` link. No worker runs `npm ci`, `npm install`, or `next build` on this VM. Before US-001 starts, the advisor runs this import check from the worktree root:

  ```bash
  node --input-type=module -e '
  import { existsSync } from "node:fs";
  for (const name of ["next/package.json", "@mifunedev/pricing"]) {
    const url = import.meta.resolve(name);
    console.log(existsSync(new URL(url)), url);
  }'
  ```

  Expected result: exit 0 and two lines. Each line starts with `true` and shows a path in `node_modules` of the main clone.

- `agent-browser` must exist on the node that runs the session. The advisor checks this first with `command -v agent-browser`. If `agent-browser` is absent, the advisor runs `agro tool install agent-browser --yes` on that node.
- The operator released the test machine before US-002 started. The US-002 run on that machine is complete.

## Acceptance Criteria

- [x] Each story passes its acceptance criteria.
- [ ] The PR check `Test, lint, check, and build` is green (D8).
- [ ] The PR body holds the output of each of D1 to D8 under its D-ID.

## Lessons

- **The tagged `link_url` can exceed a GA4 limit**. Evidence: 133 characters against a documented limit of 100 (`evidence/manual-review.md`, Known limit). Outcome: dropped, because D5 requires the full `href` and the operator side confirmed that the value stays.
- **The advisor added a requirement that the plan did not have**. Evidence: the advisor asked for other parameters byte for byte, and the simplify review found the hand-written parser. Outcome: fixed in this PR (`00eb65b`, `URLSearchParams`).
- **The code repeated the Console host**. Evidence: the simplify review found the constant, and the security check had no finding of high or medium severity (`evidence/simplify-security.md`). Outcome: fixed in this PR (`00eb65b`).
- **The raw-link guard counts matches only for its message**. Evidence: the simplify review reported the count (`evidence/simplify-security.md`). Outcome: dropped, because US-001 requires the counts.
- **The first task records named internal details that a public repository must not hold**. Evidence: a scan of the task folder found the details. Outcome: fixed in this PR. The records now use neutral words.
- **Guards denied some read commands of the advisor and the graders**. Evidence: the commands read environment variables, a registry settings file, or an operator-only configuration folder. One scan only had the folder name in its search text. The advisor and the graders dropped each denied part and worked around none. Outcome: dropped, because the lesson is a process observation.
- **An earlier file listing on the test machine printed some file names in the operator-only configuration folder**. Evidence: the listing printed no file content. Outcome: dropped, because the lesson is a process observation.
- **The first code review run read the wrong pull request**. Evidence: the shell was in another folder, and another repository has a pull request with the same number. The advisor discarded the result and ran the review again with the full PR URL. Outcome: dropped, because the lesson is a process observation.
- **Three browser steps needed a second run**. Evidence: the first mobile menu click used a wrong selector, and two first screenshots used a smaller viewport. The advisor repeated each step correctly. Outcome: dropped, because the errors affected only the evidence.
- **The full PRD draft came before the spec converged**. Evidence: the answers of the operator then moved both rubrics to version 2 (`evidence/deviations.md`). Outcome: dropped, because the lesson is a process observation.
- **The build can leave a file on the test machine**. Evidence: Next.js can write a small telemetry settings file in the operator-only configuration folder. The guard blocks that folder, so nobody checked or removed the file. Outcome: dropped, because the operator owns that folder.
