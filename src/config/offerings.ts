import {
  countWord,
  entryPlan,
  formatHourlyUsd,
  formatSpecList,
  FREE_TIER_ENROLLMENT_CAP,
  FREE_TIER_NODE_COUNT,
  FREE_TIER_NODE_SPECS,
  FREE_TIER_PAUSED_NODE_CAP,
  FREE_TIER_PAUSED_RETENTION_DAYS,
  FREE_TIER_STARTER_HOURS,
  fullHourUsd,
  MAX_PLAN_MONTHLY_USD,
  PLUS_PLAN_MONTHLY_USD,
  PRO_PLAN_MONTHLY_USD,
  TOP_UP_AMOUNTS_USD,
} from "@/config/cloud-pricing";

export const OFFERING_URLS = {
  cloud: "https://console.mifune.dev",
  openSource: "https://github.com/mifunedev/agro",
  docs: "/docs",
  pricing: "/pricing",
  support: "/services",
  supportEmail: "hello@mifune.dev",
  supportContact:
    "mailto:hello@mifune.dev?subject=Discuss%20a%20Mifune%20Cloud%20Console%20deployment",
} as const;

export type OfferingPath = {
  id: "cloud" | "open-source" | "support";
  eyebrow: string;
  name: string;
  description: string;
  bullets: string[];
  cta: string;
  href: string;
  external: boolean;
  primary: boolean;
  operator: string;
  bestFor: string;
};

export const offeringPaths: OfferingPath[] = [
  {
    id: "cloud",
    eyebrow: "Recommended · Managed by Mifune",
    name: "Mifune Console",
    description:
      "Give coding agents an isolated, persistent AGRO workspace while Mifune operates the managed environment.",
    bullets: [
      "Persistent workspace for coding agents",
      `Free Beta (${FREE_TIER_ENROLLMENT_CAP} reviewed seats): up to ${countWord(FREE_TIER_NODE_COUNT)} ${formatSpecList(FREE_TIER_NODE_SPECS)} nodes (at most ${countWord(FREE_TIER_PAUSED_NODE_CAP)} manually paused) sharing ${FREE_TIER_STARTER_HOURS} one-time starter hours, $0 paused storage up to ${FREE_TIER_PAUSED_RETENTION_DAYS} days`,
      `Solo monthly plans — Plus ($${PLUS_PLAN_MONTHLY_USD}/mo), Pro ($${PRO_PLAN_MONTHLY_USD}/mo), Max ($${MAX_PLAN_MONTHLY_USD}/mo) — or Pay-As-You-Go from $${TOP_UP_AMOUNTS_USD[0]} for small teams, agencies, and orgs (paid nodes from ${formatHourlyUsd(fullHourUsd(entryPlan))}/hr with included disk)`,
      "Browser terminal and editor on free nodes (SSH keys optional); manual snapshots on paid plans and Pay-As-You-Go",
    ],
    cta: "Open Mifune Console",
    href: OFFERING_URLS.cloud,
    external: true,
    primary: true,
    operator: "Mifune operates the managed environment.",
    bestFor:
      "Teams that want the workspace value without operating the environment themselves.",
  },
  {
    id: "open-source",
    eyebrow: "Self-hosted",
    name: "AGRO Open Source",
    description:
      "Inspect, adapt, and operate the Apache-2.0 licensed AGRO workspace yourself, locally or on a remote VM.",
    bullets: [
      "Claude Code, Codex, Pi, and other opt-in CLIs",
      "Local or remote persistent workspace",
      "Isolated git worktrees for parallel branches",
    ],
    cta: "Explore AGRO on GitHub",
    href: OFFERING_URLS.openSource,
    external: true,
    primary: false,
    operator: "Your team operates its local or remote environment.",
    bestFor:
      "Teams that want self-host control and are prepared to run the workspace.",
  },
  {
    id: "support",
    eyebrow: "Optional · For Console customers",
    name: "Forward-Deployed Engineering Support",
    description:
      "Bring Mifune engineers alongside your team to plan, implement, integrate, troubleshoot, and hand off your Mifune Console deployment.",
    bullets: [
      "Workflow and deployment planning",
      "Hands-on implementation and integration",
      "Troubleshooting and team handoff",
    ],
    cta: "Explore Console engineering support",
    href: OFFERING_URLS.support,
    external: false,
    primary: false,
    operator: "Mifune engineers work alongside your team on an agreed scope.",
    bestFor:
      "Console customers that want hands-on help with adoption or deployment work.",
  },
];

export const cloudOptions = offeringPaths.filter(
  (offering) => offering.id !== "support",
);

export const supportOffering = offeringPaths.find(
  (offering) => offering.id === "support",
)!;
