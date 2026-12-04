import {
  planBySpec,
  TOP_UP_AMOUNTS_USD,
  type NodeSpec,
} from "../config/cloud-pricing.ts";
import {
  CAP_PUBLISHED,
  CAPPED_SCENARIO_ID,
  publishedScenarioUsd,
} from "../config/billing-cap.ts";

export type BillingScenario = {
  id: string;
  label: string;
  spec: NodeSpec;
  hours: number;
  expectedUsd: number;
  uncappedUsd?: number;
};

export type BillingExamples = { version: number; scenarios: BillingScenario[] };

export type WorkloadNode = { memoryGb: number; hours: number };

export type Workload = {
  nodes: WorkloadNode[];
  peakMemoryGb: number;
  assumption: string;
};

type ComponentSize = { vcpu: number; memoryGb: number; diskGb: number };

export type ProviderPricing =
  | {
      model: "component";
      vcpuHourUsd: number;
      memoryGbHourUsd: number;
      diskGbHourUsd: number;
      freeDiskGb: number;
      minimumPaymentUsd: number;
      sizes: Record<string, ComponentSize>;
      estimateReason: string;
    }
  | { model: "mifune-catalog" }
  | {
      model: "reserved-capacity";
      tiers: (ComponentSize & { monthlyUsd: number })[];
      multiNodeEstimateReason: string;
    }
  | {
      model: "seat-allowance";
      seatMonthlyUsd: number;
      includedDefaultHours: number;
      defaultHourUsd: number;
      sizes: Record<string, ComponentSize & { hourUsd: number }>;
      overageEstimateReason: string;
    }
  | {
      model: "hourly-capped";
      sizes: Record<
        string,
        ComponentSize & { hourUsd: number; monthlyCapUsd: number }
      >;
    };

export type ProviderTerms = {
  vcpu: string;
  memory: string;
  disk: string;
  cpuClass: string;
  isolation: string;
  seats: string;
  credits: string;
  minimumPayment: string;
  storage: string;
};

export type Provider = {
  id: string;
  name: string;
  sourceUrl: string;
  verifiedOn: string;
  pricing: ProviderPricing;
  terms: Partial<ProviderTerms>;
  operator: string;
  capacity: string;
  pause: string;
  betterFit: string;
};

export type CompetitorData = {
  version: number;
  reviewedOn: string;
  scope: string;
  workloads: Record<string, Workload>;
  providers: Provider[];
};

export type ScenarioCost = {
  creditCents: number | null;
  newCashCents: number;
  commitmentCents: number;
  estimate: string | null;
};

export type ComparisonRow = {
  provider: Provider;
  terms: ProviderTerms;
  cost: ScenarioCost;
};

export type ComparisonScenario = {
  id: string;
  label: string;
  workload: Workload;
  rows: ComparisonRow[];
};

const MICROS_PER_USD = 1_000_000;
const MICROS_PER_CENT = 10_000;

export const MIFUNE_PROVIDER_ID = "mifune";
export const SCENARIO_ID_PATTERN = /^[a-z0-9-]+$/;

const toMicros = (usd: number) => Math.round(usd * MICROS_PER_USD);
const toCents = (usd: number) => Math.round(usd * 100);
const microsToCents = (micros: number) =>
  Math.floor((micros + MICROS_PER_CENT / 2) / MICROS_PER_CENT);

function sizeFor<T>(sizes: Record<string, T>, memoryGb: number): T {
  const size = sizes[String(memoryGb)];
  if (!size) throw new Error(`No ${memoryGb} GB size`);
  return size;
}

function specForMemory(memoryGb: number): NodeSpec {
  return `n${memoryGb}` as NodeSpec;
}

export function mifuneUsageCents(
  scenario: BillingScenario,
  workload: Workload,
  capPublished: boolean = CAP_PUBLISHED,
): number {
  if (scenario.id === CAPPED_SCENARIO_ID && capPublished) {
    return toCents(publishedScenarioUsd(scenario, capPublished));
  }
  const micros = workload.nodes.reduce((total, node) => {
    const plan = planBySpec(specForMemory(node.memoryGb));
    return total + toMicros(plan.hourlyUsd) * node.hours;
  }, 0);
  return microsToCents(micros);
}

export function scenarioCost(
  provider: Provider,
  scenario: BillingScenario,
  workload: Workload,
  capPublished: boolean = CAP_PUBLISHED,
): ScenarioCost {
  const pricing = provider.pricing;
  switch (pricing.model) {
    case "component": {
      const micros = workload.nodes.reduce((total, node) => {
        const size = sizeFor(pricing.sizes, node.memoryGb);
        const billedDisk = Math.max(0, size.diskGb - pricing.freeDiskGb);
        const hourMicros =
          size.vcpu * toMicros(pricing.vcpuHourUsd) +
          size.memoryGb * toMicros(pricing.memoryGbHourUsd) +
          billedDisk * toMicros(pricing.diskGbHourUsd);
        return total + hourMicros * node.hours;
      }, 0);
      const credit = microsToCents(micros);
      return {
        creditCents: credit,
        newCashCents: Math.max(credit, toCents(pricing.minimumPaymentUsd)),
        commitmentCents: 0,
        estimate: pricing.estimateReason,
      };
    }
    case "mifune-catalog": {
      const credit = mifuneUsageCents(scenario, workload, capPublished);
      const capPending = scenario.id === CAPPED_SCENARIO_ID && !capPublished;
      return {
        creditCents: credit,
        newCashCents: Math.max(credit, toCents(TOP_UP_AMOUNTS_USD[0])),
        commitmentCents: 0,
        estimate: capPending
          ? "Uncapped estimate. The monthly cap is not yet enforced."
          : null,
      };
    }
    case "reserved-capacity": {
      const tier = pricing.tiers.find(
        (candidate) => candidate.memoryGb >= workload.peakMemoryGb,
      );
      if (!tier) throw new Error(`No tier for ${workload.peakMemoryGb} GB`);
      const monthly = toCents(tier.monthlyUsd);
      return {
        creditCents: null,
        newCashCents: monthly,
        commitmentCents: monthly,
        estimate:
          workload.nodes.length > 1 ? pricing.multiNodeEstimateReason : null,
      };
    }
    case "seat-allowance": {
      const usageMicros = workload.nodes.reduce(
        (total, node) =>
          total + toMicros(sizeFor(pricing.sizes, node.memoryGb).hourUsd) * node.hours,
        0,
      );
      const allowanceMicros =
        toMicros(pricing.defaultHourUsd) * pricing.includedDefaultHours;
      const overageMicros = Math.max(0, usageMicros - allowanceMicros);
      const seat = toCents(pricing.seatMonthlyUsd);
      return {
        creditCents: microsToCents(usageMicros),
        newCashCents: seat + microsToCents(overageMicros),
        commitmentCents: seat,
        estimate: overageMicros > 0 ? pricing.overageEstimateReason : null,
      };
    }
    case "hourly-capped": {
      const cents = workload.nodes.reduce((total, node) => {
        const size = sizeFor(pricing.sizes, node.memoryGb);
        const metered = microsToCents(toMicros(size.hourUsd) * node.hours);
        return total + Math.min(metered, toCents(size.monthlyCapUsd));
      }, 0);
      return {
        creditCents: cents,
        newCashCents: cents,
        commitmentCents: 0,
        estimate: null,
      };
    }
  }
}

export function providerTerms(provider: Provider): ProviderTerms {
  if (provider.pricing.model !== "mifune-catalog") {
    return provider.terms as ProviderTerms;
  }
  const small = planBySpec("n4");
  const large = planBySpec("n8");
  return {
    vcpu: `${small.vcpu} (${small.label} node), ${large.vcpu} (${large.label} node)`,
    memory: `${small.label} or ${large.label}`,
    disk: `${small.diskGb} GB included`,
    minimumPayment: `$${TOP_UP_AMOUNTS_USD[0]} prepaid pack. Credit never expires.`,
    ...provider.terms,
  } as ProviderTerms;
}

export function buildComparison(
  data: CompetitorData,
  examples: BillingExamples,
  capPublished: boolean = CAP_PUBLISHED,
): ComparisonScenario[] {
  return examples.scenarios.map((scenario) => {
    const workload = data.workloads[scenario.id];
    if (!workload) throw new Error(`No workload for ${scenario.id}`);
    return {
      id: scenario.id,
      label: scenario.label,
      workload,
      rows: data.providers.map((provider) => ({
        provider,
        terms: providerTerms(provider),
        cost: scenarioCost(provider, scenario, workload, capPublished),
      })),
    };
  });
}

export function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
