"use client";

import { useEffect, useMemo, useState } from "react";
import { PricingCalculator } from "@mifunedev/pricing";
import { ArrowUpRight, Sparkles } from "lucide-react";
import ConsoleStartButton from "@/components/ConsoleStartButton";
import {
  alwaysOnBreakEvenHours,
  alwaysOnMonthlyUsd,
  BRAIN_PRESET_SPEC,
  cloudNodePlans,
  formatCapUsd,
  formatHourlyUsd,
  formatUsdTotal,
  fullHourUsd,
  HAND_PRESET_SPEC,
  HOURS_PER_MONTH,
  isDefault,
  isFreeTierEligible,
  MINIMUM_BILLED_SECONDS,
  monthlyRunningCapUsd,
  planBySpec,
  pricingRates,
  type NodeSpec,
} from "@/config/cloud-pricing";
import { monthlyPlansEnabled } from "@/config/features";
import { billingSourcePhrase, buyCreditLink } from "@/config/pricing-copy";
import {
  brainSchedules,
  clampCount,
  clampHours,
  defaultFleetInputs,
  fleetBillingSummary,
  fleetEstimateConfig,
  fleetPresets,
  MAX_HOURS_PER_NODE,
  MAX_NODES_PER_SPEC,
  type BrainBillingMode,
  type FleetInputs,
  type FleetPresetId,
} from "./fleet-estimate";

const billingSource = billingSourcePhrase(monthlyPlansEnabled());
const rates = pricingRates();
const brainPlan = planBySpec(BRAIN_PRESET_SPEC);
const brainAlwaysOnUsd = alwaysOnMonthlyUsd(brainPlan);
const brainBreakEven = alwaysOnBreakEvenHours(brainPlan);
const handPlan = planBySpec(HAND_PRESET_SPEC);

const eyebrow =
  "font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent";
const numberInput =
  "h-11 w-20 rounded-lg border border-border bg-background text-center font-montserrat text-base font-semibold tabular-nums text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus";

function toggleClass(selected: boolean): string {
  return `min-h-11 rounded-xl border px-4 py-2 font-montserrat text-sm transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
    selected
      ? "border-green-500/60 bg-green-500/15 font-semibold text-oh-accent shadow-xs ring-1 ring-green-500/25"
      : "hover:border-green-500/40 border-border bg-background/60 text-foreground/75 hover:text-foreground"
  }`;
}

function compactToggleClass(selected: boolean): string {
  return `min-h-11 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
    selected
      ? "border-green-500/60 bg-green-500/15 text-oh-accent ring-1 ring-green-500/25"
      : "border-border bg-background/60 text-foreground/75 hover:border-green-500/40 hover:text-foreground"
  }`;
}

function stepClass(disabled: boolean): string {
  return `flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border font-montserrat text-lg font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
    disabled
      ? "text-muted-foreground/40"
      : "hover:border-oh-accent/50 text-foreground hover:text-oh-accent"
  }`;
}

function CountStepper({
  label,
  value,
  min = 0,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  onChange: (value: number) => void;
}) {
  const set = (next: number) => onChange(Math.max(min, clampCount(next)));
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        aria-disabled={value <= min}
        aria-label={`Remove one ${label}`}
        onClick={() => set(value - 1)}
        className={stepClass(value <= min)}
      >
        <span aria-hidden="true">−</span>
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={MAX_NODES_PER_SPEC}
        step={1}
        value={value}
        aria-label={`Number of ${label}s`}
        onChange={(event) => set(Number(event.target.value))}
        className={`${numberInput} w-16`}
      />
      <button
        type="button"
        aria-disabled={value >= MAX_NODES_PER_SPEC}
        aria-label={`Add one ${label}`}
        onClick={() => set(value + 1)}
        className={stepClass(value >= MAX_NODES_PER_SPEC)}
      >
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}

function HoursInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        inputMode="numeric"
        min={0}
        max={MAX_HOURS_PER_NODE}
        step={10}
        value={value}
        aria-label={label}
        onChange={(event) => onChange(clampHours(Number(event.target.value)))}
        className={numberInput}
      />
      <span className="font-mono text-xs text-muted-foreground">h/mo</span>
    </div>
  );
}

export default function FleetCalculator() {
  const [preset, setPreset] = useState<FleetPresetId>("brain-plus-hands");
  const [inputs, setInputs] = useState<FleetInputs>(defaultFleetInputs);

  const config = useMemo(
    () => fleetEstimateConfig(preset, inputs),
    [preset, inputs],
  );
  const summary = useMemo(
    () => fleetBillingSummary(preset, inputs, rates),
    [preset, inputs],
  );
  const presetLabel =
    fleetPresets.find((candidate) => candidate.id === preset)?.label ?? "";
  const nextAnnouncement = `${presetLabel} estimate: ${formatUsdTotal(
    summary.totalUsd,
  )} per month${summary.hasAlwaysOn ? " including Always On reservations" : ""}.`;
  const [announcement, setAnnouncement] = useState<string>(nextAnnouncement);

  useEffect(() => {
    const timer = setTimeout(() => setAnnouncement(nextAnnouncement), 350);
    return () => clearTimeout(timer);
  }, [nextAnnouncement]);

  function update(patch: Partial<FleetInputs>) {
    setInputs((current) => ({ ...current, ...patch }));
  }

  function setBrainBilling(mode: BrainBillingMode) {
    if (mode === "always-on") {
      update({ brainBilling: "always-on", brainHours: HOURS_PER_MONTH });
    } else {
      update({ brainBilling: "hourly" });
    }
  }

  function updateRow(
    spec: NodeSpec,
    patch: Partial<FleetInputs["custom"][NodeSpec]>,
  ) {
    setInputs((current) => ({
      ...current,
      custom: {
        ...current.custom,
        [spec]: { ...current.custom[spec], ...patch },
      },
    }));
  }

  function applyAllEligibleAlwaysOn() {
    if (preset !== "custom") {
      setBrainBilling("always-on");
      return;
    }
    setInputs((current) => {
      const nextCustom = { ...current.custom };
      for (const plan of cloudNodePlans) {
        const row = nextCustom[plan.spec];
        const breakEven = alwaysOnBreakEvenHours(plan);
        if (
          row.count > 0 &&
          alwaysOnMonthlyUsd(plan) !== null &&
          breakEven !== null &&
          row.hours >= breakEven
        ) {
          nextCustom[plan.spec] = {
            ...row,
            alwaysOn: true,
            hours: HOURS_PER_MONTH,
          };
        }
      }
      return { ...current, custom: nextCustom };
    });
  }

  const brainWord = inputs.brainCount === 1 ? "brain" : "brains";
  const brainBilling: BrainBillingMode = inputs.brainBilling ?? "hourly";

  return (
    <div className="mt-8">
      <div className="rounded-2xl border border-green-500/45 bg-card p-6 shadow-xl shadow-black/10 ring-1 ring-border/70 dark:shadow-black/40 sm:p-8">
        <p className={eyebrow}>Monthly estimator</p>
        <h3 className="mt-2 font-montserrat text-2xl font-bold text-foreground sm:text-3xl">
          Estimate a month of nodes
        </h3>
        <p className="mt-2 max-w-2xl font-montserrat text-sm leading-relaxed text-foreground/80">
          Start from one {brainPlan.label} RAM brain at{" "}
          {formatHourlyUsd(brainPlan.hourlyUsd)}/hr
          {brainAlwaysOnUsd !== null
            ? ` (or ${formatCapUsd(brainAlwaysOnUsd)}/mo Always On)`
            : ""}
          , add {handPlan.label} RAM hand hours, or price a custom fleet. Uses
          the same rates and math as the Console.
        </p>

        <fieldset className="mt-6">
          <legend className={eyebrow}>Preset</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {fleetPresets.map((candidate) => (
              <button
                key={candidate.id}
                type="button"
                aria-pressed={candidate.id === preset}
                onClick={() => setPreset(candidate.id)}
                className={toggleClass(candidate.id === preset)}
              >
                {candidate.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 grid gap-8 border-t border-border pt-6 lg:grid-cols-[minmax(0,1fr)_21rem]">
          <div className="min-w-0 space-y-6">
            {preset === "custom" ? (
              <ul
                role="list"
                className="divide-y divide-border border-y border-border"
              >
                {cloudNodePlans.map((plan) => {
                  const row = inputs.custom[plan.spec];
                  const capUsd = monthlyRunningCapUsd(plan);
                  const alwaysOnUsd = alwaysOnMonthlyUsd(plan);
                  const breakEven = alwaysOnBreakEvenHours(plan);
                  const isRowAlwaysOn = Boolean(
                    row.alwaysOn && alwaysOnUsd !== null,
                  );

                  return (
                    <li
                      key={plan.spec}
                      className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-montserrat text-lg font-semibold text-foreground">
                            {plan.label}
                          </h4>
                          <span className="font-montserrat text-sm font-semibold tabular-nums text-foreground">
                            {isRowAlwaysOn && alwaysOnUsd !== null
                              ? `${formatCapUsd(alwaysOnUsd)}/mo`
                              : `${formatHourlyUsd(fullHourUsd(plan))}/hr`}
                          </span>
                          {isDefault(plan.spec) ? (
                            <span className="border-oh-accent/40 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
                              Default
                            </span>
                          ) : null}
                          {isFreeTierEligible(plan.spec) ? (
                            <span className="rounded-full bg-oh-solid px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-black">
                              Free tier eligible
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 font-mono text-xs leading-relaxed text-muted-foreground">
                          {plan.vcpu} vCPU · {plan.ramGb} GB RAM · {plan.diskGb}{" "}
                          GB SSD included
                        </p>
                        {alwaysOnUsd !== null && breakEven !== null ? (
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <div
                              className="inline-flex rounded-lg border border-border bg-background/60 p-0.5"
                              role="group"
                              aria-label={`${plan.label} billing mode`}
                            >
                              <button
                                type="button"
                                aria-pressed={!isRowAlwaysOn}
                                onClick={() =>
                                  updateRow(plan.spec, { alwaysOn: false })
                                }
                                className={`min-h-8 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
                                  !isRowAlwaysOn
                                    ? "bg-card text-foreground shadow-xs"
                                    : "text-foreground/70 hover:text-foreground"
                                }`}
                              >
                                Hourly PAYG
                              </button>
                              <button
                                type="button"
                                aria-pressed={isRowAlwaysOn}
                                onClick={() =>
                                  updateRow(plan.spec, {
                                    alwaysOn: true,
                                    hours: HOURS_PER_MONTH,
                                    count: Math.max(1, row.count),
                                  })
                                }
                                className={`min-h-8 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
                                  isRowAlwaysOn
                                    ? "bg-green-500/15 text-oh-accent"
                                    : "text-foreground/70 hover:text-foreground"
                                }`}
                              >
                                Always On ({formatCapUsd(alwaysOnUsd)}/mo)
                              </button>
                            </div>
                            <span className="font-mono text-[11px] text-foreground/70">
                              Beats hourly above ~{breakEven} h/mo
                            </span>
                          </div>
                        ) : null}
                        {!isRowAlwaysOn && capUsd !== null ? (
                          <p className="mt-1 font-mono text-xs font-semibold leading-relaxed text-foreground">
                            PAYG running charges stop at {formatCapUsd(capUsd)}{" "}
                            per UTC month
                          </p>
                        ) : null}
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <CountStepper
                          label={`${plan.label} node`}
                          value={row.count}
                          onChange={(count) => updateRow(plan.spec, { count })}
                        />
                        {isRowAlwaysOn ? (
                          <span className="inline-flex min-h-11 items-center rounded-lg border border-green-500/35 bg-green-500/10 px-3 font-mono text-xs font-semibold text-oh-accent">
                            Flat UTC month
                          </span>
                        ) : (
                          <HoursInput
                            label={`${plan.label} hours per month`}
                            value={row.hours}
                            onChange={(hours) =>
                              updateRow(plan.spec, { hours })
                            }
                          />
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <>
                <div>
                  <p className={eyebrow}>
                    {brainPlan.label} {brainWord}
                  </p>

                  {brainAlwaysOnUsd !== null ? (
                    <div
                      className="mt-3 flex flex-wrap gap-2"
                      role="group"
                      aria-label="Brain billing mode"
                    >
                      <button
                        type="button"
                        aria-pressed={brainBilling === "hourly"}
                        onClick={() => setBrainBilling("hourly")}
                        className={compactToggleClass(
                          brainBilling === "hourly",
                        )}
                      >
                        Hourly PAYG ({formatHourlyUsd(fullHourUsd(brainPlan))}
                        /hr)
                      </button>
                      <button
                        type="button"
                        aria-pressed={brainBilling === "always-on"}
                        onClick={() => setBrainBilling("always-on")}
                        className={compactToggleClass(
                          brainBilling === "always-on",
                        )}
                      >
                        Always On reservation ({formatCapUsd(brainAlwaysOnUsd)}
                        /mo flat)
                      </button>
                    </div>
                  ) : null}

                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <CountStepper
                      label={`${brainPlan.label} brain`}
                      value={inputs.brainCount}
                      min={1}
                      onChange={(brainCount) => update({ brainCount })}
                    />
                    {brainBilling === "always-on" ? (
                      <span className="inline-flex min-h-11 items-center rounded-lg border border-green-500/35 bg-green-500/10 px-3.5 font-mono text-xs font-semibold text-oh-accent">
                        Flat UTC month · Idle auto-pause off
                      </span>
                    ) : (
                      <HoursInput
                        label="Brain hours per month"
                        value={inputs.brainHours}
                        onChange={(brainHours) =>
                          update({ brainHours, brainBilling: "hourly" })
                        }
                      />
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {brainSchedules.map((schedule) => {
                      const isSelected =
                        brainBilling === "hourly" &&
                        inputs.brainHours === schedule.hours;
                      return (
                        <button
                          key={schedule.hours}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() =>
                            update({
                              brainHours: schedule.hours,
                              brainBilling: "hourly",
                            })
                          }
                          className={toggleClass(isSelected)}
                        >
                          {schedule.label} ({schedule.hours} h/mo)
                        </button>
                      );
                    })}
                  </div>

                  {brainBilling === "hourly" &&
                  brainBreakEven !== null &&
                  brainAlwaysOnUsd !== null &&
                  inputs.brainHours >= brainBreakEven &&
                  summary.potentialAlwaysOnSavingsUsd > 0 ? (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-green-500/35 bg-green-500/10 px-4 py-2.5">
                      <p className="font-montserrat text-xs leading-relaxed text-foreground/85">
                        At{" "}
                        <strong className="font-semibold text-foreground">
                          {inputs.brainHours} h/mo
                        </strong>{" "}
                        (above the ~{brainBreakEven}h break-even), an Always On
                        reservation saves{" "}
                        <strong className="font-bold text-oh-accent">
                          {formatUsdTotal(summary.potentialAlwaysOnSavingsUsd)}
                          /mo
                        </strong>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => setBrainBilling("always-on")}
                        className="min-h-9 shrink-0 rounded-lg bg-oh-solid px-3 py-1.5 font-montserrat text-xs font-semibold text-black transition-colors hover:bg-green-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
                      >
                        Switch to Always On
                      </button>
                    </div>
                  ) : null}
                </div>

                {preset === "brain-plus-hands" ? (
                  <div>
                    <label
                      htmlFor="hand-hours-input"
                      className={`block ${eyebrow}`}
                    >
                      {handPlan.label} hand hours per month (
                      {formatHourlyUsd(handPlan.hourlyUsd)}/hr PAYG)
                    </label>
                    <div className="mt-3 flex items-center gap-3">
                      <input
                        id="hand-hours-slider"
                        type="range"
                        min={0}
                        max={MAX_HOURS_PER_NODE}
                        step={10}
                        value={inputs.handHours}
                        aria-label={`${handPlan.label} hand hours per month`}
                        onChange={(event) =>
                          update({
                            handHours: clampHours(Number(event.target.value)),
                          })
                        }
                        className="min-h-11 py-4 flex-1 cursor-pointer rounded-md accent-green-500 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
                      />
                      <input
                        id="hand-hours-input"
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={MAX_HOURS_PER_NODE}
                        step={10}
                        value={inputs.handHours}
                        onChange={(event) =>
                          update({
                            handHours: clampHours(Number(event.target.value)),
                          })
                        }
                        className={numberInput}
                      />
                      <span className="font-mono text-xs text-muted-foreground">
                        h/mo
                      </span>
                    </div>
                  </div>
                ) : null}
              </>
            )}
          </div>

          <section
            aria-label="Estimated monthly spend"
            className="h-fit rounded-xl border border-green-500/35 bg-background/95 px-5 py-5 shadow-md shadow-black/5 ring-1 ring-border/60 dark:shadow-black/30"
          >
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
              Estimated monthly spend
            </p>

            {summary.hasAlwaysOn ? (
              <div className="space-y-4">
                <div>
                  <p className="font-montserrat text-3xl font-bold tabular-nums text-foreground">
                    {formatUsdTotal(summary.totalUsd)}
                    <span className="ml-1 font-mono text-xs font-normal text-foreground/70">
                      /mo
                    </span>
                  </p>
                  {summary.savingsVsHourlyUsd > 0 ? (
                    <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-green-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-oh-accent">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Saves {formatUsdTotal(summary.savingsVsHourlyUsd)}/mo vs{" "}
                      {formatUsdTotal(summary.allHourlyTotalUsd)} hourly
                    </p>
                  ) : null}
                </div>

                <dl className="space-y-2 border-t border-border pt-3 text-sm">
                  {summary.alwaysOnItems.map((item) => (
                    <div
                      key={item.spec}
                      className="flex items-baseline justify-between gap-2"
                    >
                      <dt className="font-montserrat text-xs text-foreground/80">
                        {item.count} × {item.label} ({item.spec}) Always On
                      </dt>
                      <dd className="font-mono text-xs font-semibold tabular-nums text-foreground">
                        {formatUsdTotal(item.totalUsd)}
                      </dd>
                    </div>
                  ))}
                  {summary.hourlyConfig.nodes.length > 0 ? (
                    <div className="flex items-baseline justify-between gap-2">
                      <dt className="font-montserrat text-xs text-foreground/80">
                        Hourly PAYG nodes
                      </dt>
                      <dd className="font-mono text-xs font-semibold tabular-nums text-foreground">
                        {formatUsdTotal(summary.hourlyTotalUsd)}
                      </dd>
                    </div>
                  ) : null}
                </dl>

                <a
                  href="#always-on-math"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
                >
                  Starting mid-month? See pro-rata math
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <>
                <PricingCalculator
                  mode="estimate"
                  config={config}
                  rates={rates}
                />
                {summary.potentialAlwaysOnSavingsUsd > 0 ? (
                  <div className="mt-4 rounded-lg border border-green-500/30 bg-green-500/10 p-3">
                    <p className="font-mono text-[11px] font-semibold text-oh-accent">
                      Always On saves{" "}
                      {formatUsdTotal(summary.potentialAlwaysOnSavingsUsd)}/mo
                    </p>
                    <p className="mt-1 font-montserrat text-xs leading-relaxed text-foreground/80">
                      Reserve continuous eligible nodes for{" "}
                      <strong className="font-semibold text-foreground">
                        {formatUsdTotal(
                          summary.totalUsd -
                            summary.potentialAlwaysOnSavingsUsd,
                        )}
                        /mo
                      </strong>{" "}
                      instead of {formatUsdTotal(summary.totalUsd)}/mo hourly.
                    </p>
                    <button
                      type="button"
                      onClick={applyAllEligibleAlwaysOn}
                      className="mt-2 inline-flex min-h-9 items-center rounded-lg border border-green-500/45 bg-background px-3 py-1 font-mono text-[11px] font-semibold text-oh-accent transition-colors hover:bg-green-500/15 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
                    >
                      Apply Always On to estimate
                    </button>
                  </div>
                ) : null}
              </>
            )}
          </section>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl font-mono text-xs leading-relaxed text-foreground/75">
            All-in rates include the {brainPlan.diskGb} GB SSD. Hourly compute
            bills per second ({MINIMUM_BILLED_SECONDS}-second minimum per run)
            and running storage per started hour
            {brainAlwaysOnUsd !== null
              ? "; Always On reservations bill a flat UTC month (prorated on entry)"
              : ""}{" "}
            from {billingSource}.
          </p>
          <ConsoleStartButton link={buyCreditLink()} variant="primary" />
        </div>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
