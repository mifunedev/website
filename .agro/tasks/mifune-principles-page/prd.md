# PRD: Public Mifune principles page

Status: DRAFT. The operator approved the plan in advance. The build starts after the supervisor shows the plan to the operator.

## User Stories

### US-001: Publish the principles page and its entries

**Description:** As a visitor, I want one page with the seven Mifune principles so that I can compare Mifune with its own tests.

**Acceptance Criteria:**

- [ ] The worker writes the two test cases first. Before the source change, `node --test src/data/principles.test.ts scripts/generate-llm-txt.test.mjs` exits 1. The report shows `ERR_MODULE_NOT_FOUND` for `principles.ts` and `## Website lacks https://mifune.dev/principles`.
- [ ] After the source change, the same command exits 0.
- [ ] The data check in the Test Plan prints `28 of 28 fields` for `src/data/principles.ts` (D1).
- [ ] `node scripts/generate-llm-txt.mjs` leaves `git status --porcelain public` empty after the commit.
- [ ] `git diff --name-only ba4e6d1...HEAD -- . ':!.agro'` prints exactly the 10 files of this story.

### US-002: Record the proof on the production build

**Description:** As the reviewer, I want one short record of the built page so that I can accept the change without a local build.

**Acceptance Criteria:**

- [ ] On the test machine, `git rev-parse HEAD` in the checkout equals the head commit of the PR at the time of the run.
- [ ] In that checkout, after `npm ci`, `npm test` and `npm run lint` each exit 0 (D4).
- [ ] In that checkout, `npm run build` exits 0 (D3).
- [ ] The page check in the Test Plan prints `28 of 28 fields, source statement true, source links 0` for `.next/server/app/principles.html` (D1, D2).
- [ ] The entry check in the Test Plan prints `sitemap 1, footer true, canonical true, image true`.
- [ ] Verify in browser using agent-browser skill: at 1280x800 and at 390x844, `/principles` shows 7 `h2` headings, and `document.documentElement.scrollWidth <= innerWidth` is `true`. A click on the footer link `Principles` on `/` opens `/principles`. `evidence/` holds one full-page screenshot for each viewport.
- [ ] `evidence/manual-review.md` holds each command, its exit code, and its output.

## Summary

mifune.dev has no principles page. `git grep -il principles ba4e6d1 -- src` prints nothing, so no route, data file, or link exists.

The change adds one static route, `/principles`. A typed data file holds the text of `source-text.md`, and the page renders the data. The page gets one footer link, one sitemap entry, and one line in `llm.txt` and `llms.txt`.

The text boundary of `target.md` applies to each story: a worker copies text only from `source-text.md` and never opens the source.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/data/principles.ts` (new) | `Principle`, `principles` | The 7 principles, in source order |
| `src/data/principles.test.ts` (new) | One test case | Pins the 7 names and the three text fields |
| `src/app/principles/page.tsx` (new) | `metadata`, `PrinciplesPage` | The route |
| `src/app/sitemap.ts:41-46` | `staticRoutes` | New entry after `/socials` |
| `src/sections/FooterSection.tsx:58-65` | Product column | New link after `Brain & hands` |
| `scripts/generate-llm-txt.mjs:171` | `LLM_TXT_CONTENT` | New line after `Blog` in `## Website` |
| `scripts/generate-llm-txt.test.mjs:67-79` | Website case | New assertion for `https://mifune.dev/principles` |
| `public/llm.txt`, `public/llms.txt` | Generated | `node scripts/generate-llm-txt.mjs` writes both files (`scripts/generate-llm-txt.mjs:174-183`) |
| `package.json:18` | `test` script | The script lists each test file by path, so the new test file needs an entry |

US-001 owns these 10 files. US-002 owns only `.agro/tasks/mifune-principles-page/evidence/`. US-002 depends on US-001.

Three files list site routes or pin the footer and need no change:

- `src/components/nav/TopNavBar.tsx:20-45`: decision 2 keeps the bar unchanged.
- `src/config/monthly-plans-guard.test.ts:23`: the list covers pages with price copy. The principles page shows no price.
- `src/config/pricing-copy.test.ts:539-542`: the assertions cover the legal links and the copyright line, and the change keeps both.

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `https://mifune.dev/principles` | New | Static page, HTTP 200. The URL returns HTTP 404 before the change |
| Footer on each page with `FooterSection` | Edit | Link `Principles` |
| `/sitemap.xml` | Edit | One URL, `changeFrequency: "monthly"`, `priority: 0.5` |
| `/llm.txt`, `/llms.txt` | Edit | `- Principles: https://mifune.dev/principles` |

## Storage

N/A. The page is static, and the text is in `src/data/principles.ts`.

## Architectural Decisions

The advisor made these decisions. The numbers match `target.md`.

| # | Decision | Selected | Reason | Rejected |
|---|---|---|---|---|
| 1 | Route | `/principles` | The site gives company pages short top-level routes: `/pricing`, `/services`, `/blog`, `/socials` (`src/app/sitemap.ts:18-42`) | A docs page under `/docs`: docs explain product use. A home page section: the text is too long |
| 2 | Navigation | Footer, Product column | The column already holds secondary pages, such as `Compare providers` (`src/sections/FooterSection.tsx:53-57`). The page describes the product. `/socials` lists outside accounts (`src/app/socials/page.tsx:8-33`), and its link is in the Engineering column (`src/sections/FooterSection.tsx:126-130`) | The navigation bar: the bar has 6 entries already (`src/components/nav/TopNavBar.tsx:20-45`), and the page is not a purchase step. A new footer column: one link does not need one |
| 3 | Discovery files | One entry in the sitemap and one in each `llm.txt` file | Both lists hold content pages, such as `/services` (`src/app/sitemap.ts:10-47`, `scripts/generate-llm-txt.mjs:162-171`). The `llm.txt` list omits `/socials`, but the principles page has text for an agent to read. The sitemap values equal the `/socials` entry (`src/app/sitemap.ts:41-46`) | The full text in `llm.txt`: a third copy of the text. No entry: search engines and agents then find the page only through the footer |
| 4 | Metadata | The fields of `/blog`: title, description, canonical, Open Graph, and Twitter, with the shared image (`src/app/blog/page.tsx:19-45`) | A page with its own `openGraph` and no `images` has no share image. `/pricing/compare` has this gap today (`src/app/pricing/compare/page.tsx:43-48`) | The short `/socials` form has no `openGraph` (`src/app/socials/layout.tsx:4-11`): a shared link then shows the title of the home page (`src/app/layout.tsx:71-78`). Breadcrumb data: the page is top-level |
| 5 | Source statement | Plain text that names the file and the repository, and states that the repository is private | The issue requires the source. The site links only to a repository that a visitor can open, such as `src/config/offerings.ts:3`, and has no link to the source repository. A link to a private repository gives HTTP 404 | A link: dead for each public visitor. No note: a reader then searches for a missing link |

Exact values:

- Data shape: `export interface Principle { name: string; commitment: string; rulesOut: string; test: string }` and `export const principles: readonly Principle[]`. The page derives the number from the array index. Each field omits the label, for example `**Test.**`.
- Eyebrow: `Principles`. `h1`: `Mifune principles`.
- Introduction: `Seven commitments behind Mifune. Each one has a line that it rules out and a test.`
- Source statement, under the introduction: `The canonical source is <code>docs/principles.md</code> in <code>mifunedev/agro-console</code>. That repository is private, so this page has no link to it.`
- Each principle: one `<li>` of an `<ol>`, with an `h2` of the form `1. Harness-neutral` and a `<dl>`. The three `<dt>` labels are `Commitment`, `Rules out`, and `Test`.
- Page shell and text classes: the first section of `src/app/pricing/compare/page.tsx:109-130`, without its buttons. Card classes: `src/app/services/page.tsx:221`.
- Title: `Principles`. Open Graph and Twitter title: `Principles | Mifune`. Open Graph `type`: `website`, `url`: `/principles`. Twitter `card`: `summary_large_image`. Image: `/brand/mifune/og-1200x630.png` in `openGraph.images` (1200x630, `alt` `Mifune principles`) and in `twitter.images`.
- Description, also for Open Graph and Twitter: `The seven Mifune principles. Each principle has a commitment, a line that it rules out, and a test.`

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/data/principles.test.ts` | The 7 names equal the source order. Each entry has exactly the keys `commitment`, `name`, `rulesOut`, and `test`, and each value is a non-empty string | D1. A fifth field or an eighth principle fails the test |
| `scripts/generate-llm-txt.test.mjs` | The Website case also requires `https://mifune.dev/principles` | Decision 3 |

Run each check from the root of the checkout.

Data check (D1):

```bash
node --input-type=module -e '
import fs from "node:fs";
const { principles } = await import(process.cwd() + "/src/data/principles.ts");
const src = fs.readFileSync(".agro/tasks/mifune-principles-page/source-text.md", "utf8");
const want = [...src.matchAll(/^(?:## \d\.|\*\*(?:Commitment|Rules out|Test)\.\*\*) (.+)$/gm)].map((m) => m[1]);
const have = principles.flatMap((p) => [p.name, p.commitment, p.rulesOut, p.test]);
const same = want.filter((text, i) => text === have[i]).length;
console.log(`${same} of ${want.length} fields`);
process.exit(same === 28 && have.length === 28 ? 0 : 1);'
```

Page check (D1, D2), after the build:

```bash
node -e '
const fs = require("fs");
const html = fs.readFileSync(".next/server/app/principles.html", "utf8");
const entities = { amp: "&", lt: "<", gt: ">", quot: "\"", "#x27": "\u0027", "#39": "\u0027" };
const text = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/&(#?\w+);/g, (m, e) => entities[e] ?? m).replace(/\s+/g, " ");
const src = fs.readFileSync(".agro/tasks/mifune-principles-page/source-text.md", "utf8");
const want = [...src.matchAll(/^(?:## \d\.|\*\*(?:Commitment|Rules out|Test)\.\*\*) (.+)$/gm)].map((m) => m[1]);
const found = want.filter((t) => text.includes(t)).length;
const statement = text.includes("The canonical source is docs/principles.md in mifunedev/agro-console");
const links = (html.match(/href="[^"]*agro-console/g) ?? []).length;
console.log(`${found} of ${want.length} fields, source statement ${statement}, source links ${links}`);
process.exit(found === 28 && statement && links === 0 ? 0 : 1);'
```

Entry check, after the build:

```bash
node -e '
const fs = require("fs");
const read = (f) => fs.readFileSync(".next/server/app/" + f, "utf8");
const page = read("principles.html");
const sitemap = read("sitemap.xml.body").split("<loc>https://mifune.dev/principles</loc>").length - 1;
const footer = /<footer[\s\S]*href="\/principles"[\s\S]*<\/footer>/.test(read("index.html"));
const canonical = page.includes("<link rel=\"canonical\" href=\"https://mifune.dev/principles\"");
const image = page.includes("<meta property=\"og:image\" content=\"https://mifune.dev/brand/mifune/og-1200x630.png\"");
console.log(`sitemap ${sitemap}, footer ${footer}, canonical ${canonical}, image ${image}`);
process.exit(sitemap === 1 && footer && canonical && image ? 0 : 1);'
```

Checks that read the private source. The advisor alone runs both, and neither command enters a public record:

| Check | Input | Rule | Output |
|---|---|---|---|
| Source match (D1) | The source at the commit in `source-text.md`, through the field filter | The filter output equals `source-text.md` after its introduction | `PASS` or `FAIL` |
| Privacy (D5) | The branch diff, the commit messages, the spec page, and the PR body | No sequence of 5 words from a private line occurs in the input. The check allows a sequence that the permitted text or the public issue 87 also has | A count for each input, and `PASS` at 0. The source itself as input gives `FAIL`, which proves that the check detects private text |

The privacy check runs before each push. The check cannot detect a paraphrase. The text boundary prevents a paraphrase, because no author, worker, or grader reads the private lines.

## Design Principles

- One copy of the text in the site: the data file. The page and the test read the data file.
- The proof uses the built page, not the source code.

## Out of Scope

- A change to the source text, or a summary of it.
- A change to the source repository.
- An automatic sync from the source repository. A later change of the source needs a new edit of `src/data/principles.ts`.
- A new dependency, test framework, or CI step.
- A redesign of the navigation bar or the footer.
- A share image for `/pricing/compare`.

## Open Questions

None. Two prerequisites apply to US-002:

- The test machine must have the package `@mifunedev/pricing` for `npm ci`, because `package.json` pins it from a private registry. If the machine has no access, the advisor seeds the npm cache from an existing install and copies no token.
- `agent-browser` must exist on the test machine. If `command -v agent-browser` prints nothing, the advisor runs `agro tool install agent-browser --yes` there.

## Acceptance Criteria

- [ ] AC1: the page check on the built page prints `28 of 28 fields` (D1).
- [ ] AC2: the same check prints `source statement true, source links 0` (D2).
- [ ] AC3: `npm run build` exits 0 (D3).
- [ ] The PR check `Test, lint, check, and build` is green on the head commit (D4).
- [ ] The source match and the privacy check each print `PASS` before each push and for the PR body (D1, D5).
- [ ] The PR body holds the output of AC1, AC2, and AC3 under each ID.

## Lessons
