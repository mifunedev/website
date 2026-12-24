"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Check, Code2, Settings, Waypoints } from "lucide-react";

type TrackId = "plan" | "build" | "handoff";

const TRACKS: {
  id: TrackId;
  step: string;
  tab: string;
  title: string;
  outcome: string;
  summary: string;
  deliverables: string[];
  icon: typeof Waypoints;
}[] = [
  {
    id: "plan",
    step: "01",
    tab: "Plan",
    title: "Deployment planning",
    outcome: "Architecture & budget blueprint",
    summary:
      "Right-size your brain and hand nodes, idle auto-pause windows, custom domains, and spend guardrails before rollout.",
    deliverables: [
      "Brain + hands sizing & auto-pause policy",
      "Repo, branch, and worktree layout",
      "Monthly cap, spend alert, and org setup",
    ],
    icon: Waypoints,
  },
  {
    id: "build",
    step: "02",
    tab: "Integrate",
    title: "Implementation & integration",
    outcome: "Live Console deployment",
    summary:
      "Configure AGRO workspaces, wire your preferred harnesses, and connect CI, Slack, or custom domains.",
    deliverables: [
      "AGRO devcontainer & harness configuration",
      "GitHub, Slack gateway, and domain wiring",
      "Verified end-to-end agent workflow",
    ],
    icon: Code2,
  },
  {
    id: "handoff",
    step: "03",
    tab: "Handoff",
    title: "Troubleshooting & handoff",
    outcome: "Self-sufficient team",
    summary:
      "Resolve deployment bottlenecks directly with Mifune engineers and leave with a clear operating plan.",
    deliverables: [
      "Root-cause fixes on live nodes & sandboxes",
      "Team walkthrough & recovery runbook",
      "Clean handoff with zero lock-in",
    ],
    icon: Settings,
  },
];

export default function SupportScopePreview() {
  const [activeId, setActiveId] = useState<TrackId>("plan");
  const reduceMotion = useReducedMotion();
  const active = TRACKS.find((t) => t.id === activeId) ?? TRACKS[0];
  const ActiveIcon = active.icon;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
      className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-green-500/45 bg-card shadow-xl shadow-black/10 ring-1 ring-border/70 dark:shadow-black/40"
      role="region"
      aria-label="Interactive engineering support scope preview"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border bg-muted/60 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            {!reduceMotion ? (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
            ) : null}
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
          </span>
          <span className="truncate font-mono text-xs font-medium text-foreground">
            support · engagement-scope
          </span>
        </div>
        <span className="shrink-0 rounded-full border border-green-500/40 bg-green-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-oh-accent">
          Scope first
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <div
          className="grid grid-cols-3 gap-1.5 rounded-xl border border-border bg-background/80 p-1"
          role="group"
          aria-label="Select support track"
        >
          {TRACKS.map((track) => {
            const selected = track.id === activeId;
            return (
              <button
                key={track.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveId(track.id)}
                className={`min-h-11 rounded-lg px-2.5 py-2 font-mono text-xs font-semibold transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
                  selected
                    ? "bg-green-500/15 text-oh-accent shadow-xs ring-1 ring-green-500/40"
                    : "text-foreground/70 hover:bg-muted/60 hover:text-foreground"
                }`}
              >
                {track.step} {track.tab}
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
                    Track {active.step}
                  </p>
                  <p className="font-montserrat text-base font-semibold text-foreground sm:text-lg">
                    {active.title}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[11px] font-semibold text-oh-accent">
                {active.outcome}
              </span>
            </div>

            <p className="mt-3 font-montserrat text-sm leading-relaxed text-foreground/80">
              {active.summary}
            </p>

            <ul className="mt-4 space-y-2 border-t border-border pt-3.5">
              {active.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 font-montserrat text-sm text-foreground/85"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-oh-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-green-500/35 bg-green-500/10 px-4 py-3">
          <span className="font-mono text-xs text-foreground/85">
            Direct Mifune engineers · Reply within 24h
          </span>
          <a
            href="#deploy"
            className="inline-flex min-h-11 items-center gap-1 font-montserrat text-xs font-semibold text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
          >
            Discuss this scope
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
