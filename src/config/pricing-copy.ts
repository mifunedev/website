import {
  COLD_PAUSED_DISK_USD_PER_GB_MONTH,
  countWord,
  entryPlan,
  formatHourlyUsd,
  formatPausedMonthlyList,
  formatSpecList,
  FREE_PAUSED_DAYS,
  FREE_TIER_ENROLLMENT_CAP,
  FREE_TIER_NODE_COUNT,
  FREE_TIER_NODE_SPECS,
  FREE_TIER_PAUSED_RETENTION_DAYS,
  FREE_TIER_STARTER_HOURS,
  fullHourUsd,
  GRACE_WINDOW_HOURS,
  LOW_BALANCE_WARNING_HOURS,
  MAX_PLAN_MONTHLY_USD,
  PAUSED_DISK_USD_PER_GB_MONTH,
  PLAN_FREE_PAUSED_DAYS,
  PLUS_PLAN_MONTHLY_USD,
  PRO_PLAN_MONTHLY_USD,
  TOP_UP_AMOUNTS_USD,
} from "./cloud-pricing.ts";

export const MONTHLY_PLAN_COPY =
  /\b(?:Plus|Pro|Max)\b|[Mm]onthly plans?|[Pp]lan credits?|[Pp]aid plans|[Oo]verage|[Ss]ubscri(?:be|ption)|Bucket|\$(?:20|50|100)\/mo/;

const minTopUpUsd = TOP_UP_AMOUNTS_USD[0];
const maxTopUpUsd = TOP_UP_AMOUNTS_USD[TOP_UP_AMOUNTS_USD.length - 1];
const entryHourlyLabel = `${formatHourlyUsd(fullHourUsd(entryPlan))}/hr`;
const freeNodeWord = countWord(FREE_TIER_NODE_COUNT);

export function pricingPageDescription(monthlyPlans: boolean): string {
  const paths = monthlyPlans
    ? `pick a solo-developer monthly plan (Plus $${PLUS_PLAN_MONTHLY_USD}/mo, Pro $${PRO_PLAN_MONTHLY_USD}/mo, Max $${MAX_PLAN_MONTHLY_USD}/mo), or scale small teams, agencies, and orgs with Pay-As-You-Go packs from $${minTopUpUsd}`
    : `then scale from a solo developer to a team, agency, or org with Pay-As-You-Go packs from $${minTopUpUsd} — shared org credit, no monthly commitment`;
  return `Mifune Console nodes bill per second they run on a dedicated VM, starting at ${entryHourlyLabel} with included disk. Start on Free Beta (${FREE_TIER_ENROLLMENT_CAP} reviewed seats, ${FREE_TIER_STARTER_HOURS} one-time starter hours), ${paths}. AI usage is not included — sign in to each agent CLI with your own account. Or self-host the Apache-2.0 licensed project yourself.`;
}

export function pricingHeroSummary(monthlyPlans: boolean): string {
  const paths = monthlyPlans
    ? `Solo plans: Plus $${PLUS_PLAN_MONTHLY_USD}/mo · Pro $${PRO_PLAN_MONTHLY_USD}/mo · Max $${MAX_PLAN_MONTHLY_USD}/mo · Teams & orgs: Pay-As-You-Go from $${minTopUpUsd}`
    : `Solo devs, teams & orgs: Pay-As-You-Go from $${minTopUpUsd}`;
  return `Free Beta (${FREE_TIER_ENROLLMENT_CAP} seats · ${FREE_TIER_STARTER_HOURS} one-time hrs) · ${paths} · Paid nodes from ${entryHourlyLabel}`;
}

export function homeHeroSummary(monthlyPlans: boolean): string {
  const paths = monthlyPlans
    ? `Solo plans: Plus $${PLUS_PLAN_MONTHLY_USD}/mo, Pro $${PRO_PLAN_MONTHLY_USD}/mo, Max $${MAX_PLAN_MONTHLY_USD}/mo · Teams & orgs: Pay-As-You-Go from $${minTopUpUsd}`
    : `Solo devs, teams & orgs: Pay-As-You-Go from $${minTopUpUsd}`;
  return `Free Beta (${FREE_TIER_ENROLLMENT_CAP} reviewed seats) · ${paths} · Paid nodes from ${entryHourlyLabel}`;
}

export function homePricingSummary(monthlyPlans: boolean): string {
  const paths = monthlyPlans
    ? `, solo monthly plans (Plus $${PLUS_PLAN_MONTHLY_USD}/mo, Pro $${PRO_PLAN_MONTHLY_USD}/mo, Max $${MAX_PLAN_MONTHLY_USD}/mo), or Pay-As-You-Go from $${minTopUpUsd} for small teams, agencies, and orgs`
    : ` or Pay-As-You-Go from $${minTopUpUsd} for solo developers, small teams, agencies, and orgs`;
  return `Free Beta (${FREE_TIER_ENROLLMENT_CAP} reviewed seats)${paths} — paid nodes from ${entryHourlyLabel}.`;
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
  eyebrow: `Closed beta · ${FREE_TIER_ENROLLMENT_CAP} seats`,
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
};

export function paygCardCopy(monthlyPlans: boolean): PaygCardCopy {
  const sharedBullets = [
    `Packs from $${minTopUpUsd} to $${maxTopUpUsd}`,
    "Share across members and multiple brains",
    `${FREE_PAUSED_DAYS} free paused days per node`,
    "Manual snapshots",
  ];
  return monthlyPlans
    ? {
        eyebrow: "Flexible scaling · Small teams, agencies & orgs",
        summary:
          "Prepay shared credit for your org. No monthly commitment, and credit never expires.",
        bullets: [...sharedBullets, "Also covers overage on any monthly plan"],
      }
    : {
        eyebrow: "Recommended · Solo devs, teams, agencies & orgs",
        summary:
          "Prepay credit that scales from one brain to a whole org fleet. Share it across members, with no monthly commitment, and credit never expires.",
        bullets: [...sharedBullets, `All sizes from ${entryHourlyLabel}`],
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

export function pauseBillingFact(monthlyPlans: boolean): BillingFact {
  const freeDays = monthlyPlans
    ? `After free paused days (${PLAN_FREE_PAUSED_DAYS} per node each UTC month on plans, ${FREE_PAUSED_DAYS} on PAYG)`
    : `After ${FREE_PAUSED_DAYS} free paused days per node each UTC month`;
  return {
    title: "Pause, snapshots, or destroy",
    detail: `Pausing stops the running charge and keeps /home/sandbox. ${freeDays}, paused paid nodes cost $${PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)}/GB-month hot (${formatPausedMonthlyList()} at included disk) or $${COLD_PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)}/GB-month cold.`,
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
        funding: `Paid nodes run from a solo monthly plan, a prepaid pay-as-you-go (PAYG) wallet, or both, each on a dedicated VM rather than shared infrastructure. Solo monthly plans provide predictable monthly billing: Plus at $${PLUS_PLAN_MONTHLY_USD}/mo ($${PLUS_PLAN_MONTHLY_USD} monthly credit, ~415 h n4 or ~664 h n2), Pro (recommended) at $${PRO_PLAN_MONTHLY_USD}/mo ($${PRO_PLAN_MONTHLY_USD} monthly credit: 1 x 4 GB always-on brain at $35.19/mo plus ~307 h of 4 GB hands), and Max at $${MAX_PLAN_MONTHLY_USD}/mo ($${MAX_PLAN_MONTHLY_USD} monthly credit: 1 x 4 GB always-on brain plus ~1,344 h of 4 GB hands, or 2 x 4 GB always-on brains plus ~614 h of 4 GB hands, plus a higher paid node cap). Each monthly plan includes ${PLAN_FREE_PAUSED_DAYS} free paused days per paused node, manual snapshots, and priority bare metal. Pay-As-You-Go (PAYG) wallet packs of ${topUpAmountsText} (${FREE_PAUSED_DAYS} free paused days per paused node and manual snapshots, with no monthly commitment) are built for small teams, agencies, and orgs scaling across multiple brains and invited members with a shared org wallet, and automatically act as Bucket 2 Overage Wallet above monthly plans. Usage drains Bucket 1 monthly plan credits first, then Bucket 2 prepaid PAYG wallet funds; monthly plan credits reset on each billing cycle, while prepaid wallet funds never expire.`,
        lowBalance: `When remaining plan credits and wallet funds cover less than ${LOW_BALANCE_WARNING_HOURS} hours of spend, the org admins get an email; a negative balance or failed plan renewal starts a ${GRACE_WINDOW_HOURS}-hour grace window`,
        freePausedWindow: `Plus, Pro, and Max plans include ${PLAN_FREE_PAUSED_DAYS} free paused days per paused node, and PAYG includes ${FREE_PAUSED_DAYS} free paused days.`,
        nodeCapNote: " (Max includes a higher paid node cap)",
        drainNote: `, and usage drains Bucket 1 monthly Plus ($${PLUS_PLAN_MONTHLY_USD}/mo), Pro ($${PRO_PLAN_MONTHLY_USD}/mo), or Max ($${MAX_PLAN_MONTHLY_USD}/mo) plan credits before Bucket 2 prepaid PAYG wallet packs (${topUpAmountsText}).`,
      }
    : {
        funding: `Paid nodes run from a prepaid pay-as-you-go (PAYG) wallet, each on a dedicated VM rather than shared infrastructure. PAYG is the paid path for solo developers, small teams, agencies, and orgs: wallet packs of ${topUpAmountsText} (${FREE_PAUSED_DAYS} free paused days per paused node and manual snapshots, with no monthly commitment) scale across multiple brains and invited members with a shared org wallet, and prepaid wallet funds never expire.`,
        lowBalance: `When remaining wallet funds cover less than ${LOW_BALANCE_WARNING_HOURS} hours of spend, the org admins get an email; a negative balance starts a ${GRACE_WINDOW_HOURS}-hour grace window`,
        freePausedWindow: `PAYG includes ${FREE_PAUSED_DAYS} free paused days per paused node.`,
        nodeCapNote: "",
        drainNote: `, and usage draws from prepaid PAYG wallet packs (${topUpAmountsText}).`,
      };
}
