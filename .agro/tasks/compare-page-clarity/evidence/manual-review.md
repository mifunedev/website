# Manual review: compare page clarity (#146)

Render: production build (`npm run build`, exit 0, then `next start -p 3146 -H 127.0.0.1`) on the hand `agro-sbx-dev-001`, commit 05a06e7. The branch moved to the hand by git bundle. A memory guard stopped the build if free memory fell below 400 MB; the guard did not fire. The brain ran no build. A brain SSH forward served `http://127.0.0.1:3146/pricing/compare` to agent-browser. Port 3146 was free on the hand and the brain before the boot. The 3005 env was not touched.

The first render (commit f1b7a8d) failed S10 in light: the Mifune row "Fixed monthly fee" cell was 4.22:1, because `bodyCell` carried `text-muted-foreground` and it overrode `text-foreground`. Repair 05a06e7 removed the conflict. All rows below are from the repaired build.

| ID | Check | Result |
| --- | --- | --- |
| S1 | Hero words (whitespace split of `innerText`) | 22 at 1280, 22 at 390 (budget 30): pass |
| S2 | `main` words at 1280, default scenario | 512 (budget 560): hero 22, cost tool 215, wins and losses 132, other fits 143: pass |
| S3 | 390x844, `scrollY` 0: H1, subline, five chips, verdict bottoms | 257, 325, chips 421 / 473 / 525 / 577 / 629, verdict 784 px (fold 844): pass |
| S4 | 1280x800: "Request Free Beta" and Mifune row bottoms | 502 px, 723 px (fold 800): pass |
| S5 | 390: visible table `scrollWidth` vs parent `clientWidth`; `documentElement.scrollWidth` | 354 ≤ 356; 390: pass. At 1280: 892 ≤ 894; 1280 |
| S6 | Server HTML (`curl`) contains `$248.02`, `$2.41`, `$147.63`, "Agent 37 Cloud" | all 4 present; 5 tables in the HTML, 4 `hidden`: pass |
| S7 | Verdict per chip | k = 3 ($10.00), 4 ($35.19), 4 ($42.42), 4 ($55.04), 4 ($56.00); text matches §5.1; one visible table each: pass |
| S8 | Title, `meta[name=description]`, one `h1` | "Compare Mifune Console by workload \| Mifune"; description equals §8 (159 characters); 1 `h1`: pass |
| S9 | JSON-LD types | Organization, WebSite, Service, BreadcrumbList: pass |
| S10 | axe (wcag2a, wcag2aa) on `main`, light and dark, each of the 5 scenarios, both `<details>` open | 0 violations in all 10 runs (1 `incomplete` node each): pass |
| S11 | Keyboard | Tab order: 5 chips, "Request Free Beta", "See Console pricing", 6 source links, "How we estimate", "Published terms, sources, and pause rules"; focused chip shows a 2 px offset plus 4 px green ring. Space on chip 4 sets the verdict to $55.04. Enter on the second `<summary>` opens it: pass |
| S12 | `main` text below 12 px | none at 1280 and 390: pass |
| S13 | `main` links whose text starts with "Request Free Beta" | exactly 1: pass |
| S14 | `npm test`, `check:pricing-drift`, `check:docs-drift`, `check:ste`, `lint` | 172/172 pass, exit 0, exit 0, exit 0 (brain, node only); `npm run lint` exit 0 on the hand: pass |

## Screenshots (annotated)

| File | Callouts |
| --- | --- |
| `compare-hero-light-1280.png`, `compare-hero-dark-1280.png`, `compare-hero-light-390.png`, `compare-hero-dark-390.png` | 1 is H1. 2 is Selected workload chip. 3 is Verdict. 4 is Request Free Beta. |
| `compare-page-light-1280.png`, `compare-page-dark-1280.png`, `compare-page-light-390.png`, `compare-page-dark-390.png` | Full page, no callouts: hero, cost tool, wins and losses, other fits with closed full terms. |

Cleanup: US-003 removed the hand server, the memory guard, the worktree `verify-cmp147` and the branch `verify/cmp147`. It deleted the bundles on both hosts and the hand logs. Hand port 3146 is free. US-003 closed the brain forward and the browser session. US-003 did not touch the 3005 env.
