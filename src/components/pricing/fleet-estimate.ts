import {
  RATES_V1,
  type EstimateConfig,
  type EstimateNode,
  type RatesV1,
} from "@mifunedev/pricing";
import { CAP_PUBLISHED } from "../../config/billing-cap.ts";
import { withoutRunningCaps } from "../../config/billing-scenarios.ts";
import {
  AUTO_PAUSED_BRAIN_HOURS_PER_MONTH,
  BRAIN_PRESET_SPEC,
  cloudNodePlans,
  DEFAULT_NODE_SPEC,
  HAND_PRESET_SPEC,
  HOURS_PER_MONTH,
  type NodeSpec,
} from "../../config/cloud-pricing.ts";

export type FleetPresetId = "brain-plus-hands" | "brain-only" | "custom";

export const fleetPresets: readonly { id: FleetPresetId; label: string }[] = [
  { id: "brain-plus-hands", label: "Brain + hands" },
  { id: "brain-only", label: "Brain only" },
  { id: "custom", label: "Custom" },
];

export const brainSchedules: readonly { hours: number; label: string }[] = [
  { hours: HOURS_PER_MONTH, label: "Always on" },
  { hours: AUTO_PAUSED_BRAIN_HOURS_PER_MONTH, label: "Auto-paused" },
];

export const MAX_NODES_PER_SPEC = 24;
export const MAX_HOURS_PER_NODE = HOURS_PER_MONTH;

export type CustomRow = { count: number; hours: number };

export type FleetInputs = {
  brainCount: number;
  brainHours: number;
  handHours: number;
  custom: Record<NodeSpec, CustomRow>;
};

export const defaultFleetInputs: FleetInputs = {
  brainCount: 1,
  brainHours: HOURS_PER_MONTH,
  handHours: 150,
  custom: Object.fromEntries(
    cloudNodePlans.map((plan) => [
      plan.spec,
      { count: plan.spec === DEFAULT_NODE_SPEC ? 1 : 0, hours: HOURS_PER_MONTH },
    ]),
  ) as Record<NodeSpec, CustomRow>,
};

function clamp(value: number, max: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(max, Math.max(0, Math.trunc(value)));
}

export function clampCount(value: number): number {
  return clamp(value, MAX_NODES_PER_SPEC);
}

export function clampHours(value: number): number {
  return clamp(value, MAX_HOURS_PER_NODE);
}

function hourlyNode(spec: NodeSpec, count: number, hours: number): EstimateNode {
  return {
    spec,
    count: clampCount(count),
    hoursPerMonth: clampHours(hours),
    mode: "hourly",
    extraDiskGb: 0,
    pausedHours: 0,
  };
}

function nodesFor(preset: FleetPresetId, inputs: FleetInputs): EstimateNode[] {
  const brain = hourlyNode(BRAIN_PRESET_SPEC, inputs.brainCount, inputs.brainHours);
  switch (preset) {
    case "brain-only":
      return [brain];
    case "brain-plus-hands":
      return [brain, hourlyNode(HAND_PRESET_SPEC, 1, inputs.handHours)];
    case "custom":
      return cloudNodePlans.map((plan) =>
        hourlyNode(plan.spec, inputs.custom[plan.spec].count, inputs.custom[plan.spec].hours),
      );
  }
}

export function fleetEstimateConfig(
  preset: FleetPresetId,
  inputs: FleetInputs,
): EstimateConfig {
  return {
    nodes: nodesFor(preset, inputs).filter(
      (node) => node.count > 0 && node.hoursPerMonth > 0,
    ),
  };
}

export function calculatorRates(capPublished: boolean = CAP_PUBLISHED): RatesV1 {
  return capPublished ? RATES_V1 : withoutRunningCaps(RATES_V1);
}
