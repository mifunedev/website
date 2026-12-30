"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ChevronDown, CircleCheck, Moon, Wallet } from "lucide-react";
import type { NodeSpec } from "@/config/cloud-pricing";
import {
  computerById,
  specLabel,
  type ArchitecturePattern,
  type Computer,
  type Selection,
} from "@/lib/architecture-patterns/pattern";
import {
  allowedSpecs,
  AUTO_PAUSE_GUIDE,
  autoPauseNote,
  changeNotice,
  FREE_TIER_STATUS,
  isSameSelection,
  resolveSetup,
  withSpec,
  withToggle,
} from "@/lib/architecture-patterns/selection";
import { SetupSteps } from "./SetupSteps";
import { SetupTabs } from "./SetupTabs";

const presetClassName =
  "inline-flex min-h-(--graph-control) cursor-pointer items-center justify-center rounded-lg border border-(--graph-border) bg-(--graph-inset) px-3 py-2 text-sm font-semibold transition-colors hover:border-(--graph-edge) aria-pressed:border-(--graph-selected) aria-pressed:bg-(--graph-selected) aria-pressed:text-(--graph-selected-ink) aria-pressed:underline aria-pressed:decoration-2 aria-pressed:underline-offset-4 @min-[30rem]:px-5";

function ComputerControl({
  computers,
  selection,
  computer,
  onToggle,
  onSpec,
}: {
  computers: Computer[];
  selection: Selection;
  computer: Computer;
  onToggle: () => void;
  onSpec: (spec: NodeSpec) => void;
}) {
  const { id, name, role, job, forkOf } = computer;
  const isIncluded = id in selection;
  const source = forkOf ? computerById({ computers }, forkOf) : null;
  const specs = allowedSpecs(computers, selection, id);
  const detail =
    role === "brain"
      ? "Always included"
      : [job, source ? `needs ${source.name}` : null]
          .filter(Boolean)
          .join(", ");
  const label = (
    <span className="min-w-0 leading-snug">
      <span className="block text-sm font-bold">{name}</span>
      <span className="block text-xs text-(--graph-muted)">{detail}</span>
    </span>
  );

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-1.5">
      {role === "brain" ? (
        <p className="flex min-h-(--graph-control) items-center border border-transparent py-1">
          {label}
        </p>
      ) : (
        <label className="flex min-h-(--graph-control) cursor-pointer items-center gap-2.5 rounded-lg border border-(--graph-border) px-2.5 py-1 transition-colors hover:border-(--graph-edge) has-checked:border-(--graph-edge) has-checked:bg-(--graph-tint) has-checked:[--graph-muted:var(--graph-ink)] has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-(--oh-focus)">
          <input
            type="checkbox"
            checked={isIncluded}
            onChange={onToggle}
            className="size-4 shrink-0 cursor-pointer accent-(--graph-edge) outline-none!"
          />
          {label}
        </label>
      )}
      {isIncluded && specs.length > 0 ? (
        <span className="relative">
          <select
            aria-label={`${name} size`}
            value={selection[id]}
            onChange={(event) => onSpec(event.target.value as NodeSpec)}
            className="min-h-(--graph-control) w-full cursor-pointer appearance-none truncate rounded-lg border border-(--graph-border) bg-(--graph-inset) py-1.5 pr-8 pl-2.5 text-sm font-medium text-(--graph-ink) transition-colors hover:border-(--graph-edge)"
          >
            {specs.map((spec) => (
              <option
                key={spec}
                value={spec}
                className="bg-(--graph-card) text-(--graph-ink)"
              >
                {specLabel(spec)}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2"
            aria-hidden="true"
          />
        </span>
      ) : null}
    </div>
  );
}

export function SetupBuilder({
  computers,
  setup,
}: Pick<ArchitecturePattern, "computers" | "setup">) {
  const [{ selection, notice }, setState] = useState(() => ({
    selection: setup.presets[0].selection,
    notice: "",
  }));
  const hintId = useId();
  const resolved = resolveSetup({ computers, setup }, selection);
  const preset = setup.presets.find((candidate) =>
    isSameSelection(candidate.selection, selection),
  );
  const StatusIcon = resolved.fitsFreeTier ? CircleCheck : Wallet;

  const change = (id: string, after: Selection) =>
    setState({
      selection: after,
      notice: changeNotice(computers, selection, after, id),
    });

  return (
    <div className="mx-auto mt-12 max-w-2xl wrap-break-word @min-[61rem]:max-w-none">
      <h3 className="text-2xl font-bold tracking-tight">{setup.title}</h3>
      <div
        role="group"
        aria-label="Hands and sizes"
        aria-describedby={hintId}
        className="mt-4 rounded-2xl border border-(--graph-border) bg-(--graph-card) p-3 @min-[18rem]:p-4"
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <div className="flex flex-wrap gap-2">
            {setup.presets.map(({ name, selection: chosen }) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === preset?.name}
                onClick={() => setState({ selection: chosen, notice: "" })}
                className={presetClassName}
              >
                {name}
              </button>
            ))}
          </div>
          <p
            id={hintId}
            className="min-w-0 text-sm leading-relaxed text-(--graph-muted)"
          >
            {setup.hint}
          </p>
        </div>
        <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-3 @min-[34rem]:grid-cols-2 @min-[61rem]:grid-cols-4">
          {computers.map((computer) => (
            <ComputerControl
              key={computer.id}
              computers={computers}
              selection={selection}
              computer={computer}
              onToggle={() =>
                change(
                  computer.id,
                  withToggle(computers, selection, computer.id),
                )
              }
              onSpec={(spec) =>
                change(
                  computer.id,
                  withSpec(computers, selection, computer.id, spec),
                )
              }
            />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-2 border-t border-(--graph-rule) pt-3 text-sm leading-relaxed @min-[61rem]:grid-cols-2">
          <div role="status">
            {notice ? <p className="font-semibold">{notice}</p> : null}
            <p className="font-semibold">
              {preset
                ? `${preset.name}: ${preset.outcome}`
                : "Your own selection."}
            </p>
            <p className="flex items-start gap-2 text-(--graph-muted)">
              <StatusIcon
                className="mt-1 size-4 shrink-0 text-(--graph-accent)"
                aria-hidden="true"
              />
              <span className="min-w-0">
                {resolved.fitsFreeTier
                  ? FREE_TIER_STATUS.fits
                  : FREE_TIER_STATUS.paid}
              </span>
            </p>
          </div>
          <p className="flex items-start gap-2 text-(--graph-muted)">
            <Moon
              className="mt-1 size-4 shrink-0 text-(--graph-accent)"
              aria-hidden="true"
            />
            <span className="min-w-0">
              <strong className="font-semibold text-(--graph-ink)">
                Auto-pause:
              </strong>{" "}
              {autoPauseNote(resolved.computers)}{" "}
              <Link
                href={AUTO_PAUSE_GUIDE.href}
                className="rounded font-semibold text-(--graph-accent) underline decoration-current/40 underline-offset-4 hover:text-(--graph-ink)"
              >
                {AUTO_PAUSE_GUIDE.label}
              </Link>
            </span>
          </p>
        </div>
      </div>
      <SetupTabs prompt={resolved.prompt}>
        <p className="mb-6 max-w-3xl text-base leading-relaxed text-(--graph-muted)">
          {setup.intro}
        </p>
        <SetupSteps computers={resolved.computers} steps={resolved.steps} />
      </SetupTabs>
    </div>
  );
}
