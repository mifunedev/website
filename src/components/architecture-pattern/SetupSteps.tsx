import Link from "next/link";
import { AppWindow, ArrowRight, Brain, Laptop } from "lucide-react";
import {
  commandText,
  placeLabel,
  type ArchitecturePattern,
  type SetupStep,
} from "@/lib/architecture-patterns/pattern";
import { CommandWords } from "./CommandWords";
import { SetupTabs } from "./SetupTabs";

function PlaceLabel({
  label,
  place,
}: {
  label: string;
  place: SetupStep["place"];
}) {
  const Icon =
    place === "operator" ? Laptop : place === "console" ? AppWindow : Brain;
  return (
    <p
      className={`flex w-fit items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-semibold ${
        typeof place === "object"
          ? "border-(--graph-edge) bg-(--graph-tint) text-(--graph-accent)"
          : "border-(--graph-border) bg-(--graph-inset)"
      }`}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      {label}
    </p>
  );
}

function Command({ text }: { text: string }) {
  return (
    <li className="flex gap-2.5">
      <span
        aria-hidden="true"
        className="shrink-0 text-(--graph-accent) select-none"
      >
        $
      </span>
      <code className="min-w-0 flex-1 pl-4 -indent-4">
        <CommandWords text={text} />
      </code>
    </li>
  );
}

export function SetupSteps({ pattern }: { pattern: ArchitecturePattern }) {
  const { title, prompt, intro, steps } = pattern.setup;
  return (
    <div className="mx-auto mt-12 max-w-2xl wrap-break-word @min-[61rem]:max-w-none">
      <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
      <SetupTabs prompt={prompt}>
        <p className="max-w-3xl text-base leading-relaxed text-(--graph-muted)">
          {intro}
        </p>
        <ol className="mt-6 divide-y divide-(--graph-rule) rounded-2xl border border-(--graph-border) bg-(--graph-card)">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="grid gap-x-8 gap-y-3 p-4 @min-[61rem]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] @min-[61rem]:p-5"
            >
              <div className="flex min-w-0 flex-col gap-x-4 gap-y-1 @min-[18rem]:flex-row">
                <span
                  aria-hidden="true"
                  className="w-6 shrink-0 font-mono text-lg leading-7 font-bold text-(--graph-accent)"
                >
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <h4 className="text-lg font-bold tracking-tight">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-(--graph-muted)">
                    {step.note}
                  </p>
                </div>
              </div>
              <div className="min-w-0 @min-[18rem]:pl-10 @min-[61rem]:pl-0">
                <PlaceLabel
                  place={step.place}
                  label={placeLabel(pattern, step.place)}
                />
                {step.commands.length > 0 ? (
                  <ul className="mt-2 grid gap-2 rounded-lg bg-(--graph-inset) px-3 py-3 font-mono text-sm leading-relaxed @min-[30rem]:px-4">
                    {step.commands.map((command) => {
                      const text = commandText(pattern, step, command);
                      return <Command key={text} text={text} />;
                    })}
                  </ul>
                ) : null}
                {step.link ? (
                  <Link
                    href={step.link.href}
                    className="inline-flex min-h-(--graph-control) items-center gap-2 rounded text-sm font-semibold text-(--graph-accent) underline decoration-current/40 underline-offset-4 hover:text-(--graph-ink)"
                  >
                    {step.link.label}
                    <ArrowRight
                      className="size-4 shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </SetupTabs>
    </div>
  );
}
