import {
  cloudNodePlans,
  COLD_PAUSED_DISK_USD_PER_GB_MONTH,
  countWord,
  DISK_SIZE_STEP_GB,
  DISPOSABLE_BOOT_STORAGE_HOURLY_USD,
  emptyFleet,
  entryPlan,
  EXTRA_DISK_USD_PER_GB_MONTH,
  fleetTotalUsd,
  formatHourlyUsd,
  formatPausedMonthlyList,
  formatSpecList,
  formatTopUpAmounts,
  formatUsdTotal,
  FREE_PAUSED_DAYS,
  FREE_TIER_ENROLLMENT_CAP,
  FREE_TIER_NODE_COUNT,
  FREE_TIER_NODE_SPECS,
  FREE_TIER_PAUSED_NODE_CAP,
  FREE_TIER_PAUSED_RETENTION_DAYS,
  FREE_TIER_STARTER_HOURS,
  fullHourUsd,
  GRACE_WINDOW_HOURS,
  HOURS_PER_MONTH,
  LOW_BALANCE_WARNING_HOURS,
  MAX_DISK_GB,
  MAX_PLAN_MONTHLY_USD,
  MINIMUM_BILLED_SECONDS,
  NODE_LIMIT_SUPPORT_EMAIL,
  PAID_NODE_LIMIT_PER_ORG,
  PAUSED_DISK_USD_PER_GB_MONTH,
  PLAN_FREE_PAUSED_DAYS,
  PLUS_PLAN_MONTHLY_USD,
  PRO_PLAN_MONTHLY_USD,
  TOP_UP_AMOUNTS_USD,
} from "@/config/cloud-pricing";

const freePausedNodeLabel =
  FREE_TIER_PAUSED_NODE_CAP === 1 ? "paused free node" : "paused free nodes";

const freeTierOffer = `up to ${countWord(FREE_TIER_NODE_COUNT)} free ${formatSpecList(FREE_TIER_NODE_SPECS)} nodes (at most ${countWord(FREE_TIER_PAUSED_NODE_CAP)} manually paused) that share ${FREE_TIER_STARTER_HOURS} one-time starter hours with no calendar expiration`;

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "What is AGRO?",
    answer:
      "AGRO, formerly Open Harness, is an Apache-2.0 licensed, isolated, persistent workspace for coding agents. It runs on a laptop, a remote VM, or a Mifune Console node; Docker is one supported runtime. It keeps one project and its toolchain in one workspace and supports Claude Code, Codex, Pi, and other opt-in agent CLIs.",
  },
  {
    question: "What problem does it solve?",
    answer:
      "AGRO keeps project toolchains off your host and gives coding agents a workspace that persists between sessions. It can run locally or on a remote VM; remote agents can work unattended or on schedules and can be reachable over Slack. Isolated git worktrees support parallel branches and delegation.",
  },
  {
    question: "What does Mifune provide?",
    answer:
      "Mifune maintains the open-source AGRO project, operates the Mifune Console as the managed path, and offers forward-deployed engineering support to Console customers.",
  },
  {
    question: "How do the Mifune Console and open source differ?",
    answer:
      "With the Mifune Console, Mifune operates the managed environment. With open source, your team can inspect and adapt AGRO, then operate it locally or on a remote VM. Choose based on who should own the environment and review each destination for path-specific details.",
  },
  {
    question: "When should I use engineering support?",
    answer:
      "Forward-deployed support is optional for Console customers who want Mifune engineers alongside their team to plan, implement, integrate, troubleshoot, or hand off a Console deployment.",
  },
  {
    question: "How do I start?",
    answer: `Open console.mifune.dev to request Free Beta access (${FREE_TIER_ENROLLMENT_CAP} reviewed closed-beta seats, no card): ${freeTierOffer}, ${FREE_TIER_PAUSED_RETENTION_DAYS} days of paused retention, opened in your browser with SSH keys optional. Paid nodes start at ${formatHourlyUsd(fullHourUsd(entryPlan))}/hr with included disk, and manual snapshots are available on paid plans. Visit github.com/mifunedev/agro and read the docs at mifune.dev/docs/agro/intro for the self-hosted path. Email hello@mifune.dev to discuss engineering support for the Console.`,
  },
];

const hourlyRateSentence = cloudNodePlans
  .map(
    (plan) =>
      `${plan.label} (${plan.vcpu} vCPU, ${plan.ramGb} GB RAM, ${plan.diskGb} GB SSD included) is ${formatHourlyUsd(fullHourUsd(plan))}/hr`,
  )
  .join("; ");

const monthlyEstimateList = cloudNodePlans
  .map(
    (plan) =>
      `${plan.label} about ${formatUsdTotal(
        fleetTotalUsd({ ...emptyFleet(), [plan.spec]: 1 }, HOURS_PER_MONTH),
      )}`,
  )
  .join(", ");

export const pricingFaqs: Faq[] = [
  {
    question: "How does billing work?",
    answer: `Running nodes bill per second at the all-in rate for their size, starting at ${formatHourlyUsd(fullHourUsd(entryPlan))}/hr with included disk and a ${MINIMUM_BILLED_SECONDS}-second minimum for each run. There is no separate storage line at minimum disk. Time spent queued, building, or on a build that failed is not billed. Solo monthly plans — Plus ($${PLUS_PLAN_MONTHLY_USD}/mo), Pro ($${PRO_PLAN_MONTHLY_USD}/mo), and Max ($${MAX_PLAN_MONTHLY_USD}/mo) — include monthly credit, ${PLAN_FREE_PAUSED_DAYS} free paused days per node each UTC month, manual snapshots, and priority bare metal. Pay-As-You-Go packs (${formatTopUpAmounts(TOP_UP_AMOUNTS_USD)}) give small teams, agencies, and orgs a shared non-expiring wallet with ${FREE_PAUSED_DAYS} free paused days per node each UTC month and manual snapshots, and automatically act as Bucket 2 Overage Wallet above monthly plans (Bucket 1 Plan Credit drains first). After free paused days, a paused paid node bills $${PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)} per GB-month hot (${formatPausedMonthlyList()} at included disk) or $${COLD_PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)} per GB-month cold until you resume or destroy it.`,
  },
  {
    question: "What does a node cost?",
    answer: `Each size has one all-in running rate, billed per second with a ${MINIMUM_BILLED_SECONDS}-second minimum for each run and included disk: ${hourlyRateSentence}. Every node is a dedicated VM rather than shared infrastructure, and each node meters on its own. Left running for a full ${HOURS_PER_MONTH}-hour month that works out to roughly ${monthlyEstimateList}. You can add extra disk in steps of ${DISK_SIZE_STEP_GB} GB up to ${MAX_DISK_GB} GB at $${EXTRA_DISK_USD_PER_GB_MONTH.toFixed(2)} per GB-month. A disposable hand has no data volume and pays a boot storage fee of about $${DISPOSABLE_BOOT_STORAGE_HOURLY_USD.toFixed(3)} for each started hour on top of compute; it cannot pause or fork, and deletes at the end of the grace window or when starter hours run out.`,
  },
  {
    question: "Is AI usage included?",
    answer:
      "No. The price covers the node and the AGRO workspace running on it. You sign in to each agent CLI you use, such as Claude Code, Codex, Pi, OpenCode, Hermes, or any other supported harness, inside the workspace with your own account, and you pay that provider directly for the AI usage. Mifune holds no model credential and does not mark up tokens.",
  },
  {
    question: "Do I need a card to start?",
    answer: `No, not for Free Beta. Free Beta is reviewed closed-beta access limited to ${FREE_TIER_ENROLLMENT_CAP} seats. Approved personal accounts get ${freeTierOffer} with no card, $0 paused storage for up to ${FREE_TIER_PAUSED_RETENTION_DAYS} days, 2–60 minute idle auto-pause, and browser access with optional SSH keys. Solo monthly plans (Plus at $${PLUS_PLAN_MONTHLY_USD}/mo, Pro at $${PRO_PLAN_MONTHLY_USD}/mo, Max at $${MAX_PLAN_MONTHLY_USD}/mo) and Pay-As-You-Go packs require a card.`,
  },
  {
    question: "Are manual snapshots included?",
    answer: `Manual snapshots are available on paid plans and Pay-As-You-Go: Plus ($${PLUS_PLAN_MONTHLY_USD}/mo), Pro ($${PRO_PLAN_MONTHLY_USD}/mo), Max ($${MAX_PLAN_MONTHLY_USD}/mo), and Pay-As-You-Go accounts. Free Beta nodes do not include manual snapshots.`,
  },
  {
    question: "How do monthly plans and Pay-As-You-Go work together?",
    answer: `Solo monthly plans — Plus ($${PLUS_PLAN_MONTHLY_USD}/mo), Pro ($${PRO_PLAN_MONTHLY_USD}/mo), and Max ($${MAX_PLAN_MONTHLY_USD}/mo) — hold monthly plan credits in Bucket 1. Pay-As-You-Go packs (${formatTopUpAmounts(TOP_UP_AMOUNTS_USD)}) sit in Bucket 2 and never expire. Usage drains Bucket 1 Plan Credit first, then automatically draws from Bucket 2 as your overage wallet. Small teams, agencies, and orgs can invite org members and fund a shared Pay-As-You-Go wallet directly (or pair it with Max) to scale across multiple brains and burst hands. The Console debits running nodes per second, with a ${MINIMUM_BILLED_SECONDS}-second minimum for each run. When the balance covers less than ${LOW_BALANCE_WARNING_HOURS} hours at your current spend, each org admin and billing account manager gets an email, and the Console shows a banner. A negative balance starts a ${GRACE_WINDOW_HOURS}-hour grace window; if no top-up arrives, the Console pauses running paid nodes.`,
  },
  {
    question: "What happens when my free hours run out?",
    answer: `When your ${FREE_TIER_STARTER_HOURS} one-time starter hours run out, your free nodes pause automatically and nothing is billed. Subscribe to Plus, Pro, or Max, or buy a Pay-As-You-Go pack to continue on paid usage. A paused free node keeps its workspace at $0 paused storage for up to ${FREE_TIER_PAUSED_RETENTION_DAYS} days after each pause, and manual pauses are capped at ${countWord(FREE_TIER_PAUSED_NODE_CAP)} ${freePausedNodeLabel} per personal account.`,
  },
  {
    question: "Do I need an SSH key?",
    answer:
      "No. Browser free nodes open directly in your browser with a terminal and an editor, so SSH keys are optional. Add an SSH key only if you also want direct SSH access.",
  },
  {
    question: "How many nodes can I run?",
    answer: `Each org can run ${PAID_NODE_LIMIT_PER_ORG} paid nodes by default (Max includes a higher paid node cap, and you can email ${NODE_LIMIT_SUPPORT_EMAIL} to request more). Free Beta limits (up to ${countWord(FREE_TIER_NODE_COUNT)} ${formatSpecList(FREE_TIER_NODE_SPECS)} nodes total, at most ${countWord(FREE_TIER_PAUSED_NODE_CAP)} manually paused, across ${FREE_TIER_ENROLLMENT_CAP} reviewed closed-beta seats) are separate.`,
  },
];
