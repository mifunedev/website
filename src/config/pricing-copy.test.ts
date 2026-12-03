import { test } from "node:test";
import assert from "node:assert/strict";
import {
  billingSourcePhrase,
  consoleOfferingPricingBullets,
  eightGbMonthEstimate,
  homeHeroSummary,
  homePricingSummary,
  MONTHLY_PLAN_COPY,
  pauseBillingFact,
  paygCardCopy,
  planCards,
  plansSectionCopy,
  pricingHeroSummary,
  pricingPageDescription,
  shortSessionCharge,
  shortSessionExample,
  walletBillingFact,
} from "./pricing-copy.ts";

test("the short-session example follows the ledger rounding for compute segments and started storage hours", () => {
  assert.deepEqual(shortSessionCharge(), {
    computeMicros: 11400,
    storageMicros: 7000,
    totalMicros: 18400,
  });
  assert.match(shortSessionExample(), /= \$0\.0114 compute, plus \$0\.0070 storage for the started hour, \$0\.0184 in total\./);
});

test("the 8 GB estimate names 730 hours and the 31-day month of 744 hours", () => {
  assert.equal(
    eightGbMonthEstimate(),
    "An 8 GB node that runs without a stop costs about $55.04 for 730 hours, or about $56.10 for a 31-day month (744 hours).",
  );
});

function allCopy(monthlyPlans: boolean): string[] {
  return [
    pricingPageDescription(monthlyPlans),
    pricingHeroSummary(monthlyPlans),
    homeHeroSummary(monthlyPlans),
    homePricingSummary(monthlyPlans),
    ...consoleOfferingPricingBullets(monthlyPlans),
    billingSourcePhrase(monthlyPlans),
    ...Object.values(plansSectionCopy(monthlyPlans)),
    ...planCards(monthlyPlans).flatMap((card) => [
      card.eyebrow,
      card.name,
      card.summary,
      card.cta,
      ...card.bullets,
    ]),
    ...Object.values(paygCardCopy(monthlyPlans)).flat(),
    ...Object.values(walletBillingFact(monthlyPlans)),
    ...Object.values(pauseBillingFact(monthlyPlans)),
  ];
}

test("with monthly plans off, pricing copy shows only Free Beta and Pay-As-You-Go", () => {
  assert.deepEqual(
    planCards(false).map((card) => card.id),
    ["free-beta"],
  );
  for (const line of allCopy(false)) {
    assert.doesNotMatch(line, MONTHLY_PLAN_COPY, line);
  }
  assert.equal(
    pricingHeroSummary(false),
    "Free Beta (reviewed access · 12 one-time hrs) · Solo devs, teams & orgs: Pay-As-You-Go from $10 · Paid nodes from $0.0301/hr",
  );
  assert.equal(
    homeHeroSummary(false),
    "Free Beta (reviewed access) · Solo devs, teams & orgs: Pay-As-You-Go from $10 · Paid nodes from $0.0301/hr",
  );
  assert.match(paygCardCopy(false).eyebrow, /^Recommended/);
  assert.equal(billingSourcePhrase(false), "your Pay-As-You-Go balance");
});

test("with monthly plans on, pricing copy matches the monthly plan lineup", () => {
  assert.deepEqual(
    planCards(true).map((card) => card.id),
    ["free-beta", "plus", "pro", "max"],
  );
  assert.equal(planCards(true).find((card) => card.primary)?.id, "pro");
  assert.equal(
    pricingHeroSummary(true),
    "Free Beta (reviewed access · 12 one-time hrs) · Solo plans: Plus $20/mo · Pro $50/mo · Max $100/mo · Teams & orgs: Pay-As-You-Go from $10 · Paid nodes from $0.0301/hr",
  );
  assert.equal(
    homeHeroSummary(true),
    "Free Beta (reviewed access) · Solo plans: Plus $20/mo, Pro $50/mo, Max $100/mo · Teams & orgs: Pay-As-You-Go from $10 · Paid nodes from $0.0301/hr",
  );
  assert.equal(
    homePricingSummary(true),
    "Free Beta (reviewed access), solo monthly plans (Plus $20/mo, Pro $50/mo, Max $100/mo), or Pay-As-You-Go from $10 for small teams, agencies, and orgs — paid nodes from $0.0301/hr.",
  );
  assert.equal(
    pricingPageDescription(true),
    "Mifune Console nodes run on a dedicated VM from $0.0301/hr with included disk, and compute bills per second. Start on Free Beta (reviewed access, 12 one-time starter hours), pick a solo-developer monthly plan (Plus $20/mo, Pro $50/mo, Max $100/mo), or scale small teams, agencies, and orgs with Pay-As-You-Go packs from $10. AI usage is not included — sign in to each agent CLI with your own account. Or self-host the Apache-2.0 licensed project yourself.",
  );
  assert.equal(
    paygCardCopy(true).bullets.at(-1),
    "Also covers overage on any monthly plan",
  );
  assert.equal(walletBillingFact(true).title, "Monthly plans & PAYG wallet");
  assert.match(
    pauseBillingFact(true).detail,
    /7 per node each UTC month on plans, 3 on PAYG/,
  );
  assert.equal(
    billingSourcePhrase(true),
    "your plan credit or Pay-As-You-Go balance",
  );
});
