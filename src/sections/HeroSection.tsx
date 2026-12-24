"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Check,
  CircleCheck,
  Copy,
  GitFork,
  Globe,
  PauseCircle,
  Terminal,
} from "lucide-react";
import {
  formatCapUsd,
  formatHourlyUsd,
  FREE_TIER_STARTER_HOURS,
  fullHourUsd,
  monthlyRunningCapUsd,
  planBySpec,
  REVIEW_BYPASS_MIN_USD,
} from "@/config/cloud-pricing";
import { monthlyPlansEnabled } from "@/config/features";
import { OFFERING_URLS } from "@/config/offerings";
import ConsoleStartButton from "@/components/ConsoleStartButton";
import {
  consoleStartLink,
  homeConsoleCard,
  homeFactoryCopy,
} from "@/config/pricing-copy";
import {
  AgentLogo,
  AGENTS,
  DOCS_BASE_URL,
} from "@/sections/AgentPickerSection";

const FEATURED_HARNESSES = AGENTS.slice(0, 7);
const { harnessesLabel, harnessesMoreLabel, harnessesMoreHref } =
  homeFactoryCopy();
const brainPlan = planBySpec("n4");
const handPlan = planBySpec("n8");
const handMonthlyCap = monthlyRunningCapUsd(handPlan);
const brainSpecsLabel = `${brainPlan.vcpu} vCPU · ${brainPlan.ramGb} GB RAM · ${brainPlan.diskGb} GB SSD · ${formatHourlyUsd(fullHourUsd(brainPlan))}/hr`;
const handSpecsLabel = `${handPlan.vcpu} vCPU · ${handPlan.ramGb} GB RAM · ${handPlan.diskGb} GB SSD · ${formatHourlyUsd(fullHourUsd(handPlan))}/hr`;
const heroCapLabel =
  handMonthlyCap !== null
    ? `${formatCapUsd(handMonthlyCap)}/mo ${handPlan.label} cap & spend alerts`
    : "Monthly cap & spend alerts";

const INSTALL_COMMAND = "curl -fsSL https://mifune.dev/install.sh | bash";

const InstallCommand = () => {
  const [copied, setCopied] = useState(false);

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex w-full min-w-0 items-center gap-2 overflow-hidden rounded-xl border border-border bg-background/80 py-1.5 pl-3 pr-1.5 text-left sm:gap-3 sm:pl-4">
      <span
        aria-hidden="true"
        className="shrink-0 font-mono text-[0.825rem] text-oh-accent sm:text-[0.975rem]"
      >
        $
      </span>
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[0.825rem] text-foreground [scrollbar-width:thin] sm:text-[0.975rem]">
        {INSTALL_COMMAND}
      </code>
      <button
        type="button"
        onClick={copyCommand}
        className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-border px-3 font-montserrat text-[0.825rem] font-medium text-muted-foreground transition-colors hover:border-green-500/50 hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-oh-accent" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
        <span className="sr-only sm:hidden">
          {copied ? "Copied install command" : "Copy install command"}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Install command copied to clipboard" : ""}
      </span>
    </div>
  );
};

const focusRingClassName =
  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const PREVIEW_NODES = [
  {
    name: "brain-main",
    role: "Brain",
    specs: brainSpecsLabel,
    status: "Running",
    statusTone: "active",
    detail: "Supervisor + browser editor",
    icon: Terminal,
  },
  {
    name: "hand-dev-api",
    role: "Hand",
    specs: handSpecsLabel,
    status: "Paused",
    statusTone: "paused",
    detail: "Wake on request · Compute stopped",
    icon: PauseCircle,
  },
  {
    name: "hand-prod-api",
    role: "Forked",
    specs: handSpecsLabel,
    status: "Active",
    statusTone: "live",
    detail: "app.example.dev · Custom domain",
    icon: Globe,
  },
] as const;

function ConsoleHeroPreview() {
  const [devRunning, setDevRunning] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
      className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-green-500/45 bg-card shadow-xl shadow-black/10 ring-1 ring-border/70 dark:shadow-black/40"
      role="region"
      aria-label="Illustrative Mifune Console workspace preview"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/60 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            {!reduceMotion ? (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
            ) : null}
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
          </span>
          <span className="truncate font-mono text-xs font-semibold text-foreground">
            console.mifune.dev
          </span>
        </div>
        <span className="shrink-0 rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground/75">
          Illustrative preview
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-mono font-semibold uppercase tracking-[0.16em] text-foreground/70">
            Workspace nodes
          </span>
          <span className="inline-flex items-center gap-1 font-mono font-medium text-oh-accent">
            <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
            Dev forked to prod
          </span>
        </div>

        <ul className="mt-3 flex list-none flex-col gap-2.5 p-0">
          {PREVIEW_NODES.map((node) => {
            const Icon = node.icon;
            const isDevHand = node.name === "hand-dev-api";
            const isPaused = isDevHand && !devRunning;
            const statusText = isDevHand
              ? devRunning
                ? "Running"
                : "Paused"
              : node.status;
            const detailText = isDevHand
              ? devRunning
                ? "Awake · Click to pause compute"
                : "Wake on request · Click to wake"
              : node.detail;
            const badgeClass = isPaused
              ? "border-border bg-muted/70 text-foreground/80"
              : "border-green-500/40 bg-green-500/15 text-oh-accent";

            const rowContent = (
              <>
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-oh-accent"
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 text-left">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-mono text-sm font-semibold text-foreground">
                        {node.name}
                      </span>
                      <span className="font-mono text-xs font-medium text-foreground/70">
                        {node.role}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] font-medium text-foreground/70">
                      {node.specs}
                    </p>
                    <p className="truncate font-montserrat text-xs text-foreground/70">
                      {detailText}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold transition-colors ${badgeClass}`}
                >
                  {statusText}
                </span>
              </>
            );

            return (
              <li key={node.name}>
                {isDevHand ? (
                  <button
                    type="button"
                    onClick={() => setDevRunning((running) => !running)}
                    aria-pressed={devRunning}
                    className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-border/90 bg-background/90 px-3.5 py-2.5 shadow-2xs transition-all hover:border-green-500/50 hover:bg-background dark:bg-background/75 ${focusRingClassName}`}
                  >
                    {rowContent}
                  </button>
                ) : (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-border/90 bg-background/90 px-3.5 py-2.5 shadow-2xs transition-colors hover:border-green-500/35 dark:bg-background/75">
                    {rowContent}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-4 rounded-xl border border-border/90 bg-background/90 p-3.5 shadow-2xs dark:bg-background/75">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-montserrat font-semibold text-foreground">
              <CircleCheck
                className="h-3.5 w-3.5 text-oh-accent"
                aria-hidden="true"
              />
              {heroCapLabel}
            </span>
            <span className="inline-flex items-center gap-1 font-mono font-medium text-oh-accent">
              <Bell className="h-3 w-3" aria-hidden="true" />
              Under cap
            </span>
          </div>
          <div
            className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-muted ring-1 ring-inset ring-border/60"
            aria-hidden="true"
          >
            <div
              className={`h-full rounded-full bg-green-500 transition-all duration-300 motion-reduce:transition-none ${
                devRunning ? "w-2/5" : "w-1/3"
              }`}
            />
          </div>
          <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[11px] text-foreground/70">
            <span>
              {devRunning
                ? "Sample spend · Dev hand awake"
                : "Sample spend · Idle compute paused"}
            </span>
            <span>No per-seat fee</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const HeroSection = () => {
  const consoleCard = homeConsoleCard(monthlyPlansEnabled());
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-w-0 max-w-full flex-col overflow-x-clip px-4 pb-14 pt-24 sm:pb-16 sm:pt-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,transparent_65%,hsl(var(--background))_100%),linear-gradient(to_right,#80808024_1px,transparent_1px),linear-gradient(to_bottom,#80808024_1px,transparent_1px)] bg-size-[100%_100%,24px_24px,24px_24px]" />
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? undefined
            : { opacity: [0.75, 1, 0.75], scale: [1, 1.04, 1] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/4 h-112 w-[min(50rem,100%)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(34,197,94,0.16),rgba(16,185,129,0.07)_55%,transparent)]"
      />

      <div className="relative mx-auto w-full min-w-0 max-w-6xl">
        <div className="grid w-full min-w-0 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
            className="min-w-0 max-w-full text-center lg:text-left"
          >
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
              Mifune Console · Powered by AGRO
            </p>
            <h1 className="text-balance font-montserrat text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl sm:leading-none lg:text-[3.25rem] lg:leading-[1.05]">
              A portable home for autonomous coding agents.
            </h1>

            <p className="mx-auto mt-5 max-w-xl font-montserrat text-lg leading-relaxed text-muted-foreground lg:mx-0">
              {consoleCard.summary}
            </p>

            <div className="mx-auto mt-5 max-w-xl rounded-xl border border-green-500/25 bg-green-500/8 px-3.5 py-3 text-left lg:mx-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-oh-accent">
                  {harnessesLabel}
                </span>
                <span className="font-montserrat text-xs text-muted-foreground">
                  BYO subscription or API key · Zero token markup
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {FEATURED_HARNESSES.map((harness) => (
                  <Link
                    key={harness.name}
                    href={`${DOCS_BASE_URL}${harness.docsPath}`}
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border bg-background/85 px-2.5 py-1 font-montserrat text-xs font-semibold text-foreground transition-colors hover:border-green-500/50 hover:text-oh-accent ${focusRingClassName}`}
                  >
                    <AgentLogo
                      logo={harness.logo}
                      size={16}
                      className="h-4 w-4"
                    />
                    <span>{harness.name}</span>
                  </Link>
                ))}
                <Link
                  href={harnessesMoreHref}
                  className={`inline-flex min-h-11 items-center gap-1 rounded-lg px-2 py-1 font-montserrat text-xs font-semibold text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-foreground ${focusRingClassName}`}
                >
                  {harnessesMoreLabel}
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <ConsoleStartButton link={consoleStartLink()} />
              <Link
                href={OFFERING_URLS.pricing}
                className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 font-montserrat text-base font-semibold text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-foreground sm:w-auto ${focusRingClassName}`}
              >
                See pricing
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-3 font-mono text-xs text-muted-foreground">
              Short access review · {FREE_TIER_STARTER_HOURS} free hours, no
              card · Or skip the review with ${REVIEW_BYPASS_MIN_USD} of prepaid
              credit
            </p>
          </motion.div>

          <div className="min-w-0">
            <ConsoleHeroPreview />
          </div>
        </div>

        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: "easeOut" }}
          aria-labelledby="hero-agro-heading"
          className="mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-card/85 p-4 shadow-sm sm:p-5 lg:flex-row lg:items-center lg:justify-between lg:gap-6"
        >
          <div className="min-w-0 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
                Self-hosted · Apache-2.0
              </span>
              <span aria-hidden="true" className="text-border">
                /
              </span>
              <h2
                id="hero-agro-heading"
                className="font-montserrat text-base font-bold text-foreground"
              >
                AGRO open source
              </h2>
            </div>
            <p className="mt-1 font-montserrat text-sm text-muted-foreground">
              Run the same workspace free on your own laptop or VM.
            </p>
          </div>

          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="min-w-0 flex-1">
              <InstallCommand />
            </div>
            <a
              href={OFFERING_URLS.openSource}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View AGRO on GitHub (opens in a new tab)"
              title="View AGRO on GitHub"
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background/60 text-foreground transition-colors hover:border-green-500/50 hover:bg-green-500/5 hover:text-oh-accent ${focusRingClassName}`}
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="currentColor"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
              </svg>
            </a>
          </div>
        </motion.article>
      </div>
    </section>
  );
};

export default HeroSection;
