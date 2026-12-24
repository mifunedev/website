"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Bell,
  Cpu,
  GitFork,
  Globe,
  Layers,
  PauseCircle,
  Terminal,
} from "lucide-react";

import {
  formatCapUsd,
  formatHourlyUsd,
  fullHourUsd,
  monthlyRunningCapUsd,
  planBySpec,
} from "@/config/cloud-pricing";

const brainPlan = planBySpec("n4");
const handPlan = planBySpec("n8");
const heavyHandPlan = planBySpec("n16");
const handMonthlyCap = monthlyRunningCapUsd(handPlan);

const formatNodeSpecs = (plan: ReturnType<typeof planBySpec>) =>
  `${plan.vcpu} vCPU · ${plan.ramGb} GB RAM · ${plan.diskGb} GB SSD · ${formatHourlyUsd(fullHourUsd(plan))}/hr`;

const brainSpecs = formatNodeSpecs(brainPlan);
const captionCapLabel =
  handMonthlyCap !== null
    ? `${formatCapUsd(handMonthlyCap)}/mo ${handPlan.label} cap & spend alerts`
    : "Monthly cap & spend alerts";

const SAMPLE_HANDS = [
  {
    id: "dev",
    name: "hand-dev-api",
    spec: formatNodeSpecs(handPlan),
    role: "Dev",
    path: "~/projects/acme/api",
    command: "agro node exec hand-dev-api -- pnpm test",
    status: "Running",
    tone: "active",
    icon: Terminal,
  },
  {
    id: "prod",
    name: "hand-prod-api",
    spec: formatNodeSpecs(handPlan),
    role: "Forked from dev",
    path: "app.example.dev · Custom domain",
    command: "agro node fork hand-dev-api --name hand-prod-api",
    status: "Active",
    tone: "active",
    icon: Globe,
  },
  {
    id: "builds",
    name: "hand-builds",
    spec: formatNodeSpecs(heavyHandPlan),
    role: "Heavy jobs",
    path: "Wake on request · Compute stopped",
    command: "agro node resume hand-builds",
    status: "Paused",
    tone: "paused",
    icon: PauseCircle,
  },
] as const;

type HandId = (typeof SAMPLE_HANDS)[number]["id"];

export default function BrainAndHandsGraphic() {
  const [selectedId, setSelectedId] = useState<HandId>("dev");
  const reduceMotion = useReducedMotion();
  const selected =
    SAMPLE_HANDS.find((hand) => hand.id === selectedId) ?? SAMPLE_HANDS[0];

  const activePath =
    selectedId === "dev"
      ? "M0 120 H26 C44 120 42 40 60 40 H80"
      : selectedId === "prod"
        ? "M0 120 H80"
        : "M0 120 H26 C44 120 42 200 60 200 H80";

  return (
    <motion.figure
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      data-media-slot="brain-and-hands"
      className="mt-8 w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-oh-rule bg-oh-raised shadow-md shadow-black/5 ring-1 ring-oh-rule/60 dark:shadow-black/35"
      aria-labelledby="brain-and-hands-graphic-caption"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-oh-rule bg-oh-paper px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-green-500"
          />
          <span className="font-mono text-xs font-semibold text-oh-ink">
            Brain &amp; Hands Topology
          </span>
        </div>
        <span className="rounded-full border border-oh-rule bg-oh-raised px-2.5 py-0.5 font-mono text-[11px] font-medium text-oh-ink/75">
          Click a hand to inspect
        </span>
      </div>

      <div className="relative p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-[minmax(0,0.95fr)_84px_minmax(0,1.25fr)] lg:gap-0">
          <div className="min-w-0 max-w-full rounded-2xl border border-green-500/50 bg-oh-paper p-4 shadow-sm sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-green-500/40 bg-green-500/15 text-oh-accent"
                >
                  <Cpu className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-mono text-sm font-bold text-oh-ink">
                    brain-main
                  </p>
                  <p className="font-mono text-[11px] font-medium text-oh-ink/70">
                    {brainSpecs}
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-green-500/40 bg-green-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-oh-accent">
                Planning
              </span>
            </div>

            <div className="mt-4 rounded-xl border border-oh-rule bg-oh-raised p-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-oh-ink/70">
                Herdr workspace
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="rounded-md border border-green-500/40 bg-green-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-oh-accent">
                  supervisor
                </span>
                <span className="rounded-md border border-oh-rule bg-oh-paper px-2 py-0.5 font-mono text-xs font-medium text-oh-ink">
                  advisor-api
                </span>
                <span className="rounded-md border border-oh-rule bg-oh-paper px-2 py-0.5 font-mono text-xs font-medium text-oh-ink">
                  dev-preview
                </span>
              </div>
            </div>

            <motion.div
              key={selected.id}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-3 max-w-full overflow-x-auto whitespace-nowrap rounded-lg border border-oh-rule bg-oh-raised/70 px-2.5 py-1.5 font-mono text-[11px] text-oh-ink/85 [scrollbar-width:thin]"
            >
              <span className="text-oh-accent">$</span> {selected.command}
            </motion.div>
          </div>

          <div
            aria-hidden="true"
            className="hidden h-full w-full items-center justify-center lg:flex"
          >
            <svg
              viewBox="0 0 84 240"
              className="h-56 w-full text-oh-accent"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 120 H26 C44 120 42 40 60 40 H80"
                stroke="currentColor"
                strokeWidth={selectedId === "dev" ? "2.75" : "2"}
                strokeOpacity={selectedId === "dev" ? "0.95" : "0.35"}
              />
              <path
                d="M0 120 H80"
                stroke="currentColor"
                strokeWidth={selectedId === "prod" ? "2.75" : "2"}
                strokeOpacity={selectedId === "prod" ? "0.95" : "0.35"}
              />
              <path
                d="M0 120 H26 C44 120 42 200 60 200 H80"
                stroke="currentColor"
                strokeWidth={selectedId === "builds" ? "2.75" : "2"}
                strokeDasharray="4 4"
                strokeOpacity={selectedId === "builds" ? "0.95" : "0.35"}
              />
              {!reduceMotion ? (
                <motion.path
                  key={selectedId}
                  d={activePath}
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="16 140"
                  animate={{ strokeDashoffset: [156, 0] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              ) : null}
              <circle
                cx="80"
                cy="40"
                r={selectedId === "dev" ? "4.5" : "3.5"}
                fill="currentColor"
                fillOpacity={selectedId === "dev" ? "1" : "0.45"}
              />
              <circle
                cx="80"
                cy="120"
                r={selectedId === "prod" ? "4.5" : "3.5"}
                fill="currentColor"
                fillOpacity={selectedId === "prod" ? "1" : "0.45"}
              />
              <circle
                cx="80"
                cy="200"
                r={selectedId === "builds" ? "4.5" : "3.5"}
                fill="currentColor"
                fillOpacity={selectedId === "builds" ? "1" : "0.45"}
              />
            </svg>
          </div>

          <div
            aria-hidden="true"
            className="flex items-center justify-center lg:hidden"
          >
            <svg
              viewBox="0 0 180 32"
              className="h-8 w-44 text-oh-accent"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M90 0 V14 M90 14 H28 V30 M90 14 V30 M90 14 H152 V30"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeOpacity="0.9"
              />
            </svg>
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            {SAMPLE_HANDS.map((hand) => {
              const Icon = hand.icon;
              const isPaused = hand.tone === "paused";
              const isSelected = hand.id === selectedId;
              return (
                <button
                  key={hand.name}
                  type="button"
                  onClick={() => setSelectedId(hand.id)}
                  aria-pressed={isSelected}
                  className={`flex min-h-11 w-full min-w-0 items-center justify-between gap-2.5 rounded-xl border px-3.5 py-3 text-left shadow-2xs transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus sm:gap-3 sm:px-4 ${
                    isSelected
                      ? "border-green-500/60 bg-oh-paper ring-1 ring-green-500/25"
                      : isPaused
                        ? "border-dashed border-oh-rule bg-oh-paper/80 hover:border-green-500/45"
                        : "border-oh-rule bg-oh-paper hover:border-green-500/45"
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                        isPaused
                          ? "border-oh-rule bg-oh-raised text-oh-ink/70"
                          : "border-green-500/35 bg-green-500/15 text-oh-accent"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="font-mono text-sm font-semibold text-oh-ink">
                          {hand.name}
                        </span>
                        <span className="font-mono text-xs font-medium text-oh-ink/70">
                          {hand.role}
                        </span>
                      </div>
                      <p className="font-mono text-[11px] font-medium text-oh-ink/70">
                        {hand.spec}
                      </p>
                      <p className="truncate font-mono text-xs text-oh-ink/70">
                        {hand.path}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                      isPaused
                        ? "border-oh-rule bg-oh-raised text-oh-ink/80"
                        : "border-green-500/40 bg-green-500/15 text-oh-accent"
                    }`}
                  >
                    {hand.status}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <figcaption
        id="brain-and-hands-graphic-caption"
        className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-oh-rule bg-oh-paper px-4 py-3 font-mono text-xs text-oh-ink/75"
      >
        <span className="inline-flex items-center gap-1.5">
          <Layers className="h-3.5 w-3.5 text-oh-accent" aria-hidden="true" />
          One brain directs isolated hands across repos
        </span>
        <span className="inline-flex items-center gap-1.5">
          <GitFork className="h-3.5 w-3.5 text-oh-accent" aria-hidden="true" />
          Fork dev to prod · Publish custom domains
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Bell className="h-3.5 w-3.5 text-oh-accent" aria-hidden="true" />
          {captionCapLabel}
        </span>
      </figcaption>
    </motion.figure>
  );
}
