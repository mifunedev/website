"use client";

import { useState } from "react";
import { Calculator, CalendarDays, Scale } from "lucide-react";
import {
  alwaysOnBreakEvenHours,
  alwaysOnMonthlyUsd,
  alwaysOnPlans,
  AUTO_PAUSED_BRAIN_HOURS_PER_MONTH,
  formatCapUsd,
  formatHourlyUsd,
  formatUsdTotal,
  fullHourUsd,
  HOURS_PER_MONTH,
  nodeMonthUsd,
  type NodeSpec,
} from "@/config/cloud-pricing";
import { proratedAlwaysOnCharge } from "./fleet-estimate";

type ExplainerTab = "proration" | "break-even";

const DEMO_MONTH_DAYS = 30;

export default function AlwaysOnMathExplainer() {
  const defaultSpec: NodeSpec = alwaysOnPlans[0]?.spec ?? "n4";
  const [tab, setTab] = useState<ExplainerTab>("proration");
  const [spec, setSpec] = useState<NodeSpec>(defaultSpec);
  const [startDay, setStartDay] = useState<number>(16);
  const [hoursPerMonth, setHoursPerMonth] = useState<number>(HOURS_PER_MONTH);

  const plan =
    alwaysOnPlans.find((candidate) => candidate.spec === spec) ??
    alwaysOnPlans[0];
  if (!plan) return null;

  const monthlyUsd = alwaysOnMonthlyUsd(plan) ?? 0;
  const breakEvenHours = alwaysOnBreakEvenHours(plan) ?? 0;
  const hourlyRate = fullHourUsd(plan);

  const proration = proratedAlwaysOnCharge(
    monthlyUsd,
    startDay,
    DEMO_MONTH_DAYS,
  );
  const elapsedPct = Math.round(
    (proration.elapsedDays / proration.daysInMonth) * 100,
  );
  const remainingPct = 100 - elapsedPct;

  const hourlyTotalUsd = nodeMonthUsd(plan, hoursPerMonth);
  const alwaysOnBeatsHourly = hourlyTotalUsd > monthlyUsd;
  const diffUsd = Math.abs(Math.round((hourlyTotalUsd - monthlyUsd) * 100) / 100);

  return (
    <div
      id="always-on-math"
      className="mt-8 scroll-mt-24 rounded-2xl border border-green-500/35 bg-background/90 p-5 shadow-sm ring-1 ring-border/60 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            Worked math · No guesswork
          </p>
          <h4 className="mt-1 font-montserrat text-lg font-bold text-foreground">
            See how pro-rata and break-even work
          </h4>
        </div>

        <div
          className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-card p-1"
          role="group"
          aria-label="Choose Always On math view"
        >
          <button
            type="button"
            aria-pressed={tab === "proration"}
            onClick={() => setTab("proration")}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
              tab === "proration"
                ? "bg-green-500/15 text-oh-accent ring-1 ring-green-500/35"
                : "text-foreground/75 hover:text-foreground"
            }`}
          >
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            First-month pro-rata
          </button>
          <button
            type="button"
            aria-pressed={tab === "break-even"}
            onClick={() => setTab("break-even")}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
              tab === "break-even"
                ? "bg-green-500/15 text-oh-accent ring-1 ring-green-500/35"
                : "text-foreground/75 hover:text-foreground"
            }`}
          >
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            Hourly vs. Always On
          </button>
        </div>
      </div>

      <div
        className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4"
        role="group"
        aria-label="Choose eligible Always On node size"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/65">
          Node size:
        </span>
        {alwaysOnPlans.map((candidate) => {
          const unit = alwaysOnMonthlyUsd(candidate);
          if (unit === null) return null;
          const active = candidate.spec === plan.spec;
          return (
            <button
              key={candidate.spec}
              type="button"
              aria-pressed={active}
              onClick={() => setSpec(candidate.spec)}
              className={`min-h-10 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
                active
                  ? "border-green-500/55 bg-green-500/15 text-oh-accent"
                  : "border-border bg-card text-foreground/75 hover:border-green-500/40 hover:text-foreground"
              }`}
            >
              {candidate.label} ({candidate.spec}) · {formatCapUsd(unit)}/mo
            </button>
          );
        })}
      </div>

      {tab === "proration" ? (
        <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
          <div className="min-w-0">
            <p className="font-montserrat text-sm leading-relaxed text-foreground/85">
              <strong className="font-semibold text-foreground">
                Pro-rata
              </strong>{" "}
              means you pay only for the days remaining in the current UTC
              month — never a full month when you start mid-month.
            </p>

            <div className="mt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label
                  htmlFor="proration-day-slider"
                  className="font-mono text-xs font-semibold text-foreground"
                >
                  Start date (30-day UTC month):{" "}
                  <span className="text-oh-accent">Day {proration.startDay}</span>
                </label>
                <span className="font-mono text-xs text-foreground/75">
                  {proration.remainingDays} of {proration.daysInMonth} days left
                </span>
              </div>
              <input
                id="proration-day-slider"
                type="range"
                min={1}
                max={28}
                step={1}
                value={startDay}
                onChange={(event) => setStartDay(Number(event.target.value))}
                className="mt-1 min-h-11 w-full cursor-pointer rounded-md py-4 accent-green-500 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
              />
              <div className="flex justify-between font-mono text-[10px] text-foreground/60">
                <span>Day 1 (full month)</span>
                <span>Day 16 (half month)</span>
                <span>Day 28 (3 days)</span>
              </div>
            </div>

            <div className="mt-4">
              <div
                className="flex h-3 overflow-hidden rounded-full border border-border bg-muted"
                aria-hidden="true"
              >
                {elapsedPct > 0 ? (
                  <div
                    style={{ width: `${elapsedPct}%` }}
                    className="h-full bg-muted-foreground/25"
                  />
                ) : null}
                <div
                  style={{ width: `${remainingPct}%` }}
                  className="h-full bg-oh-solid"
                />
              </div>
              <div className="mt-1.5 flex flex-wrap justify-between gap-2 font-mono text-[11px]">
                <span className="text-foreground/65">
                  Elapsed ({proration.elapsedDays}d): $0.00
                </span>
                <span className="font-semibold text-oh-accent">
                  First term ({proration.remainingDays}d):{" "}
                  {formatUsdTotal(proration.chargeUsd)}
                </span>
              </div>
            </div>
          </div>

          <div className="min-w-0 rounded-xl border border-border bg-card p-4 sm:p-5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-oh-accent">
              Worked calculation
            </p>
            <p className="mt-2 font-mono text-sm font-semibold tabular-nums text-foreground sm:text-base">
              {formatCapUsd(proration.monthlyUsd)} × ({proration.remainingDays}{" "}
              ÷ {proration.daysInMonth} days) ={" "}
              <span className="text-oh-accent">
                {formatUsdTotal(proration.chargeUsd)}
              </span>
            </p>
            <dl className="mt-4 space-y-2 border-t border-border pt-3 text-xs">
              <div className="flex items-baseline justify-between gap-2">
                <dt className="font-montserrat text-foreground/75">
                  Due on Day {proration.startDay} (settled wallet)
                </dt>
                <dd className="font-mono font-bold tabular-nums text-foreground">
                  {formatUsdTotal(proration.chargeUsd)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt className="font-montserrat text-foreground/75">
                  Next renewal (1st at 00:00 UTC)
                </dt>
                <dd className="font-mono font-semibold tabular-nums text-foreground">
                  {formatUsdTotal(proration.nextRenewalUsd)} / full month
                </dd>
              </div>
            </dl>
            <p className="mt-3 border-t border-border pt-3 font-mono text-[11px] leading-relaxed text-foreground/70">
              In Console, proration uses exact remaining UTC seconds (
              <code className="text-foreground">
                monthly × remainingUtcSec / totalMonthSec
              </code>
              ), rounded half-up to cents.
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
          <div className="min-w-0">
            <p className="font-montserrat text-sm leading-relaxed text-foreground/85">
              Compare{" "}
              <strong className="font-semibold text-foreground">
                Hourly PAYG ({formatHourlyUsd(hourlyRate)}/hr)
              </strong>{" "}
              against{" "}
              <strong className="font-semibold text-foreground">
                Always On ({formatCapUsd(monthlyUsd)}/mo flat)
              </strong>{" "}
              to see which option costs less for your monthly runtime.
            </p>

            <div className="mt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label
                  htmlFor="breakeven-hours-slider"
                  className="font-mono text-xs font-semibold text-foreground"
                >
                  Monthly runtime:{" "}
                  <span className="text-oh-accent">{hoursPerMonth} h/mo</span>
                </label>
                <span className="font-mono text-xs text-foreground/75">
                  Break-even: ~{breakEvenHours} h/mo
                </span>
              </div>
              <input
                id="breakeven-hours-slider"
                type="range"
                min={0}
                max={HOURS_PER_MONTH}
                step={10}
                value={hoursPerMonth}
                onChange={(event) =>
                  setHoursPerMonth(Number(event.target.value))
                }
                className="mt-1 min-h-11 w-full cursor-pointer rounded-md py-4 accent-green-500 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
              />
              <div className="flex flex-wrap gap-2">
                {[
                  {
                    label: `Auto-paused (${AUTO_PAUSED_BRAIN_HOURS_PER_MONTH}h)`,
                    hours: AUTO_PAUSED_BRAIN_HOURS_PER_MONTH,
                  },
                  {
                    label: `Break-even (${breakEvenHours}h)`,
                    hours: breakEvenHours,
                  },
                  {
                    label: `Continuous (${HOURS_PER_MONTH}h)`,
                    hours: HOURS_PER_MONTH,
                  },
                ].map((presetBtn) => (
                  <button
                    key={presetBtn.label}
                    type="button"
                    aria-pressed={hoursPerMonth === presetBtn.hours}
                    onClick={() => setHoursPerMonth(presetBtn.hours)}
                    className={`min-h-9 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
                      hoursPerMonth === presetBtn.hours
                        ? "border-green-500/55 bg-green-500/15 text-oh-accent"
                        : "border-border bg-card text-foreground/75 hover:border-green-500/40 hover:text-foreground"
                    }`}
                  >
                    {presetBtn.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="min-w-0 rounded-xl border border-border bg-card p-4 sm:p-5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-oh-accent">
              Side-by-side math ({plan.label} · {plan.spec})
            </p>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div className="flex items-baseline justify-between gap-2">
                <dt className="font-mono text-xs text-foreground/80">
                  Hourly: {hoursPerMonth}h × {formatHourlyUsd(hourlyRate)}/hr
                </dt>
                <dd className="font-mono text-base font-bold tabular-nums text-foreground">
                  {formatUsdTotal(hourlyTotalUsd)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt className="font-mono text-xs text-foreground/80">
                  Always On: flat UTC month
                </dt>
                <dd className="font-mono text-base font-bold tabular-nums text-foreground">
                  {formatUsdTotal(monthlyUsd)}
                </dd>
              </div>
            </dl>
            <div className="mt-4 rounded-lg border border-green-500/35 bg-green-500/10 px-3.5 py-2.5">
              <p className="font-montserrat text-xs font-semibold text-foreground">
                {alwaysOnBeatsHourly ? (
                  <>
                    Recommendation:{" "}
                    <span className="text-oh-accent">
                      Reserve Always On — saves {formatUsdTotal(diffUsd)}/mo
                    </span>
                  </>
                ) : (
                  <>
                    Recommendation:{" "}
                    <span className="text-oh-accent">
                      Stay on Hourly PAYG — saves {formatUsdTotal(diffUsd)}/mo
                    </span>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
