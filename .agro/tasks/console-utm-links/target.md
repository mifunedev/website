# Target: UTM tags on each link into the Console

Issue: https://github.com/mifunedev/website/issues/86. Base: `origin/master` at `6372153`.
This file is the reference for the spec, the plan, and both rubrics. A draft never changes this file.

## Outcome

A visitor who follows any link on mifune.dev into console.mifune.dev arrives with
`utm_source=mifune.dev`, `utm_medium=website`, and a `utm_campaign` value that names the page of the click.
The visitor sees no other change.

## Terms

- **Console link**: an `<a>` element that a page of the site renders with an `href` on the host `console.mifune.dev`.
- **Page campaign**: the `utm_campaign` value that the approved naming scheme gives to the path of the page.

## Definition of Done

Run each command from the root of the website worktree. D2 to D5 need the output of D7.

| ID | Item | Command or observation | Expected result |
|---|---|---|---|
| D1 | One tested function owns the tag rule | `node --test src/lib/analytics-events.test.ts` | Exit 0. The cases cover the three tags and the page campaign of `/` and of a nested path. The cases also cover a kept query, a kept fragment, and an unchanged non-Console URL |
| D2 | No prerendered Console link lacks a tag | `grep -rhoE 'href="https://console\.mifune\.dev[^"]*"' .next/server/app --include='*.html' \| grep -vcE 'utm_source=mifune\.dev&amp;utm_medium=website&amp;utm_campaign=[a-z0-9._-]{1,64}["#]'` | Prints `0`. The first `grep` alone prints 1 line or more |
| D3 | Each prerendered Console link names its own page | A Node one-liner in the PR body compares the `utm_campaign` of each link in D2 with the page campaign of its HTML file | Prints the page count, the link count, and `0 mismatches` |
| D4 | Console links that only the browser renders carry the tags | On the local production build, an agent-browser session opens each FAQ answer, the mobile menu, the consent banner, and the docs mobile sidebar. The session then lists the Console links in the DOM | Each listed link carries the three tags. The untagged count is 0 |
| D5 | Existing link data survives | In the same session, read the compare-table link and the free-tier terms link, then read the `checkout_start` event after a click with consent granted | The compare link keeps `src` and `scenario`. The terms link keeps `#charges-and-metering`. `link_url` in the event equals the `href` of the link |
| D6 | Each Console URL outside a link stays unchanged | `git diff --stat origin/master...HEAD -- content posts public scripts src/config src/lib/schema.ts` | No output |
| D7 | The build passes | `npm run build` | Exit 0 |
| D8 | All repository gates pass | `npm test`, `npm run lint`, and the PR check `Test, lint, check, and build` | Exit 0 for each command. The PR check is green |

## Non-goals

- Any change to the Console repository, which includes storage or reports of the tags.
- UTM tags on links to other hosts, or on internal links.
- `utm_content`, `utm_term`, or a new analytics event.
- A new test framework or a new dependency.
- A change to link text, link style, or link position.
- Tags on a Console URL outside a link: JSON-LD, inline code, a `curl` example, and the plain text of `llm.txt` and `llms.txt`.

## Decisions that the operator owns

The target fixes no answer to these questions. The plan gives each one a recommendation.

1. The naming scheme of `utm_campaign`.
2. The campaign of links that all pages share: navigation, footer, and consent banner.
3. Tags on links to the Console legal pages.
4. Treatment of the plain-text Console URL in `llm.txt` and `llms.txt`. D6 states the non-goal above. A different answer from the operator changes D6.
