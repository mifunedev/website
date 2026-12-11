import {
  BRAIN_PRESET_SPEC,
  cappedPlans,
  COLD_PAUSED_DISK_USD_PER_GB_MONTH,
  countWord,
  DISK_SIZE_STEP_GB,
  emptyFleet,
  entryPlan,
  EXTRA_DISK_USD_PER_GB_MONTH,
  fleetTotalUsd,
  formatCapUsd,
  formatHourlyUsd,
  formatPausedMonthlyList,
  formatSpecList,
  formatUsdTotal,
  FREE_PAUSED_DAYS,
  FREE_TIER_NODE_COUNT,
  FREE_TIER_NODE_SPECS,
  FREE_TIER_PAUSED_RETENTION_DAYS,
  FREE_TIER_STARTER_HOURS,
  fullHourUsd,
  GRACE_WINDOW_HOURS,
  HOURS_PER_31_DAY_MONTH,
  HOURS_PER_MONTH,
  isCappedMonth,
  LOW_BALANCE_WARNING_HOURS,
  MAX_DISK_GB,
  MAX_PLAN_MONTHLY_USD,
  MINIMUM_BILLED_SECONDS,
  monthlyRunningCapUsd,
  nodeMonthUsd,
  PAUSED_DISK_USD_PER_GB_MONTH,
  PLAN_FREE_PAUSED_DAYS,
  planBySpec,
  PLUS_PLAN_MONTHLY_USD,
  PRO_PLAN_MONTHLY_USD,
  TOP_UP_AMOUNTS_USD,
  type CloudNodePlan,
} from "./cloud-pricing.ts";

export const MONTHLY_PLAN_COPY =
  /\b(?:Plus|Pro|Max)\b|[Mm]onthly plans?|[Pp]lan credits?|[Pp]aid plans|[Oo]verage|[Ss]ubscri(?:be|ption)|Bucket|\$(?:20|50|100)\/mo/;

const minTopUpUsd = TOP_UP_AMOUNTS_USD[0];
const maxTopUpUsd = TOP_UP_AMOUNTS_USD[TOP_UP_AMOUNTS_USD.length - 1];
const entryHourlyLabel = `${formatHourlyUsd(fullHourUsd(entryPlan))}/hr`;
const freeNodeWord = countWord(FREE_TIER_NODE_COUNT);

export const METERING_SENTENCE = `Compute bills per second, with a ${MINIMUM_BILLED_SECONDS}-second minimum per run. Running storage for the included disk bills for each started clock hour.`;

export const ALL_IN_RATE_ESTIMATE_SENTENCE =
  "The all-in hourly rate is compute plus running storage, an estimate for continuous use.";

const SHORT_SESSION_SPEC = "n8";
const SHORT_SESSION_SECONDS = 600;

function formatMicros(micros: number): string {
  return `$${(micros / 1_000_000).toFixed(4)}`;
}

export function shortSessionCharge(): {
  computeMicros: number;
  storageMicros: number;
  totalMicros: number;
} {
  const plan = planBySpec(SHORT_SESSION_SPEC);
  const computeMicros = Math.round(
    (SHORT_SESSION_SECONDS * plan.computeHourlyUsd * 1_000_000) / 3600,
  );
  const storageMicros = Math.round(plan.storageHourlyUsd * 1_000_000);
  return {
    computeMicros,
    storageMicros,
    totalMicros: computeMicros + storageMicros,
  };
}

export function shortSessionExample(): string {
  const plan = planBySpec(SHORT_SESSION_SPEC);
  const charge = shortSessionCharge();
  return `For example, a ${SHORT_SESSION_SECONDS / 60}-minute ${plan.label} run inside one clock hour bills ${SHORT_SESSION_SECONDS} s ÷ 3,600 s × ${formatHourlyUsd(plan.computeHourlyUsd)}/hr = ${formatMicros(charge.computeMicros)} compute, plus ${formatMicros(charge.storageMicros)} storage for the started hour, ${formatMicros(charge.totalMicros)} in total.`;
}

export function meteringExplanation(): string {
  return `${METERING_SENTENCE} ${ALL_IN_RATE_ESTIMATE_SENTENCE} ${shortSessionExample()}`;
}

export function eightGbMonthEstimate(): string {
  const plan = planBySpec("n8");
  const node = { ...emptyFleet(), [plan.spec]: 1 };
  const month = formatUsdTotal(fleetTotalUsd(node, HOURS_PER_MONTH));
  const longMonth = formatUsdTotal(fleetTotalUsd(node, HOURS_PER_31_DAY_MONTH));
  const cap = monthlyRunningCapUsd(plan);
  if (cap !== null && isCappedMonth(plan, HOURS_PER_31_DAY_MONTH)) {
    return `An ${plan.label} node that runs without a stop costs ${month} for ${HOURS_PER_MONTH} hours and ${longMonth} for a 31-day month (${HOURS_PER_31_DAY_MONTH} hours), because running charges stop at ${formatCapUsd(cap)} per UTC month.`;
  }
  return `An ${plan.label} node that runs without a stop costs about ${month} for ${HOURS_PER_MONTH} hours, or about ${longMonth} for a 31-day month (${HOURS_PER_31_DAY_MONTH} hours).`;
}

type CappedPlan = { plan: CloudNodePlan; cap: string };

function cappedPlanTerms(): CappedPlan[] {
  return cappedPlans.flatMap((plan) => {
    const cap = monthlyRunningCapUsd(plan);
    return cap === null ? [] : [{ plan, cap: formatCapUsd(cap) }];
  });
}

const OUTSIDE_CAP_SENTENCE = `Extra disk ($${EXTRA_DISK_USD_PER_GB_MONTH.toFixed(2)}/GB-month) and paused storage ($${PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)}/GB-month warm, $${COLD_PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)} cold) bill separately. Disposable nodes and other sizes have no ceiling.`;

export function monthlyCapTerms(): string {
  const terms = cappedPlanTerms();
  if (terms.length === 0) return "";
  const sentences = terms.map(
    ({ plan, cap }) =>
      `A persistent ${plan.label} node (${plan.vcpu} vCPU) bills ${formatHourlyUsd(fullHourUsd(plan))}/hr, up to ${cap} per UTC month for running charges: compute plus the included ${plan.diskGb} GB disk. The node keeps running after it reaches ${cap}.`,
  );
  return `${sentences.join(" ")} ${OUTSIDE_CAP_SENTENCE}`;
}

export function monthlyCapBullets(): string[] {
  return cappedPlanTerms().map(
    ({ plan, cap }) =>
      `${plan.label} nodes: ${formatHourlyUsd(fullHourUsd(plan))}/hr, up to ${cap} per UTC month for running charges, and the node keeps running`,
  );
}

function monthlyCapNote(): string {
  return cappedPlanTerms().length === 0 ? "" : OUTSIDE_CAP_SENTENCE;
}

export function pricingPageDescription(monthlyPlans: boolean): string {
  const paths = monthlyPlans
    ? `pick a solo-developer monthly plan (Plus $${PLUS_PLAN_MONTHLY_USD}/mo, Pro $${PRO_PLAN_MONTHLY_USD}/mo, Max $${MAX_PLAN_MONTHLY_USD}/mo), or scale small teams, agencies, and orgs with Pay-As-You-Go packs from $${minTopUpUsd}`
    : `then scale from a solo developer to a team, agency, or org with Pay-As-You-Go packs from $${minTopUpUsd} — shared org credit, no monthly commitment`;
  return `Mifune Console nodes run on a dedicated VM from ${entryHourlyLabel} with included disk, and compute bills per second. Start on Free Beta (reviewed access, ${FREE_TIER_STARTER_HOURS} one-time starter hours), ${paths}. AI usage is not included — sign in to each agent CLI with your own account. Or self-host the Apache-2.0 licensed project yourself.`;
}

export function pricingHeroSummary(monthlyPlans: boolean): string {
  const paths = monthlyPlans
    ? `Solo plans: Plus $${PLUS_PLAN_MONTHLY_USD}/mo · Pro $${PRO_PLAN_MONTHLY_USD}/mo · Max $${MAX_PLAN_MONTHLY_USD}/mo · Teams & orgs: Pay-As-You-Go from $${minTopUpUsd}`
    : `Solo devs, teams & orgs: Pay-As-You-Go from $${minTopUpUsd}`;
  return `Free Beta (reviewed access · ${FREE_TIER_STARTER_HOURS} one-time hrs) · ${paths} · Paid nodes from ${entryHourlyLabel}`;
}

export type HeroStat = {
  value: string;
  label: string;
};

export function pricingHeroStats(monthlyPlans: boolean): HeroStat[] {
  const brainPlan = planBySpec(BRAIN_PRESET_SPEC);
  const credit: HeroStat = monthlyPlans
    ? { value: `$${PLUS_PLAN_MONTHLY_USD}/mo`, label: "Plus plan credit" }
    : { value: `$${minTopUpUsd}`, label: "Prepaid credit, never expires" };
  return [
    {
      value: freeBetaCard.price,
      label: `${freeBetaCard.name}, ${FREE_TIER_STARTER_HOURS} one-time hours, no card`,
    },
    {
      value: `${formatUsdTotal(nodeMonthUsd(brainPlan, HOURS_PER_MONTH))}/mo`,
      label: `${brainPlan.label} node, ${HOURS_PER_MONTH} hours`,
    },
    credit,
  ];
}

export type MeterStep = {
  term: string;
  value: string;
  note?: string;
};

const pausedDiskRates = `$${PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)}/GB-month warm, $${COLD_PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)} cold`;

export function billingMeter(monthlyPlans: boolean): MeterStep[] {
  const freeDays = monthlyPlans
    ? `${PLAN_FREE_PAUSED_DAYS} free days (Pay-As-You-Go: ${FREE_PAUSED_DAYS})`
    : `${FREE_PAUSED_DAYS} free days`;
  return [
    { term: "Queued, building, failed", value: formatCapUsd(0) },
    {
      term: "Running",
      value: `from ${entryHourlyLabel}`,
      note: `Compute per second, ${MINIMUM_BILLED_SECONDS}s minimum. Included disk per started hour.`,
    },
    {
      term: "Paused",
      value: freeDays,
      note: `Running charge stops; disk kept. Per paid node each UTC month, then ${pausedDiskRates}.`,
    },
  ];
}

export type BillingLimit = {
  term: string;
  detail: string;
};

function ceilingLimits(): BillingLimit[] {
  const terms = cappedPlanTerms();
  if (terms.length === 0) return [];
  const ceilings = terms
    .map(
      ({ plan, cap }) =>
        `Persistent ${plan.label}: running charges stop at ${cap} per UTC month`,
    )
    .join("; ");
  return [{ term: "Ceiling", detail: `${ceilings}; node keeps running.` }];
}

export function billingLimits(): BillingLimit[] {
  return [
    ...ceilingLimits(),
    {
      term: "Low balance",
      detail: `Admins and billing managers emailed below ${LOW_BALANCE_WARNING_HOURS}h of balance. Below zero: ${GRACE_WINDOW_HOURS}h grace, then paid nodes pause.`,
    },
    {
      term: "Extra disk",
      detail: `$${EXTRA_DISK_USD_PER_GB_MONTH.toFixed(2)}/GB-month, ${DISK_SIZE_STEP_GB} GB steps to ${MAX_DISK_GB} GB.`,
    },
  ];
}

export function homeHeroSummary(monthlyPlans: boolean): string {
  const paths = monthlyPlans
    ? `Solo plans: Plus $${PLUS_PLAN_MONTHLY_USD}/mo, Pro $${PRO_PLAN_MONTHLY_USD}/mo, Max $${MAX_PLAN_MONTHLY_USD}/mo · Teams & orgs: Pay-As-You-Go from $${minTopUpUsd}`
    : `Solo devs, teams & orgs: Pay-As-You-Go from $${minTopUpUsd}`;
  return `Free Beta (reviewed access) · ${paths} · Paid nodes from ${entryHourlyLabel}`;
}

export function homePricingSummary(monthlyPlans: boolean): string {
  const paths = monthlyPlans
    ? `, solo monthly plans (Plus $${PLUS_PLAN_MONTHLY_USD}/mo, Pro $${PRO_PLAN_MONTHLY_USD}/mo, Max $${MAX_PLAN_MONTHLY_USD}/mo), or Pay-As-You-Go from $${minTopUpUsd} for small teams, agencies, and orgs`
    : ` or Pay-As-You-Go from $${minTopUpUsd} for solo developers, small teams, agencies, and orgs`;
  return `Free Beta (reviewed access)${paths} — paid nodes from ${entryHourlyLabel}.`;
}

export function consoleOfferingPricingBullets(monthlyPlans: boolean): string[] {
  return monthlyPlans
    ? [
        `Solo monthly plans — Plus ($${PLUS_PLAN_MONTHLY_USD}/mo), Pro ($${PRO_PLAN_MONTHLY_USD}/mo), Max ($${MAX_PLAN_MONTHLY_USD}/mo) — or Pay-As-You-Go from $${minTopUpUsd} for small teams, agencies, and orgs (paid nodes from ${entryHourlyLabel} with included disk)`,
        "Browser terminal and editor on free nodes (SSH keys optional); manual snapshots on paid plans and Pay-As-You-Go",
      ]
    : [
        `Pay-As-You-Go from $${minTopUpUsd} for solo developers, small teams, agencies, and orgs, with shared org credit and no monthly commitment (paid nodes from ${entryHourlyLabel} with included disk)`,
        "Browser terminal and editor on free nodes (SSH keys optional); manual snapshots on Pay-As-You-Go",
      ];
}

export function billingSourcePhrase(monthlyPlans: boolean): string {
  return monthlyPlans
    ? "your plan credit or Pay-As-You-Go balance"
    : "your Pay-As-You-Go balance";
}

export type PlansSectionCopy = {
  eyebrow: string;
  heading: string;
  intro: string;
};

export function plansSectionCopy(monthlyPlans: boolean): PlansSectionCopy {
  return monthlyPlans
    ? {
        eyebrow: "Monthly predictability · Solo developers",
        heading:
          "Predictable monthly plans for solo developers. Pay-As-You-Go for teams and orgs.",
        intro:
          "Pick a monthly plan for a predictable bill, or prepay credit that scales with your team.",
      }
    : {
        eyebrow: "Free Beta · Pay-As-You-Go",
        heading: "Start free. Scale with Pay-As-You-Go.",
        intro:
          "Try the Console on Free Beta, then prepay credit that scales from one solo developer to a whole org.",
      };
}

export type PlanCard = {
  id: "free-beta" | "plus" | "pro" | "max";
  eyebrow: string;
  name: string;
  price: string;
  cadence: string;
  summary: string;
  bullets: string[];
  cta: string;
  primary: boolean;
};

const freeBetaCard: PlanCard = {
  id: "free-beta",
  eyebrow: "Closed beta · Reviewed access",
  name: "Free Beta",
  price: "$0",
  cadence: "reviewed access",
  summary: "Try the Console free. No card needed.",
  bullets: [
    `${FREE_TIER_STARTER_HOURS} one-time starter hours`,
    `Up to ${freeNodeWord} ${formatSpecList(FREE_TIER_NODE_SPECS)} nodes`,
    `$0 paused for up to ${FREE_TIER_PAUSED_RETENTION_DAYS} days`,
    "Idle auto-pause (2–60 min)",
    "No manual snapshots",
  ],
  cta: "Request Free Beta",
  primary: false,
};

const monthlyPlanCards: PlanCard[] = [
  {
    id: "plus",
    eyebrow: "Solo · Predictable part-time",
    name: "Plus",
    price: `$${PLUS_PLAN_MONTHLY_USD}`,
    cadence: "/mo",
    summary: "A part-time brain with on-demand hands.",
    bullets: [
      `$${PLUS_PLAN_MONTHLY_USD} credit each month (~415 h on n4)`,
      `${PLAN_FREE_PAUSED_DAYS} free paused days per node`,
      "Manual snapshots",
      "Priority bare metal & direct SSH",
      `All sizes from ${entryHourlyLabel}`,
    ],
    cta: "Start Plus",
    primary: false,
  },
  {
    id: "pro",
    eyebrow: "Recommended · Solo always-on",
    name: "Pro",
    price: `$${PRO_PLAN_MONTHLY_USD}`,
    cadence: "/mo",
    summary: "An always-on brain plus hands for daily work.",
    bullets: [
      `$${PRO_PLAN_MONTHLY_USD} credit each month`,
      "Covers a 4 GB always-on brain + ~307 h of hands",
      `${PLAN_FREE_PAUSED_DAYS} free paused days per node`,
      "Manual snapshots & priority bare metal",
      "Overage draws from PAYG credit",
    ],
    cta: "Start Pro",
    primary: true,
  },
  {
    id: "max",
    eyebrow: "Solo · Heavy parallel hands",
    name: "Max",
    price: `$${MAX_PLAN_MONTHLY_USD}`,
    cadence: "/mo",
    summary: "An always-on brain with heavy parallel hands.",
    bullets: [
      `$${MAX_PLAN_MONTHLY_USD} credit each month`,
      "Brain + ~1,344 h of hands, or 2 brains + ~614 h",
      `${PLAN_FREE_PAUSED_DAYS} free paused days per node`,
      "Manual snapshots & priority bare metal",
      "Higher paid node cap",
      "Overage draws from PAYG credit",
    ],
    cta: "Start Max",
    primary: false,
  },
];

export function planCards(monthlyPlans: boolean): PlanCard[] {
  return monthlyPlans ? [freeBetaCard, ...monthlyPlanCards] : [freeBetaCard];
}

export type PaygCardCopy = {
  eyebrow: string;
  summary: string;
  bullets: string[];
  capNote: string;
};

export function paygCardCopy(monthlyPlans: boolean): PaygCardCopy {
  const sharedBullets = [
    `Packs from $${minTopUpUsd} to $${maxTopUpUsd}`,
    "Share across members and multiple brains",
    `${FREE_PAUSED_DAYS} free paused days per node`,
    "Manual snapshots",
    ...monthlyCapBullets(),
  ];
  return monthlyPlans
    ? {
        eyebrow: "Flexible scaling · Small teams, agencies & orgs",
        summary:
          "Prepay shared credit for your org. No monthly commitment, and credit never expires.",
        bullets: [...sharedBullets, "Also covers overage on any monthly plan"],
        capNote: monthlyCapNote(),
      }
    : {
        eyebrow: "Recommended · Solo devs, teams, agencies & orgs",
        summary:
          "Prepay credit that scales from one brain to a whole org fleet. Share it across members, with no monthly commitment, and credit never expires.",
        bullets: [...sharedBullets, `All sizes from ${entryHourlyLabel}`],
        capNote: monthlyCapNote(),
      };
}

export type BillingFact = {
  title: string;
  detail: string;
};

export function walletBillingFact(monthlyPlans: boolean): BillingFact {
  const warning = `Below ${LOW_BALANCE_WARNING_HOURS} hours of balance, admins get an email; a negative balance starts a ${GRACE_WINDOW_HOURS}-hour grace window before paid nodes pause.`;
  return monthlyPlans
    ? {
        title: "Monthly plans & PAYG wallet",
        detail: `Usage spends plan credit first, then PAYG credit. ${warning}`,
      }
    : {
        title: "Pay-As-You-Go wallet",
        detail: `Usage spends prepaid PAYG credit, which never expires. ${warning}`,
      };
}

export function monthlyCapBillingFacts(): BillingFact[] {
  const terms = cappedPlanTerms();
  if (terms.length === 0) return [];
  const labels = terms.map(({ plan }) => plan.label).join(" and ");
  return [{ title: `Monthly ceiling on ${labels} nodes`, detail: monthlyCapTerms() }];
}

export function pauseBillingFact(monthlyPlans: boolean): BillingFact {
  const freeDays = monthlyPlans
    ? `After free paused days (${PLAN_FREE_PAUSED_DAYS} per node each UTC month on plans, ${FREE_PAUSED_DAYS} on PAYG)`
    : `After ${FREE_PAUSED_DAYS} free paused days per node each UTC month`;
  return {
    title: "Pause, snapshots, or destroy",
    detail: `Pausing stops the running charge and keeps the node disk. ${freeDays}, the whole paused disk costs $${PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)}/GB-month warm (${formatPausedMonthlyList()} at included disk) or $${COLD_PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)}/GB-month after it moves to cold storage.`,
  };
}

export type LlmTxtBillingCopy = {
  funding: string;
  lowBalance: string;
  freePausedWindow: string;
  nodeCapNote: string;
  drainNote: string;
};

const topUpAmountsText = `${TOP_UP_AMOUNTS_USD.slice(0, -1).join(", ")}, or ${maxTopUpUsd} USD`;

export function llmTxtBillingCopy(monthlyPlans: boolean): LlmTxtBillingCopy {
  return monthlyPlans
    ? {
        funding: `Paid nodes run from a solo monthly plan, a prepaid pay-as-you-go (PAYG) wallet, or both, each on a dedicated VM rather than shared infrastructure. Solo monthly plans provide predictable monthly billing: Plus at $${PLUS_PLAN_MONTHLY_USD}/mo ($${PLUS_PLAN_MONTHLY_USD} monthly credit, ~415 h n4 or ~664 h n2), Pro (recommended) at $${PRO_PLAN_MONTHLY_USD}/mo ($${PRO_PLAN_MONTHLY_USD} monthly credit: 1 x 4 GB always-on brain at $35.19/mo plus ~307 h of 4 GB hands), and Max at $${MAX_PLAN_MONTHLY_USD}/mo ($${MAX_PLAN_MONTHLY_USD} monthly credit: 1 x 4 GB always-on brain plus ~1,344 h of 4 GB hands, or 2 x 4 GB always-on brains plus ~614 h of 4 GB hands, plus a higher paid node cap). Each monthly plan includes ${PLAN_FREE_PAUSED_DAYS} free paused days per node each UTC month, manual snapshots, and priority bare metal. Pay-As-You-Go (PAYG) wallet packs of ${topUpAmountsText} (${FREE_PAUSED_DAYS} free paused days per node each UTC month and manual snapshots, with no monthly commitment) are built for small teams, agencies, and orgs scaling across multiple brains and invited members with a shared org wallet, and automatically act as Bucket 2 Overage Wallet above monthly plans. Usage drains Bucket 1 monthly plan credits first, then Bucket 2 prepaid PAYG wallet funds; monthly plan credits reset on each billing cycle, while prepaid wallet funds never expire.`,
        lowBalance: `When remaining plan credits and wallet funds cover less than ${LOW_BALANCE_WARNING_HOURS} hours of spend, the org admins get an email; a negative balance or failed plan renewal starts a ${GRACE_WINDOW_HOURS}-hour grace window`,
        freePausedWindow: `Each paid node gets ${PLAN_FREE_PAUSED_DAYS} free paused days each UTC calendar month on Plus, Pro, and Max plans, and ${FREE_PAUSED_DAYS} on PAYG, summed across its pauses.`,
        nodeCapNote: " (Max includes a higher paid node cap)",
        drainNote: `, and usage drains Bucket 1 monthly Plus ($${PLUS_PLAN_MONTHLY_USD}/mo), Pro ($${PRO_PLAN_MONTHLY_USD}/mo), or Max ($${MAX_PLAN_MONTHLY_USD}/mo) plan credits before Bucket 2 prepaid PAYG wallet packs (${topUpAmountsText}).`,
      }
    : {
        funding: `Paid nodes run from a prepaid pay-as-you-go (PAYG) wallet, each on a dedicated VM rather than shared infrastructure. PAYG is the paid path for solo developers, small teams, agencies, and orgs: wallet packs of ${topUpAmountsText} (${FREE_PAUSED_DAYS} free paused days per node each UTC month and manual snapshots, with no monthly commitment) scale across multiple brains and invited members with a shared org wallet, and prepaid wallet funds never expire.`,
        lowBalance: `When remaining wallet funds cover less than ${LOW_BALANCE_WARNING_HOURS} hours of spend, the org admins get an email; a negative balance starts a ${GRACE_WINDOW_HOURS}-hour grace window`,
        freePausedWindow: `Each paid node gets ${FREE_PAUSED_DAYS} free paused days each UTC calendar month, summed across its pauses.`,
        nodeCapNote: "",
        drainNote: `, and usage draws from prepaid PAYG wallet packs (${topUpAmountsText}).`,
      };
}
