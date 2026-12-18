import { test } from "node:test";
import assert from "node:assert/strict";
import { estimate, RATES_V1 } from "@mifunedev/pricing";
import {
  brainSchedules,
  clampCount,
  clampHours,
  defaultFleetInputs,
  fleetBillingSummary,
  fleetEstimateConfig,
  fleetPresets,
  proratedAlwaysOnCharge,
  type FleetInputs,
} from "./fleet-estimate.ts";
import { pricingRates } from "../../config/cloud-pricing.ts";

const hourly = { mode: "hourly", extraDiskGb: 0, pausedHours: 0 } as const;

test("the calculator offers the three presets in order", () => {
  assert.deepEqual(
    fleetPresets.map((preset) => preset.label),
    ["Brain + hands", "Brain only", "Custom"],
  );
});

test("brain only maps the brain count and hours to one n4 node paused for the rest of the month", () => {
  const inputs: FleetInputs = { ...defaultFleetInputs, brainCount: 2, brainHours: 120 };
  assert.deepEqual(fleetEstimateConfig("brain-only", inputs), {
    nodes: [{ spec: "n4", count: 2, hoursPerMonth: 120, ...hourly, pausedHours: 610 }],
  });
});

test("the auto-paused brain schedule pauses 610 hours and totals $8.36", () => {
  const schedule = brainSchedules.find((entry) => entry.label === "Auto-paused");
  assert.equal(schedule?.hours, 120);
  const inputs: FleetInputs = { ...defaultFleetInputs, brainHours: schedule?.hours ?? 0 };
  const config = fleetEstimateConfig("brain-only", inputs);
  assert.equal(config.nodes[0].pausedHours, 610);
  assert.equal(estimate(config, pricingRates()).totalUsd, 8.36);
});

test("a brain at 0 running hours stays in the estimate and pays paused disk, while a hand at 0 hours drops out", () => {
  const inputs: FleetInputs = { ...defaultFleetInputs, brainHours: 0, handHours: 0 };
  const config = fleetEstimateConfig("brain-plus-hands", inputs);
  const pausedBrain = { spec: "n4", count: 1, hoursPerMonth: 0, ...hourly, pausedHours: 730 };
  assert.deepEqual(config, { nodes: [pausedBrain] });
  const expected = estimate({ nodes: [pausedBrain] }, pricingRates()).totalUsd;
  assert.ok(expected > 0);
  assert.equal(estimate(config, pricingRates()).totalUsd, expected);
});

test("brain plus hands adds one n4 hand node with the hand hours", () => {
  assert.deepEqual(fleetEstimateConfig("brain-plus-hands", defaultFleetInputs), {
    nodes: [
      { spec: "n4", count: 1, hoursPerMonth: 730, ...hourly },
      { spec: "n4", count: 1, hoursPerMonth: 150, ...hourly },
    ],
  });
  const noHands = fleetEstimateConfig("brain-plus-hands", { ...defaultFleetInputs, handHours: 0 });
  assert.equal(noHands.nodes.length, 1);
});

test("custom maps one node per spec row and drops empty rows", () => {
  const inputs: FleetInputs = {
    ...defaultFleetInputs,
    custom: {
      ...defaultFleetInputs.custom,
      n4: { count: 0, hours: 730 },
      n8: { count: 3, hours: 744 },
      n16: { count: 1, hours: 0 },
      n2: { count: 2, hours: 50 },
    },
  };
  assert.deepEqual(fleetEstimateConfig("custom", inputs), {
    nodes: [
      { spec: "n2", count: 2, hoursPerMonth: 50, ...hourly },
      { spec: "n8", count: 3, hoursPerMonth: 730, ...hourly },
    ],
  });
});

test("the default custom fleet is one n4 node always on", () => {
  assert.deepEqual(fleetEstimateConfig("custom", defaultFleetInputs), {
    nodes: [{ spec: "n4", count: 1, hoursPerMonth: 730, ...hourly }],
  });
});

test("counts and hours are clamped to whole numbers in range", () => {
  assert.equal(clampCount(-1), 0);
  assert.equal(clampCount(2.7), 2);
  assert.equal(clampCount(99), 24);
  assert.equal(clampCount(Number.NaN), 0);
  assert.equal(clampHours(1000), 730);
  assert.equal(clampHours(-5), 0);
});

test("the default brain plus hands estimate matches the published $42.42 scenario", () => {
  const config = fleetEstimateConfig("brain-plus-hands", defaultFleetInputs);
  assert.equal(estimate(config, pricingRates()).totalUsd, 42.42);
});

test("with the cap unpublished the rates carry no running cap", () => {
  assert.equal(pricingRates(true), RATES_V1);
  const uncapped = pricingRates(false);
  assert.equal(uncapped.specs.n8.monthlyRunningCapUsd, null);
  const n8 = {
    nodes: [{ spec: "n8", count: 1, hoursPerMonth: 730, ...hourly }],
  };
  assert.equal(estimate(n8, pricingRates(true)).totalUsd, 55.04);
});

test("fleetBillingSummary prices Always On brain reservations at $29/mo and computes savings vs hourly", () => {
  const summary = fleetBillingSummary(
    "brain-plus-hands",
    { ...defaultFleetInputs, brainBilling: "always-on" },
    pricingRates(),
  );
  assert.equal(summary.hasAlwaysOn, true);
  assert.equal(summary.alwaysOnTotalUsd, 29);
  assert.equal(summary.hourlyTotalUsd, 7.23);
  assert.equal(summary.totalUsd, 36.23);
  assert.equal(summary.allHourlyTotalUsd, 42.42);
  assert.equal(summary.savingsVsHourlyUsd, 6.19);
});

test("fleetBillingSummary surfaces potential Always On savings when hourly usage exceeds break-even", () => {
  const summary = fleetBillingSummary(
    "brain-only",
    { ...defaultFleetInputs, brainBilling: "hourly", brainHours: 730 },
    pricingRates(),
  );
  assert.equal(summary.hasAlwaysOn, false);
  assert.equal(summary.totalUsd, 35.19);
  assert.equal(summary.potentialAlwaysOnSavingsUsd, 6.19);
});

test("fleetBillingSummary supports custom Always On rows for n4 and n8", () => {
  const summary = fleetBillingSummary(
    "custom",
    {
      ...defaultFleetInputs,
      custom: {
        ...defaultFleetInputs.custom,
        n4: { count: 1, hours: 730, alwaysOn: true },
        n8: { count: 2, hours: 730, alwaysOn: true },
      },
    },
    pricingRates(),
  );
  assert.equal(summary.hasAlwaysOn, true);
  assert.equal(summary.alwaysOnTotalUsd, 119);
  assert.equal(summary.hourlyTotalUsd, 0);
  assert.equal(summary.totalUsd, 119);
  assert.equal(summary.savingsVsHourlyUsd, 26.27);
});

test("proratedAlwaysOnCharge matches half-up UTC day proration", () => {
  const midMonthN4 = proratedAlwaysOnCharge(29, 16, 30);
  assert.equal(midMonthN4.elapsedDays, 15);
  assert.equal(midMonthN4.remainingDays, 15);
  assert.equal(midMonthN4.chargeUsd, 14.5);
  assert.equal(midMonthN4.nextRenewalUsd, 29);

  const dayOneN8 = proratedAlwaysOnCharge(45, 1, 30);
  assert.equal(dayOneN8.elapsedDays, 0);
  assert.equal(dayOneN8.remainingDays, 30);
  assert.equal(dayOneN8.chargeUsd, 45);
});
