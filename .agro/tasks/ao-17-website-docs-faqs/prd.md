# PRD: Website Console Docs, FAQs, and Monthly-Plans Guard Alignment (AO-17)

Status: DRAFT

## User Stories

### US-001: Update Console billing docs for Always On reservations

**Description:** As a Console user, I want `content/docs/console/billing.md` to document Always On reservations alongside PAYG billing.

**Acceptance Criteria:**

- [ ] `content/docs/console/billing.md` documents Always On reservations for persistent `n4` ($29/mo) and `n8` ($45/mo) nodes in the `US-EAST-VA-1` pilot.
- [ ] `content/docs/console/billing.md` documents the UTC calendar proration formula (`monthly * remainingUtcSec / totalMonthSec`, rounded once half-up to cents, renewing on the 1st at 00:00 UTC) and month-end guards.
- [ ] `content/docs/console/billing.md` documents the $0 in-place switch fee, the single billing cutoff `T` with zero overlap, and settled-funds-only wallet funding.
- [ ] `content/docs/console/billing.md` documents 7-day, 3-day, and 24-hour renewal reminders, opt-out and unfunded expiry with a recoverable copy, no automatic hourly fallback (migration required), and `n8` $56 PAYG-only ceiling isolation.
- [ ] `bash /home/sandbox/harness/.agro/skills/ste/scripts/ste-check.sh content/docs/console/billing.md` exits 0.
- [ ] `npm run check:docs-drift` exits 0.

### US-002: Update Console nodes docs for Always On create flow and permissions

**Description:** As a Console user, I want `content/docs/console/nodes.md` to separate node Role from Billing and state Switch to Always On rules.

**Acceptance Criteria:**

- [ ] `content/docs/console/nodes.md` separates **Role** (**Brain** or persistent **Hands**) from **Billing** (**Free**, **Pay-as-you-go**, or **Always On**) in the Create flow.
- [ ] `content/docs/console/nodes.md` states that disposable hands cannot use Always On reservations.
- [ ] `content/docs/console/nodes.md` adds **Switch to Always On** to the role-permissions table with minimum role `admin`.
- [ ] `content/docs/console/nodes.md` warns that Always On is irreversible without migration and adds no uptime SLA beyond standard node availability.
- [ ] `bash /home/sandbox/harness/.agro/skills/ste/scripts/ste-check.sh content/docs/console/nodes.md` exits 0.
- [ ] `npm run check:docs-drift` exits 0.

### US-003: Add Always On FAQs, monthly-plans guard assertions, and pricing-drift alignment

**Description:** As a website visitor, I want pricing FAQs to show Always On break-even hours and guard tests to allow Always On copy.

**Acceptance Criteria:**

- [ ] `src/data/faqs.ts` adds Always On vs PAYG break-even FAQs (~602 hours for `n4` at $29/mo, ~597 hours for `n8` at $45/mo) and recommends PAYG with auto-pause for intermittent use.
- [ ] `src/data/faqs.test.ts` verifies the new Always On FAQ content and preserves all existing FAQ assertions.
- [ ] `src/config/monthly-plans-guard.test.ts` asserts that Always On reservation copy passes `MONTHLY_PLAN_COPY` and `INLINE_PLAN_COPY` while legacy Plus, Pro, and Max ($20/mo, $50/mo, $100/mo) bucket plans stay blocked.
- [ ] `scripts/check-pricing-drift.mjs` and `scripts/check-pricing-drift.test.mjs` recognize Always On figures ($29 for `n4`, $45 for `n8`) without modifying `src/config/cloud-pricing.ts` or `src/app/pricing/page.tsx`.
- [ ] GitHub Actions CI passes all checks (`npm ci`, `npm test`, `npm run lint`, `npm run check:docs-drift`, `npm run check:ste`, `npm run check:pricing-drift`, `npm run build`, `npm run check:pricing-package`).

## Summary

Mifune Always On adds flat UTC-month reservations for persistent `n4` ($29/mo) and `n8` ($45/mo) nodes in the `US-EAST-VA-1` pilot. This task updates Console docs, pricing FAQs, and guard tests without touching files owned by PR #163.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `content/docs/console/billing.md` | PAYG wallet, Always On reservations, Monthly ceiling | Console billing reference |
| `content/docs/console/nodes.md` | Roles for each action, Billing, Create, Switch to Always On | Console node lifecycle reference |
| `src/data/faqs.ts` | `buildPricingFaqs` | Website pricing FAQ copy |
| `src/data/faqs.test.ts` | FAQ test suite | Verifies FAQ copy and monthly-plan gating |
| `src/config/monthly-plans-guard.test.ts` | `MONTHLY_PLAN_COPY`, `INLINE_PLAN_COPY` | Blocks legacy bucket plans while allowing Always On |
| `scripts/check-pricing-drift.mjs` | `knownFigures` | Validates published dollar amounts in docs and FAQs |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `/docs/console/billing` | Modified | Documents Always On reservations, proration, cutoff `T`, funding, renewals, expiry, and ceiling isolation |
| `/docs/console/nodes` | Modified | Separates Role from Billing in Create flow, adds Switch to Always On permission and warnings |
| `/pricing` FAQ section | Modified | Adds Always On vs PAYG break-even and intermittent-use FAQ entries |

## Storage

N/A. This task updates static website documentation, FAQ data, and test scripts.

## Architectural Decisions

- Keep `src/app/pricing/page.tsx` and `src/config/cloud-pricing.ts` untouched because PR #163 owns those files.
- Add minimal per-spec Always On figures (`n4: 29`, `n8: 45`) in `scripts/check-pricing-drift.mjs` so `npm run check:pricing-drift` passes against `master` independently of PR #163.
- Keep legacy bucket plans (`Plus`, `Pro`, `Max`, `$20/mo`, `$50/mo`, `$100/mo`, `Bucket`, `monthly plan`, `subscription`) blocked by `MONTHLY_PLAN_COPY` and `INLINE_PLAN_COPY`.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/data/faqs.test.ts` | Always On break-even FAQ assertions | Break-even hours (~602h `n4`, ~597h `n8`), PAYG recommendation, no `MONTHLY_PLAN_COPY` leak |
| `src/config/monthly-plans-guard.test.ts` | Always On allowlist and legacy blocklist assertions | Always On copy passes both guards; Plus/Pro/Max copy fails |
| `scripts/check-pricing-drift.test.mjs` | Always On dollar figure validation | `$29` for `n4` and `$45` for `n8` pass; wrong figures fail |

## Design Principles

- Follow Simplified Technical English (`/ste`) in all Markdown documentation.
- State exact terms, units, and conditions; never invent missing values.
- Keep changes minimal and strictly within AO-17 scope.

## Out of Scope

- Editing `projects/mifunedev/agro-console`.
- Editing `src/app/pricing/page.tsx` or `src/config/cloud-pricing.ts` (owned by PR #163).
- Merging the PR or cutting a release.
- Browser evidence story: omitted because this task changes static documentation prose, FAQ text, and test guards rather than interactive UI flows.

## Open Questions

None.

## Acceptance Criteria

- [ ] `content/docs/console/billing.md` and `content/docs/console/nodes.md` cover all AO-17 Always On requirements and pass `ste-check.sh` and `npm run check:docs-drift`.
- [ ] `src/data/faqs.ts`, `src/data/faqs.test.ts`, `src/config/monthly-plans-guard.test.ts`, and `scripts/check-pricing-drift.mjs` cover Always On FAQs and guards without modifying `src/app/pricing/page.tsx` or `src/config/cloud-pricing.ts`.
- [ ] All GitHub Actions CI checks pass on the PR targeting `master`.

## Lessons

- **Pricing-drift coupling with parallel PR #163**: Adding `$29` and `$45` Always On figures to `billing.md`, `nodes.md`, and `faqs.ts` before PR #163 merges causes `scripts/check-pricing-drift.mjs` to fail on `master`. Adding `ALWAYS_ON_MONTHLY_USD = { n4: 29, n8: 45 }` in `scripts/check-pricing-drift.mjs` keeps CI green on `master` without touching `src/config/cloud-pricing.ts` or `src/app/pricing/page.tsx`. Outcome: fixed in this PR.
- **Scope discipline on `MONTHLY_PLAN_COPY` negative lookbehind**: Code review caught an unnecessary edit in `nodes.md` changing `your own subscription` to `your own account`. `MONTHLY_PLAN_COPY` in `src/config/pricing-copy.ts` already exempts `own subscription` via `(?<!\bown )[Ss]ubscri(?:be|ption)`. Outcome: fixed in this PR.
- **Local `@mifunedev/pricing` auth in sandbox**: `npm ci` requires a GitHub Packages token that is unavailable in the local sandbox, so `npm test`, `npm run lint`, `npm run check:pricing-drift`, and `npm run build` rely on GitHub Actions CI for execution while `npm run check:docs-drift` and `ste-check.sh` run locally. Outcome: dropped (sandbox tooling constraint; verified in CI).
