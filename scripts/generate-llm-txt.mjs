#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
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
  FREE_TIER_ENROLLMENT_CAP,
  FREE_TIER_NODE_COUNT,
  FREE_TIER_NODE_SPECS,
  FREE_TIER_PAUSED_NODE_CAP,
  FREE_TIER_PAUSED_RETENTION_DAYS,
  FREE_TIER_STARTER_HOURS,
  fullHourUsd,
  HOURS_PER_MONTH,
  MAX_DISK_GB,
  MINIMUM_BILLED_SECONDS,
  NODE_LIMIT_SUPPORT_EMAIL,
  PAID_NODE_LIMIT_PER_ORG,
  PAUSED_DISK_USD_PER_GB_MONTH,
} from "../src/config/cloud-pricing.ts";
import { monthlyPlansEnabled } from "../src/config/features.ts";
import { llmTxtBillingCopy } from "../src/config/pricing-copy.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const HOURLY_RATES = cloudNodePlans
  .map(
    (plan) =>
      `- ${plan.label} (${plan.spec}, ${plan.vcpu} vCPU / ${plan.ramGb} GB RAM / ${plan.diskGb} GB SSD): ${formatHourlyUsd(fullHourUsd(plan))} per running hour (base disk included, billed per second)`,
  )
  .join("\n");

const MONTHLY_ESTIMATES = cloudNodePlans
  .map(
    (plan) =>
      `- ${plan.label}: about ${formatUsdTotal(
        fleetTotalUsd({ ...emptyFleet(), [plan.spec]: 1 }, HOURS_PER_MONTH),
      )} for ${HOURS_PER_MONTH} always-on running hours at the hourly rate`,
  )
  .join("\n");

const { funding, lowBalance, freePausedWindow, nodeCapNote, drainNote } =
  llmTxtBillingCopy(monthlyPlansEnabled());

export const LLM_TXT_CONTENT = `# Mifune — AGRO workspaces for coding agents

> A portable home for autonomous coding agents.

## Category and value

AGRO is coding-agent workspace infrastructure: one repository connects to an isolated, persistent workspace for its coding agents. It keeps project toolchains off the host. Workspaces run on a laptop, a remote VM, or a Mifune Console node; Docker is one supported runtime.

Bring your preferred coding agent. AGRO supports Claude Code, Codex, Pi, OpenCode, Hermes, OpenClaw, Grok Build, Muse Code, Antigravity CLI, and fx, and two or more can run side by side in one workspace. On a VM, agents can work unattended or on schedules and can be reachable over Slack. Isolated git worktrees support parallel branches and delegation.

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

${funding} Compute bills per second at 20%-net all-in running rates, with a minimum of ${MINIMUM_BILLED_SECONDS} seconds for each run, and the running rate includes the base disk. Queued, building, and failed time is free. A larger data disk comes in steps of ${DISK_SIZE_STEP_GB} GB, up to ${MAX_DISK_GB} GB. Extra disk costs ${EXTRA_DISK_USD_PER_GB_MONTH.toFixed(2)} USD per GB-month, billed for each started hour while the node runs. ${lowBalance}, and running paid nodes pause at its end. Pausing a node stops the running charge and keeps /home/sandbox, where the repositories live; it does not keep running processes, memory, or Docker volume data. ${freePausedWindow} After the free paused window, warm paused storage costs ${PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)} USD per GB-month (${formatPausedMonthlyList()} with the included disk) and cold R2 storage costs ${COLD_PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)} USD per GB-month, until the node is resumed or destroyed. A disposable hand costs less: it has no data volume, so it pays only a boot storage fee of about ${DISPOSABLE_BOOT_STORAGE_HOURLY_USD.toFixed(3)} USD for each started hour on top of compute. A disposable hand cannot pause or fork, and the Console deletes it at the end of the grace window or when the free allowance runs out. Destroying a node deletes it. Each node opens in the browser with a terminal and an editor; an SSH key is optional for browser free nodes and required for direct SSH or the agro CLI. Manual snapshots are paid-only. AI usage is not included: you sign in to each agent CLI you use, such as Claude Code, Codex, Pi, OpenCode, Hermes, or any other supported harness, inside the workspace with your own account and pay that provider directly. Mifune holds no model credential and does not mark up tokens.

All-in hourly rates (20%-net pricing; compute bills per second with a ${MINIMUM_BILLED_SECONDS}-second minimum for each run, base disk included while running):

${HOURLY_RATES}

A personal free tier runs as a ${FREE_TIER_ENROLLMENT_CAP}-seat closed beta with closed-beta review. It gives up to ${countWord(FREE_TIER_NODE_COUNT)} ${formatSpecList(FREE_TIER_NODE_SPECS)} nodes (at most ${countWord(FREE_TIER_PAUSED_NODE_CAP)} manually paused) that share a one-time ${FREE_TIER_STARTER_HOURS}-hour starter allowance with no calendar expiration and no credit card; idle auto-pause is configurable from 2 to 60 minutes, cutoff pause pauses running free nodes when the starter allowance runs out, and a paused free node keeps its workspace at $0 paused storage for ${FREE_TIER_PAUSED_RETENTION_DAYS} days. Manual snapshots are paid-only.

Each org can run ${PAID_NODE_LIMIT_PER_ORG} paid nodes by default${nodeCapNote}. To request more, email ${NODE_LIMIT_SUPPORT_EMAIL}. The free-tier limits are separate.

A node left running for a whole month (${HOURS_PER_MONTH} hours) at the all-in hourly rates above works out to:

${MONTHLY_ESTIMATES}

Those figures are arithmetic on the hourly rate for a node that never stops; a node that runs only on weekdays costs proportionally less${drainNote}

### 2. AGRO Open Source — self-hosted path

The Apache-2.0 licensed project is for teams that want to inspect, adapt, and operate AGRO themselves, locally or on a remote VM.

- GitHub: https://github.com/mifunedev/agro
- Documentation: https://mifune.dev/docs/agro/intro

### 3. Forward-Deployed Engineering Support — optional for Console customers

Mifune engineers can work alongside a Console customer's team to plan, implement, integrate, troubleshoot, and hand off a Mifune Console deployment. An established deployment is not required before discussing a scope.

- Support: https://mifune.dev/services
- Contact: hello@mifune.dev

## Website

- Homepage: https://mifune.dev
- Pricing: https://mifune.dev/pricing
- Documentation: https://mifune.dev/docs
- AGRO documentation: https://mifune.dev/docs/agro/intro
- Blog: https://mifune.dev/blog
`;

export const LLM_TXT_PATH = path.join(rootDir, "public", "llm.txt");

function generateLlmTxt() {
  const outputPath = LLM_TXT_PATH;
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, LLM_TXT_CONTENT, "utf-8");
  console.log(`Generated llm.txt at ${outputPath}`);
}

const invokedDirectly =
  Boolean(process.argv[1]) && __filename === path.resolve(process.argv[1]);

if (invokedDirectly) {
  generateLlmTxt();
}
