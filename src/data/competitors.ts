import {
  cloudNodePlans,
  countWord,
  planBySpec,
  REVIEW_BYPASS_MIN_USD,
  TOP_UP_AMOUNTS_USD,
  type NodeSpec,
} from "../config/cloud-pricing.ts";
import {
  BRING_YOUR_OWN_SUBSCRIPTION,
  MEMBER_REVIEW_FOOTNOTE,
  NODE_LIFECYCLE_DOCS_LINK,
  type CopyLink,
} from "../config/pricing-copy.ts";
import {
  CAP_PUBLISHED,
  CAPPED_SCENARIO_ID,
  publishedScenarioUsd,
} from "../config/billing-cap.ts";

import type {
  BillingExamples,
  BillingScenario,
} from "../config/billing-scenarios.ts";

export type { BillingExamples, BillingScenario };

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
    minimumPayment: `$${TOP_UP_AMOUNTS_USD[0]} prepaid pack, or $${REVIEW_BYPASS_MIN_USD} to skip the access review. Credit never expires.`,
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

export function joinNames(names: readonly string[]): string {
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

function mifuneRow(scenario: ComparisonScenario): ComparisonRow {
  const row = scenario.rows.find(
    (candidate) => candidate.provider.id === MIFUNE_PROVIDER_ID,
  );
  if (!row) throw new Error(`No Mifune row for ${scenario.id}`);
  return row;
}

export type MifuneVerdict = {
  newCashCents: number;
  cheaperCount: number;
  alternativeCount: number;
  text: string;
};

export function mifuneVerdict(scenario: ComparisonScenario): MifuneVerdict {
  const mifuneCost = mifuneRow(scenario).cost;
  const newCashCents = mifuneCost.newCashCents;
  const alternatives = scenario.rows.filter(
    (row) => row.provider.id !== MIFUNE_PROVIDER_ID,
  );
  const cheaper = alternatives.filter(
    (row) => row.cost.newCashCents < newCashCents,
  );
  const estimatesClause = cheaper.some((row) => row.cost.estimate !== null)
    ? ", estimates included"
    : "";
  const comparison =
    cheaper.length === 0
      ? "No alternative costs less this month."
      : `${cheaper.length} of ${alternatives.length} alternatives cost less${estimatesClause}; none is a managed AGRO workspace.`;
  const figure = `${formatCents(newCashCents)}${mifuneCost.estimate === null ? "" : " est."}`;
  return {
    newCashCents,
    cheaperCount: cheaper.length,
    alternativeCount: alternatives.length,
    text: `Mifune Console: ${figure} this month, no fixed fee. ${comparison}`,
  };
}

export function cheaperInEveryWorkload(
  comparison: ComparisonScenario[],
): Provider[] {
  const providers = comparison[0]?.rows.map((row) => row.provider) ?? [];
  return providers.filter(
    (provider) =>
      provider.id !== MIFUNE_PROVIDER_ID &&
      comparison.every((scenario) => {
        const row = scenario.rows.find(
          (candidate) => candidate.provider.id === provider.id,
        );
        return (
          row !== undefined &&
          row.cost.newCashCents < mifuneRow(scenario).cost.newCashCents
        );
      }),
  );
}

function publishedDiskGb(
  pricing: ProviderPricing,
  memoryGb: number,
): number | null {
  switch (pricing.model) {
    case "component":
      return null;
    case "mifune-catalog":
      return planBySpec(specForMemory(memoryGb)).diskGb;
    case "reserved-capacity":
      return (
        pricing.tiers.find((tier) => tier.memoryGb >= memoryGb)?.diskGb ?? null
      );
    case "seat-allowance":
    case "hourly-capped":
      return pricing.sizes[String(memoryGb)]?.diskGb ?? null;
  }
}

const DISK_COMPARISON_MEMORY_GB = 4;

export function largerDiskAt4Gb(data: CompetitorData): Provider[] {
  const mifuneDiskGb = planBySpec(
    specForMemory(DISK_COMPARISON_MEMORY_GB),
  ).diskGb;
  return data.providers.filter((provider) => {
    if (provider.id === MIFUNE_PROVIDER_ID) return false;
    const diskGb = publishedDiskGb(provider.pricing, DISK_COMPARISON_MEMORY_GB);
    return diskGb !== null && diskGb > mifuneDiskGb;
  });
}

export type FitLine = {
  lead: string;
  detail: string;
  note?: string;
  links?: CopyLink[];
};

const TEAM_SIZE = 3;
const TEAM_SCENARIO_ID = "brain-4gb-730h-plus-hands-150h";
const SEAT_PROVIDER_ID = "boat";

export function teamExample(scenarios: ComparisonScenario[]): string {
  const scenario = scenarios.find(({ id }) => id === TEAM_SCENARIO_ID);
  const mifune = scenario?.rows.find(
    ({ provider }) => provider.id === MIFUNE_PROVIDER_ID,
  );
  const seatProvider = scenario?.rows.find(
    ({ provider }) => provider.id === SEAT_PROVIDER_ID,
  )?.provider;
  if (!scenario || !mifune || seatProvider?.pricing.model !== "seat-allowance") {
    throw new Error(`No team example for ${TEAM_SCENARIO_ID}`);
  }
  const [brain, ...hands] = scenario.workload.nodes;
  const handHours = hands.reduce((total, node) => total + node.hours, 0);
  const teamWord = countWord(TEAM_SIZE);
  const seatUsd = TEAM_SIZE * seatProvider.pricing.seatMonthlyUsd;
  const seatHours = TEAM_SIZE * seatProvider.pricing.includedDefaultHours;
  return `${teamWord} teammates on one ${brain.memoryGb} GB brain and ${handHours} h of hands pay ${formatCents(mifune.cost.newCashCents)} for ${brain.hours + handHours} h on Mifune Console, no per-seat fee. ${teamWord.charAt(0).toUpperCase()}${teamWord.slice(1)} ${seatProvider.name} seats cost at least $${seatUsd} and include ${seatHours.toLocaleString("en-US")} h.`;
}

export function mifuneWins(scenarios: ComparisonScenario[]): FitLine[] {
  const includedDiskSizes = cloudNodePlans.map((plan) => plan.diskGb);
  return [
    {
      lead: "A managed AGRO workspace",
      detail: "Mifune operates it, and you operate your agents and repositories.",
    },
    { ...BRING_YOUR_OWN_SUBSCRIPTION },
    {
      lead: "No fixed monthly fee and no per-seat fee",
      detail: "invite your whole team free, one shared wallet.",
      note: MEMBER_REVIEW_FOOTNOTE,
    },
    {
      lead: "Team example",
      detail: teamExample(scenarios),
      links: [
        { href: "#compare-heading", label: "See the compare table" },
        {
          href: "/docs/console/organizations#invite-a-member-by-email",
          label: "Member invite docs",
        },
      ],
    },
    { lead: "Prepaid credit that never expires", detail: "" },
    {
      lead: "A dedicated VM for each node",
      detail: `with ${Math.min(...includedDiskSizes)} to ${Math.max(...includedDiskSizes)} GB of disk.`,
    },
    {
      lead: "Idle auto-pause",
      detail: "a paused node stops compute and keeps its disk.",
      links: [NODE_LIFECYCLE_DOCS_LINK],
    },
    {
      lead: "A way out",
      detail: "move the workspace to self-hosted AGRO.",
    },
  ];
}
