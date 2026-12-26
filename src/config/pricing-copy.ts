import { estimate } from "@mifunedev/pricing";
import {
  ALWAYS_ON_PILOT_REGION_LABEL,
  ALWAYS_ON_SWITCH_FEE_USD,
  alwaysOnBreakEvenHours,
  alwaysOnMonthlyUsd,
  alwaysOnPlans,
  AUTO_PAUSE_DEFAULT_IDLE_MINUTES,
  AUTO_PAUSED_BRAIN_HOURS_PER_MONTH,
  AUTO_PAUSED_BRAIN_PAUSED_HOURS_PER_MONTH,
  BRAIN_PRESET_SPEC,
  cappedPlans,
  cloudNodePlans,
  COLD_PAUSED_DISK_USD_PER_GB_MONTH,
  countWord,
  DISK_SIZE_STEP_GB,
  emptyFleet,
  entryPlan,
  EXTRA_DISK_USD_PER_GB_MONTH,
  fleetTotalUsd,
  formatCapUsd,
  formatHourlyUsd,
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
  PAID_IDLE_MINUTES_MAX,
  PAID_IDLE_MINUTES_MIN,
  PAUSED_DISK_USD_PER_GB_MONTH,
  PAUSED_NODE_CAP_PER_ORG,
  PLAN_FREE_PAUSED_DAYS,
  planBySpec,
  PLUS_PLAN_MONTHLY_USD,
  pricingRates,
  PRO_PLAN_MONTHLY_USD,
  REVIEW_BYPASS_MIN_USD,
  TOP_UP_AMOUNTS_USD,
  type CloudNodePlan,
} from "./cloud-pricing.ts";
import { alwaysOnEnabled } from "./features.ts";
import { OFFERING_URLS } from "./offerings.ts";

export const MONTHLY_PLAN_COPY =
  /\b(?:Plus|Pro|Max)\b|[Mm]onthly plans?|[Pp]lan credits?|[Pp]aid plans|[Oo]verage|(?<!\bown )[Ss]ubscri(?:be|ption)|Bucket|\$(?:20|50|100)\/mo/;

const minTopUpUsd = TOP_UP_AMOUNTS_USD[0];
const maxTopUpUsd = TOP_UP_AMOUNTS_USD[TOP_UP_AMOUNTS_USD.length - 1];
const entryHourlyLabel = `${formatHourlyUsd(fullHourUsd(entryPlan))}/hr`;
const freeNodeWord = countWord(FREE_TIER_NODE_COUNT);

export const REVIEW_BYPASS_SENTENCE = `To skip the review, buy $${REVIEW_BYPASS_MIN_USD} or more of prepaid credit. This way includes no free hours.`;

export const PRICE_CURRENCY_SENTENCE = "All prices are in US dollars (USD).";

export const CREDIT_MINIMUM_SENTENCE = `With Console access, the smallest pack is $${minTopUpUsd}. To skip the access review, the minimum is $${REVIEW_BYPASS_MIN_USD}.`;

export const CHECKOUT_SENTENCE =
  "Checkout adds no tax: you pay the listed amount. Pay with a card, Apple Pay, Google Pay, or Link. Apple Pay and Google Pay appear only on supported devices.";

export const START_PATH_NOTE = `Short review: a closed-beta application about how you plan to use the Console. Then ${FREE_TIER_STARTER_HOURS} free hours. When they run out, add a payment method and buy credit from $${minTopUpUsd}. ${REVIEW_BYPASS_SENTENCE}`;

export const PAYMENT_METHOD_SENTENCE =
  "Adding a payment method ends free-hour use; removing it returns you to the free hours left. During evaluation, admins can grant extra credit and nodes on request.";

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
      `A persistent ${plan.label} node (${plan.vcpu} vCPU) bills ${formatHourlyUsd(fullHourUsd(plan))}/hr, up to ${cap} per UTC month for running charges: compute plus the included ${plan.diskGb} GB disk.`,
  );
  return `${sentences.join(" ")} ${OUTSIDE_CAP_SENTENCE}`;
}

export function monthlyCapBullets(): string[] {
  return cappedPlanTerms().map(
    ({ plan, cap }) =>
      `${plan.label} nodes: ${formatHourlyUsd(fullHourUsd(plan))}/hr, up to ${cap} per UTC month for running charges`,
  );
}

function monthlyCapNote(): string {
  return cappedPlanTerms().length === 0 ? "" : OUTSIDE_CAP_SENTENCE;
}

export function pricingPageDescription(monthlyPlans: boolean): string {
  const paths = monthlyPlans
    ? `pick a solo-developer monthly plan (Plus $${PLUS_PLAN_MONTHLY_USD}/mo, Pro $${PRO_PLAN_MONTHLY_USD}/mo, Max $${MAX_PLAN_MONTHLY_USD}/mo), or scale small teams, agencies, and orgs with Pay-As-You-Go packs from $${minTopUpUsd}`
    : `then scale from a solo developer to a team, agency, or org with Pay-As-You-Go packs from $${minTopUpUsd} — shared org credit, no monthly commitment`;
  return `Mifune Console nodes run on a dedicated VM from ${entryHourlyLabel} with included disk, and compute bills per second. Idle nodes auto-pause, and there is no per-seat fee. Start on the free tier (short access review, ${FREE_TIER_STARTER_HOURS} free hours), ${paths}. ${REVIEW_BYPASS_SENTENCE} AI usage is not included — sign in to each agent CLI with your own account. Or self-host the Apache-2.0 licensed project yourself.`;
}

export type HeroStat = {
  value: string;
  label: string;
};

export function pricingHeroStats(monthlyPlans: boolean): HeroStat[] {
  const credit: HeroStat = monthlyPlans
    ? { value: `$${PLUS_PLAN_MONTHLY_USD}/mo`, label: "Plus plan credit" }
    : { value: `$${minTopUpUsd}`, label: "Smallest pack with access. Credit never expires" };
  return [
    {
      value: freeTierCard.price,
      label: `${freeTierCard.name}, ${FREE_TIER_STARTER_HOURS} free hours, no card`,
    },
    {
      value: entryHourlyLabel,
      label: "Hourly Pay-As-You-Go, auto-pauses idle",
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
  return [{ term: "Ceiling", detail: `${ceilings}.` }];
}

export function billingLimits(): BillingLimit[] {
  return [
    ...ceilingLimits(),
    {
      term: "Auto top-up limit",
      detail: "Set a monthly limit. At the limit, top-ups stop.",
    },
    {
      term: "Spend alerts",
      detail: `Each org admin and verified billing account manager gets an email when the balance covers less than ${LOW_BALANCE_WARNING_HOURS}h of spend, and when auto top-up reaches its monthly limit.`,
    },
    {
      term: "Grace window",
      detail: `Below zero: ${GRACE_WINDOW_HOURS}h grace, then paid nodes pause.`,
    },
    {
      term: "Extra disk",
      detail: `$${EXTRA_DISK_USD_PER_GB_MONTH.toFixed(2)}/GB-month, ${DISK_SIZE_STEP_GB} GB steps to ${MAX_DISK_GB} GB.`,
    },
    {
      term: "Auto-pause",
      detail: `Idle nodes pause after ${AUTO_PAUSE_DEFAULT_IDLE_MINUTES} min by default; paid nodes set ${PAID_IDLE_MINUTES_MIN}–${PAID_IDLE_MINUTES_MAX.toLocaleString("en-US")} min or off. An agent process keeps a node awake. Up to ${PAUSED_NODE_CAP_PER_ORG} paused nodes per org.`,
    },
    {
      term: "Wake on request",
      detail:
        "Opt in per node. A signed-in operator wakes a paused node from its terminal address, except from cold storage.",
    },
  ];
}

export type AutoPausedBrainExample = {
  label: string;
  runningHours: number;
  pausedHours: number;
  freePausedDays: number;
  alwaysOnUsd: number;
  autoPausedUsd: number;
  runningUsd: number;
  pausedDiskUsd: number;
};

export function autoPausedBrainExample(): AutoPausedBrainExample {
  const plan = planBySpec(BRAIN_PRESET_SPEC);
  const autoPaused = estimate(
    {
      nodes: [
        {
          spec: plan.spec,
          count: 1,
          hoursPerMonth: AUTO_PAUSED_BRAIN_HOURS_PER_MONTH,
          mode: "hourly",
          extraDiskGb: 0,
          pausedHours: AUTO_PAUSED_BRAIN_PAUSED_HOURS_PER_MONTH,
        },
      ],
    },
    pricingRates(),
  );
  const { computeUsd, runningStorageUsd, pausedDiskUsd } = autoPaused.lineItems;
  return {
    label: plan.label,
    runningHours: AUTO_PAUSED_BRAIN_HOURS_PER_MONTH,
    pausedHours: AUTO_PAUSED_BRAIN_PAUSED_HOURS_PER_MONTH,
    freePausedDays: FREE_PAUSED_DAYS,
    alwaysOnUsd: nodeMonthUsd(plan, HOURS_PER_MONTH),
    autoPausedUsd: autoPaused.totalUsd,
    runningUsd: Math.round((computeUsd + runningStorageUsd) * 100) / 100,
    pausedDiskUsd,
  };
}

export function autoPausedBrainExampleSentence(): string {
  const example = autoPausedBrainExample();
  return `Example: a ${example.label} brain that never pauses costs ${formatUsdTotal(example.alwaysOnUsd)} a month. With auto-pause and ${example.runningHours} running hours, it costs ${formatUsdTotal(example.autoPausedUsd)}: ${formatUsdTotal(example.runningUsd)} running plus ${formatUsdTotal(example.pausedDiskUsd)} paused disk after ${example.freePausedDays} free paused days.`;
}

export const MEMBER_REVIEW_FOOTNOTE =
  `Each member needs Console access: a short access review, or $${REVIEW_BYPASS_MIN_USD} or more of prepaid credit in their personal space.`;

export type CopyLink = { href: string; label: string };

export const BRING_YOUR_OWN_SUBSCRIPTION = {
  lead: "Bring your own subscription or API key",
  detail: "no token markup, no model lock-in.",
} as const;

export const BRING_YOUR_OWN_AGENT_SENTENCE =
  "Run Claude Code, Codex, Pi, or another agent on your own subscription or API key.";

export const BRAIN_AND_HANDS_DOCS_LINK: CopyLink = {
  href: "/docs/console/nodes#brain-and-hands",
  label: "Brain and hands docs",
};

export const NODE_LIFECYCLE_DOCS_LINK: CopyLink = {
  href: "/docs/console/nodes#lifecycle",
  label: "Node lifecycle docs",
};

export type FactoryRole = {
  step: string;
  title: string;
  badge: string;
  description: string;
  highlights: string[];
};

export type NodeCommandStep = {
  command: string;
  caption: string;
};

export type HomeFactoryCopy = {
  eyebrow: string;
  heading: string;
  lead: string;
  commandsHeading: string;
  commands: NodeCommandStep[];
  commandsClose: string;
  roles: FactoryRole[];
  harnessesLabel: string;
  harnessesMoreLabel: string;
  harnessesMoreHref: string;
  links: CopyLink[];
  cta: CopyLink;
};

export function homeFactoryCopy(): HomeFactoryCopy {
  const brainPlan = planBySpec(BRAIN_PRESET_SPEC);
  const bySize = [...cloudNodePlans].sort((a, b) => a.ramGb - b.ramGb);
  const smallestPlan = bySize[0];
  const largestPlan = bySize[bySize.length - 1];
  return {
    eyebrow: "Mifune Console",
    heading: "One brain plans. Hands do the work.",
    lead: "A lights-out cloud software factory. Right-size each machine, auto-pause idle compute, and bring your own subscription.",
    commandsHeading: "Five commands with the docker provider",
    commands: [
      {
        command: "agro node create --provider docker --name agro-hand",
        caption: "Create a hand for your repositories.",
      },
      {
        command: "agro node destroy agro-base --provider docker --yes",
        caption: "Destroy a base, a node made with --profile base for one build and test run.",
      },
      {
        command: "agro node pause agro-hand --provider docker",
        caption: "Pause the hand to stop its compute. The disk stays.",
      },
      {
        command: "agro node fork agro-hand --provider docker --name agro-hand-2",
        caption: "Fork the paused hand. A docker fork needs a stopped source.",
      },
      {
        command: "agro node resume agro-hand --provider docker",
        caption: "Resume the hand. Its disk is as you left it.",
      },
    ],
    commandsClose:
      "Pause a hand to stop its compute, fork it into a second hand, and resume it when you need it again.",
    roles: [
      {
        step: "01",
        title: "Brain",
        badge: `${brainPlan.label}+ RAM · Auto-pause`,
        description:
          "Persistent workspace with a browser editor. Agents keep running after you close your laptop.",
        highlights: [
          "Bring your own subscription or API key",
          "Auto-pauses idle compute",
        ],
      },
      {
        step: "02",
        title: "Hands",
        badge: `${smallestPlan.label}–${largestPlan.label} RAM · Forkable`,
        description:
          "Isolated nodes for builds, dev, and prod. Heavy work runs on hands so the brain stays free to plan.",
        highlights: [
          "Pause, resume, or fork anytime",
          "Multiple repos per hand",
        ],
      },
      {
        step: "03",
        title: "Ship",
        badge: "Custom domains · No seat fee",
        description:
          "Control from the brain or laptop. Share with your team and publish live apps.",
        highlights: [
          "Publish apps on your own domain",
          "Monthly cap and spend alerts",
        ],
      },
    ],
    harnessesLabel: "Works with your harness",
    harnessesMoreLabel: "+5 more harnesses",
    harnessesMoreHref: "/docs/agro/harnesses/overview",
    links: [
      { href: "/docs/agro/intro", label: "Read the AGRO docs" },
      BRAIN_AND_HANDS_DOCS_LINK,
      { href: "/pricing#billing-mechanics-heading", label: "Budget controls" },
    ],
    cta: consoleStartLink(),
  };
}

export type SupportArea = {
  title: string;
  description: string;
  links?: CopyLink[];
};

export const DEPLOYMENT_PLANNING: SupportArea = {
  title: "Deployment planning",
  description:
    "Plan your brain, hands, node sizes, auto-pause settings, apps, and custom domains for your workflow and budget.",
  links: [BRAIN_AND_HANDS_DOCS_LINK, NODE_LIFECYCLE_DOCS_LINK],
};

export const CLOUD_SERVICE_DESCRIPTION =
  "A managed AGRO workspace for coding agents: a brain plans, hands run the work, idle nodes auto-pause.";

const PREPAID_PAYG_FROM = `prepaid Pay-As-You-Go credit from $${minTopUpUsd}`;

function homePaidPaths(monthlyPlans: boolean): string {
  return monthlyPlans
    ? `plans from $${PLUS_PLAN_MONTHLY_USD}/mo or Pay-As-You-Go from $${minTopUpUsd}`
    : PREPAID_PAYG_FROM;
}

export function homeConsoleCard(monthlyPlans: boolean): {
  summary: string;
  price: string;
} {
  return {
    summary: `Mifune runs dedicated VMs for your agents, and idle nodes pause. Try it on your own work first: ${FREE_TIER_STARTER_HOURS} free hours, no card.`,
    price: `Then ${homePaidPaths(monthlyPlans)}, nodes from ${entryHourlyLabel}.`,
  };
}

export function homeMetaDescription(monthlyPlans: boolean): string {
  return `Coding-agent workspaces: a brain plans, hands run the work, idle nodes auto-pause. Self-host AGRO (Apache-2.0), or use the Mifune Console: start free, then ${homePaidPaths(monthlyPlans)}.`;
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

export function plansSectionCopy(
  monthlyPlans: boolean,
  alwaysOn: boolean = alwaysOnEnabled(),
): PlansSectionCopy {
  if (!monthlyPlans && !alwaysOn) {
    return {
      eyebrow: "Free tier · Pay-As-You-Go",
      heading: "Start free. Scale hourly.",
      intro:
        "Try the Console on the free tier, then prepay Pay-As-You-Go credit for hourly nodes.",
    };
  }
  return monthlyPlans
    ? {
        eyebrow: "Monthly predictability · Solo developers",
        heading:
          "Predictable monthly plans for solo developers. Pay-As-You-Go for teams and orgs.",
        intro:
          "Pick a monthly plan for a predictable bill, or prepay credit that scales with your team.",
      }
    : {
        eyebrow: "Free tier · Pay-As-You-Go · Always On",
        heading: "Start free. Scale hourly or reserve Always On.",
        intro:
          "Try the Console on the free tier, prepay Pay-As-You-Go credit for intermittent and team workloads, or reserve Always On nodes for continuous use.",
      };
}

export type PlanCard = {
  id: "free-tier" | "plus" | "pro" | "max";
  eyebrow: string;
  name: string;
  price: string;
  cadence: string;
  summary: string;
  bullets: string[];
  cta: string;
  primary: boolean;
};

const freeTierCard: PlanCard = {
  id: "free-tier",
  eyebrow: "Free tier · Short access review",
  name: "Free tier",
  price: "$0",
  cadence: "after a short review",
  summary: "Try before you buy: prove the value on your own work. No card needed.",
  bullets: [
    `${FREE_TIER_STARTER_HOURS} free hours`,
    `Up to ${freeNodeWord} ${formatSpecList(FREE_TIER_NODE_SPECS)} nodes`,
    `$0 paused for up to ${FREE_TIER_PAUSED_RETENTION_DAYS} days`,
    "Idle auto-pause (2–60 min)",
    "No manual snapshots",
  ],
  cta: "Start free",
  primary: false,
};

export function consoleStartLink(): CopyLink {
  return { href: OFFERING_URLS.cloud, label: freeTierCard.cta };
}

export function buyCreditLink(): CopyLink {
  return {
    href: OFFERING_URLS.cloud,
    label: "Add a payment method and buy credit",
  };
}

function starterHoursThenPaid(monthlyPlans: boolean): string {
  const paidPath = monthlyPlans
    ? `a monthly plan or Pay-As-You-Go, top-ups from $${minTopUpUsd}`
    : PREPAID_PAYG_FROM;
  return `${FREE_TIER_STARTER_HOURS} free hours. Then ${paidPath}.`;
}

export function compareStartPath(monthlyPlans: boolean): string {
  return `Short access review, no card: ${starterHoursThenPaid(monthlyPlans)} ${REVIEW_BYPASS_SENTENCE}`;
}

export function supportStartPath(monthlyPlans: boolean): string {
  return `No Console account? ${freeTierCard.cta}. ${compareStartPath(monthlyPlans)}`;
}

const monthlyPlanCards: PlanCard[] = [
  {
    id: "plus",
    eyebrow: "Solo · Predictable part-time",
    name: "Plus",
    price: `$${PLUS_PLAN_MONTHLY_USD}`,
    cadence: "/mo",
    summary: "A part-time brain with on-demand hands.",
    bullets: [
      `$${PLUS_PLAN_MONTHLY_USD} credit each month (~444 h on n4)`,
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
      "Covers a 4 GB always-on brain + ~381 h of hands",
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
      "Brain + ~1,492 h of hands, or 2 brains + ~762 h",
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
  return monthlyPlans ? [freeTierCard, ...monthlyPlanCards] : [freeTierCard];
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
    "No per-seat fee: invite your whole team free, one shared wallet",
    `${FREE_PAUSED_DAYS} free paused days per node`,
    "Manual snapshots",
    ...monthlyCapBullets(),
    CREDIT_MINIMUM_SENTENCE,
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

export type AlwaysOnTierCopy = {
  spec: CloudNodePlan["spec"];
  label: string;
  specsSummary: string;
  price: string;
  cadence: string;
  breakEvenHours: number;
  comparison: string;
  capNote?: string;
};

export type AlwaysOnCardCopy = {
  eyebrow: string;
  heading: string;
  summary: string;
  regionLabel: string;
  cta: CopyLink;
  tiers: AlwaysOnTierCopy[];
  disclosures: string[];
};

export function alwaysOnCardCopy(): AlwaysOnCardCopy {
  const switchFee = formatCapUsd(ALWAYS_ON_SWITCH_FEE_USD);
  const tiers: AlwaysOnTierCopy[] = alwaysOnPlans.flatMap((plan) => {
    const monthlyUsd = alwaysOnMonthlyUsd(plan, true);
    const breakEvenHours = alwaysOnBreakEvenHours(plan, true);
    if (monthlyUsd === null || breakEvenHours === null) return [];
    const paygCap = monthlyRunningCapUsd(plan);
    const tier: AlwaysOnTierCopy = {
      spec: plan.spec,
      label: plan.label,
      specsSummary: `${plan.vcpu} vCPU · ${plan.ramGb} GB RAM · ${plan.diskGb} GB disk`,
      price: formatCapUsd(monthlyUsd),
      cadence: "/mo",
      breakEvenHours,
      comparison: `Break-even ~${breakEvenHours}h vs ${formatHourlyUsd(fullHourUsd(plan))}/hr Pay-As-You-Go`,
      ...(paygCap === null
        ? {}
        : {
            capNote: `The ${formatCapUsd(paygCap)} per UTC month running cap on ${plan.label} (${plan.spec}) nodes applies to Pay-As-You-Go only.`,
          }),
    };
    return [tier];
  });

  const cappedAlwaysOnNotes = tiers
    .map((tier) => tier.capNote)
    .filter((note): note is string => Boolean(note));

  return {
    eyebrow: `Always On reservation · ${ALWAYS_ON_PILOT_REGION_LABEL} pilot`,
    heading: "Always On reservations",
    summary:
      "Flat UTC-month reservations for continuous nodes that stay awake past break-even.",
    regionLabel: `${ALWAYS_ON_PILOT_REGION_LABEL} pilot availability`,
    cta: {
      href: OFFERING_URLS.cloud,
      label: "Reserve in Console",
    },
    tiers,
    disclosures: [
      `Pilot region: ${ALWAYS_ON_PILOT_REGION_LABEL} pilot availability.`,
      "UTC calendar proration on entry, renewing on the 1st at 00:00 UTC.",
      `${switchFee} in-place switch fee from hourly to Always On.`,
      "Settled wallet funds only (pending payments cannot fund a term).",
      "Idle auto-pause is disabled during the reservation; no additional uptime SLA.",
      "No automatic hourly fallback on expiry; returning to hourly requires migration.",
      "Intermittent-use workloads should stay on Pay-As-You-Go with auto-pause.",
      ...cappedAlwaysOnNotes,
    ],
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
        funding: `Paid nodes run from a solo monthly plan, a prepaid pay-as-you-go (PAYG) wallet, or both, each on a dedicated VM rather than shared infrastructure. Solo monthly plans provide predictable monthly billing: Plus at $${PLUS_PLAN_MONTHLY_USD}/mo ($${PLUS_PLAN_MONTHLY_USD} monthly credit, ~444 h n4 or ~664 h n2), Pro (recommended) at $${PRO_PLAN_MONTHLY_USD}/mo ($${PRO_PLAN_MONTHLY_USD} monthly credit: 1 x 4 GB always-on brain at $32.85/mo plus ~381 h of 4 GB hands), and Max at $${MAX_PLAN_MONTHLY_USD}/mo ($${MAX_PLAN_MONTHLY_USD} monthly credit: 1 x 4 GB always-on brain plus ~1,492 h of 4 GB hands, or 2 x 4 GB always-on brains plus ~762 h of 4 GB hands, plus a higher paid node cap). Each monthly plan includes ${PLAN_FREE_PAUSED_DAYS} free paused days per node each UTC month, manual snapshots, and priority bare metal. Pay-As-You-Go (PAYG) wallet packs of ${topUpAmountsText} (${FREE_PAUSED_DAYS} free paused days per node each UTC month and manual snapshots, with no monthly commitment) are built for small teams, agencies, and orgs scaling across multiple brains and invited members with a shared org wallet, and automatically act as Bucket 2 Overage Wallet above monthly plans. Usage drains Bucket 1 monthly plan credits first, then Bucket 2 prepaid PAYG wallet funds; monthly plan credits reset on each billing cycle, while prepaid wallet funds never expire.`,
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
