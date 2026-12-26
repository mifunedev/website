# PRD: Website pricing uses @mifunedev/pricing

Status: APPROVED (agro-console console-cost-breakdown US-010, operator brief 2026-12-11)

## User Stories

### US-001: Rates come from the package

**Description:** As a maintainer, I want the website to read every rate from `@mifunedev/pricing` so that the website and the console never disagree.

**Acceptance Criteria:**

- [ ] `src/config/cloud-pricing.ts` contains no rate literal. Spec rates, disk rates, the running cap, top-up amounts, the minimum billed seconds, and the hours per billing month come from `RATES_V1`.
- [ ] The file `src/config/billing-examples.v1.json` no longer exists. Website code keeps the scenario ids, labels, specs, and hours. `estimate()` of the package gives their dollar figures.
- [ ] `npm run check:pricing-drift` reads its figures from the package and passes.
- [ ] Red first: a test that compares a website figure with `estimate()` fails before the change and passes after it.

### US-002: The pricing page renders the package calculator

**Description:** As a new user on mifune.dev/pricing, I want a short calculator that uses the console's real rates.

**Acceptance Criteria:**

- [ ] `/pricing` renders `<PricingCalculator mode="estimate">` from the package with the presets Brain + hands, Brain only, and Custom.
- [ ] `src/app/globals.css` adds an `@source` for the package `dist`, and the built CSS has the rule for `grid-cols-[1fr_auto]`.
- [ ] A unit test covers the preset-to-config mapping.
- [ ] Verify in browser using agent-browser skill.

### US-003: CI fails on a stale package pin

**Description:** As a maintainer, I want CI to fail when the pinned package is older than the latest published version. Then the website does not fall behind.

**Note (2026-12-26):** The operator changed this story. This note applies to the title, the description, and the first criterion. A pin that is older than the newest published version now gives a `::warning::` line and exit 0. All other failures still exit 1.

**Acceptance Criteria:**

- [ ] `npm run check:pricing-package` exits 1 when the registry has a version newer than the pin. Otherwise it exits 0. The check compares pre-release versions by SemVer.
- [ ] `.github/workflows/ci.yml` installs with `NODE_AUTH_TOKEN` from `GITHUB_TOKEN`, grants `packages: read`, and runs the check.
- [ ] A unit test covers the version comparison.

### US-004: Manual review evidence

**Description:** As the operator, I want screenshots of the new calculator so that I can review the page without running it.

**Acceptance Criteria:**

- [ ] agent-browser screenshots of the `/pricing` calculator at 1280 in light and dark, from a local `npm run dev`.

## Summary

The package is on GitHub Packages. The repository `.npmrc` maps `@mifunedev` to that registry and reads `NODE_AUTH_TOKEN`.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/config/cloud-pricing.ts` | `cloudNodePlans`, disk constants | Rates from `RATES_V1` |
| `src/components/pricing/FleetCalculator.tsx` | `FleetCalculator` | Presets and `PricingCalculator` |
| `scripts/check-pricing-drift.mjs` | `knownFigures`, `checkFixture` | Figures from the package |
| `.github/workflows/ci.yml` | `check` job | Registry access and the pin check |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `/pricing` | UI | The calculator uses the package |

## Storage

N/A. The change is stateless.

## Architectural Decisions

`@mifunedev/pricing` is the one rate source (D10). Plan prices (Plus, Pro, Max) are not rates in the package and stay in website code.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/config/cloud-pricing.test.ts` | rates equal `RATES_V1` | US-001 |
| `scripts/check-pricing-drift.test.mjs` | figures from the package | US-001 |
| `scripts/check-pricing-package.test.mjs` | version comparison | US-003 |

## Design Principles

No explanatory comments in code. Keep the existing page style.

## Out of Scope

No website deploy. The package itself does not change.

## Open Questions

None.

## Acceptance Criteria

- [ ] `npm test`, `npm run lint`, `npm run check:pricing-drift`, and `npm run build` exit 0.

## Lessons

1. **The production Vercel build cannot install `@mifunedev/pricing` without a registry token.** Evidence: the package is private on GitHub Packages. CI run 48730699019 failed with `403 read_package` before the operator gave the website repository read access. Outcome: fixed outside this PR. The operator set `NODE_AUTH_TOKEN` (classic, `read:packages`) in the Vercel project for Production. Vercel previews are not in use.
2. **The pin check fails every open PR after each new package release.** Evidence: `/code-review` of #139. Outcome: fixed in this PR (cf1de1c). The plan requires the failure, so the check stays. The step now runs after Build, so test, lint, and build results stay visible. Note (2026-12-26): the operator changed this rule. The check now warns and exits 0 for an outdated pin, and a person must see the warning.
3. **Installs need `NODE_AUTH_TOKEN` wherever the site builds.** Evidence: `/code-review` of #139; `.npmrc` sends the token to GitHub Packages. Outcome: fixed in this PR (b52c8a9). `docs/environment-variables.md` documents the token. CI uses `GITHUB_TOKEN`, and the Vercel project has the token for Production (Lesson 1).
4. **The website month math differed from the package by one cent.** Evidence: n32 at 744 h was $280.93 on the website and $280.94 from `estimate()`. The package rounds compute and storage separately. Outcome: fixed in this PR (c938824). `nodeMonthUsd`, `fleetTotalUsd`, and `isCappedMonth` call `estimate()`. `public/llm.txt` line 52 now shows $280.94. No other published figure changed.
5. **`next build` and `next dev` ran out of memory on the brain.** Evidence: both exited 137, also with a 1.8 GB heap cap. The kernel stopped `next dev` during the browser capture. Outcome: dropped, as a property of the 3.9 GB host. CI proves the build. The screenshots come from a dev server on agro-sbx-dev-001.
6. **The package rates have no plan prices and no disposable boot storage rate.** Evidence: `rates.v1.json` has `plans.*.monthlyCreditUsd` only and no boot storage field. Outcome: dropped. Plus, Pro, Max prices and `DISPOSABLE_BOOT_STORAGE_HOURLY_USD` stay in website code until the package publishes them.
