import { estimate, LATEST_RATES, type RatesV2 } from "@mifunedev/pricing";
import { CAP_PUBLISHED } from "./billing-cap.ts";
import { alwaysOnEnabled } from "./features.ts";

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
  alwaysOnMonthlyUsd?: number;
};

export const DEFAULT_NODE_SPEC: NodeSpec = "n4";
export const ALWAYS_ON_PRICE_VERSION = LATEST_RATES.priceVersion;
export const ALWAYS_ON_PILOT_REGION = "US-EAST-VA-1";
export const ALWAYS_ON_PILOT_REGION_LABEL = "US East (US-EAST-VA-1)";
export const ALWAYS_ON_SWITCH_FEE_USD = 0;
export const ALWAYS_ON_MONTHLY_USD: Readonly<Partial<Record<NodeSpec, number>>> =
  Object.fromEntries(
    Object.entries(LATEST_RATES.specs).flatMap(([spec, rate]) =>
      typeof rate.monthlyPriceUsd === "number"
        ? [[spec, rate.monthlyPriceUsd]]
        : [],
    ),
  ) as Readonly<Partial<Record<NodeSpec, number>>>;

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

const nodePlanRates: NodePlanRates[] = Object.entries(LATEST_RATES.specs).map(
  ([spec, rate]) => {
    const rateMonthlyPriceUsd = (
      rate as { monthlyPriceUsd?: number | null }
    ).monthlyPriceUsd;
    const alwaysOn =
      typeof rateMonthlyPriceUsd === "number"
        ? rateMonthlyPriceUsd
        : ALWAYS_ON_MONTHLY_USD[spec as NodeSpec];
    return {
      spec: spec as NodeSpec,
      label: rate.label,
      vcpu: rate.vcpu,
      ramGb: rate.ramGb,
      diskGb: rate.diskGb,
      computeHourlyUsd: rate.computeUsdPerHour,
      storageHourlyUsd: rate.storageUsdPerHour,
      ...(rate.monthlyRunningCapUsd === null
        ? {}
        : { monthlyRunningCapUsd: rate.monthlyRunningCapUsd }),
      ...(alwaysOn === undefined ? {} : { alwaysOnMonthlyUsd: alwaysOn }),
    };
  },
);

export const cloudNodePlans: CloudNodePlan[] =
  nodePlanRates.map(withAllInRate);

export const MINIMUM_BILLED_SECONDS = LATEST_RATES.minimumBilledSeconds;
export const PAUSED_DISK_USD_PER_GB_MONTH = LATEST_RATES.disk.pausedUsdPerGbMonth;
export const COLD_PAUSED_DISK_USD_PER_GB_MONTH = LATEST_RATES.disk.coldUsdPerGbMonth;
export const EXTRA_DISK_USD_PER_GB_MONTH = LATEST_RATES.disk.extraUsdPerGbMonth;
export const DISK_SIZE_STEP_GB = 10;
export const MAX_DISK_GB = 500;
export const DISPOSABLE_BOOT_STORAGE_HOURLY_USD = 0.003;
export const FREE_PAUSED_DAYS = LATEST_RATES.disk.freePausedDays;
export const PLAN_FREE_PAUSED_DAYS = 7;
export const PLUS_PLAN_MONTHLY_USD = 20;
export const PRO_PLAN_MONTHLY_USD = 50;
export const MAX_PLAN_MONTHLY_USD = 100;
export const FREE_TIER_NODE_COUNT = 2;
export const FREE_TIER_PAUSED_NODE_CAP = 1;
export const FREE_TIER_STARTER_HOURS = 12;
export const FREE_TIER_RUNNING_HOURS_PER_MONTH = FREE_TIER_STARTER_HOURS;
export const FREE_TIER_PAUSED_RETENTION_DAYS = 7;
export const TOP_UP_AMOUNTS_USD: readonly number[] = LATEST_RATES.topUpAmountsUsd;
export const REVIEW_BYPASS_MIN_USD = 25;
export const LOW_BALANCE_WARNING_HOURS = 24;
export const GRACE_WINDOW_HOURS = 24;
export const PAID_NODE_LIMIT_PER_ORG = 10;
export const AUTO_PAUSE_DEFAULT_IDLE_MINUTES = 30;
export const PAID_IDLE_MINUTES_MIN = 5;
export const PAID_IDLE_MINUTES_MAX = 1440;
export const PAUSED_NODE_CAP_PER_ORG = 3;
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

export const HOURS_PER_MONTH = LATEST_RATES.hoursPerBillingMonth;
export const HOURS_PER_31_DAY_MONTH = 744;

export const BRAIN_PRESET_SPEC: NodeSpec = "n4";
export const HAND_PRESET_SPEC: NodeSpec = "n4";
export const AUTO_PAUSED_BRAIN_HOURS_PER_MONTH = 120;
export const AUTO_PAUSED_BRAIN_PAUSED_HOURS_PER_MONTH =
  HOURS_PER_MONTH - AUTO_PAUSED_BRAIN_HOURS_PER_MONTH;

export type FleetQuantities = Record<NodeSpec, number>;

export function emptyFleet(): FleetQuantities {
  return Object.fromEntries(
    cloudNodePlans.map((plan) => [plan.spec, 0]),
  ) as FleetQuantities;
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

export function alwaysOnMonthlyUsd(
  plan: CloudNodePlan,
  offered: boolean = alwaysOnEnabled(),
): number | null {
  return offered ? (plan.alwaysOnMonthlyUsd ?? null) : null;
}

export const alwaysOnPlans: CloudNodePlan[] = cloudNodePlans.filter(
  (plan) => alwaysOnMonthlyUsd(plan, true) !== null,
);

export function alwaysOnBreakEvenHours(
  plan: CloudNodePlan,
  offered: boolean = alwaysOnEnabled(),
): number | null {
  const monthlyUsd = alwaysOnMonthlyUsd(plan, offered);
  if (monthlyUsd === null) return null;
  return Math.round(monthlyUsd / plan.hourlyUsd);
}

export function withoutRunningCaps(rates: RatesV2): RatesV2 {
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

export function pricingRates(capPublished: boolean = CAP_PUBLISHED): RatesV2 {
  return capPublished ? LATEST_RATES : withoutRunningCaps(LATEST_RATES);
}

function fleetMonth(
  fleet: Partial<FleetQuantities>,
  hours: number,
  capPublished: boolean = CAP_PUBLISHED,
) {
  return estimate(
    {
      nodes: cloudNodePlans
        .filter((plan) => (fleet[plan.spec] ?? 0) > 0)
        .map((plan) => ({
          spec: plan.spec,
          count: fleet[plan.spec] ?? 0,
          hoursPerMonth: hours,
          mode: "hourly",
          extraDiskGb: 0,
          pausedHours: 0,
        })),
    },
    pricingRates(capPublished),
  );
}

export function nodeMonthUsd(
  plan: CloudNodePlan,
  hours: number,
  capPublished: boolean = CAP_PUBLISHED,
): number {
  return fleetMonth({ [plan.spec]: 1 }, hours, capPublished).totalUsd;
}

export function isCappedMonth(plan: CloudNodePlan, hours: number): boolean {
  return fleetMonth({ [plan.spec]: 1 }, hours).capAppliedUsd > 0;
}

export function fleetTotalUsd(fleet: FleetQuantities, hours: number): number {
  return fleetMonth(fleet, hours).totalUsd;
}

export function formatCapUsd(usd: number): string {
  return Number.isInteger(usd) ? `$${usd}` : `$${usd.toFixed(2)}`;
}

export function formatUsdTotal(usd: number): string {
  const [whole, cents] = usd.toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+$)/g, ",");
  return `$${grouped}.${cents}`;
}
