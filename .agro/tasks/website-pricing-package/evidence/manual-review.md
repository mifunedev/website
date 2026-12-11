# Manual review: /pricing calculator

Environment: website dev server (`next dev --webpack -p 3138`) on the hand agro-sbx-dev-001, commit `016f229` (same page code as `05ad239`), `@mifunedev/pricing@1.28.0-rc.23`. The brain forwarded port 3138. No build and no dev server ran on the brain.

## Steps

1. Open `http://localhost:3138/pricing` at 1280x720 and at 390x844.
2. Set the theme to light, then to dark.
3. Read the calculator.

## Observed

- The preset row shows Brain + hands (selected), Brain only, and Custom.
- `<PricingCalculator mode="estimate">` renders Compute $36.26, Running storage $6.16, Estimated month $42.42 for one always-on 4 GB brain plus 150 h of 4 GB hands.
- The value sits beside its label. `getComputedStyle(dl).gridTemplateColumns` is `210.578px 51.4219px` at 1280 and `198.578px 51.4219px` at 390. Tailwind generates `grid-cols-[1fr_auto]` from the package through the `@source` line.

## Screenshots

- `pricing-calculator-light-1280.png`, `pricing-calculator-dark-1280.png`
- `pricing-calculator-light-390.png`, `pricing-calculator-dark-390.png`

Callouts: 1 is Presets: Brain + hands, Brain only, Custom. 2 is PricingCalculator estimate, values beside labels.
