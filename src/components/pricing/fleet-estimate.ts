import {
  estimate,
  type EstimateConfig,
  type EstimateNode,
  type Rates,
} from "@mifunedev/pricing";
import { alwaysOnEnabled } from "../../config/features.ts";
import {
  alwaysOnBreakEvenHours,
  alwaysOnMonthlyUsd,
  AUTO_PAUSED_BRAIN_HOURS_PER_MONTH,
  BRAIN_PRESET_SPEC,
  cloudNodePlans,
  DEFAULT_NODE_SPEC,
  HAND_PRESET_SPEC,
  HOURS_PER_MONTH,
  planBySpec,
  type NodeSpec,
} from "../../config/cloud-pricing.ts";

export type FleetPresetId = "brain-plus-hands" | "brain-only" | "custom";
export type BrainBillingMode = "hourly" | "always-on";

export const fleetPresets: readonly { id: FleetPresetId; label: string }[] = [
  { id: "brain-plus-hands", label: "Brain + hands" },
  { id: "brain-only", label: "Brain only" },
  { id: "custom", label: "Custom" },
];

export const brainSchedules: readonly { hours: number; label: string }[] = [
  { hours: HOURS_PER_MONTH, label: "Full month" },
  { hours: AUTO_PAUSED_BRAIN_HOURS_PER_MONTH, label: "Auto-paused" },
];

export const MAX_NODES_PER_SPEC = 24;
export const MAX_HOURS_PER_NODE = HOURS_PER_MONTH;

export type CustomRow = {
  count: number;
  hours: number;
  alwaysOn?: boolean;
};

export type FleetInputs = {
  brainCount: number;
  brainHours: number;
  brainBilling?: BrainBillingMode;
  handHours: number;
  custom: Record<NodeSpec, CustomRow>;
};

export const defaultFleetInputs: FleetInputs = {
  brainCount: 1,
  brainHours: HOURS_PER_MONTH,
  brainBilling: "hourly",
  handHours: 150,
  custom: Object.fromEntries(
    cloudNodePlans.map((plan) => [
      plan.spec,
      {
        count: plan.spec === DEFAULT_NODE_SPEC ? 1 : 0,
        hours: HOURS_PER_MONTH,
        alwaysOn: false,
      },
    ]),
  ) as Record<NodeSpec, CustomRow>,
};

function clamp(value: number, max: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(max, Math.max(0, Math.trunc(value)));
}

function roundCents(usd: number): number {
  return Math.round(usd * 100) / 100;
}

export function clampCount(value: number): number {
  return clamp(value, MAX_NODES_PER_SPEC);
}

export function clampHours(value: number): number {
  return clamp(value, MAX_HOURS_PER_NODE);
}

function hourlyNode(
  spec: NodeSpec,
  count: number,
  hours: number,
  pausedHours = 0,
): EstimateNode {
  return {
    spec,
    count: clampCount(count),
    hoursPerMonth: clampHours(hours),
    mode: "hourly",
    extraDiskGb: 0,
    pausedHours,
  };
}

function brainNode(count: number, hours: number): EstimateNode {
  const runningHours = clampHours(hours);
  return hourlyNode(
    BRAIN_PRESET_SPEC,
    count,
    runningHours,
    HOURS_PER_MONTH - runningHours,
  );
}

function nodesFor(preset: FleetPresetId, inputs: FleetInputs): EstimateNode[] {
  const brain = brainNode(inputs.brainCount, inputs.brainHours);
  switch (preset) {
    case "brain-only":
      return [brain];
    case "brain-plus-hands":
      return [brain, hourlyNode(HAND_PRESET_SPEC, 1, inputs.handHours)];
    case "custom":
      return cloudNodePlans.map((plan) =>
        hourlyNode(
          plan.spec,
          inputs.custom[plan.spec].count,
          inputs.custom[plan.spec].hours,
        ),
      );
  }
}

export function fleetEstimateConfig(
  preset: FleetPresetId,
  inputs: FleetInputs,
): EstimateConfig {
  return {
    nodes: nodesFor(preset, inputs).filter(
      (node) => node.count > 0 && (node.hoursPerMonth > 0 || node.pausedHours > 0),
    ),
  };
}

export type AlwaysOnLineItem = {
  spec: NodeSpec;
  label: string;
  count: number;
  unitMonthlyUsd: number;
  totalUsd: number;
  hourlyEquivalentUsd: number;
  savingsUsd: number;
};

export type FleetBillingSummary = {
  hasAlwaysOn: boolean;
  alwaysOnItems: AlwaysOnLineItem[];
  alwaysOnTotalUsd: number;
  hourlyConfig: EstimateConfig;
  hourlyTotalUsd: number;
  totalUsd: number;
  allHourlyTotalUsd: number;
  savingsVsHourlyUsd: number;
  potentialAlwaysOnSavingsUsd: number;
};

export function fleetBillingSummary(
  preset: FleetPresetId,
  inputs: FleetInputs,
  rates: Rates,
  alwaysOnOffered: boolean = alwaysOnEnabled(),
): FleetBillingSummary {
  const alwaysOnItems: AlwaysOnLineItem[] = [];
  const hourlyNodes: EstimateNode[] = [];
  let potentialAlwaysOnSavingsUsd = 0;

  const brainPlan = planBySpec(BRAIN_PRESET_SPEC);
  const brainAlwaysOnUnit = alwaysOnMonthlyUsd(brainPlan, alwaysOnOffered);
  const brainBreakEven = alwaysOnBreakEvenHours(brainPlan, alwaysOnOffered);
  const brainCount = clampCount(inputs.brainCount);
  const brainHours = clampHours(inputs.brainHours);
  const useBrainAlwaysOn =
    preset !== "custom" &&
    inputs.brainBilling === "always-on" &&
    brainAlwaysOnUnit !== null &&
    brainCount > 0;

  if (preset !== "custom") {
    if (useBrainAlwaysOn && brainAlwaysOnUnit !== null) {
      const hourlyEq = estimate(
        { nodes: [hourlyNode(BRAIN_PRESET_SPEC, brainCount, HOURS_PER_MONTH)] },
        rates,
      ).totalUsd;
      const totalUsd = roundCents(brainCount * brainAlwaysOnUnit);
      alwaysOnItems.push({
        spec: BRAIN_PRESET_SPEC,
        label: brainPlan.label,
        count: brainCount,
        unitMonthlyUsd: brainAlwaysOnUnit,
        totalUsd,
        hourlyEquivalentUsd: hourlyEq,
        savingsUsd: roundCents(hourlyEq - totalUsd),
      });
    } else if (brainCount > 0) {
      const node = brainNode(brainCount, brainHours);
      hourlyNodes.push(node);
      if (
        brainAlwaysOnUnit !== null &&
        brainBreakEven !== null &&
        brainHours >= brainBreakEven
      ) {
        const hourlyCost = estimate({ nodes: [node] }, rates).totalUsd;
        const alwaysOnCost = roundCents(brainCount * brainAlwaysOnUnit);
        if (hourlyCost > alwaysOnCost) {
          potentialAlwaysOnSavingsUsd = roundCents(
            potentialAlwaysOnSavingsUsd + (hourlyCost - alwaysOnCost),
          );
        }
      }
    }

    if (preset === "brain-plus-hands") {
      const hand = hourlyNode(HAND_PRESET_SPEC, 1, inputs.handHours);
      if (hand.hoursPerMonth > 0) {
        hourlyNodes.push(hand);
      }
    }
  } else {
    for (const plan of cloudNodePlans) {
      const row = inputs.custom[plan.spec];
      const count = clampCount(row.count);
      const hours = clampHours(row.hours);
      if (count <= 0) continue;

      const unitAlwaysOn = alwaysOnMonthlyUsd(plan, alwaysOnOffered);
      const breakEven = alwaysOnBreakEvenHours(plan, alwaysOnOffered);

      if (row.alwaysOn && unitAlwaysOn !== null) {
        const hourlyEq = estimate(
          { nodes: [hourlyNode(plan.spec, count, HOURS_PER_MONTH)] },
          rates,
        ).totalUsd;
        const totalUsd = roundCents(count * unitAlwaysOn);
        alwaysOnItems.push({
          spec: plan.spec,
          label: plan.label,
          count,
          unitMonthlyUsd: unitAlwaysOn,
          totalUsd,
          hourlyEquivalentUsd: hourlyEq,
          savingsUsd: roundCents(hourlyEq - totalUsd),
        });
      } else if (hours > 0) {
        const node = hourlyNode(plan.spec, count, hours);
        hourlyNodes.push(node);
        if (unitAlwaysOn !== null && breakEven !== null && hours >= breakEven) {
          const hourlyCost = estimate({ nodes: [node] }, rates).totalUsd;
          const alwaysOnCost = roundCents(count * unitAlwaysOn);
          if (hourlyCost > alwaysOnCost) {
            potentialAlwaysOnSavingsUsd = roundCents(
              potentialAlwaysOnSavingsUsd + (hourlyCost - alwaysOnCost),
            );
          }
        }
      }
    }
  }

  const hourlyConfig: EstimateConfig = { nodes: hourlyNodes };
  const hourlyTotalUsd =
    hourlyNodes.length > 0 ? estimate(hourlyConfig, rates).totalUsd : 0;
  const alwaysOnTotalUsd = roundCents(
    alwaysOnItems.reduce((sum, item) => sum + item.totalUsd, 0),
  );
  const totalUsd = roundCents(alwaysOnTotalUsd + hourlyTotalUsd);

  const allHourlyFromAlwaysOn = alwaysOnItems.reduce(
    (sum, item) => sum + item.hourlyEquivalentUsd,
    0,
  );
  const allHourlyTotalUsd = roundCents(allHourlyFromAlwaysOn + hourlyTotalUsd);
  const savingsVsHourlyUsd = roundCents(allHourlyTotalUsd - totalUsd);

  return {
    hasAlwaysOn: alwaysOnItems.length > 0,
    alwaysOnItems,
    alwaysOnTotalUsd,
    hourlyConfig,
    hourlyTotalUsd,
    totalUsd,
    allHourlyTotalUsd,
    savingsVsHourlyUsd,
    potentialAlwaysOnSavingsUsd,
  };
}

export type ProrationBreakdown = {
  startDay: number;
  daysInMonth: number;
  elapsedDays: number;
  remainingDays: number;
  monthlyUsd: number;
  chargeUsd: number;
  nextRenewalUsd: number;
};

export function proratedAlwaysOnCharge(
  monthlyUsd: number,
  startDayOfMonth: number,
  daysInMonth = 30,
): ProrationBreakdown {
  const safeDays = Math.max(28, Math.min(31, Math.trunc(daysInMonth)));
  const startDay = Math.max(1, Math.min(safeDays, Math.trunc(startDayOfMonth)));
  const elapsedDays = startDay - 1;
  const remainingDays = safeDays - elapsedDays;
  const chargeUsd = roundCents((monthlyUsd * remainingDays) / safeDays);
  return {
    startDay,
    daysInMonth: safeDays,
    elapsedDays,
    remainingDays,
    monthlyUsd,
    chargeUsd,
    nextRenewalUsd: monthlyUsd,
  };
}
