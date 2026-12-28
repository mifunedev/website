# PRD: UTM tags on each link into the Console

Status: DRAFT

## User Stories

### US-001: Tag each Console link with the campaign of its page

**Description:** As the operator, I want each Console link to name its page so that the Console can attribute a visit to the website.

**Acceptance Criteria:**

- [ ] The new cases in `src/lib/analytics-events.test.ts` fail before the source change. After the change, `node --test src/lib/analytics-events.test.ts` exits 0 (D1).
- [ ] The cases cover the three tags, `home` for `/`, and `pricing-compare` for `/pricing/compare`. The cases also cover a kept query, a kept fragment, a replaced `utm_campaign`, and an unchanged relative, `mailto:`, non-Console, missing, and unparsable `href` (D1).
- [ ] One case reads each `.tsx` file under `src` and fails on a match of `/<a\s(?:[^>]*\s)?href=\{OFFERING_URLS\.(cloud|terms|freeTierTerms|privacy|refunds)\}/`. The case reports 8 matches in 7 files before the source change and 0 after.
- [ ] `git diff --stat origin/master...HEAD -- content posts public scripts src/config src/lib/schema.ts package.json package-lock.json` prints nothing (D6).
- [ ] `npm test` and `npm run lint` each exit 0 (D8).
- [ ] `npm run build` exits 0 (D7).

### US-002: Record the proof on the local production build

**Description:** As the reviewer, I want one short record of the tagged links so that I can accept the change without opening each page.

**Acceptance Criteria:**

- [ ] `NEXT_PUBLIC_GA_ID=G-TEST00000 npm run build` exits 0. Then `npm run start` serves the output at `http://localhost:3000`. The consent banner renders only when the build has this variable (`src/app/layout.tsx:114-116`, `src/config/app.ts:6`). The placeholder sends no event to the live property.
- [ ] On the build output, the D2 command of `target.md` prints `0`. Its first `grep` alone prints 1 line or more (D2).
- [ ] On the same output, the D3 command in the Test Plan prints counts above 0 and `0 mismatches` (D3).
- [ ] Verify in browser using agent-browser skill. In each browser state of the Test Plan, the link expression prints the listed count and `0 untagged` (D4).
- [ ] In the same session, the compare link keeps `src=compare` and `scenario`, and the free-tier terms link on `/pricing` keeps `#charges-and-metering`. With consent granted, a click on the compare link adds a `checkout_start` event whose `link_url` equals the `href` of the link (D5).
- [ ] On `/docs` at 1280x800, the sidebar expression of the Test Plan prints `true`. Two annotated screenshots show the item: `evidence/docs-sidebar-before.png` from the live site and `evidence/docs-sidebar-after.png` from the local build.
- [ ] `.agro/tasks/console-utm-links/evidence/manual-review.md` holds each command and its output under its D-ID.

## Summary

At `6372153` no Console link carries a UTM tag: 0 of 174 links over the 68 sitemap pages of the live site (`evidence/inventory.md:113-181`).
One config object holds the Console URLs (`src/config/offerings.ts:2,10-14`), and each component writes a URL into its own `<a>` element.
Shared parts such as the navigation render the same link on many pages (`src/components/nav/TopNavBar.tsx:134,221`), so only the render step knows the page.

Selected approach: one client component, `ConsoleLink`, reads the page path and adds the three tags to a Console URL.
Each place that renders a Console link uses the component.

The Console does not read or store UTM tags today, and issue 493 for its funnel plan has the state `NOT_PLANNED` (`evidence/external.md:6-9`).
A report needs a separate Console change.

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
| `src/components/nav/TopNavBar.tsx` | `<a>` (133-134, 220-221) | Desktop link and mobile menu link. The menu link sits in `DropdownMenuItem asChild` (219), which passes a `ref` |
| `src/components/pricing/CompareTable.tsx` | `<a>` and `onClick` (296-305) | Link with a query. `link_url` reads `event.currentTarget.href` |
| `src/components/ui/MarkdownContent.tsx` | `a` renderer (223-237) | Links in posts |
| `src/sections/FAQSection.tsx` | `renderInlineLink` (140-142), answer links (246-248) | FAQ links |
| `src/sections/FooterSection.tsx` | `<a>` (36-37, 143-144) | Console link and 3 legal links |
| `src/app/pricing/page.tsx` | `PolicyLinkAnchor` (168-169), plan card (249-250) | Terms, refund, and plan links |
| `src/app/services/page.tsx` | `<a>` (172-173) | Start link |
| `src/app/docs/layout.tsx` | `links` (18) | Sidebar link: a `type: "custom"` item, which renders its children (`evidence/external.md:24-28`). The child is a `DocsLink` with the external icon and the base and `link` classes in `evidence/external.md:39-41`, without the `data-[active=true]` classes |
| `src/app/docs/[[...slug]]/page.tsx` | `createRelativeLink` (55), `<a>` (75-76) | Links in docs through `DocsLink` as the third argument (`evidence/external.md:14-23`), and the overview link |

These sources hold a Console URL and need no edit:

- `src/config/offerings.ts`, `src/config/pricing-copy.ts:533,538,705`, and `src/data/faqs.ts:99` are data for the components above. `src/config/pricing-copy.test.ts:164,197,275,531-533` pins the untagged values and stays valid.
- `content/docs` and `posts` hold 7 Markdown links: `git grep -nE '\]\(https://console\.mifune\.dev' 6372153 -- content posts` prints 7 lines. The two renderers above tag them. The other Console URLs in those folders are inline code or a `curl` command.
- `src/lib/schema.ts:81` is an identifier. `scripts/generate-llm-txt.mjs:111` and its two output files are plain text (open question 4).

These tests read edited source and stay unchanged:

- `src/config/pricing-copy.test.ts:539-542,547-550` needs `LEGAL_LINKS.map` and the copyright line in the footer. The test also needs one `{PRICE_CURRENCY_SENTENCE}` and both `<PolicyLinkAnchor link={...}` calls on the pricing page. The edits there change only `<a>` elements and imports.
- `src/config/monthly-plans-guard.test.ts:21-28` rejects plan copy in the pricing page and in `CompareTable.tsx`. `scripts/check-pricing-drift.test.mjs:33` checks the dollar figures of the pricing page. The edits add neither.

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| Console links | Changed `href` | The three tags |
| `checkout_start` event | Changed value | `link_url` holds the tagged URL |
| `consoleCampaign(pathname: string): string` | New | Lower case. Each run of characters outside `[a-z0-9._-]` becomes one `-`. A `-` at the start or the end goes away. An empty result becomes `home` |
| `consoleLinkUrl(href: string \| undefined, pathname: string): string \| undefined` | New | On the host `console.mifune.dev`, sets the three tags and keeps the other query values and the fragment. Each other, missing, or unparsable value passes through unchanged |
| `ConsoleLink`, `DocsLink` | New | Client components. Props: `ComponentProps<"a">`. Both set `href` to `consoleLinkUrl(href, usePathname())` and pass each other prop through, which includes `ref`, `target`, and `rel`. `ConsoleLink` renders `<a>`. `DocsLink` always renders `fumadocs-core/link`, which gives an external link its `target` and `rel` (`evidence/external.md:50-62`) |

## Storage

N/A. The change stores nothing.

## Architectural Decisions

- Tag at render time. A click listener would leave the tags out of the HTML and out of a copied link. A campaign argument would need an edit on each page. One fixed URL in `src/config/offerings.ts` cannot name the page, and D6 forbids the edit.
- Put the rule in `src/lib/analytics-events.ts`. Its test file is already in the `npm test` list (`package.json:18`), so `package.json` stays unchanged. Open issue 58 proposes vitest (`evidence/external.md:65-68`), so the plan expects another edit of that file. That edit is not certain.
- Replace the docs sidebar item. A URL item of the library takes only one fixed URL (`evidence/external.md:29-37`).

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/lib/analytics-events.test.ts` | Tag rule cases, raw-link guard | US-001, D1 |
| `src/lib/analytics-events.test.ts` | Existing `checkoutUrl` cases (61-77), unchanged | D5 |
| `src/config/pricing-copy.test.ts` | Existing cases, unchanged | D6 |

D3 command, from the worktree root after the build:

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

Browser states, each on the local server:

| State | Page and viewport | Scope | Console links |
|---|---|---|---|
| FAQ after `Expand all` | `/`, 1280x800 | `#faq` | 3 (`src/sections/FAQSection.tsx:68,83`, `src/data/faqs.ts:99`) |
| FAQ after `Expand all` | `/pricing`, 1280x800 | `#faq` | 3 (`src/sections/FAQSection.tsx:106,116-117`) |
| Mobile menu open | `/`, 390x844 | `[role="menu"]` | 1 (`src/components/nav/TopNavBar.tsx:221`) |
| Banner with no stored consent | `/`, 1280x800 | `[aria-label="Cookie consent"]` | 1 (`src/components/consent/AnalyticsConsent.tsx:118`) |
| Docs mobile sidebar open | `/docs`, 390x844 | `#nd-sidebar-mobile` | 1 (`src/app/docs/layout.tsx:18`) |

Link expression for `agent-browser eval`. Replace `#faq` with the scope of the state. The count covers the scope, and the untagged count covers the whole page. A missing scope throws an error:

```js
((scope) => {
  const links = (root) => [...root.querySelectorAll('a[href^="https://console.mifune.dev"]')];
  const untagged = links(document).filter((a) => {
    const tags = new URL(a.href).searchParams;
    return tags.get("utm_source") !== "mifune.dev" || tags.get("utm_medium") !== "website" || !tags.get("utm_campaign");
  });
  return `${links(document.querySelector(scope)).length} links, ${untagged.length} untagged`;
})('#faq')
```

Sidebar expression. The item `Blog` has the library classes, and `size-4` gives the icon 16px:

```js
(() => {
  const item = (text) => [...document.querySelectorAll("#nd-sidebar a")].find((a) => a.textContent.trim() === text);
  const style = (a) => { const s = getComputedStyle(a); return [s.fontSize, s.color, s.padding].join(); };
  const link = item("Open Console");
  return style(link) === style(item("Blog")) && getComputedStyle(link.querySelector("svg")).width === "16px";
})()
```

## Design Principles

- One rule for one host, with no exception list.
- No new CI step.

## Out of Scope

- A change to mifunedev/agro-console.
- Tags on links to other hosts, or on internal links.
- `utm_content`, `utm_term`, or a new analytics event.
- A new test framework or dependency.
- A change to link text, style, or position.
- Tags on a Console URL outside a link.

## Open Questions

Each question needs an operator answer. The stories assume option A.

1. How does a page get its `utm_campaign` value?
   - A (recommended): the page path, with each `/` as `-`. Examples: `home`, `pricing-compare`, `blog-agro-getting-started`, `docs-console-connect`. A new page needs no work.
   - B: the site section, such as `blog`. No report can then compare two posts.
   - C: a hand-written name for each page. Each new page then needs an entry.
   - B or C changes `consoleCampaign` in US-001, and D1 and D3.
2. Which campaign do links in the navigation, the footer, and the consent banner carry?
   - A (recommended): the campaign of the page where the visitor clicks. The issue asks for a value for the page.
   - B: fixed values `nav`, `footer`, and `consent`. A report then loses the page.
   - C: option A plus `utm_content` for the position. The issue does not ask for a fourth tag.
   - B changes US-001 and D3. C changes US-001, D1, D2, and the `utm_content` non-goal.
3. Do links to the Console legal pages carry the tags?
   - A (recommended): yes. The issue says each link.
   - B: no. The rule then needs an exception. B changes US-001 and D2 to D5.
4. Does the plain-text Console URL in `llm.txt` and `llms.txt` carry the tags?
   - A (recommended): no. The URL is text for a machine reader, and `utm_medium=website` would label an AI visit as a website click.
   - B: yes, with `utm_campaign=llms-txt`. B changes US-001, which then owns the generator and both files, and D6.

Two prerequisites need action before the first story:

- `npm ci` needs `NODE_AUTH_TOKEN` with `read:packages`. This VM gets HTTP 401 for `@mifunedev/pricing` (`evidence/external.md:45-47`). The operator supplies the token.
- US-002 needs `agent-browser` (`evidence/external.md:48-49`). The advisor runs `agro tool install agent-browser --yes` after approval.

## Acceptance Criteria

- [ ] Each story passes its acceptance criteria.
- [ ] The PR check `Test, lint, check, and build` is green (D8).
- [ ] The PR body holds the output of each of D1 to D8 under its D-ID.

## Lessons
