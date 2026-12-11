# Manual review: support page clarity (#144)

Render: production build (`npm run build`, exit 0, then `next start -p 3144 -H 127.0.0.1`) on the hand `agro-sbx-dev-001`, commit d60a1dc. The branch moved to the hand by git bundle. A memory guard stopped the build if free memory fell below 400 MB; the guard did not fire. The brain ran no build. A brain SSH forward served `http://localhost:3144/services` to agent-browser. Port 3144 was free on the hand and the brain before the boot.

| ID | Check | Result |
| --- | --- | --- |
| S1 | Hero words (whitespace split of `innerText`) | 66 at 1280, 66 at 390 (budget 70): pass |
| S2 | `main` words at 1280 | 273 without #143 (budget 280): hero 66, coverage 46, engagement 45, contact 116. 273 at 390: pass |
| S3 | 390x844, `scrollY` 0: H1, subline, "Discuss your deployment", path line bottoms | 302 px, 443 px, 635 px, 767 px (fold 844): pass. The H1 wraps to 4 lines; the hero needed no change |
| S4 | 1280x800: "Discuss your deployment" and "See Console pricing" bottoms | 613 px, 700 px (fold 800): pass |
| S5 | Hero text has "Console customers", "No deployment needed", "agree on scope", "reviewed closed beta", "12 one-time starter hours", "no card", "top-ups from $10" | all 7 present: pass |
| S6 | One `h1`; title and meta description | 1 `h1`; title "Mifune Console engineering support \| Mifune"; description equals `redesign.md` §8: pass |
| S7 | JSON-LD | 4 blocks: Organization, WebSite, Service, BreadcrumbList; Service `audience.audienceType` "Mifune Console customers": pass |
| S8 | axe `color-contrast` in `main`, light and dark | 0 violations of any rule in both themes (1 `incomplete` node): pass |
| S9 | Keyboard order with visible ring | Tab 10 "Discuss your deployment", 11 "See Console pricing", each with a ring. Enter on the CTA sets `#deploy`; the next Tab focuses `deployment-name` ("Name (required)"): pass |
| S10 | `main` text below 12 px | none at 1280 and 390: pass |
| S11 | `main` links whose text starts with "Discuss" | exactly 1: pass |
| S12 | `npm test`, `check:pricing-drift`, `check:docs-drift`, `check:ste`, `lint` on the hand | 165/165 pass; exit 0; exit 0; exit 0; exit 0: pass |

## Screenshots (annotated)

| File | Callouts |
| --- | --- |
| `support-hero-light-1280.png`, `support-hero-dark-1280.png`, `support-hero-light-390.png`, `support-hero-dark-390.png` | 1 is the H1. 2 is "Discuss your deployment". 3 is the start path line and "See Console pricing". |
| `support-page-light-1280.png`, `support-page-dark-1280.png`, `support-page-light-390.png`, `support-page-dark-390.png` | Full page, no callouts: section order hero, coverage, engagement, contact. |

Cleanup: US-003 removed the hand server, the memory guard, the worktree `verify-sup145` and the branch `verify/sup145`. It deleted the bundle on both hosts. Hand port 3144 is free. US-003 closed the brain forward and the browser session. US-003 did not touch the 3005 env.
