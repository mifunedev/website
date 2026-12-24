# Council Brief: /socials design

## Outcome and question

- **Outcome:** COMPLETE. This brief gives advice only.
- **Question:** What is the best design for /socials within the current Mifune site system?
- **Criteria:** consistency with current site pages; clarity of purpose for visitors; accessibility in light and dark at 390, 768, and 1280 px, with 44 px targets, the site focus ring, and new-tab text; smallest maintainable implementation.
- **Fixed constraints:** edit `src/app/socials/` only; reuse existing components and tokens; add no dependency; make no design system change; invent no account, link, or claim; use only classes that the live compiled CSS already has; use no token and run no `npm ci`.
- **Inputs that the council could challenge:** keep the same order; add no copy beyond a heading and one line; replace the Back link with the navbar; show Slack as "coming soon" without a link; write "GitHub".
- **Sources:** `mifunedev/website` at `d62e144046b3d058f3fdedb4583e02ed29861f0a`, read with `git show`, and the live pages /socials, /blog, and /services. No ADR or RFC issue exists.
- **Budget:** one proposal round, 3 members, 500 words each, 1 batch. No critic (see Coverage).

## Coverage

| Lens | Result |
|---|---|
| 1. Brand and visual consistency | Accepted |
| 2. Visitor purpose and content hierarchy, mobile first | Accepted |
| 3. Accessibility and smallest implementation | Accepted |

- Each member had a fresh context and the same neutral brief. No member saw a peer report. The advisor's preference was not in the brief.
- The read-only rule was a prompt instruction, not a runtime control.
- **Critic omitted.** The members agree on the decisive points. The recommendation narrows the content and does not widen the file scope. The change is one page and easy to revert.
- **Advisor checks:**
  - Read each cited reference line at `a6c6836`: `blog/page.tsx:86-138`, `services/page.tsx:150-185` and `:218-300`, `ConsoleStartButton.tsx`, and `theme-provider.tsx`.
  - Confirmed that all 84 class tokens of the recommended markup exist in the live compiled CSS of https://mifune.dev/blog.
  - Rendered the recommended markup in the live site DOM (see Simulation).

## Consensus

All three members agree on these points:

1. **Shell.** Use the shell of the blog page: `<header><TopNavBar/></header>`, then `<main id="main-content" tabIndex={-1} className="scroll-mt-20 bg-background">`, then `<FooterSection/>`. The navbar replaces the Back link, and its skip link targets `#main-content`.
2. **Heading.** Use the blog H1 classes with the accent span on the brand word. Use one line under the heading, taken from the published metadata in `socials/layout.tsx:7`: "AI automation walkthroughs, agent-building guides, and product updates."
3. **Rows.** Each account is one full-width external link that uses semantic tokens (`border-border bg-card text-foreground`). The link has the site focus ring (`focus-visible:ring-oh-focus` with an offset), the lucide `ExternalLink` icon, and sr-only "(opens in a new tab)" text. The icons are `aria-hidden`.
4. **Website.** Remove the "Website" entry. It opens this same site in a new tab, and the navbar logo already links home.
5. **GitHub.** Write "GitHub". Use the handle `mifunedev`, which matches the URL.
6. **Client directive.** Remove `"use client"`. The page has no state, and `TopNavBar` declares its own client boundary.
7. **No CTASection.** It would compete with the one job of the page.

## Disagreements and resolution

| Topic | Positions | Resolution |
|---|---|---|
| Slack | Lenses 2 and 3: omit it. Lens 1: keep it as a non-link "Coming soon" card. | **Omit it.** The footer already drops links that are not http (`FooterSection.tsx:142-143`). The page metadata names only four platforms. An entry with no link is a dead end. If the operator wants Slack shown, the fallback is a plain `<li>` with visible "Coming soon": no link, no `aria-disabled`, and no external icon. |
| Order | Lenses 2 and 3: YouTube, X, GitHub, LinkedIn. Lens 1: keep the current order. | **YouTube, X, GitHub, LinkedIn.** This order matches the metadata and `config/app.ts:9-40`. Only the current page leads with LinkedIn. |
| Layout | Lens 1: a two-column card grid. Lenses 2 and 3: one column. | **One column, `max-w-2xl`.** Four entries in a grid leave uneven cells. One column is the mobile layout at every width. The column aligns left inside `max-w-6xl`, which matches the blog hero and the footer. |
| Hero decoration and eyebrow | Lens 1: blog grid, glow, and a "Socials" eyebrow. Lens 3: no decoration. | **Keep the blog grid and glow, and omit the eyebrow.** The grid and glow make the page read as the same site. The eyebrow repeats the H1 and adds copy. At 390 px, the first row ends at 341 px, well above the fold. |
| Row style | Lens 1: services card with an icon tile. Lens 3: plain `rounded-xl` row. | **Services card with an icon tile**, at `p-5` with `min-h-16`. The tile repeats the icon treatment of `services/page.tsx:223-227`. Each row measured 90 px high. |
| Handle colour | `text-foreground/75` or `text-muted-foreground` | **`text-muted-foreground`.** Lens 3 computed a contrast of 4.83 in light and 7.77 in dark. |

## Recommended design

Edit only `src/app/socials/page.tsx`. `layout.tsx` stays the same.

- **Shell:** the blog shell from Consensus item 1.
- **Hero:** `<section className="relative overflow-hidden px-4 pb-12 pt-24 sm:pt-28">` with the blog grid and glow layers, verbatim from `blog/page.tsx:95-96`. Then `relative mx-auto max-w-6xl` and `max-w-2xl`.
  - **H1:** the blog H1 classes without `mt-3`. Text: `Follow <span className="font-space text-oh-accent">Mifune.</span>`
  - **Line:** `mt-4 font-montserrat text-base leading-relaxed text-foreground/80 md:text-lg`
- **List:** `<section className="px-4 pb-20 sm:pb-24" aria-label="Social accounts">`, then `mx-auto max-w-6xl`, then `<ul className="max-w-2xl space-y-3">`.
- **Row:** `<a href target="_blank" rel="noopener noreferrer">` with the classes `flex min-h-16 items-center gap-4 rounded-2xl border border-border bg-card p-5 font-montserrat text-foreground shadow-md shadow-black/5 ring-1 ring-border/70 transition-colors hover:border-green-500/45 hover:text-oh-accent dark:shadow-black/35 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background`. The row holds:
  - an icon tile `flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-green-500/35 bg-green-500/12` with the react-icons brand icon `h-5 w-5 text-oh-accent`, `aria-hidden`;
  - `<span className="min-w-0 flex-1">` with the name in `block text-lg font-semibold` and the handle in `block text-sm text-muted-foreground`;
  - the lucide `ExternalLink` icon `h-4 w-4 shrink-0 text-muted-foreground`, `aria-hidden`;
  - `<span className="sr-only">(opens in a new tab)</span>`.
- **Entries, in order:**

| Name | Handle | URL |
|---|---|---|
| YouTube | @ryaneggz | https://www.youtube.com/@ryaneggz |
| X | @mifunedev | https://x.com/mifunedev |
| GitHub | mifunedev | https://github.com/mifunedev |
| LinkedIn | Mifune | https://www.linkedin.com/company/mifune-dev |

## Simulation

The images show a simulation on the live site, not a build of this branch. The recommended markup replaced the `<main>` of https://mifune.dev/blog, with the theme set through the `theme-choice` storage key. The navbar shows "Blog" as active because the simulation runs on the blog page.

- `evidence/socials-sim-390-light.png`
- `evidence/socials-sim-390-dark.png`
- `evidence/socials-sim-1280-light.png`
- `evidence/socials-sim-1280-dark.png`
- `evidence/socials-sim-1280-dark-focus.png`: the focus ring on the first row.

**Measured at 390, 768, and 1280 px in both themes:**
- Each row is 90 px high.
- There is no horizontal overflow (`scrollWidth` equals `clientWidth`).
- Each accessible name is the platform, the handle, and "(opens in a new tab)".
- The focused row shows the ring box-shadow `rgb(134,239,172) 0 0 0 4px` in dark.

## Tradeoffs

- The footer repeats the same four links as icons. The page adds names, handles, and larger targets.
- At 1280 px, the page is sparse. The council chose not to add padding or content.
- The link list stays local to the page and duplicates `config/app.ts`. That config has no display names, and it is outside the scope.

## Unknowns and falsifier

- Referrers, clicks for each platform, and a Slack launch date are unknown.
- The YouTube channel title is a personal name. The site treats it as the Mifune channel (`lib/youtube.ts`).
- **Falsifiers:**
  - A confirmed near-term Slack launch overturns the decision to omit Slack.
  - Analytics that show LinkedIn leads outbound clicks overturn the order.
  - A build of the branch that renders differently from the simulation overturns the visual evidence.

## Next authorized step

The supervisor authorized the build: one story, one worker, one review, and one non-draft PR to master.
