# Manual review: home page clarity (#142)

Render: production build (`npm run build`, exit 0, then `next start -p 3143 -H 127.0.0.1`) on the hand `agro-sbx-dev-001`, commit e83377c. The branch moved to the hand by git bundle. A memory guard stopped the build if free memory fell below 400 MB; the guard did not fire. The brain ran no build. A brain SSH forward served `http://localhost:3143/` to agent-browser. Port 3143 was free on the hand and the brain before the boot.

| ID | Check | Result |
| --- | --- | --- |
| S1 | Hero words (whitespace split of `innerText`) | 98 at 1280, 100 at 390 (budget 100): pass |
| S2 | `main` words at 1280 | 269 (budget 300): hero 98, agents 38, value 29, open source 23, FAQ 36, contact 45. 271 at 390: pass |
| S3 | 390x844, `scrollY` 0: H1, subline, "Request Free Beta" bottoms | 242 px, 354 px, 731 px (fold 844): pass. The spec estimate was 634-682 px |
| S4 | 1280x800: "Request Free Beta" and install command bottoms | 409 px, 632 px (fold 800): pass |
| S5 | Hero text has "$10", "$0.0301/hr", "12 one-time free hours", "no card", "own AI account" | all 5 present: pass |
| S6 | One `h1`; title and meta description | 1 `h1`; title "AGRO by Mifune: a portable home for autonomous coding agents"; description equals `redesign.md` §8: pass |
| S7 | JSON-LD | Organization, WebSite, Service, SoftwareSourceCode, FAQPage; 6 questions; first answer has "Agent Governance Runtime Orchestrator": pass |
| S8 | axe `color-contrast` in `main`, light and dark | 0 violations in both themes (10 nodes `incomplete` on gradient backgrounds): pass |
| S9 | Keyboard order with visible ring | Tab 10 "Request Free Beta", 11 "See pricing", 12 the install command scroll region, 13 "Copy", 14 "View on GitHub"; each has a ring: pass |
| S10 | `main` text below 12 px | none at 1280 and 390: pass |
| S11 | `npm test`, `check:pricing-drift`, `check:docs-drift`, `lint` on the hand | 164/164 pass; PASS; exit 0; exit 0: pass |

Other axe result: 1 `scrollable-region-focusable` violation on the install command `code` (`overflow-x-auto`), in both themes. The `InstallCommand` markup is unchanged from master. Chromium makes the region focusable (Tab 12 above).

## Screenshots (annotated)

| File | Callouts |
| --- | --- |
| `home-hero-light-1280.png`, `home-hero-dark-1280.png`, `home-hero-light-390.png`, `home-hero-dark-390.png` | 1 is the H1. 2 is the Managed card with the price and Request Free Beta. 3 is the Self-hosted card with the install command. |
| `home-page-light-1280.png`, `home-page-dark-1280.png`, `home-page-light-390.png`, `home-page-dark-390.png` | Full page, no callouts: section order hero, agents, value, open source, FAQ, contact. |

Cleanup: hand server, memory guard, worktree `verify-home143` and branch `verify/home143` removed; hand port 3143 free; brain forward and browser session closed. The 3005 env was not touched.
