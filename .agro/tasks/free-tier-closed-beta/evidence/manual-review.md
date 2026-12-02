# Manual Review Evidence — Mifune Website (`feat/119-free-tier-closed-beta`)

## Cutover Sequencing Warning (Mandatory)

> **STOP — DO NOT MERGE BEFORE `agro-console` PRODUCTION CUTOVER.**
> `master` deploys automatically to Vercel production. Complete the `agro-console` production cutover (database migrations `0108`/`0109`, Stripe live webhooks, and `~/agro-deploy/config.yaml` validation) before merging PR #120 into `master` so live pricing and closed-beta promises match production.

## Automated Gate Transcripts

1. **Unit tests (`NODE_OPTIONS="--max-old-space-size=1024" npm test`)** — exit `0` (`106/106` pass, including `src/config/cloud-pricing.test.ts`).
2. **Lint (`NODE_OPTIONS="--max-old-space-size=1024" npm run lint`)** — exit `0` (`eslint .` clean).
3. **Docs drift (`NODE_OPTIONS="--max-old-space-size=1024" npm run check:docs-drift`)** — exit `0` (`PASS — 130 file(s)`).
4. **STE (`NODE_OPTIONS="--max-old-space-size=1024" npm run check:ste`)** — exit `0` (`no findings in 31 file(s)`).
5. **Stale claim scan (`grep -rnE "platform\.pause\.freeRetentionDays|24 running hours|post-paid|whole-hour" content/docs/console/ posts/run-agro-on-mifune-console.md src/`)** — `0` matches.
6. **Production build (`npm run build` executed on `agro-sbx-dev-001`)** — exit `0` (`next build --webpack` compiled in 26.1s, TypeScript 5.6s, 85/85 static pages generated).

## Browser Verification (`agent-browser` at `1280x720` on `agro-sbx-dev-001`, `http://127.0.0.1:4120`)

- **Home (`/`)**: `home-desktop.png`
  - Callouts: 1 is hero headline. 2 is pricing link.
- **Pricing (`/pricing`)**: `pricing-desktop.png`
  - Callouts: 1 is pricing headline. 2 is three-tier cards and quiet PAYG.
- **Console Free Tier Docs (`/docs/console/free-tier`)**: `docs-free-tier-desktop.png`
  - Callouts: 1 is free-tier guide heading. 2 is closed-beta 12h starter and 7-day paused policy.
- **Console Billing Docs (`/docs/console/billing`)**: `docs-billing-desktop.png`
  - Callouts: 1 is billing guide heading. 2 is Pro Team and quiet PAYG two-bucket billing.
