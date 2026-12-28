# PRD: UTM tags on each link into the Console

Status: DRAFT

## User Stories

### US-001: Tag each Console link with the campaign of its page

**Description:** As the operator, I want each Console link to name its page so that the Console can attribute a visit to the website.

**Acceptance Criteria:**

- [ ] The new cases in `src/lib/analytics-events.test.ts` fail before the source change. After the change, `node --test src/lib/analytics-events.test.ts` exits 0 (D1).
- [ ] The cases cover the three tags, `home` for `/`, and `pricing-compare` for `/pricing/compare`. The cases also cover a kept query, a kept fragment, a replaced `utm_campaign`, and an unchanged relative, `mailto:`, and non-Console URL (D1).
- [ ] One case reads each `.tsx` file under `src` and fails on a match of `/<a\s+href=\{OFFERING_URLS\.(cloud|terms|freeTierTerms|privacy|refunds)\}/`. The case reports 8 matches in 7 files before the source change and 0 after.
- [ ] `git diff --stat origin/master...HEAD -- content posts public scripts src/config src/lib/schema.ts package.json package-lock.json` prints nothing (D6).
- [ ] `npm test` and `npm run lint` each exit 0 (D8).
- [ ] `npm run build` exits 0 (D7).

### US-002: Record the proof on the local production build

**Description:** As the reviewer, I want one short record of the tagged links so that I can accept the change without opening each page.

**Acceptance Criteria:**

- [ ] On the build output, the D2 command of `target.md` prints `0`. Its first `grep` alone prints 1 line or more (D2).
- [ ] On the same output, the D3 command in the Test Plan prints a page count and a link count above 0 and `0 mismatches` (D3).
- [ ] Verify in browser using agent-browser skill. The session opens each FAQ answer on `/` and `/pricing`, the mobile menu, the consent banner, and the docs mobile sidebar. The session reports 0 untagged Console links in each state (D4).
- [ ] In the same session, the compare link keeps `src=compare` and `scenario`, and the free-tier terms link on `/pricing` keeps `#charges-and-metering`. With consent granted, a click on the compare link adds a `checkout_start` event whose `link_url` equals the `href` of the link (D5).
- [ ] The docs sidebar item `Open Console` keeps the font size, color, padding, and icon size of the live site. Two annotated screenshots show the item.
- [ ] `.agro/tasks/console-utm-links/evidence/manual-review.md` holds each command and its output under its D-ID.

## Summary

At `6372153` no Console link carries a UTM tag: 0 of 174 links over the 68 sitemap pages of the live site (`evidence/inventory.md:113-181`).
One config object holds the Console URLs (`src/config/offerings.ts:2,10-14`), and each component writes a URL into its own `<a>` element.
Shared parts such as the navigation render the same link on many pages (`src/components/nav/TopNavBar.tsx:134,221`), so only the render step knows the page.

Selected approach: one client component, `ConsoleLink`, reads the page path and adds the three tags to a Console URL.
Each place that renders a Console link uses the component. Config, posts, and docs stay unchanged.

The Console does not read or store UTM tags today, and issue 493 for its funnel plan has the state `NOT_PLANNED` (`evidence/external.md:6-9`).
A report needs a separate Console change.

## Key Integration Points

US-001 owns each file in this table. The `origin/master` line numbers are at `6372153`.

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/lib/analytics-events.ts` | new `consoleCampaign`, new `consoleLinkUrl`, beside `checkoutUrl` (61-68) | Tag rule |
| `src/lib/analytics-events.test.ts` | new cases | D1 and the raw-link guard |
| `src/components/ConsoleLink.tsx` | new `ConsoleLink`, new `DocsLink` | Link components |
| `src/components/ConsoleStartButton.tsx` | `<a>` (22-23) | Shared start button with 11 uses |
| `src/components/buttons/RegisterButton.tsx` | `<a>` (25-26) | No page imports the button. The edit keeps the guard free of exceptions |
| `src/components/consent/AnalyticsConsent.tsx` | `<a>` (117-118) | Privacy link in the banner |
| `src/components/nav/TopNavBar.tsx` | `<a>` (133-134, 220-221) | Desktop link and mobile menu link |
| `src/components/pricing/CompareTable.tsx` | `<a>` and `onClick` (296-305) | Link with a query. `link_url` reads `event.currentTarget.href` |
| `src/components/ui/MarkdownContent.tsx` | `a` renderer (223-237) | Links in posts |
| `src/sections/FAQSection.tsx` | `renderInlineLink` (140-142), answer links (246-248) | FAQ links |
| `src/sections/FooterSection.tsx` | `<a>` (36-37, 143-144) | Console link and 3 legal links |
| `src/app/pricing/page.tsx` | `PolicyLinkAnchor` (168-169), plan card (249-250) | Terms, refund, and plan links |
| `src/app/services/page.tsx` | `<a>` (172-173) | Start link |
| `src/app/docs/layout.tsx` | `links` (18) | Sidebar link: a `type: "custom"` item with `ConsoleLink`, the external icon, and the classes in `evidence/external.md:39-41` |
| `src/app/docs/[[...slug]]/page.tsx` | `createRelativeLink` (55), `<a>` (75-76) | Links in docs through `DocsLink` as the third argument (`evidence/external.md:14-23`), and the overview link |

These sources hold a Console URL and need no edit:

- `src/config/offerings.ts`, `src/config/pricing-copy.ts:533,538,705`, and `src/data/faqs.ts:99` are data for the components above. `src/config/pricing-copy.test.ts:164,197,275,531-533` pins the untagged values and stays valid.
- `content/docs` and `posts` hold 7 Markdown links. The two renderers above tag them. The other Console URLs in those folders are inline code or a `curl` command.
- `src/lib/schema.ts:81` is an identifier. `scripts/generate-llm-txt.mjs:111` and its two output files are plain text (open question 4).

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| Console links | Changed `href` | The three tags. The link text, style, and position stay the same |
| `checkout_start` event | Changed value | `link_url` holds the tagged URL |
| `consoleCampaign(pathname: string): string` | New | Lower case. Each run of characters outside `[a-z0-9._-]` becomes one `-`. A `-` at the start or the end goes away. An empty result becomes `home` |
| `consoleLinkUrl(href: string, pathname: string): string` | New | On the host `console.mifune.dev`, sets the three tags and keeps the other query values and the fragment. Each other or unparsable value passes through unchanged |
| `ConsoleLink`, `DocsLink` | New | Props: `ComponentProps<"a">`. `DocsLink` uses `ConsoleLink` for a Console URL and `fumadocs-core/link` for each other URL |

## Storage

N/A. The change stores nothing.

## Architectural Decisions

- Tag at render time. A click listener would leave the tags out of the HTML and out of a copied link. A campaign argument would need an edit on each page.
- Put the rule in `src/lib/analytics-events.ts`. Its test file is already in the `npm test` list (`package.json:18`), so `package.json` stays unchanged. The issue 58 task edits that file.
- Replace the docs sidebar item. A URL item of the library takes only one fixed URL (`evidence/external.md:29-37`).
- Use `node --test`. The change needs no new test framework.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/lib/analytics-events.test.ts` | Tag rule cases, raw-link guard | US-001, D1 |
| `src/lib/analytics-events.test.ts` | Existing `checkoutUrl` cases (61-78), unchanged | D5 |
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

## Design Principles

- One rule for one host, with no exception list.
- The smallest change: no dependency, no CI step, and no edit to content.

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
   - B changes US-001 and D3. C changes US-001, D1, and one non-goal.
3. Do links to the Console legal pages carry the tags?
   - A (recommended): yes. The issue says each link.
   - B: no. The rule then needs an exception, and D2, D4, and D5 change.
4. Does the plain-text Console URL in `llm.txt` and `llms.txt` carry the tags?
   - A (recommended): no. The URL is text for a machine reader, and `utm_medium=website` would label an AI visit as a website click.
   - B: yes, with `utm_campaign=llms-txt`. US-001 then owns the generator and both files, and D6 changes.

Two prerequisites need action before the first story:

- `npm ci` needs `NODE_AUTH_TOKEN` with `read:packages`. This VM gets HTTP 401 for `@mifunedev/pricing` (`evidence/external.md:45-47`). The operator supplies the token.
- US-002 needs `agent-browser` (`evidence/external.md:48-49`). The advisor runs `agro tool install agent-browser --yes` after approval.

## Acceptance Criteria

- [ ] Each story passes its acceptance criteria.
- [ ] The PR check `Test, lint, check, and build` is green (D8).
- [ ] The PR body holds the output of each of D1 to D8 under its D-ID.

## Lessons
