"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Clock, Cpu, PauseCircle, Sparkles } from "lucide-react";
import {
  AUTO_PAUSE_DEFAULT_IDLE_MINUTES,
  BRAIN_PRESET_SPEC,
  FREE_PAUSED_DAYS,
  MINIMUM_BILLED_SECONDS,
  formatHourlyUsd,
  formatUsdTotal,
  fullHourUsd,
  planBySpec,
} from "@/config/cloud-pricing";
import { autoPausedBrainExample } from "@/config/pricing-copy";

type LifecycleStateId = "queued" | "running" | "paused";

const brainPlan = planBySpec(BRAIN_PRESET_SPEC);
const brainRate = `${formatHourlyUsd(fullHourUsd(brainPlan))}/hr`;
const example = autoPausedBrainExample();
const savingsPercent = Math.round(
  ((example.alwaysOnUsd - example.autoPausedUsd) / example.alwaysOnUsd) * 100,
);

const STATES: {
  id: LifecycleStateId;
  label: string;
  rate: string;
  badge: string;
  meterPct: number;
  meterLabel: string;
  detail: string;
  metrics: { label: string; value: string }[];
  icon: typeof Cpu;
}[] = [
  {
    id: "queued",
    label: "Queued",
    rate: "$0.00/hr",
    badge: "Free",
    meterPct: 4,
    meterLabel: "Compute off · Image pull & VM boot",
    detail:
      "Queued, building, and failed-build time is never billed. The meter starts only when your node is ready.",
    metrics: [
      { label: "Compute", value: "$0.00" },
      { label: "Included SSD", value: "$0.00" },
    ],
    icon: Clock,
  },
  {
    id: "running",
    label: "Running",
    rate: brainRate,
    badge: `${brainPlan.label} RAM`,
    meterPct: 72,
    meterLabel: `${brainPlan.vcpu} vCPU · ${brainPlan.ramGb} GB RAM · ${brainPlan.diskGb} GB SSD`,
    detail: `Compute bills per second (${MINIMUM_BILLED_SECONDS}s minimum per run). Running storage bills per started clock hour.`,
    metrics: [
      { label: "Metering", value: "Per second" },
      { label: "Agent keepalive", value: "Stays awake" },
    ],
    icon: Cpu,
  },
  {
    id: "paused",
    label: "Paused",
    rate: "$0.00/hr",
    badge: `${FREE_PAUSED_DAYS} free days/mo`,
    meterPct: 12,
    meterLabel: `Idle > ${AUTO_PAUSE_DEFAULT_IDLE_MINUTES} min · Compute stopped`,
    detail: `Idle nodes auto-pause and compute stops immediately. Workspace disk stays intact with ${FREE_PAUSED_DAYS} free paused days per paid node each UTC month.`,
    metrics: [
      { label: "Compute", value: "Stopped" },
      { label: "Wake on request", value: "Opt-in" },
    ],
    icon: PauseCircle,
  },
];

export default function PricingMeterPreview() {
  const [activeId, setActiveId] = useState<LifecycleStateId>("running");
  const reduceMotion = useReducedMotion();
  const active = STATES.find((s) => s.id === activeId) ?? STATES[1];
  const ActiveIcon = active.icon;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
      className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-green-500/45 bg-card shadow-xl shadow-black/10 ring-1 ring-border/70 dark:shadow-black/40"
      role="region"
      aria-label="Interactive node billing lifecycle preview"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border bg-muted/60 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            {activeId === "running" && !reduceMotion ? (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
            ) : null}
            <span
              className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                activeId === "running"
                  ? "bg-green-500"
                  : activeId === "paused"
                    ? "bg-amber-500"
                    : "bg-muted-foreground/60"
              }`}
            />
          </span>
          <span className="truncate font-mono text-xs font-medium text-foreground">
            billing · node-lifecycle
          </span>
        </div>
        <span className="shrink-0 rounded-full border border-green-500/40 bg-green-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-oh-accent">
          Interactive
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <div
          className="grid grid-cols-3 gap-1.5 rounded-xl border border-border bg-background/80 p-1"
          role="group"
          aria-label="Select node billing state"
        >
          {STATES.map((state) => {
            const selected = state.id === activeId;
            return (
              <button
                key={state.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveId(state.id)}
                className={`min-h-10 rounded-lg px-2.5 py-2 font-mono text-xs font-semibold transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
                  selected
                    ? "bg-green-500/15 text-oh-accent shadow-xs ring-1 ring-green-500/40"
                    : "text-foreground/70 hover:bg-muted/60 hover:text-foreground"
                }`}
              >
                {state.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="mt-4 rounded-xl border border-border bg-background/85 p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-green-500/35 bg-green-500/12 text-oh-accent">
                  <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/65">
                    {active.label} state
                  </p>
                  <p className="font-montserrat text-2xl font-bold tabular-nums text-foreground">
                    {active.rate}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[11px] font-semibold text-foreground/85">
                {active.badge}
              </span>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-foreground/70">
                <span className="truncate">{active.meterLabel}</span>
                <span className="shrink-0 tabular-nums text-oh-accent">
                  {active.id === "running" ? "Metering" : "$0 compute"}
                </span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={false}
                  animate={{ width: `${active.meterPct}%` }}
                  transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeOut" }}
                  className={`h-full rounded-full ${
                    active.id === "running"
                      ? "bg-oh-solid"
                      : active.id === "paused"
                        ? "bg-amber-500/70"
                        : "bg-muted-foreground/40"
                  }`}
                />
              </div>
            </div>

            <p className="mt-3.5 font-montserrat text-sm leading-relaxed text-foreground/80">
              {active.detail}
            </p>

            <dl className="mt-4 grid grid-cols-2 gap-2.5 border-t border-border pt-3.5">
              {active.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border border-border/80 bg-card/80 px-3 py-2"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/60">
                    {metric.label}
                  </dt>
                  <dd className="mt-0.5 font-montserrat text-sm font-semibold text-foreground">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 rounded-xl border border-green-500/35 bg-green-500/10 px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-oh-accent">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Auto-pause savings ({example.label} RAM)
            </span>
            <span className="rounded-full bg-oh-solid px-2 py-0.5 font-mono text-[10px] font-bold text-black">
              ~{savingsPercent}% less
            </span>
          </div>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 font-montserrat text-xs text-foreground/80">
            <span>
              Always-on:{" "}
              <strong className="font-semibold tabular-nums text-foreground">
                {formatUsdTotal(example.alwaysOnUsd)}/mo
              </strong>
            </span>
            <span>
              {example.runningHours}h active + auto-pause:{" "}
              <strong className="font-bold tabular-nums text-oh-accent">
                {formatUsdTotal(example.autoPausedUsd)}/mo
              </strong>
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
