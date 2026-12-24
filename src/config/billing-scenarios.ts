import {
  estimate,
  LATEST_RATES,
  type EstimateConfig,
  type RatesV2,
} from "@mifunedev/pricing";
import { type NodeSpec, withoutRunningCaps } from "./cloud-pricing.ts";

export type BillingScenarioDefinition = {
  id: string;
  label: string;
  spec: NodeSpec;
  hours: number;
  disposable: boolean;
};

export type BillingScenario = BillingScenarioDefinition & {
  expectedUsd: number;
  uncappedUsd: number;
};

export type BillingExamples = {
  version: number;
  scenarios: BillingScenario[];
};

export const billingScenarios: readonly BillingScenarioDefinition[] = [
  {
    id: "hand-4gb-50h",
    label: "4 GB hand, 50 h, deleted after use",
    spec: "n4",
    hours: 50,
    disposable: false,
  },
  {
    id: "brain-4gb-730h",
    label: "4 GB brain, 730 h month",
    spec: "n4",
    hours: 730,
    disposable: false,
  },
  {
    id: "brain-4gb-730h-plus-hands-150h",
    label: "4 GB brain + 150 h of hands",
    spec: "n4",
    hours: 880,
    disposable: false,
  },
  {
    id: "node-8gb-730h",
    label: "8 GB node, 730 h month",
    spec: "n8",
    hours: 730,
    disposable: false,
  },
  {
    id: "node-8gb-744h",
    label: "8 GB node, 31-day month",
    spec: "n8",
    hours: 744,
    disposable: false,
  },
];

export const UNCAPPED_RATES: RatesV2 = withoutRunningCaps(LATEST_RATES);

export function scenarioConfig(
  scenario: BillingScenarioDefinition,
): EstimateConfig {
  return {
    nodes: [
      {
        spec: scenario.spec,
        count: 1,
        hoursPerMonth: scenario.hours,
        mode: "hourly",
        extraDiskGb: 0,
        pausedHours: 0,
      },
    ],
  };
}

export const billingExamples: BillingExamples = {
  version: LATEST_RATES.version,
  scenarios: billingScenarios.map((scenario) => ({
    ...scenario,
    expectedUsd: estimate(scenarioConfig(scenario), LATEST_RATES).totalUsd,
    uncappedUsd: estimate(scenarioConfig(scenario), UNCAPPED_RATES).totalUsd,
  })),
};
