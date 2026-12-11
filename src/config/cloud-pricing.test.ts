import { test } from "node:test";
import assert from "node:assert/strict";
import { RATES_V1 } from "@mifunedev/pricing";
import {
  AUTO_PAUSED_BRAIN_HOURS_PER_MONTH,
  BRAIN_PRESET_SPEC,
  brainPlusHandsMonthlyUsd,
  brainPlusHandsPresets,
  cloudNodePlans,
  COLD_PAUSED_DISK_USD_PER_GB_MONTH,
  emptyFleet,
  entryPlan,
  EXTRA_DISK_USD_PER_GB_MONTH,
  fleetHourlyUsd,
  fleetTotalUsd,
  formatHourlyUsd,
  formatTopUpAmounts,
  formatUsdTotal,
  FREE_PAUSED_DAYS,
  FREE_TIER_STARTER_HOURS,
  fullHourUsd,
  HAND_PRESET_SPEC,
  HOURS_PER_MONTH,
  MAX_PLAN_MONTHLY_USD,
  MINIMUM_BILLED_SECONDS,
  PAUSED_DISK_USD_PER_GB_MONTH,
  PLAN_FREE_PAUSED_DAYS,
  planBySpec,
  PLUS_PLAN_MONTHLY_USD,
  PRO_PLAN_MONTHLY_USD,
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
      computeHourlyUsd: 0.0412,
      storageHourlyUsd: 0.007,
      hourlyUsd: 0.0482,
      formatted: "$0.0482",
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

test("Brain plus Hands presets anchor on 4 GB brain and hand hours and match monthly totals", () => {
  assert.equal(BRAIN_PRESET_SPEC, "n4");
  assert.equal(HAND_PRESET_SPEC, "n4");
  assert.equal(planBySpec(BRAIN_PRESET_SPEC).hourlyUsd, 0.0482);
  assert.equal(planBySpec(HAND_PRESET_SPEC).hourlyUsd, 0.0482);
  assert.equal(HOURS_PER_MONTH, 730);
  assert.equal(AUTO_PAUSED_BRAIN_HOURS_PER_MONTH, 120);

  const expectedPresets = [
    {
      id: "auto-paused-brain",
      brainCount: 1,
      brainHoursPerMonth: 120,
      handHoursPerMonth: 0,
      formattedMonthly: "$5.78",
    },
    {
      id: "brain-only",
      brainCount: 1,
      brainHoursPerMonth: 730,
      handHoursPerMonth: 0,
      formattedMonthly: "$35.19",
    },
    {
      id: "brain-plus-light-hands",
      brainCount: 1,
      brainHoursPerMonth: 730,
      handHoursPerMonth: 50,
      formattedMonthly: "$37.60",
    },
    {
      id: "brain-plus-steady-hands",
      brainCount: 1,
      brainHoursPerMonth: 730,
      handHoursPerMonth: 150,
      formattedMonthly: "$42.42",
    },
    {
      id: "brain-plus-heavy-hands",
      brainCount: 1,
      brainHoursPerMonth: 730,
      handHoursPerMonth: 300,
      formattedMonthly: "$49.65",
    },
    {
      id: "two-brains-plus-hands",
      brainCount: 2,
      brainHoursPerMonth: 730,
      handHoursPerMonth: 600,
      formattedMonthly: "$99.29",
    },
  ] as const;

  assert.equal(brainPlusHandsPresets.length, expectedPresets.length);

  for (const expected of expectedPresets) {
    const preset = brainPlusHandsPresets.find(
      (candidate) => candidate.id === expected.id,
    );
    assert.ok(preset, `missing preset ${expected.id}`);
    assert.equal(preset.brainCount ?? 1, expected.brainCount);
    assert.equal(preset.brainSpec, "n4");
    assert.equal(preset.handSpec, "n4");
    assert.equal(preset.brainHoursPerMonth, expected.brainHoursPerMonth);
    assert.equal(preset.handHoursPerMonth, expected.handHoursPerMonth);
    assert.equal(
      formatUsdTotal(brainPlusHandsMonthlyUsd(preset)),
      expected.formattedMonthly,
    );
  }
});

test("fleet totals use the updated all-in running rates", () => {
  const alwaysOnBrain = { ...emptyFleet(), n4: 1 };
  assert.equal(fleetHourlyUsd(alwaysOnBrain), 0.0482);
  assert.equal(
    formatUsdTotal(fleetTotalUsd(alwaysOnBrain, HOURS_PER_MONTH)),
    "$35.19",
  );
});

test("every rate equals RATES_V1 of @mifunedev/pricing", () => {
  assert.deepEqual(
    cloudNodePlans.map((plan) => plan.spec),
    Object.keys(RATES_V1.specs),
  );
  for (const plan of cloudNodePlans) {
    const rate = RATES_V1.specs[plan.spec];
    assert.equal(plan.label, rate.label, plan.spec);
    assert.equal(plan.vcpu, rate.vcpu, plan.spec);
    assert.equal(plan.ramGb, rate.ramGb, plan.spec);
    assert.equal(plan.diskGb, rate.diskGb, plan.spec);
    assert.equal(plan.computeHourlyUsd, rate.computeUsdPerHour, plan.spec);
    assert.equal(plan.storageHourlyUsd, rate.storageUsdPerHour, plan.spec);
    assert.equal(plan.monthlyRunningCapUsd ?? null, rate.monthlyRunningCapUsd, plan.spec);
  }
  assert.equal(PAUSED_DISK_USD_PER_GB_MONTH, RATES_V1.disk.pausedUsdPerGbMonth);
  assert.equal(COLD_PAUSED_DISK_USD_PER_GB_MONTH, RATES_V1.disk.coldUsdPerGbMonth);
  assert.equal(EXTRA_DISK_USD_PER_GB_MONTH, RATES_V1.disk.extraUsdPerGbMonth);
  assert.equal(FREE_PAUSED_DAYS, RATES_V1.disk.freePausedDays);
  assert.deepEqual(TOP_UP_AMOUNTS_USD, RATES_V1.topUpAmountsUsd);
  assert.equal(MINIMUM_BILLED_SECONDS, RATES_V1.minimumBilledSeconds);
  assert.equal(HOURS_PER_MONTH, RATES_V1.hoursPerBillingMonth);
});
