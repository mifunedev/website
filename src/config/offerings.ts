import {
  countWord,
  formatSpecList,
  FREE_TIER_ENROLLMENT_CAP,
  FREE_TIER_NODE_COUNT,
  FREE_TIER_NODE_SPECS,
  FREE_TIER_PAUSED_NODE_CAP,
  FREE_TIER_PAUSED_RETENTION_DAYS,
  FREE_TIER_RUNNING_HOURS_PER_MONTH,
} from "@/config/cloud-pricing";

const freePausedNodeLabel =
  FREE_TIER_PAUSED_NODE_CAP === 1 ? "paused free node" : "paused free nodes";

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
      `Free (capped at ${FREE_TIER_ENROLLMENT_CAP} seats): ${countWord(FREE_TIER_NODE_COUNT)} live ${formatSpecList(FREE_TIER_NODE_SPECS)} nodes and ${countWord(FREE_TIER_PAUSED_NODE_CAP)} ${freePausedNodeLabel} sharing ${FREE_TIER_RUNNING_HOURS_PER_MONTH} running hours per UTC month, ${FREE_TIER_PAUSED_RETENTION_DAYS} days of paused retention`,
      "Paid nodes: compute per second, storage per started hour, from prepaid credit",
      "Browser terminal and editor, no SSH key",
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
