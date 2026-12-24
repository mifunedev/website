import { test } from "node:test";
import assert from "node:assert/strict";
import { estimate, LATEST_RATES } from "@mifunedev/pricing";
import {
  ALWAYS_ON_MONTHLY_USD,
  ALWAYS_ON_PILOT_REGION,
  ALWAYS_ON_PILOT_REGION_LABEL,
  ALWAYS_ON_PRICE_VERSION,
  ALWAYS_ON_SWITCH_FEE_USD,
  alwaysOnBreakEvenHours,
  alwaysOnMonthlyUsd,
  alwaysOnPlans,
  AUTO_PAUSE_DEFAULT_IDLE_MINUTES,
  AUTO_PAUSED_BRAIN_PAUSED_HOURS_PER_MONTH,
  cloudNodePlans,
  PAID_IDLE_MINUTES_MAX,
  PAID_IDLE_MINUTES_MIN,
  PAUSED_NODE_CAP_PER_ORG,
  COLD_PAUSED_DISK_USD_PER_GB_MONTH,
  emptyFleet,
  entryPlan,
  EXTRA_DISK_USD_PER_GB_MONTH,
  fleetTotalUsd,
  HOURS_PER_31_DAY_MONTH,
  isCappedMonth,
  nodeMonthUsd,
  formatHourlyUsd,
  formatTopUpAmounts,
  formatUsdTotal,
  FREE_PAUSED_DAYS,
  FREE_TIER_STARTER_HOURS,
  fullHourUsd,
  HOURS_PER_MONTH,
  MAX_PLAN_MONTHLY_USD,
  MINIMUM_BILLED_SECONDS,
  PAUSED_DISK_USD_PER_GB_MONTH,
  PLAN_FREE_PAUSED_DAYS,
  planBySpec,
  PLUS_PLAN_MONTHLY_USD,
  PRO_PLAN_MONTHLY_USD,
  REVIEW_BYPASS_MIN_USD,
  TOP_UP_AMOUNTS_USD,
  type NodeSpec,
} from "./cloud-pricing.ts";

test("all six node rungs store catalog compute and running storage and derive the all-in rate", () => {
  const expected: Array<{
    spec: NodeSpec;
    computeHourlyUsd: number;
    storageHourlyUsd: number;
    hourlyUsd: number;
    formatted: string;
    diskGb: number;
  }> = [
    {
      spec: "n2",
      computeHourlyUsd: 0.0241,
      storageHourlyUsd: 0.006,
      hourlyUsd: 0.0301,
      formatted: "$0.0301",
      diskGb: 20,
    },
    {
      spec: "n4",
      computeHourlyUsd: 0.038,
      storageHourlyUsd: 0.007,
      hourlyUsd: 0.045,
      formatted: "$0.0450",
      diskGb: 25,
    },
    {
      spec: "n8",
      computeHourlyUsd: 0.0684,
      storageHourlyUsd: 0.007,
      hourlyUsd: 0.0754,
      formatted: "$0.0754",
      diskGb: 25,
    },
    {
      spec: "n16",
      computeHourlyUsd: 0.1888,
      storageHourlyUsd: 0.007,
      hourlyUsd: 0.1958,
      formatted: "$0.1958",
      diskGb: 25,
    },
    {
      spec: "n32",
      computeHourlyUsd: 0.3706,
      storageHourlyUsd: 0.007,
      hourlyUsd: 0.3776,
      formatted: "$0.3776",
      diskGb: 25,
    },
    {
      spec: "n64",
      computeHourlyUsd: 0.4613,
      storageHourlyUsd: 0.007,
      hourlyUsd: 0.4683,
      formatted: "$0.4683",
      diskGb: 25,
    },
  ];

  assert.equal(cloudNodePlans.length, expected.length);

  for (const row of expected) {
    const plan = planBySpec(row.spec);
    assert.equal(plan.hourlyUsd, row.hourlyUsd);
    assert.equal(fullHourUsd(plan), row.hourlyUsd);
    assert.equal(formatHourlyUsd(fullHourUsd(plan)), row.formatted);
    assert.equal(plan.diskGb, row.diskGb);
    assert.equal(plan.computeHourlyUsd, row.computeHourlyUsd);
    assert.equal(plan.storageHourlyUsd, row.storageHourlyUsd);
  }

  assert.equal(entryPlan.spec, "n2");
  assert.equal(fullHourUsd(entryPlan), 0.0301);
});

test("disk pricing constants keep hot paused and extra disk at $0.14 and export cold paused at $0.05", () => {
  assert.equal(EXTRA_DISK_USD_PER_GB_MONTH, 0.14);
  assert.equal(PAUSED_DISK_USD_PER_GB_MONTH, 0.14);
  assert.equal(COLD_PAUSED_DISK_USD_PER_GB_MONTH, 0.05);
});

test("auto-pause constants match the Console config", () => {
  assert.equal(AUTO_PAUSE_DEFAULT_IDLE_MINUTES, 30);
  assert.equal(PAID_IDLE_MINUTES_MIN, 5);
  assert.equal(PAID_IDLE_MINUTES_MAX, 1440);
  assert.equal(PAUSED_NODE_CAP_PER_ORG, 3);
  assert.equal(AUTO_PAUSED_BRAIN_PAUSED_HOURS_PER_MONTH, 610);
});

test("all seven PAYG top-up packs and plan constants match the pricing contract", () => {
  assert.deepEqual(TOP_UP_AMOUNTS_USD, [10, 25, 50, 75, 100, 250, 500]);
  assert.equal(TOP_UP_AMOUNTS_USD.length, 7);
  assert.equal(
    formatTopUpAmounts(TOP_UP_AMOUNTS_USD),
    "$10, $25, $50, $75, $100, $250, or $500",
  );
  assert.equal(PLUS_PLAN_MONTHLY_USD, 20);
  assert.equal(PRO_PLAN_MONTHLY_USD, 50);
  assert.equal(MAX_PLAN_MONTHLY_USD, 100);
  assert.equal(PLAN_FREE_PAUSED_DAYS, 7);
  assert.equal(FREE_PAUSED_DAYS, 3);
  assert.equal(FREE_TIER_STARTER_HOURS, 12);
});

test("fleet totals use the updated all-in running rates", () => {
  const alwaysOnBrain = { ...emptyFleet(), n4: 1 };
  assert.equal(
    formatUsdTotal(fleetTotalUsd(alwaysOnBrain, HOURS_PER_MONTH)),
    "$32.85",
  );
});

test("every rate equals LATEST_RATES of @mifunedev/pricing", () => {
  assert.deepEqual(
    cloudNodePlans.map((plan) => plan.spec),
    Object.keys(LATEST_RATES.specs),
  );
  for (const plan of cloudNodePlans) {
    const rate = LATEST_RATES.specs[plan.spec];
    assert.equal(plan.label, rate.label, plan.spec);
    assert.equal(plan.vcpu, rate.vcpu, plan.spec);
    assert.equal(plan.ramGb, rate.ramGb, plan.spec);
    assert.equal(plan.diskGb, rate.diskGb, plan.spec);
    assert.equal(plan.computeHourlyUsd, rate.computeUsdPerHour, plan.spec);
    assert.equal(plan.storageHourlyUsd, rate.storageUsdPerHour, plan.spec);
    assert.equal(plan.monthlyRunningCapUsd ?? null, rate.monthlyRunningCapUsd, plan.spec);
  }
  assert.equal(PAUSED_DISK_USD_PER_GB_MONTH, LATEST_RATES.disk.pausedUsdPerGbMonth);
  assert.equal(COLD_PAUSED_DISK_USD_PER_GB_MONTH, LATEST_RATES.disk.coldUsdPerGbMonth);
  assert.equal(EXTRA_DISK_USD_PER_GB_MONTH, LATEST_RATES.disk.extraUsdPerGbMonth);
  assert.equal(FREE_PAUSED_DAYS, LATEST_RATES.disk.freePausedDays);
  assert.deepEqual(TOP_UP_AMOUNTS_USD, LATEST_RATES.topUpAmountsUsd);
  assert.equal(MINIMUM_BILLED_SECONDS, LATEST_RATES.minimumBilledSeconds);
  assert.equal(HOURS_PER_MONTH, LATEST_RATES.hoursPerBillingMonth);
});

test("every spec's month at 730 h and 744 h equals estimate() of the package", () => {
  for (const plan of cloudNodePlans) {
    for (const hours of [HOURS_PER_MONTH, HOURS_PER_31_DAY_MONTH]) {
      const node = {
        spec: plan.spec,
        count: 1,
        hoursPerMonth: hours,
        mode: "hourly" as const,
        extraDiskGb: 0,
        pausedHours: 0,
      };
      const expected = estimate({ nodes: [node] }, LATEST_RATES);
      const label = `${plan.spec} ${hours} h`;
      assert.equal(nodeMonthUsd(plan, hours, true), expected.totalUsd, label);
      assert.equal(fleetTotalUsd({ ...emptyFleet(), [plan.spec]: 1 }, hours), expected.totalUsd, label);
      assert.equal(isCappedMonth(plan, hours), expected.capAppliedUsd > 0, label);
    }
  }
  assert.equal(nodeMonthUsd(planBySpec("n32"), HOURS_PER_31_DAY_MONTH), 280.94);
  assert.equal(nodeMonthUsd(planBySpec("n8"), HOURS_PER_31_DAY_MONTH, false), 56.1);
});

test("Always On reservation pricing exports n4 and n8 monthly rates, pilot metadata, and break-even hours", () => {
  assert.equal(ALWAYS_ON_PRICE_VERSION, "2026-12-e9-v2");
  assert.equal(ALWAYS_ON_PILOT_REGION, "US-EAST-VA-1");
  assert.equal(ALWAYS_ON_PILOT_REGION_LABEL, "US East (US-EAST-VA-1)");
  assert.equal(ALWAYS_ON_SWITCH_FEE_USD, 0);
  assert.deepEqual(ALWAYS_ON_MONTHLY_USD, { n4: 25, n8: 39 });
  assert.deepEqual(
    alwaysOnPlans.map((plan) => plan.spec),
    ["n4", "n8"],
  );
  assert.equal(alwaysOnMonthlyUsd(planBySpec("n4"), true), 25);
  assert.equal(alwaysOnMonthlyUsd(planBySpec("n8"), true), 39);
  for (const spec of ["n2", "n16", "n32", "n64"] as const) {
    assert.equal(alwaysOnMonthlyUsd(planBySpec(spec), true), null, spec);
    assert.equal(alwaysOnBreakEvenHours(planBySpec(spec), true), null, spec);
  }
  assert.equal(alwaysOnBreakEvenHours(planBySpec("n4"), true), 556);
  assert.equal(alwaysOnBreakEvenHours(planBySpec("n8"), true), 517);
});

test("with Always On off, no spec has an Always On price or break-even", () => {
  for (const plan of cloudNodePlans) {
    assert.equal(alwaysOnMonthlyUsd(plan), null, plan.spec);
    assert.equal(alwaysOnBreakEvenHours(plan), null, plan.spec);
  }
});

test("the minimum purchase that skips the access review is the $25 pack", () => {
  assert.equal(REVIEW_BYPASS_MIN_USD, 25);
  assert.ok(TOP_UP_AMOUNTS_USD.includes(REVIEW_BYPASS_MIN_USD));
});
