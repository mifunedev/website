import { CAP_PUBLISHED } from "./billing-cap.ts";

export type NodeSpec = "n2" | "n4" | "n8" | "n16" | "n32" | "n64";

export type CloudNodePlan = {
  spec: NodeSpec;
  label: string;
  vcpu: number;
  ramGb: number;
  diskGb: number;
  hourlyUsd: number;
  computeHourlyUsd: number;
  storageHourlyUsd: number;
  monthlyRunningCapUsd?: number;
};

export const DEFAULT_NODE_SPEC: NodeSpec = "n4";

function toTenThousandths(usd: number): number {
  return Math.round(usd * 10000);
}

type NodePlanRates = Omit<CloudNodePlan, "hourlyUsd">;

function withAllInRate(plan: NodePlanRates): CloudNodePlan {
  return {
    ...plan,
    hourlyUsd:
      (toTenThousandths(plan.computeHourlyUsd) +
        toTenThousandths(plan.storageHourlyUsd)) /
      10000,
  };
}

const nodePlanRates: NodePlanRates[] = [
  {
    spec: "n2",
    label: "2 GB",
    vcpu: 1,
    ramGb: 2,
    diskGb: 20,
    computeHourlyUsd: 0.0241,
    storageHourlyUsd: 0.006,
  },
  {
    spec: "n4",
    label: "4 GB",
    vcpu: 2,
    ramGb: 4,
    diskGb: 25,
    computeHourlyUsd: 0.0412,
    storageHourlyUsd: 0.007,
  },
  {
    spec: "n8",
    label: "8 GB",
    vcpu: 4,
    ramGb: 8,
    diskGb: 25,
    computeHourlyUsd: 0.0684,
    storageHourlyUsd: 0.007,
    monthlyRunningCapUsd: 56,
  },
  {
    spec: "n16",
    label: "16 GB",
    vcpu: 4,
    ramGb: 16,
    diskGb: 25,
    computeHourlyUsd: 0.1888,
    storageHourlyUsd: 0.007,
  },
  {
    spec: "n32",
    label: "32 GB",
    vcpu: 8,
    ramGb: 32,
    diskGb: 25,
    computeHourlyUsd: 0.3706,
    storageHourlyUsd: 0.007,
  },
  {
    spec: "n64",
    label: "64 GB",
    vcpu: 8,
    ramGb: 64,
    diskGb: 25,
    computeHourlyUsd: 0.4613,
    storageHourlyUsd: 0.007,
  },
];

export const cloudNodePlans: CloudNodePlan[] =
  nodePlanRates.map(withAllInRate);

export const MINIMUM_BILLED_SECONDS = 60;
export const PAUSED_DISK_USD_PER_GB_MONTH = 0.14;
export const COLD_PAUSED_DISK_USD_PER_GB_MONTH = 0.05;
export const EXTRA_DISK_USD_PER_GB_MONTH = 0.14;
export const DISK_SIZE_STEP_GB = 10;
export const MAX_DISK_GB = 500;
export const DISPOSABLE_BOOT_STORAGE_HOURLY_USD = 0.003;
export const FREE_PAUSED_DAYS = 3;
export const PLAN_FREE_PAUSED_DAYS = 7;
export const PLUS_PLAN_MONTHLY_USD = 20;
export const PRO_PLAN_MONTHLY_USD = 50;
export const MAX_PLAN_MONTHLY_USD = 100;
export const FREE_TIER_NODE_COUNT = 2;
export const FREE_TIER_PAUSED_NODE_CAP = 1;
export const FREE_TIER_STARTER_HOURS = 12;
export const FREE_TIER_RUNNING_HOURS_PER_MONTH = FREE_TIER_STARTER_HOURS;
export const FREE_TIER_PAUSED_RETENTION_DAYS = 7;
export const TOP_UP_AMOUNTS_USD: readonly number[] = [
  10, 25, 50, 75, 100, 250, 500,
];
export const LOW_BALANCE_WARNING_HOURS = 24;
export const GRACE_WINDOW_HOURS = 24;
export const PAID_NODE_LIMIT_PER_ORG = 10;
export const NODE_LIMIT_SUPPORT_EMAIL = "support@mifune.dev";

const numberWords = ["zero", "one", "two", "three", "four", "five"];

export function countWord(count: number): string {
  return numberWords[count] ?? String(count);
}

export function formatTopUpAmounts(amounts: readonly number[]): string {
  const dollars = amounts.map((amount) => `$${amount}`);
  return `${dollars.slice(0, -1).join(", ")}, or ${dollars[dollars.length - 1]}`;
}

export function planBySpec(spec: NodeSpec): CloudNodePlan {
  const plan = cloudNodePlans.find((candidate) => candidate.spec === spec);
  if (!plan) throw new Error(`Unknown node spec: ${spec}`);
  return plan;
}

export function fullHourUsd(plan: CloudNodePlan): number {
  return plan.hourlyUsd;
}

export function pausedMonthlyUsd(plan: CloudNodePlan): number {
  return (plan.diskGb * toTenThousandths(PAUSED_DISK_USD_PER_GB_MONTH)) / 10000;
}

export function formatPausedMonthlyList(): string {
  const groups: CloudNodePlan[][] = [];
  for (const plan of cloudNodePlans) {
    const last = groups[groups.length - 1];
    if (last && last[0].diskGb === plan.diskGb) last.push(plan);
    else groups.push([plan]);
  }
  return groups
    .map((group) => {
      const first = group[0].spec;
      const final = group[group.length - 1].spec;
      const specs = group.length === 1 ? first : `${first} to ${final}`;
      return `$${pausedMonthlyUsd(group[0]).toFixed(2)} a month for ${specs}`;
    })
    .join(" and ");
}

export const FREE_TIER_NODE_SPECS: readonly NodeSpec[] = ["n2", "n4"];

export function formatSpecList(specs: readonly NodeSpec[]): string {
  if (specs.length < 2) return specs.join("");
  return `${specs.slice(0, -1).join(", ")} or ${specs[specs.length - 1]}`;
}

export function isFreeTierEligible(spec: NodeSpec): boolean {
  return FREE_TIER_NODE_SPECS.includes(spec);
}

export function isDefault(spec: NodeSpec): boolean {
  return spec === DEFAULT_NODE_SPEC;
}

export function formatHourlyUsd(hourlyUsd: number): string {
  return `$${hourlyUsd.toFixed(4)}`;
}

export const entryPlan: CloudNodePlan = cloudNodePlans.reduce(
  (cheapest, plan) =>
    fullHourUsd(plan) < fullHourUsd(cheapest) ? plan : cheapest,
);

export const HOURS_PER_MONTH = 730;
export const HOURS_PER_31_DAY_MONTH = 744;

export type MonthlyHourPreset = {
  hours: number;
  label: string;
};

export const monthlyHourPresets: MonthlyHourPreset[] = [
  { hours: HOURS_PER_MONTH, label: "Always on" },
  { hours: 240, label: "Weekdays, 12 h" },
  { hours: 160, label: "Weekdays, 8 h" },
];

export const BRAIN_PRESET_SPEC: NodeSpec = "n4";
export const HAND_PRESET_SPEC: NodeSpec = "n4";
export const AUTO_PAUSED_BRAIN_HOURS_PER_MONTH = 120;

export type BrainPlusHandsPresetId =
  | "auto-paused-brain"
  | "brain-only"
  | "brain-plus-light-hands"
  | "brain-plus-steady-hands"
  | "brain-plus-heavy-hands"
  | "two-brains-plus-hands";

export type BrainPlusHandsPreset = {
  id: BrainPlusHandsPresetId;
  label: string;
  description: string;
  brainCount?: number;
  brainSpec: NodeSpec;
  brainHoursPerMonth: number;
  handSpec: NodeSpec;
  handHoursPerMonth: number;
};

export const brainPlusHandsPresets: readonly BrainPlusHandsPreset[] = [
  {
    id: "auto-paused-brain",
    label: "Auto-paused brain",
    description: "1 × 4 GB brain running 120 h/mo, auto-paused when idle",
    brainCount: 1,
    brainSpec: BRAIN_PRESET_SPEC,
    brainHoursPerMonth: AUTO_PAUSED_BRAIN_HOURS_PER_MONTH,
    handSpec: HAND_PRESET_SPEC,
    handHoursPerMonth: 0,
  },
  {
    id: "brain-only",
    label: "Always-on brain",
    description: "1 × 4 GB always-on brain (730 h/mo)",
    brainCount: 1,
    brainSpec: BRAIN_PRESET_SPEC,
    brainHoursPerMonth: HOURS_PER_MONTH,
    handSpec: HAND_PRESET_SPEC,
    handHoursPerMonth: 0,
  },
  {
    id: "brain-plus-light-hands",
    label: "Brain + 50 h hands",
    description: "1 × 4 GB always-on brain plus 50 h/mo of 4 GB hands",
    brainCount: 1,
    brainSpec: BRAIN_PRESET_SPEC,
    brainHoursPerMonth: HOURS_PER_MONTH,
    handSpec: HAND_PRESET_SPEC,
    handHoursPerMonth: 50,
  },
  {
    id: "brain-plus-steady-hands",
    label: "Brain + 150 h hands",
    description: "1 × 4 GB always-on brain plus 150 h/mo of 4 GB hands",
    brainCount: 1,
    brainSpec: BRAIN_PRESET_SPEC,
    brainHoursPerMonth: HOURS_PER_MONTH,
    handSpec: HAND_PRESET_SPEC,
    handHoursPerMonth: 150,
  },
  {
    id: "brain-plus-heavy-hands",
    label: "Brain + 300 h hands",
    description: "1 × 4 GB always-on brain plus 300 h/mo of 4 GB hands",
    brainCount: 1,
    brainSpec: BRAIN_PRESET_SPEC,
    brainHoursPerMonth: HOURS_PER_MONTH,
    handSpec: HAND_PRESET_SPEC,
    handHoursPerMonth: 300,
  },
  {
    id: "two-brains-plus-hands",
    label: "2 brains + 600 h hands",
    description: "2 × 4 GB always-on brains plus 600 h/mo of 4 GB hands",
    brainCount: 2,
    brainSpec: BRAIN_PRESET_SPEC,
    brainHoursPerMonth: HOURS_PER_MONTH,
    handSpec: HAND_PRESET_SPEC,
    handHoursPerMonth: 600,
  },
];

export function brainPlusHandsMonthlyUsd(preset: BrainPlusHandsPreset): number {
  const brainCount = preset.brainCount ?? 1;
  const brainRate = toTenThousandths(planBySpec(preset.brainSpec).hourlyUsd);
  const handRate = toTenThousandths(planBySpec(preset.handSpec).hourlyUsd);
  return (
    (brainRate * brainCount * preset.brainHoursPerMonth +
      handRate * preset.handHoursPerMonth) /
    10000
  );
}

export type FleetQuantities = Record<NodeSpec, number>;

export function emptyFleet(): FleetQuantities {
  return Object.fromEntries(
    cloudNodePlans.map((plan) => [plan.spec, 0]),
  ) as FleetQuantities;
}

export function fleetNodeCount(fleet: FleetQuantities): number {
  return cloudNodePlans.reduce(
    (total, plan) => total + (fleet[plan.spec] ?? 0),
    0,
  );
}

function fleetTenThousandths(
  fleet: FleetQuantities,
  hourlyUsd: (plan: CloudNodePlan) => number,
): number {
  return cloudNodePlans.reduce(
    (total, plan) =>
      total + toTenThousandths(hourlyUsd(plan)) * (fleet[plan.spec] ?? 0),
    0,
  );
}

function fleetHourlyTenThousandths(fleet: FleetQuantities): number {
  return fleetTenThousandths(fleet, (plan) => plan.hourlyUsd);
}

export function fleetComputeHourlyUsd(fleet: FleetQuantities): number {
  return fleetTenThousandths(fleet, (plan) => plan.computeHourlyUsd) / 10000;
}

export function fleetStorageHourlyUsd(fleet: FleetQuantities): number {
  return fleetTenThousandths(fleet, (plan) => plan.storageHourlyUsd) / 10000;
}

export function fleetHourlyUsd(fleet: FleetQuantities): number {
  return fleetHourlyTenThousandths(fleet) / 10000;
}

export function monthlyRunningCapUsd(
  plan: CloudNodePlan,
  capPublished: boolean = CAP_PUBLISHED,
): number | null {
  return capPublished ? (plan.monthlyRunningCapUsd ?? null) : null;
}

export const cappedPlans: CloudNodePlan[] = cloudNodePlans.filter(
  (plan) => monthlyRunningCapUsd(plan) !== null,
);

function nodeMonthTenThousandths(
  plan: CloudNodePlan,
  hours: number,
  capPublished: boolean = CAP_PUBLISHED,
): number {
  const uncapped = toTenThousandths(plan.hourlyUsd) * hours;
  const cap = monthlyRunningCapUsd(plan, capPublished);
  return cap === null ? uncapped : Math.min(uncapped, toTenThousandths(cap));
}

export function nodeMonthUsd(
  plan: CloudNodePlan,
  hours: number,
  capPublished: boolean = CAP_PUBLISHED,
): number {
  return nodeMonthTenThousandths(plan, hours, capPublished) / 10000;
}

export function isCappedMonth(plan: CloudNodePlan, hours: number): boolean {
  return nodeMonthTenThousandths(plan, hours) < toTenThousandths(plan.hourlyUsd) * hours;
}

export function fleetTotalUsd(fleet: FleetQuantities, hours: number): number {
  return (
    cloudNodePlans.reduce(
      (total, plan) =>
        total + nodeMonthTenThousandths(plan, hours) * (fleet[plan.spec] ?? 0),
      0,
    ) / 10000
  );
}

export function formatCapUsd(usd: number): string {
  return Number.isInteger(usd) ? `$${usd}` : `$${usd.toFixed(2)}`;
}

export function formatUsdTotal(usd: number): string {
  const [whole, cents] = usd.toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+$)/g, ",");
  return `$${grouped}.${cents}`;
}
