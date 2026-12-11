import {
  estimate,
  RATES_V1,
  type EstimateConfig,
  type RatesV1,
} from "@mifunedev/pricing";
import type { NodeSpec } from "./cloud-pricing.ts";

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
    label: "50-hour 4 GB hand (standard node), deleted after use",
    spec: "n4",
    hours: 50,
    disposable: false,
  },
  {
    id: "brain-4gb-730h",
    label: "4 GB brain, always on (730 h)",
    spec: "n4",
    hours: 730,
    disposable: false,
  },
  {
    id: "brain-4gb-730h-plus-hands-150h",
    label: "4 GB brain plus 150 hours of 4 GB hands",
    spec: "n4",
    hours: 880,
    disposable: false,
  },
  {
    id: "node-8gb-730h",
    label: "8 GB node, continuous, 730-hour month",
    spec: "n8",
    hours: 730,
    disposable: false,
  },
  {
    id: "node-8gb-744h",
    label: "8 GB node, continuous, 744-hour month",
    spec: "n8",
    hours: 744,
    disposable: false,
  },
];

export function withoutRunningCaps(rates: RatesV1): RatesV1 {
  return {
    ...rates,
    specs: Object.fromEntries(
      Object.entries(rates.specs).map(([spec, rate]) => [
        spec,
        { ...rate, monthlyRunningCapUsd: null },
      ]),
    ),
  };
}

export const UNCAPPED_RATES: RatesV1 = withoutRunningCaps(RATES_V1);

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
  version: 1,
  scenarios: billingScenarios.map((scenario) => ({
    ...scenario,
    expectedUsd: estimate(scenarioConfig(scenario), RATES_V1).totalUsd,
    uncappedUsd: estimate(scenarioConfig(scenario), UNCAPPED_RATES).totalUsd,
  })),
};
