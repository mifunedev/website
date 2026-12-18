"use client";

import { useEffect, useMemo, useState } from "react";
import { estimate, PricingCalculator } from "@mifunedev/pricing";
import ConsoleStartButton from "@/components/ConsoleStartButton";
import {
  BRAIN_PRESET_SPEC,
  cloudNodePlans,
  formatCapUsd,
  formatHourlyUsd,
  formatUsdTotal,
  fullHourUsd,
  HAND_PRESET_SPEC,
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
  fleetEstimateConfig,
  fleetPresets,
  MAX_HOURS_PER_NODE,
  MAX_NODES_PER_SPEC,
  type FleetInputs,
  type FleetPresetId,
} from "./fleet-estimate";

const billingSource = billingSourcePhrase(monthlyPlansEnabled());
const rates = pricingRates();
const brainPlan = planBySpec(BRAIN_PRESET_SPEC);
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
  const presetLabel =
    fleetPresets.find((candidate) => candidate.id === preset)?.label ?? "";
  const nextAnnouncement = `${presetLabel} estimate: ${formatUsdTotal(
    estimate(config, rates).totalUsd,
  )} per month.`;
  const [announcement, setAnnouncement] = useState<string>(nextAnnouncement);

  useEffect(() => {
    const timer = setTimeout(() => setAnnouncement(nextAnnouncement), 350);
    return () => clearTimeout(timer);
  }, [nextAnnouncement]);

  function update(patch: Partial<FleetInputs>) {
    setInputs((current) => ({ ...current, ...patch }));
  }

  function updateRow(spec: NodeSpec, patch: Partial<FleetInputs["custom"][NodeSpec]>) {
    setInputs((current) => ({
      ...current,
      custom: { ...current.custom, [spec]: { ...current.custom[spec], ...patch } },
    }));
  }

  const brainWord = inputs.brainCount === 1 ? "brain" : "brains";

  return (
    <div className="mt-8">
      <div className="rounded-2xl border border-green-500/45 bg-card p-6 shadow-xl shadow-black/10 ring-1 ring-border/70 dark:shadow-black/40 sm:p-8">
        <p className={eyebrow}>Monthly estimator</p>
        <h3 className="mt-2 font-montserrat text-2xl font-bold text-foreground sm:text-3xl">
          Estimate a month of nodes
        </h3>
        <p className="mt-2 max-w-2xl font-montserrat text-sm leading-relaxed text-foreground/80">
          Start from one {brainPlan.label} RAM brain at{" "}
          {formatHourlyUsd(brainPlan.hourlyUsd)}/hr, add {handPlan.label} RAM
          hand hours, or price a custom fleet. Uses the same rates and math as
          the Console.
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

        <div className="mt-6 grid gap-8 border-t border-border pt-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0 space-y-6">
            {preset === "custom" ? (
              <ul role="list" className="divide-y divide-border border-y border-border">
                {cloudNodePlans.map((plan) => {
                  const row = inputs.custom[plan.spec];
                  const capUsd = monthlyRunningCapUsd(plan);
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
                            {formatHourlyUsd(fullHourUsd(plan))}
                            <span className="font-mono text-xs font-normal text-muted-foreground">
                              /hr
                            </span>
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
                          {plan.vcpu} vCPU · {plan.ramGb} GB RAM · {plan.diskGb} GB
                          SSD included
                        </p>
                        {capUsd !== null ? (
                          <p className="mt-1 font-mono text-xs font-semibold leading-relaxed text-foreground">
                            Running charges stop at {formatCapUsd(capUsd)} per
                            UTC month
                          </p>
                        ) : null}
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <CountStepper
                          label={`${plan.label} node`}
                          value={row.count}
                          onChange={(count) => updateRow(plan.spec, { count })}
                        />
                        <HoursInput
                          label={`${plan.label} hours per month`}
                          value={row.hours}
                          onChange={(hours) => updateRow(plan.spec, { hours })}
                        />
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
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <CountStepper
                      label={`${brainPlan.label} brain`}
                      value={inputs.brainCount}
                      min={1}
                      onChange={(brainCount) => update({ brainCount })}
                    />
                    <HoursInput
                      label="Brain hours per month"
                      value={inputs.brainHours}
                      onChange={(brainHours) => update({ brainHours })}
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {brainSchedules.map((schedule) => (
                      <button
                        key={schedule.hours}
                        type="button"
                        aria-pressed={inputs.brainHours === schedule.hours}
                        onClick={() => update({ brainHours: schedule.hours })}
                        className={toggleClass(inputs.brainHours === schedule.hours)}
                      >
                        {schedule.label} ({schedule.hours} h/mo)
                      </button>
                    ))}
                  </div>
                </div>

                {preset === "brain-plus-hands" ? (
                  <div>
                    <label htmlFor="hand-hours-input" className={`block ${eyebrow}`}>
                      {handPlan.label} hand hours per month (
                      {formatHourlyUsd(handPlan.hourlyUsd)}/hr)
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
                          update({ handHours: clampHours(Number(event.target.value)) })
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
                          update({ handHours: clampHours(Number(event.target.value)) })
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
            <PricingCalculator mode="estimate" config={config} rates={rates} />
          </section>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl font-mono text-xs leading-relaxed text-foreground/75">
            The all-in rate includes the {brainPlan.diskGb} GB SSD and is an
            estimate for continuous use. Compute bills per second (
            {MINIMUM_BILLED_SECONDS}-second minimum per run) and running
            storage for each started hour, from {billingSource}.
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
