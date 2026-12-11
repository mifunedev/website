# Manual review: pricing page clarity (#140)

Render: production build (`npm run build`, then `next start -p 3140`) on the hand `agro-sbx-dev-001`, commit 439ef12. The branch moved to the hand by git bundle. A memory guard stopped the build if free memory fell below 400 MB; the guard did not fire. The brain ran no build. A brain SSH forward served `http://localhost:3140/pricing` to agent-browser 0.38.1.

| ID | Check | Result |
| --- | --- | --- |
| S1 | Hero words at 1280 (whitespace split of `innerText`) | 55 (budget 55): pass |
| S2 | How billing works words at 1280 | 87 (budget 90): pass |
| S3 | 390x844, `scrollY` 0: `$35.19/mo` bottom, CTA 1 bottom | 455 px, 605 px (fold 844): pass |
| S4 | 1280x800: hero `dl` bottom, CTA bottoms | 485 px, 566 px, 567 px (fold 800): pass |
| S5 | Hero and billing text below 12 px | none: pass |
| S6 | axe `color-contrast` in hero and billing, light and dark | 0 in both sections. Light: 10 nodes, all in the Pay-As-You-Go card of the plans section (`text-muted-foreground` rgb(113,113,122)); this PR does not change that card. Dark: 0 violations on the page: pass |
| S7 | Keyboard | Tab 10 reaches CTA 1, Tab 11 reaches CTA 2; Enter on CTA 2 sets `#node-pricing-heading`, heading top at 96 px below the fixed nav: pass |
| S8 | `FAQPage` JSON-LD questions | 10: pass |
| S9 | FAQ panel DOM has "$0.0184 in total", "$55.04", "20 GB SSD included", "$2.80", "support@mifune.dev", "mark up tokens" | all 6 present: pass |
| S10 | `npm test`, `npm run check:pricing-drift` (brain) | 165/165 pass; PASS: pass |

Section order (h1/h2 in `main`): Pay for the time your node runs; Start free. Scale with Pay-As-You-Go; What a node costs; How billing works; Or run it yourself; Pricing questions, answered; Discuss your AGRO deployment.

Defect found and fixed during the review: at 390 px, the `$35.19/mo` stat overflowed into its label (`dt` fixed at `w-28`). US-002 repair 439ef12 (`min-w-28 whitespace-nowrap`); the re-render shows each value on one line beside its label.

## Screenshots (annotated)

| File | Callouts |
| --- | --- |
| `pricing-hero-light-1280.png`, `pricing-hero-dark-1280.png`, `pricing-hero-light-390.png`, `pricing-hero-dark-390.png` | 1 is the three price stats. 2 is CTA 1 Request Free Beta. 3 is CTA 2 Estimate your month. |
| `pricing-billing-light-1280.png`, `pricing-billing-dark-1280.png`, `pricing-billing-light-390.png`, `pricing-billing-dark-390.png` | 1 is the three-step meter. 2 is the limits. 3 is link to the FAQ. |

The billing screenshots come from the 6b1ea9c render; 439ef12 changes only the hero `dt`/`dd` classes.

Cleanup: hand server, memory guard, worktree `verify-web140` and branch `verify/web140` removed; hand port 3140 free; brain forward and browser session closed. The 3005 env was not touched.
