import { test } from "node:test";
import assert from "node:assert/strict";
import {
  billingLimits,
  billingMeter,
  billingSourcePhrase,
  compareStartPath,
  eightGbMonthEstimate,
  homeConsoleCard,
  homeMetaDescription,
  MONTHLY_PLAN_COPY,
  monthlyCapTerms,
  paygCardCopy,
  planCards,
  plansSectionCopy,
  pricingHeroStats,
  pricingPageDescription,
  shortSessionCharge,
  shortSessionExample,
  supportStartPath,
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
  assert.deepEqual(
    billingLimits().find((limit) => limit.term === "Ceiling"),
    {
      term: "Ceiling",
      detail:
        "Persistent 8 GB: running charges stop at $56 per UTC month; node keeps running.",
    },
  );
});

test("the billing meter and limits state the three node states and three limits", () => {
  assert.deepEqual(billingMeter(false), [
    { term: "Queued, building, failed", value: "$0" },
    {
      term: "Running",
      value: "from $0.0301/hr",
      note: "Compute per second, 60s minimum. Included disk per started hour.",
    },
    {
      term: "Paused",
      value: "3 free days",
      note: "Running charge stops; disk kept. Per paid node each UTC month, then $0.14/GB-month warm, $0.05 cold.",
    },
  ]);
  assert.deepEqual(billingLimits(), [
    {
      term: "Ceiling",
      detail:
        "Persistent 8 GB: running charges stop at $56 per UTC month; node keeps running.",
    },
    {
      term: "Low balance",
      detail:
        "Admins and billing managers emailed below 24h of balance. Below zero: 24h grace, then paid nodes pause.",
    },
    { term: "Extra disk", detail: "$0.14/GB-month, 10 GB steps to 500 GB." },
  ]);
});

function allCopy(monthlyPlans: boolean): string[] {
  return [
    pricingPageDescription(monthlyPlans),
    ...pricingHeroStats(monthlyPlans).flatMap((stat) => [stat.value, stat.label]),
    ...Object.values(homeConsoleCard(monthlyPlans)),
    homeMetaDescription(monthlyPlans),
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
    ...billingMeter(monthlyPlans).flatMap((step) => Object.values(step)),
    ...billingLimits().flatMap((limit) => Object.values(limit)),
    supportStartPath(monthlyPlans),
    compareStartPath(monthlyPlans),
  ];
}

test("the support start path names Free Beta, the starter hours, and the minimum top-up for both flag states", () => {
  assert.equal(
    supportStartPath(false),
    "No Console account? Request Free Beta (reviewed closed beta, no card): 12 one-time starter hours. Then Pay-As-You-Go, top-ups from $10.",
  );
  assert.equal(
    supportStartPath(true),
    "No Console account? Request Free Beta (reviewed closed beta, no card): 12 one-time starter hours. Then a monthly plan or Pay-As-You-Go, top-ups from $10.",
  );
});

test("the compare start path names reviewed access, the starter hours, and the minimum top-up for both flag states", () => {
  assert.equal(
    compareStartPath(false),
    "Reviewed closed beta, no card: 12 one-time starter hours. Then Pay-As-You-Go, top-ups from $10.",
  );
  assert.equal(
    compareStartPath(true),
    "Reviewed closed beta, no card: 12 one-time starter hours. Then a monthly plan or Pay-As-You-Go, top-ups from $10.",
  );
});

test("with monthly plans off, pricing copy shows only Free Beta and Pay-As-You-Go", () => {
  assert.deepEqual(
    planCards(false).map((card) => card.id),
    ["free-beta"],
  );
  for (const line of allCopy(false)) {
    assert.doesNotMatch(line, MONTHLY_PLAN_COPY, line);
  }
  assert.deepEqual(homeConsoleCard(false), {
    summary: "Mifune runs your dedicated VM. Start with 12 one-time free hours, no card.",
    price: "Then Pay-As-You-Go from $10, nodes from $0.0301/hr.",
  });
  assert.deepEqual(pricingHeroStats(false), [
    { value: "$0", label: "Free Beta, 12 one-time hours, no card" },
    { value: "$35.19/mo", label: "4 GB node, 730 hours" },
    { value: "$10", label: "Prepaid credit, never expires" },
  ]);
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
  assert.deepEqual(homeConsoleCard(true), {
    summary: "Mifune runs your dedicated VM. Start with 12 one-time free hours, no card.",
    price: "Then plans from $20/mo or Pay-As-You-Go from $10, nodes from $0.0301/hr.",
  });
  assert.deepEqual(pricingHeroStats(true).at(-1), {
    value: "$20/mo",
    label: "Plus plan credit",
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
  assert.equal(billingMeter(true)[2].value, "7 free days (Pay-As-You-Go: 3)");
  assert.equal(
    billingSourcePhrase(true),
    "your plan credit or Pay-As-You-Go balance",
  );
});
