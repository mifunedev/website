import {
  ALWAYS_ON_PILOT_REGION,
  ALWAYS_ON_SWITCH_FEE_USD,
  alwaysOnBreakEvenHours,
  alwaysOnMonthlyUsd,
  AUTO_PAUSE_DEFAULT_IDLE_MINUTES,
  cappedPlans,
  cloudNodePlans,
  COLD_PAUSED_DISK_USD_PER_GB_MONTH,
  countWord,
  DISK_SIZE_STEP_GB,
  DISPOSABLE_BOOT_STORAGE_HOURLY_USD,
  emptyFleet,
  entryPlan,
  EXTRA_DISK_USD_PER_GB_MONTH,
  fleetTotalUsd,
  formatCapUsd,
  formatHourlyUsd,
  formatPausedMonthlyList,
  formatSpecList,
  formatTopUpAmounts,
  formatUsdTotal,
  FREE_PAUSED_DAYS,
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
  monthlyRunningCapUsd,
  NODE_LIMIT_SUPPORT_EMAIL,
  PAID_NODE_LIMIT_PER_ORG,
  PAUSED_DISK_USD_PER_GB_MONTH,
  PLAN_FREE_PAUSED_DAYS,
  planBySpec,
  PLUS_PLAN_MONTHLY_USD,
  PRO_PLAN_MONTHLY_USD,
  TOP_UP_AMOUNTS_USD,
} from "../config/cloud-pricing.ts";
import { alwaysOnEnabled, monthlyPlansEnabled } from "../config/features.ts";
import {
  ALL_IN_RATE_ESTIMATE_SENTENCE,
  CHECKOUT_SENTENCE,
  CREDIT_MINIMUM_SENTENCE,
  eightGbMonthEstimate,
  METERING_SENTENCE,
  monthlyCapTerms,
  PAYMENT_METHOD_SENTENCE,
  REVIEW_BYPASS_SENTENCE,
  shortSessionExample,
} from "../config/pricing-copy.ts";

const freePausedNodeLabel =
  FREE_TIER_PAUSED_NODE_CAP === 1 ? "paused free node" : "paused free nodes";

const freeTierOffer = `up to ${countWord(FREE_TIER_NODE_COUNT)} free ${formatSpecList(FREE_TIER_NODE_SPECS)} nodes (at most ${countWord(FREE_TIER_PAUSED_NODE_CAP)} manually paused) that share ${FREE_TIER_STARTER_HOURS} free hours with no calendar expiration`;

export interface Faq {
  question: string;
  answer: string;
}

export function buildFaqs(monthlyPlans: boolean): Faq[] {
  return [
    {
      question: "What is AGRO?",
      answer:
        "AGRO (Agent Governance Runtime Orchestrator) is an Apache-2.0 isolated workspace for coding agents. Run it on a laptop, VM, or Mifune Console with Claude Code, Codex, Pi, or other opt-in CLIs.",
    },
    {
      question: "What problem does it solve?",
      answer:
        "AGRO keeps toolchains off your host and gives agents a persistent workspace. Remote agents run unattended on schedules or over Slack, and git worktrees isolate parallel branches.",
    },
    {
      question: "What does Mifune provide?",
      answer:
        "Mifune maintains open-source AGRO, operates the managed Mifune Console, and offers forward-deployed engineering support to Console customers.",
    },
    {
      question: "How do the Mifune Console and open source differ?",
      answer: `Mifune Console runs dedicated cloud VMs for your AGRO workspaces: start with ${FREE_TIER_STARTER_HOURS} free hours (no card), then pay with ${monthlyPlans ? "a monthly plan or " : ""}Pay-As-You-Go packs from $${TOP_UP_AMOUNTS_USD[0]}; nodes start at ${formatHourlyUsd(fullHourUsd(entryPlan))}/hr. Open-source AGRO runs free on your laptop or VM. Both paths use your own AI account. See mifune.dev/pricing.`,
    },
    {
      question: "What is a brain and hands setup?",
      answer:
        "A brain is a persistent Console node that runs your orchestrator agent. It creates hand nodes for tasks; a hand is disposable or keeps your projects. Its token acts only on your hands. The agro CLI creates both with agro node create; for a Docker brain, add --provider docker --profile brain on the host.",
    },
    {
      question: "When should I use engineering support?",
      answer:
        "Forward-deployed support pairs Mifune engineers with your team to plan, integrate, troubleshoot, or hand off a Console deployment.",
    },
    {
      question: "How do I start?",
      answer: `Open console.mifune.dev to start free after a short review (no card): ${freeTierOffer}, with ${FREE_TIER_PAUSED_RETENTION_DAYS}-day paused retention. When free hours run out, add a payment method and buy credit from $${TOP_UP_AMOUNTS_USD[0]} (nodes from ${formatHourlyUsd(fullHourUsd(entryPlan))}/hr; manual snapshots are available on ${monthlyPlans ? "paid plans" : "Pay-As-You-Go"}). ${REVIEW_BYPASS_SENTENCE} Self-host via github.com/mifunedev/agro or mifune.dev/docs/agro/intro, or email support@mifune.dev for support.`,
    },
  ];
}

export const faqs: Faq[] = buildFaqs(monthlyPlansEnabled());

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

function monthlyCapFaqs(): Faq[] {
  const terms = monthlyCapTerms();
  return terms
    ? [{ question: "Is there a monthly ceiling?", answer: `Yes. ${terms}` }]
    : [];
}

const ceilingScopeSentence =
  cappedPlans.length === 0
    ? ""
    : ` Only a persistent ${cappedPlans.map((plan) => plan.label).join(" or ")} node has a monthly ceiling.`;

function alwaysOnFaq(): Faq {
  const n4 = planBySpec("n4");
  const n8 = planBySpec("n8");
  const n4Monthly = formatCapUsd(alwaysOnMonthlyUsd(n4, true)!);
  const n8Monthly = formatCapUsd(alwaysOnMonthlyUsd(n8, true)!);
  const n4BreakEven = alwaysOnBreakEvenHours(n4, true)!;
  const n8BreakEven = alwaysOnBreakEvenHours(n8, true)!;
  const n8Cap = formatCapUsd(monthlyRunningCapUsd(n8)!);
  const switchFee = formatCapUsd(ALWAYS_ON_SWITCH_FEE_USD);
  return {
    question: "When should I choose Always On vs Pay-As-You-Go?",
    answer: `Always On reservations provide flat UTC-month billing for persistent n4 (${n4Monthly}/mo) and n8 (${n8Monthly}/mo) nodes in the ${ALWAYS_ON_PILOT_REGION} pilot, funded from settled PAYG wallet funds with a ${switchFee} in-place switch fee and idle auto-pause disabled (no additional uptime SLA). Always On beats hourly PAYG above ~${n4BreakEven} hours/month on n4 (${n4Monthly}/mo vs ${formatHourlyUsd(fullHourUsd(n4))}/hr) and above ~${n8BreakEven} hours/month on n8 (${n8Monthly}/mo vs ${formatHourlyUsd(fullHourUsd(n8))}/hr). For intermittent or part-time workloads below those break-even hours, stay on Pay-As-You-Go with idle auto-pause so you pay only while running. Disposable hands cannot reserve Always On, the n8 ${n8Cap} PAYG ceiling does not combine with Always On, and there is no automatic hourly fallback on opt-out or expiry (returning to hourly requires migration).`,
  };
}

export function buildPricingFaqs(
  monthlyPlans: boolean,
  alwaysOn: boolean = alwaysOnEnabled(),
): Faq[] {
  return [
    {
      question: "How does billing work?",
      answer: `${METERING_SENTENCE} ${ALL_IN_RATE_ESTIMATE_SENTENCE} Rates start at ${formatHourlyUsd(fullHourUsd(entryPlan))}/hr with the included disk. ${shortSessionExample()} Queued, building, and failed-build time is free. ${monthlyPlans ? `Monthly plans (Plus $${PLUS_PLAN_MONTHLY_USD}, Pro $${PRO_PLAN_MONTHLY_USD}, Max $${MAX_PLAN_MONTHLY_USD}) include monthly credit and ${PLAN_FREE_PAUSED_DAYS} free paused days per node each UTC month. Pay-As-You-Go packs (${formatTopUpAmounts(TOP_UP_AMOUNTS_USD)}) never expire, include ${FREE_PAUSED_DAYS} free paused days per node each UTC month, and cover overage on monthly plans.` : `Pay-As-You-Go packs (${formatTopUpAmounts(TOP_UP_AMOUNTS_USD)}) never expire and include ${FREE_PAUSED_DAYS} free paused days per node each UTC month.`} After the free paused days, the whole disk of a paused paid node costs $${PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)}/GB-month warm (${formatPausedMonthlyList()} at included disk) or $${COLD_PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)}/GB-month after it moves to cold storage.`,
    },
    {
      question: "What does a node cost?",
      answer: `Each size has one all-in hourly rate with the included disk: ${hourlyRateSentence}. Compute bills per second with a ${MINIMUM_BILLED_SECONDS}-second minimum per run, and running storage bills for each started clock hour. Each node is a dedicated VM and meters on its own. Estimated for continuous use, a ${HOURS_PER_MONTH}-hour month costs about ${monthlyEstimateList}. ${eightGbMonthEstimate()} Extra disk costs $${EXTRA_DISK_USD_PER_GB_MONTH.toFixed(2)} per GB-month, billed with running storage for each started hour, in ${DISK_SIZE_STEP_GB} GB steps up to ${MAX_DISK_GB} GB. A disposable hand has no data volume and adds about $${DISPOSABLE_BOOT_STORAGE_HOURLY_USD.toFixed(3)} boot storage per started hour. It cannot pause or fork, and it deletes at the end of the grace window or when starter hours run out.`,
    },
    ...monthlyCapFaqs(),
    ...(alwaysOn ? [alwaysOnFaq()] : []),
    {
      question: "How do I control spend?",
      answer: `Credit is prepaid. Idle nodes auto-pause after ${AUTO_PAUSE_DEFAULT_IDLE_MINUTES} minutes by default. Auto top-up takes a monthly limit. Spend alerts email each org admin and verified billing account manager when the balance covers less than ${LOW_BALANCE_WARNING_HOURS} hours of spend, and when auto top-up reaches its monthly limit.${ceilingScopeSentence}`,
    },
    {
      question: "Is AI usage included?",
      answer:
        "No. The price covers the node and its AGRO workspace. Sign in to each agent CLI, such as Claude Code, Codex, Pi, OpenCode, or Hermes, with your own account and pay that provider directly. Mifune holds no model credential and does not mark up tokens.",
    },
    {
      question: "Do I need a card to start?",
      answer: `Not for the free tier. Apply through a short access review. Approved personal accounts get ${freeTierOffer}, $0 paused storage for up to ${FREE_TIER_PAUSED_RETENTION_DAYS} days, 2–60 minute idle auto-pause, and browser access. ${monthlyPlans ? "Monthly plans and Pay-As-You-Go packs require" : "Pay-As-You-Go packs require"} a payment method. ${REVIEW_BYPASS_SENTENCE} A declined or revoked account cannot skip the review.`,
    },
    {
      question: "Can my team try it first?",
      answer:
        "One member tries the free hours in a personal space. Then your org pays per node, with no per-seat fee.",
    },
    {
      question: "Are manual snapshots included?",
      answer: `Yes, on ${monthlyPlans ? "Plus, Pro, Max, and Pay-As-You-Go" : "Pay-As-You-Go"}. Free-tier nodes do not include manual snapshots.`,
    },
    {
      question: monthlyPlans
        ? "How do monthly plans and Pay-As-You-Go work together?"
        : "How does Pay-As-You-Go credit work?",
      answer: `${monthlyPlans ? `Monthly plans hold plan credit. Pay-As-You-Go packs (${formatTopUpAmounts(TOP_UP_AMOUNTS_USD)}) hold PAYG credit that never expires. Usage spends plan credit first, then PAYG credit. Teams can also run on PAYG credit alone and share it across members and brains.` : `Pay-As-You-Go packs (${formatTopUpAmounts(TOP_UP_AMOUNTS_USD)}) hold prepaid credit that never expires, with no monthly commitment. Solo developers and teams buy the same packs, and an org shares its credit across members and brains.`} ${CREDIT_MINIMUM_SENTENCE} ${CHECKOUT_SENTENCE} When the balance covers less than ${LOW_BALANCE_WARNING_HOURS} hours at current spend, org admins and billing managers get an email and the Console shows a banner. A negative balance starts a ${GRACE_WINDOW_HOURS}-hour grace window; with no top-up, running paid nodes pause.`,
    },
    {
      question: "What happens when my free hours run out?",
      answer: `Your free nodes pause automatically and nothing is billed. To continue, ${monthlyPlans ? "subscribe to Plus, Pro, or Max, or buy" : "buy"} a Pay-As-You-Go pack. A paused free node keeps its workspace at $0 for up to ${FREE_TIER_PAUSED_RETENTION_DAYS} days after each pause. Each personal account can have at most ${countWord(FREE_TIER_PAUSED_NODE_CAP)} ${freePausedNodeLabel}. ${PAYMENT_METHOD_SENTENCE}`,
    },
    {
      question: "Do I need an SSH key?",
      answer:
        "Not for browser access: every node opens in your browser with a terminal and an editor, so an SSH key is optional for free nodes. To connect from your terminal, run ssh ssh.mifune.dev (or ssh <node-alias>@ssh.mifune.dev) and enroll your SSH key in the browser at /auth/ssh-key. Nodes run on an isolated private network with no public IPv4 address, and Brain-to-Hand SSH uses scoped Brain keys with explicit per-Hand grants (or optional Tailscale SSH).",
    },
    {
      question: "How many nodes can I run?",
      answer: `Each org can run ${PAID_NODE_LIMIT_PER_ORG} paid nodes by default. ${monthlyPlans ? "Max raises that cap, and you" : "You"} can email ${NODE_LIMIT_SUPPORT_EMAIL} for more. The free tier has separate limits: up to ${countWord(FREE_TIER_NODE_COUNT)} ${formatSpecList(FREE_TIER_NODE_SPECS)} nodes, at most ${countWord(FREE_TIER_PAUSED_NODE_CAP)} manually paused.`,
    },
  ];
}

export const pricingFaqs: Faq[] = buildPricingFaqs(monthlyPlansEnabled());
