import { test } from "node:test";
import assert from "node:assert/strict";
import {
  billingSourcePhrase,
  consoleOfferingPricingBullets,
  eightGbMonthEstimate,
  homeConsoleCard,
  homeHeroSummary,
  homeMetaDescription,
  homePricingSummary,
  MONTHLY_PLAN_COPY,
  monthlyCapBillingFacts,
  monthlyCapTerms,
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

test("the 8 GB estimate names $55.04 for 730 hours and the capped $56.00 for a 744-hour month", () => {
  assert.equal(
    eightGbMonthEstimate(),
    "An 8 GB node that runs without a stop costs $55.04 for 730 hours and $56.00 for a 31-day month (744 hours), because running charges stop at $56 per UTC month.",
  );
});

test("the monthly ceiling terms name the eligible size, the rate, the ceiling, and the separate charges", () => {
  assert.equal(
    monthlyCapTerms(),
    "A persistent 8 GB node (4 vCPU) bills $0.0754/hr, up to $56 per UTC month for running charges: compute plus the included 25 GB disk. The node keeps running after it reaches $56. Extra disk ($0.14/GB-month) and paused storage ($0.14/GB-month warm, $0.05 cold) bill separately. Disposable nodes and other sizes have no ceiling.",
  );
  for (const monthlyPlans of [false, true]) {
    const card = paygCardCopy(monthlyPlans);
    assert.ok(
      card.bullets.includes(
        "8 GB nodes: $0.0754/hr, up to $56 per UTC month for running charges, and the node keeps running",
      ),
    );
    assert.match(card.capNote, /^Extra disk \(\$0\.14\/GB-month\) and paused storage/);
  }
  assert.deepEqual(monthlyCapBillingFacts(), [
    { title: "Monthly ceiling on 8 GB nodes", detail: monthlyCapTerms() },
  ]);
});

function allCopy(monthlyPlans: boolean): string[] {
  return [
    pricingPageDescription(monthlyPlans),
    pricingHeroSummary(monthlyPlans),
    homeHeroSummary(monthlyPlans),
    homePricingSummary(monthlyPlans),
    ...Object.values(homeConsoleCard(monthlyPlans)),
    homeMetaDescription(monthlyPlans),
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
    ...monthlyCapBillingFacts().flatMap((fact) => Object.values(fact)),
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
  assert.deepEqual(homeConsoleCard(false), {
    summary: "Mifune runs your dedicated VM. Start with 12 one-time free hours, no card.",
    price: "Then Pay-As-You-Go from $10, nodes from $0.0301/hr.",
  });
  assert.equal(
    homeMetaDescription(false),
    "Isolated, persistent workspaces for Claude Code, Codex, Pi, or any coding agent. Self-host AGRO (Apache-2.0), or use the Mifune Console: Free Beta, then Pay-As-You-Go from $10.",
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
  assert.deepEqual(homeConsoleCard(true), {
    summary: "Mifune runs your dedicated VM. Start with 12 one-time free hours, no card.",
    price: "Then plans from $20/mo or Pay-As-You-Go from $10, nodes from $0.0301/hr.",
  });
  assert.equal(
    homeMetaDescription(true),
    "Isolated, persistent workspaces for Claude Code, Codex, Pi, or any coding agent. Self-host AGRO (Apache-2.0), or use the Mifune Console: Free Beta, then plans from $20/mo or Pay-As-You-Go from $10.",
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
