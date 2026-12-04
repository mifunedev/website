"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import {
  AUTO_PAUSED_BRAIN_HOURS_PER_MONTH,
  BRAIN_PRESET_SPEC,
  brainPlusHandsMonthlyUsd,
  brainPlusHandsPresets,
  cloudNodePlans,
  emptyFleet,
  entryPlan,
  fleetHourlyUsd,
  fleetNodeCount,
  fleetTotalUsd,
  formatCapUsd,
  formatHourlyUsd,
  formatUsdTotal,
  fullHourUsd,
  HAND_PRESET_SPEC,
  HOURS_PER_31_DAY_MONTH,
  HOURS_PER_MONTH,
  isCappedMonth,
  isDefault,
  isFreeTierEligible,
  MINIMUM_BILLED_SECONDS,
  monthlyHourPresets,
  monthlyRunningCapUsd,
  planBySpec,
  type BrainPlusHandsPreset,
  type FleetQuantities,
  type NodeSpec,
} from "@/config/cloud-pricing";
import { monthlyPlansEnabled } from "@/config/features";
import { OFFERING_URLS } from "@/config/offerings";
import { billingSourcePhrase } from "@/config/pricing-copy";

const MAX_NODES_PER_SPEC = 24;
const billingSource = billingSourcePhrase(monthlyPlansEnabled());
const MAX_HAND_HOURS = HOURS_PER_MONTH;

const brainPlan = planBySpec(BRAIN_PRESET_SPEC);
const handPlan = planBySpec(HAND_PRESET_SPEC);
const defaultBrainPreset =
  brainPlusHandsPresets.find((preset) => preset.id === "brain-only") ??
  brainPlusHandsPresets[0];

function clampQuantity(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(MAX_NODES_PER_SPEC, Math.max(0, Math.trunc(value)));
}

function clampHandHours(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(MAX_HAND_HOURS, Math.max(0, Math.trunc(value)));
}

function buildEstimatePreset(
  brainCount: number,
  brainHoursPerMonth: number,
  handHoursPerMonth: number,
): BrainPlusHandsPreset {
  return {
    id: "brain-only",
    label: "Custom Brain + Hands",
    description: "",
    brainCount,
    brainSpec: BRAIN_PRESET_SPEC,
    brainHoursPerMonth,
    handSpec: HAND_PRESET_SPEC,
    handHoursPerMonth,
  };
}

function describeEstimate(
  brainCount: number,
  brainHours: number,
  handHours: number,
  monthlyUsd: number,
  fleet: FleetQuantities,
  hours: number,
): string {
  const brainWord = brainCount === 1 ? "brain" : "brains";
  const base = `Brain plus Hands estimate: ${brainCount} × ${brainPlan.label} ${brainWord} for ${brainHours} hours per month each plus ${handHours} hours of ${handPlan.label} hands at ${formatHourlyUsd(handPlan.hourlyUsd)} per hour, totaling ${formatUsdTotal(monthlyUsd)} per month.`;
  const count = fleetNodeCount(fleet);
  if (count === 0) return base;
  const nodeWord = count === 1 ? "node" : "nodes";
  return `${base} Custom fleet: ${count} ${nodeWord}, ${formatHourlyUsd(fleetHourlyUsd(fleet))} per hour, or ${formatUsdTotal(fleetTotalUsd(fleet, hours))} for ${hours} running hours in a month.`;
}

export default function FleetCalculator() {
  const [brainCount, setBrainCount] = useState<number>(
    defaultBrainPreset.brainCount ?? 1,
  );
  const [brainHours, setBrainHours] = useState<number>(
    defaultBrainPreset.brainHoursPerMonth,
  );
  const [handHours, setHandHours] = useState<number>(
    defaultBrainPreset.handHoursPerMonth,
  );
  const [fleet, setFleet] = useState<FleetQuantities>(emptyFleet);
  const [hours, setHours] = useState<number>(monthlyHourPresets[0].hours);

  const activeEstimatePreset = useMemo(
    () => buildEstimatePreset(brainCount, brainHours, handHours),
    [brainCount, brainHours, handHours],
  );
  const activeEstimateUsd = brainPlusHandsMonthlyUsd(activeEstimatePreset);
  const brainOnlyMonthlyUsd = brainPlusHandsMonthlyUsd(
    buildEstimatePreset(brainCount, brainHours, 0),
  );
  const handsOnlyMonthlyUsd = brainPlusHandsMonthlyUsd(
    buildEstimatePreset(0, 0, handHours),
  );

  const matchedPreset = brainPlusHandsPresets.find(
    (preset) =>
      (preset.brainCount ?? 1) === brainCount &&
      preset.brainHoursPerMonth === brainHours &&
      preset.handHoursPerMonth === handHours,
  );

  const nodeCount = fleetNodeCount(fleet);
  const hourlyUsd = fleetHourlyUsd(fleet);
  const periodUsd = fleetTotalUsd(fleet, hours);

  const nextAnnouncement = useMemo(
    () =>
      describeEstimate(
        brainCount,
        brainHours,
        handHours,
        activeEstimateUsd,
        fleet,
        hours,
      ),
    [brainCount, brainHours, handHours, activeEstimateUsd, fleet, hours],
  );

  const [announcement, setAnnouncement] = useState<string>(nextAnnouncement);

  useEffect(() => {
    const timer = setTimeout(() => setAnnouncement(nextAnnouncement), 350);
    return () => clearTimeout(timer);
  }, [nextAnnouncement]);

  function applyPreset(preset: BrainPlusHandsPreset) {
    setBrainCount(preset.brainCount ?? 1);
    setBrainHours(preset.brainHoursPerMonth);
    setHandHours(preset.handHoursPerMonth);
  }

  function setQuantity(spec: NodeSpec, value: number) {
    setFleet((current) => ({ ...current, [spec]: clampQuantity(value) }));
  }

  function adjustQuantity(spec: NodeSpec, delta: number) {
    setFleet((current) => ({
      ...current,
      [spec]: clampQuantity((current[spec] ?? 0) + delta),
    }));
  }

  return (
    <div className="mt-10 space-y-12">
      <div className="border-oh-accent/40 rounded-2xl border bg-card p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 max-w-2xl">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
              Brain + Hands estimator
            </p>
            <h3 className="mt-2 font-montserrat text-2xl font-semibold text-foreground sm:text-3xl">
              1 × {brainPlan.label} always-on brain + {handPlan.label} hand hours
            </h3>
            <p className="mt-2 font-montserrat text-sm leading-relaxed text-muted-foreground">
              Anchor on one {brainPlan.label} brain (
              {formatUsdTotal(
                brainPlusHandsMonthlyUsd(defaultBrainPreset),
              )}
              /mo always on at {formatHourlyUsd(brainPlan.hourlyUsd)}/hr) and
              add {handPlan.label} hand hours at{" "}
              {formatHourlyUsd(handPlan.hourlyUsd)}/hr as needed, or auto-pause
              your brain when idle.
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-border bg-background/80 px-5 py-4 lg:min-w-60 lg:text-right">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Estimated monthly spend
            </p>
            <p className="mt-1 flex items-baseline gap-1 font-montserrat text-foreground lg:justify-end">
              <span className="text-4xl font-bold tabular-nums">
                {formatUsdTotal(activeEstimateUsd)}
              </span>
              <span className="font-mono text-sm font-semibold text-muted-foreground">
                /mo
              </span>
            </p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              {matchedPreset ? matchedPreset.label : "Custom mix"}
            </p>
          </div>
        </div>

        <fieldset className="mt-6">
          <legend className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
            Presets
          </legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {brainPlusHandsPresets.map((preset) => {
              const selected = matchedPreset?.id === preset.id;
              const monthly = brainPlusHandsMonthlyUsd(preset);
              const presetBrains = preset.brainCount ?? 1;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => applyPreset(preset)}
                  className={`flex min-h-11 flex-col items-start justify-between rounded-xl border p-4 text-left transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                    selected
                      ? "border-oh-accent/60 bg-oh-accent/10 text-foreground"
                      : "hover:border-oh-accent/40 border-border bg-background/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="font-montserrat text-sm font-semibold text-foreground">
                    {preset.label}
                  </span>
                  <span className="mt-2 font-montserrat text-xl font-bold tabular-nums text-oh-accent">
                    {formatUsdTotal(monthly)}
                    <span className="font-mono text-xs font-normal text-muted-foreground">
                      /mo
                    </span>
                  </span>
                  <span className="mt-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
                    {presetBrains > 1 ? `${presetBrains} × ` : ""}
                    {preset.brainHoursPerMonth} h{" "}
                    {presetBrains > 1 ? "brains" : "brain"}
                    {preset.handHoursPerMonth > 0
                      ? ` + ${preset.handHoursPerMonth} h hands`
                      : ""}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-2">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
              {brainCount} × {brainPlan.label}{" "}
              {brainCount === 1 ? "brain" : "brains"} schedule
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={brainCount === 1 && brainHours === HOURS_PER_MONTH}
                onClick={() => {
                  setBrainCount(1);
                  setBrainHours(HOURS_PER_MONTH);
                }}
                className={`min-h-11 rounded-xl border px-4 py-2 font-montserrat text-sm transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
                  brainCount === 1 && brainHours === HOURS_PER_MONTH
                    ? "border-oh-accent/60 bg-oh-accent/10 font-semibold text-oh-accent"
                    : "hover:border-oh-accent/40 border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                1 brain always on ({HOURS_PER_MONTH} h/mo)
              </button>
              <button
                type="button"
                aria-pressed={brainCount === 2 && brainHours === HOURS_PER_MONTH}
                onClick={() => {
                  setBrainCount(2);
                  setBrainHours(HOURS_PER_MONTH);
                }}
                className={`min-h-11 rounded-xl border px-4 py-2 font-montserrat text-sm transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
                  brainCount === 2 && brainHours === HOURS_PER_MONTH
                    ? "border-oh-accent/60 bg-oh-accent/10 font-semibold text-oh-accent"
                    : "hover:border-oh-accent/40 border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                2 brains always on
              </button>
              <button
                type="button"
                aria-pressed={
                  brainCount === 1 &&
                  brainHours === AUTO_PAUSED_BRAIN_HOURS_PER_MONTH
                }
                onClick={() => {
                  setBrainCount(1);
                  setBrainHours(AUTO_PAUSED_BRAIN_HOURS_PER_MONTH);
                }}
                className={`min-h-11 rounded-xl border px-4 py-2 font-montserrat text-sm transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
                  brainCount === 1 &&
                  brainHours === AUTO_PAUSED_BRAIN_HOURS_PER_MONTH
                    ? "border-oh-accent/60 bg-oh-accent/10 font-semibold text-oh-accent"
                    : "hover:border-oh-accent/40 border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                Auto-paused ({AUTO_PAUSED_BRAIN_HOURS_PER_MONTH} h/mo)
              </button>
            </div>
            <p className="mt-2 font-mono text-xs text-muted-foreground">
              {brainCount} × {brainPlan.label} ({brainHours} h/mo ×{" "}
              {formatHourlyUsd(brainPlan.hourlyUsd)}/hr) ={" "}
              <span className="tabular-nums text-foreground">
                {formatUsdTotal(brainOnlyMonthlyUsd)}/mo
              </span>
            </p>
          </div>

          <div>
            <label
              htmlFor="hand-hours-input"
              className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent"
            >
              {handPlan.label} hand hours per month (
              {formatHourlyUsd(handPlan.hourlyUsd)}/hr)
            </label>
            <div className="mt-3 flex items-center gap-3">
              <input
                id="hand-hours-slider"
                type="range"
                min={0}
                max={MAX_HAND_HOURS}
                step={10}
                value={handHours}
                aria-label={`${handPlan.label} hand hours per month`}
                onChange={(event) =>
                  setHandHours(clampHandHours(Number(event.target.value)))
                }
                className="h-2 flex-1 cursor-pointer accent-green-500"
              />
              <input
                id="hand-hours-input"
                type="number"
                inputMode="numeric"
                min={0}
                max={MAX_HAND_HOURS}
                step={10}
                value={handHours}
                onChange={(event) =>
                  setHandHours(clampHandHours(Number(event.target.value)))
                }
                className="h-11 w-20 rounded-lg border border-border bg-background text-center font-montserrat text-base font-semibold tabular-nums text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
              />
              <span className="font-mono text-xs text-muted-foreground">
                h/mo
              </span>
            </div>
            <p className="mt-2 font-mono text-xs text-muted-foreground">
              {handHours} h/mo × {formatHourlyUsd(handPlan.hourlyUsd)}/hr ={" "}
              <span className="tabular-nums text-foreground">
                {formatUsdTotal(handsOnlyMonthlyUsd)}/mo
              </span>
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl font-mono text-xs leading-relaxed text-muted-foreground">
            The all-in rate includes the {brainPlan.diskGb} GB SSD and is an
            estimate for continuous use. Compute bills per second (
            {MINIMUM_BILLED_SECONDS}-second minimum per run) and running
            storage for each started hour, from {billingSource}.
          </p>
          <a
            href={OFFERING_URLS.cloud}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-oh-solid px-5 py-3 text-center font-montserrat text-sm font-semibold text-black transition-colors hover:bg-green-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Open the Console
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>

      <div>
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="font-montserrat text-xl font-semibold text-foreground">
            All node sizes &amp; custom fleet
          </h3>
          <p className="font-mono text-xs text-muted-foreground">
            All-in running rates from {formatHourlyUsd(fullHourUsd(entryPlan))}
            /hr · included SSD at minimum disk
          </p>
        </div>

        <ul
          role="list"
          className="divide-y divide-border border-y border-border"
        >
          {cloudNodePlans.map((plan) => {
            const quantity = fleet[plan.spec] ?? 0;
            const rowFleet = { ...emptyFleet(), [plan.spec]: quantity };
            const singleNode = { ...emptyFleet(), [plan.spec]: 1 };
            const atMin = quantity <= 0;
            const atMax = quantity >= MAX_NODES_PER_SPEC;
            const capUsd = monthlyRunningCapUsd(plan);

            return (
              <li key={plan.spec} className="py-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h4 className="font-montserrat text-xl font-semibold text-foreground sm:text-2xl">
                        {plan.label}
                      </h4>
                      {isDefault(plan.spec) ? (
                        <span className="border-oh-accent/40 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
                          Default
                        </span>
                      ) : null}
                      {isFreeTierEligible(plan.spec) ? (
                        <span className="rounded-full bg-oh-solid px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-black">
                          Free Beta eligible
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-muted-foreground">
                      {plan.vcpu} vCPU · {plan.ramGb} GB RAM · {plan.diskGb} GB
                      SSD included
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-baseline gap-1 font-montserrat text-foreground">
                        <span className="text-2xl font-bold tabular-nums">
                          {formatHourlyUsd(fullHourUsd(plan))}
                        </span>
                        <span className="font-mono text-sm font-semibold text-muted-foreground">
                          /hr
                        </span>
                      </p>
                      <p className="mt-1 font-mono text-xs leading-relaxed text-muted-foreground">
                        Compute per second · {MINIMUM_BILLED_SECONDS}s minimum ·
                        storage per started hour
                      </p>
                      <p className="mt-1 font-mono text-xs leading-relaxed text-muted-foreground">
                        Continuous use, estimated:{" "}
                        {formatUsdTotal(
                          fleetTotalUsd(singleNode, HOURS_PER_MONTH),
                        )}{" "}
                        for {HOURS_PER_MONTH} h ·{" "}
                        {formatUsdTotal(
                          fleetTotalUsd(singleNode, HOURS_PER_31_DAY_MONTH),
                        )}{" "}
                        for a 31-day month ({HOURS_PER_31_DAY_MONTH} h)
                        {isCappedMonth(plan, HOURS_PER_31_DAY_MONTH)
                          ? ", capped"
                          : ""}
                      </p>
                      {capUsd !== null ? (
                        <p className="mt-1 font-mono text-xs font-semibold leading-relaxed text-foreground">
                          Running charges stop at {formatCapUsd(capUsd)} per
                          UTC month · the node keeps running
                        </p>
                      ) : null}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-disabled={atMin}
                        aria-label={`Remove one ${plan.label} node`}
                        onClick={() => adjustQuantity(plan.spec, -1)}
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border font-montserrat text-lg font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
                          atMin
                            ? "text-muted-foreground/40"
                            : "hover:border-oh-accent/50 text-foreground hover:text-oh-accent"
                        }`}
                      >
                        <span aria-hidden="true">−</span>
                      </button>
                      <input
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={MAX_NODES_PER_SPEC}
                        step={1}
                        value={quantity}
                        aria-label={`Number of ${plan.label} nodes`}
                        onChange={(event) =>
                          setQuantity(plan.spec, Number(event.target.value))
                        }
                        className="h-11 w-16 rounded-lg border border-border bg-background text-center font-montserrat text-base font-semibold tabular-nums text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
                      />
                      <button
                        type="button"
                        aria-disabled={atMax}
                        aria-label={`Add one ${plan.label} node`}
                        onClick={() => adjustQuantity(plan.spec, 1)}
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border font-montserrat text-lg font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
                          atMax
                            ? "text-muted-foreground/40"
                            : "hover:border-oh-accent/50 text-foreground hover:text-oh-accent"
                        }`}
                      >
                        <span aria-hidden="true">+</span>
                      </button>
                    </div>
                  </div>
                </div>

                {quantity > 0 ? (
                  <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
                    {quantity} × {formatHourlyUsd(fullHourUsd(plan))} ={" "}
                    <span className="tabular-nums text-foreground">
                      {formatHourlyUsd(fleetHourlyUsd(rowFleet))}
                    </span>
                    /hr
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>

        {nodeCount > 0 ? (
          <div className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
            <fieldset>
              <legend className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
                Custom fleet running hours a month
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {monthlyHourPresets.map((preset) => {
                  const selected = preset.hours === hours;
                  return (
                    <label
                      key={preset.hours}
                      className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 font-montserrat text-sm transition-colors has-focus-visible:ring-2 has-focus-visible:ring-oh-focus has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background ${
                        selected
                          ? "border-oh-accent/60 bg-oh-accent/10 font-semibold text-oh-accent"
                          : "hover:border-oh-accent/40 border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <input
                        type="radio"
                        name="fleet-running-hours"
                        value={preset.hours}
                        checked={selected}
                        onChange={() => setHours(preset.hours)}
                        className="sr-only"
                      />
                      <span>{preset.label}</span>
                      <span className="font-mono text-xs tabular-nums opacity-70">
                        {preset.hours} h
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-6 border-t border-border pt-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
                Your custom fleet
              </p>
              <p className="mt-3 flex flex-wrap items-baseline gap-1 font-montserrat text-foreground">
                <span className="text-4xl font-bold tabular-nums sm:text-5xl">
                  {formatHourlyUsd(hourlyUsd)}
                </span>
                <span className="font-mono text-base font-semibold text-muted-foreground">
                  /hr
                </span>
              </p>
              <p className="mt-2 font-mono text-xs leading-relaxed text-muted-foreground">
                {nodeCount} {nodeCount === 1 ? "node" : "nodes"} · compute per
                second · {MINIMUM_BILLED_SECONDS}-second minimum per run ·
                included SSD per started hour
              </p>
              <p className="mt-4 border-t border-border pt-4 font-montserrat text-base leading-relaxed text-muted-foreground">
                About{" "}
                <span className="font-semibold tabular-nums text-foreground">
                  {formatUsdTotal(periodUsd)}
                </span>{" "}
                for {hours} running hours in a month — an estimate from the
                hourly rates above, drawn from {billingSource}.
              </p>
            </div>
          </div>
        ) : null}
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
