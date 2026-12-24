#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  AUTO_PAUSE_DEFAULT_IDLE_MINUTES,
  cloudNodePlans,
  COLD_PAUSED_DISK_USD_PER_GB_MONTH,
  countWord,
  DISK_SIZE_STEP_GB,
  DISPOSABLE_BOOT_STORAGE_HOURLY_USD,
  emptyFleet,
  EXTRA_DISK_USD_PER_GB_MONTH,
  fleetTotalUsd,
  formatHourlyUsd,
  formatPausedMonthlyList,
  formatSpecList,
  formatUsdTotal,
  FREE_TIER_NODE_COUNT,
  FREE_TIER_NODE_SPECS,
  FREE_TIER_PAUSED_NODE_CAP,
  FREE_TIER_PAUSED_RETENTION_DAYS,
  FREE_TIER_STARTER_HOURS,
  fullHourUsd,
  HOURS_PER_31_DAY_MONTH,
  HOURS_PER_MONTH,
  LOW_BALANCE_WARNING_HOURS,
  MAX_DISK_GB,
  MINIMUM_BILLED_SECONDS,
  NODE_LIMIT_SUPPORT_EMAIL,
  PAID_IDLE_MINUTES_MAX,
  PAID_NODE_LIMIT_PER_ORG,
  PAUSED_DISK_USD_PER_GB_MONTH,
  PAUSED_NODE_CAP_PER_ORG,
  REVIEW_BYPASS_MIN_USD,
  TOP_UP_AMOUNTS_USD,
} from "../src/config/cloud-pricing.ts";
import { monthlyPlansEnabled } from "../src/config/features.ts";
import { AGENTS } from "../src/config/harnesses.ts";
import {
  llmTxtBillingCopy,
  meteringExplanation,
  monthlyCapTerms,
  PAYMENT_METHOD_SENTENCE,
} from "../src/config/pricing-copy.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const HOURLY_RATES = cloudNodePlans
  .map(
    (plan) =>
      `- ${plan.label} (${plan.spec}, ${plan.vcpu} vCPU / ${plan.ramGb} GB RAM / ${plan.diskGb} GB SSD): ${formatHourlyUsd(plan.computeHourlyUsd)} compute + ${formatHourlyUsd(plan.storageHourlyUsd)} running storage = ${formatHourlyUsd(fullHourUsd(plan))} per running hour`,
  )
  .join("\n");

const MONTHLY_ESTIMATES = cloudNodePlans
  .map(
    (plan) =>
      `- ${plan.label}: about ${formatUsdTotal(
        fleetTotalUsd({ ...emptyFleet(), [plan.spec]: 1 }, HOURS_PER_MONTH),
      )} for ${HOURS_PER_MONTH} hours, or about ${formatUsdTotal(
        fleetTotalUsd(
          { ...emptyFleet(), [plan.spec]: 1 },
          HOURS_PER_31_DAY_MONTH,
        ),
      )} for a 31-day month (${HOURS_PER_31_DAY_MONTH} hours)`,
  )
  .join("\n");

const capTerms = monthlyCapTerms();
const MONTHLY_CAP_PARAGRAPH = capTerms ? `\n\n${capTerms}` : "";

const { funding, lowBalance, freePausedWindow, nodeCapNote, drainNote } =
  llmTxtBillingCopy(monthlyPlansEnabled());

const SUPPORTED_HARNESSES =
  AGENTS.length > 1
    ? `${AGENTS.slice(0, -1)
        .map((agent) => agent.name)
        .join(", ")}, and ${AGENTS[AGENTS.length - 1].name}`
    : AGENTS.map((agent) => agent.name).join("");

export const LLM_TXT_CONTENT = `# Mifune — AGRO workspaces for coding agents

> A portable home for autonomous coding agents.

## Category and value

AGRO is coding-agent workspace infrastructure: one repository connects to an isolated, persistent workspace for its coding agents. It keeps project toolchains off the host. Workspaces run on a laptop, a remote VM, or a Mifune Console node; Docker is one supported runtime.

Bring your preferred coding agent. AGRO supports ${SUPPORTED_HARNESSES}, and two or more can run side by side in one workspace. On a VM, agents can work unattended or on schedules and can be reachable over Slack. Isolated git worktrees support parallel branches and delegation.

Grounded outcomes:

- Isolate each project in its own workspace.
- Keep project toolchains off the host or laptop.
- Run the workspace locally or on a remote VM.
- Separate parallel branches with isolated git worktrees.

## Vendor

Mifune maintains the Apache-2.0 licensed open-source AGRO project, operates the Mifune Console as the managed path, and offers forward-deployed engineering support to Console customers.

## Offering hierarchy

### 1. Mifune Console — recommended managed path

The Mifune Console gives coding agents an isolated, persistent workspace while Mifune operates the managed environment.

- Mifune Console: https://console.mifune.dev
- Pricing: https://mifune.dev/pricing
- Workload comparison: https://mifune.dev/pricing/compare

- Funding: ${funding}
- Metering: ${meteringExplanation()} Queued, building, and failed time is free.
- Extra disk: A larger data disk comes in steps of ${DISK_SIZE_STEP_GB} GB, up to ${MAX_DISK_GB} GB. Extra disk costs ${EXTRA_DISK_USD_PER_GB_MONTH.toFixed(2)} USD per GB-month, billed for each started hour while the node runs.
- Low balance and grace window: ${lowBalance}, and running paid nodes pause at its end.
- Pausing and resuming: Pausing a node stops the running charge and keeps its disk: files, installed packages, Docker state, system services, cron jobs, and the SSH host key. Running processes and memory do not survive a pause, and connecting through ssh.mifune.dev wakes a paused node automatically.
- Paused storage: ${freePausedWindow} After the free paused days, the whole paused disk costs ${PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)} USD per GB-month warm (${formatPausedMonthlyList()} with the included disk), or ${COLD_PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)} USD per GB-month after the Console moves it to cold storage, until the node is resumed or destroyed.
- Disposable hands: A disposable hand costs less: it has no data volume, so it pays only a boot storage fee of about ${DISPOSABLE_BOOT_STORAGE_HOURLY_USD.toFixed(3)} USD for each started hour on top of compute. A disposable hand cannot pause or fork, and the Console deletes it at the end of the grace window or when the free allowance runs out. Destroying a node deletes it.
- Access and snapshots: Nodes run on an isolated private network with no public IPv4 per sandbox and east-west traffic blocked by default. Each node opens in the browser with a terminal and an editor without an SSH key; terminal SSH connects through ssh ssh.mifune.dev (interactive Node Picker, browser key enrollment at /auth/ssh-key, automatic wake-on-connect) or ssh <node-alias>@ssh.mifune.dev. Brain-to-Hand SSH uses scoped Brain keys through ssh.mifune.dev with explicit per-Hand grants and immediate revocation even while paused. Manual snapshots are paid-only.
- AI usage: AI usage is not included: you sign in to each agent CLI you use, such as Claude Code, Codex, Pi, OpenCode, Hermes, or any other supported harness, inside the workspace with your own account and pay that provider directly. Mifune holds no model credential and does not mark up tokens.

- Auto-pause: Auto-pause is on by default: an idle node pauses after ${AUTO_PAUSE_DEFAULT_IDLE_MINUTES} minutes; paid nodes set up to ${PAID_IDLE_MINUTES_MAX.toLocaleString("en-US")} minutes or off; an org holds at most ${PAUSED_NODE_CAP_PER_ORG} paused nodes. Wake on request is opt-in per node.
- Spend alerts: Each org admin and each verified billing account manager gets an email when the balance covers less than ${LOW_BALANCE_WARNING_HOURS} hours of spend, and when auto top-up reaches its monthly limit.
- Brain and hands: A lights-out software factory in the cloud. A brain node runs the orchestrator agent on your own subscription or API key and creates disposable or persistent hand nodes with a scoped token, so heavy work does not starve the brain.
- Supervision: On the brain, a supervisor agent gives each task its own advisor tab, checks progress with bounded monitors, and directs a compaction at a clean seam when the context of an advisor fills, and one brain can act as the operator for the supervisor of another brain.
- Persistent hands and workflow: A persistent hand holds many projects at ~/projects/<owner>/<repo>, and you can pause, resume, or fork it. A typical journey: build an MVP on a hand as your dev environment and serve it as an app, fork it into a prod hand, set up your own CI/CD, promote the app to the prod hand and publish it on your own custom domain, and move parts to managed services after light traction.
- Team sharing and seats: Control hands from the brain or a laptop, and share them across your org. No per-seat fee: invite your whole team free, one shared wallet.

All-in hourly rates (compute plus running storage for the included disk; each is an estimate for continuous use, and compute bills per second with a ${MINIMUM_BILLED_SECONDS}-second minimum for each run):

${HOURLY_RATES}

- Personal free tier: Gives up to ${countWord(FREE_TIER_NODE_COUNT)} ${formatSpecList(FREE_TIER_NODE_SPECS)} nodes (at most ${countWord(FREE_TIER_PAUSED_NODE_CAP)} manually paused) that share a one-time ${FREE_TIER_STARTER_HOURS}-hour starter allowance with no calendar expiration and no credit card.
- Free-tier pause and retention: Idle auto-pause is configurable from 2 to 60 minutes, cutoff pause pauses running free nodes when the starter allowance runs out, and a paused free node keeps its workspace at $0 paused storage for ${FREE_TIER_PAUSED_RETENTION_DAYS} days. Manual snapshots are paid-only.
- Start path and upgrading: A new account has two ways in: a short access review (free, no card), or a prepaid credit purchase of at least ${REVIEW_BYPASS_MIN_USD} USD that skips the review and includes no free hours. A declined or revoked account cannot skip the review. When the starter allowance runs out, add a payment method and buy at least ${TOP_UP_AMOUNTS_USD[0]} USD of credit. ${PAYMENT_METHOD_SENTENCE}

Each org can run ${PAID_NODE_LIMIT_PER_ORG} paid nodes by default${nodeCapNote}. To request more, email ${NODE_LIMIT_SUPPORT_EMAIL}. The free-tier limits are separate.

Estimated for continuous use at the all-in hourly rates above, a node that runs for a whole month works out to:

${MONTHLY_ESTIMATES}${MONTHLY_CAP_PARAGRAPH}

Those figures are arithmetic on the hourly rate for a node that never stops; a node that runs only on weekdays costs proportionally less${drainNote}

### 2. AGRO Open Source — self-hosted path

The Apache-2.0 licensed project is for teams that want to inspect, adapt, and operate AGRO themselves, locally or on a remote VM.

- GitHub: https://github.com/mifunedev/agro
- Documentation: https://mifune.dev/docs/agro/intro

### 3. Forward-Deployed Engineering Support — optional for Console customers

Mifune engineers can work alongside a Console customer's team to plan, implement, integrate, troubleshoot, and hand off a Mifune Console deployment. An established deployment is not required before discussing a scope.

- Support: https://mifune.dev/services
- Contact: support@mifune.dev

## Website

- Homepage: https://mifune.dev
- Pricing: https://mifune.dev/pricing
- Workload comparison: https://mifune.dev/pricing/compare
- Services: https://mifune.dev/services
- Documentation: https://mifune.dev/docs
- AGRO documentation: https://mifune.dev/docs/agro/intro
- Supported harnesses: https://mifune.dev/docs/agro/harnesses/overview
- Blog: https://mifune.dev/blog
`;

export const LLM_TXT_PATH = path.join(rootDir, "public", "llm.txt");
export const LLMS_TXT_PATH = path.join(rootDir, "public", "llms.txt");

function generateLlmTxt() {
  for (const outputPath of [LLMS_TXT_PATH, LLM_TXT_PATH]) {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, LLM_TXT_CONTENT, "utf-8");
    console.log(`Generated ${path.basename(outputPath)} at ${outputPath}`);
  }
}

const invokedDirectly =
  Boolean(process.argv[1]) && __filename === path.resolve(process.argv[1]);

if (invokedDirectly) {
  generateLlmTxt();
}
