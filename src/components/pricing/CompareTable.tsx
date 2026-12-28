"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { ConsoleLink } from "@/components/ConsoleLink";
import ConsoleStartButton from "@/components/ConsoleStartButton";
import { OFFERING_URLS } from "@/config/offerings";
import {
  buyCreditLink,
  consoleStartLink,
  START_PATH_NOTE,
} from "@/config/pricing-copy";
import {
  formatCents,
  MIFUNE_PROVIDER_ID,
  mifuneVerdict,
  type ComparisonRow,
  type ComparisonScenario,
  type ScenarioCost,
} from "@/data/competitors";
import { checkoutUrl, trackEvent } from "@/lib/analytics-events";

const DEFAULT_SCENARIO_ID = "brain-4gb-730h";

const termRows = [
  ["vcpu", "vCPU"],
  ["memory", "Memory"],
  ["disk", "Disk"],
  ["cpuClass", "CPU class"],
  ["isolation", "Isolation"],
  ["seats", "Seats"],
  ["credits", "Credits"],
  ["minimumPayment", "Minimum payment"],
  ["storage", "Storage"],
] as const;

const headerCell =
  "px-2 py-3 text-left align-bottom font-mono text-xs font-semibold uppercase tracking-[0.12em] text-oh-accent sm:px-4";
const bodyCell =
  "px-2 py-3 align-top font-montserrat text-sm sm:px-4";
const focusRing =
  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus";

function SourceLink({ row }: { row: ComparisonRow }) {
  return (
    <a
      href={row.provider.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`decoration-oh-accent/40 inline-flex min-h-11 items-center gap-1 break-words rounded-md font-semibold text-foreground underline underline-offset-4 transition-colors hover:text-oh-accent ${focusRing}`}
    >
      <span>{row.provider.name}</span>
      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="sr-only">(source, new tab)</span>
    </a>
  );
}

function NewCashCell({
  cost,
  highlighted,
}: {
  cost: ScenarioCost;
  highlighted: boolean;
}) {
  return (
    <span className="tabular-nums text-foreground">
      {formatCents(cost.newCashCents)}
      {cost.estimate !== null ? (
        <span
          className={`ml-1 font-mono text-xs font-semibold ${
            highlighted ? "text-oh-accent-raised" : "text-oh-accent"
          }`}
        >
          est.
        </span>
      ) : null}
    </span>
  );
}

function MeteredLine({
  cost,
  highlighted,
}: {
  cost: ScenarioCost;
  highlighted: boolean;
}) {
  const metered =
    cost.creditCents === null
      ? "not metered"
      : cost.creditCents === cost.newCashCents
        ? null
        : `metered ${formatCents(cost.creditCents)}`;
  if (metered === null) return null;
  return (
    <span
      className={`mt-1 block font-mono text-xs ${
        highlighted ? "text-foreground" : "text-muted-foreground"
      }`}
    >
      {metered}
    </span>
  );
}

function mifuneFirstByNewCash(rows: ComparisonRow[]): ComparisonRow[] {
  const isMifune = (row: ComparisonRow) =>
    row.provider.id === MIFUNE_PROVIDER_ID;
  return [
    ...rows.filter(isMifune),
    ...rows
      .filter((row) => !isMifune(row))
      .sort((a, b) => a.cost.newCashCents - b.cost.newCashCents),
  ];
}

function ScenarioTable({
  scenario,
  hidden,
}: {
  scenario: ComparisonScenario;
  hidden: boolean;
}) {
  return (
    <div
      hidden={hidden}
      className="mt-6 max-w-4xl overflow-x-auto rounded-xl border border-border"
    >
      <table className="w-full table-fixed border-collapse">
        <caption className="sr-only">
          Monthly cost by provider for: {scenario.label}
        </caption>
        <colgroup>
          <col className="w-[46%]" />
          <col className="w-[28%]" />
          <col className="w-[26%]" />
        </colgroup>
        <thead className="border-b border-border bg-background/60">
          <tr>
            <th scope="col" className={headerCell}>Provider</th>
            <th scope="col" className={headerCell}>New cash</th>
            <th scope="col" className={headerCell}>Fixed monthly fee</th>
          </tr>
        </thead>
        <tbody>
          {mifuneFirstByNewCash(scenario.rows).map((row) => {
            const mifune = row.provider.id === MIFUNE_PROVIDER_ID;
            return (
              <tr
                key={row.provider.id}
                className={`border-b border-border last:border-b-0 ${
                  mifune ? "bg-oh-accent/10 font-semibold" : ""
                }`}
              >
                <th
                  scope="row"
                  className={`${bodyCell} text-left ${
                    mifune ? "border-l-4 border-l-oh-accent" : ""
                  }`}
                >
                  <SourceLink row={row} />
                </th>
                <td className={bodyCell}>
                  <NewCashCell cost={row.cost} highlighted={mifune} />
                  <MeteredLine cost={row.cost} highlighted={mifune} />
                </td>
                <td className={`${bodyCell} tabular-nums text-foreground`}>
                  {formatCents(row.cost.commitmentCents)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function PublishedTerms({ rows }: { rows: ComparisonRow[] }) {
  return (
    <details className="mt-8 rounded-2xl border border-border bg-card">
      <summary
        className={`min-h-11 cursor-pointer rounded-2xl px-4 py-3 font-montserrat text-base font-semibold text-foreground sm:px-6 ${focusRing}`}
      >
        Published terms, sources, and pause rules
      </summary>
      <div className="grid gap-8 border-t border-border p-4 sm:p-6 md:grid-cols-2 xl:grid-cols-3">
        {rows.map((row) => (
          <div key={row.provider.id} className="min-w-0">
            <SourceLink row={row} />
            <dl className="mt-2 space-y-3">
              {[
                ["Verified", row.provider.verifiedOn],
                ...termRows.map(([key, label]) => [label, row.terms[key]]),
                ["Who operates the workspace", row.provider.operator],
                ["Capacity sharing", row.provider.capacity],
                ["What survives a pause", row.provider.pause],
              ].map(([term, detail]) => (
                <div key={term}>
                  <dt className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-oh-accent">
                    {term}
                  </dt>
                  <dd className="mt-1 font-montserrat text-sm leading-relaxed text-muted-foreground">
                    {detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </details>
  );
}

export default function CompareTable({
  scenarios,
  scope,
  reviewedOn,
}: {
  scenarios: ComparisonScenario[];
  scope: string;
  reviewedOn: string;
}) {
  const [scenarioId, setScenarioId] = useState(
    scenarios.some((scenario) => scenario.id === DEFAULT_SCENARIO_ID)
      ? DEFAULT_SCENARIO_ID
      : scenarios[0].id,
  );
  const selected =
    scenarios.find((scenario) => scenario.id === scenarioId) ?? scenarios[0];
  const estimates = selected.rows.filter((row) => row.cost.estimate !== null);
  const verdict = mifuneVerdict(selected);
  const startUrl = checkoutUrl(OFFERING_URLS.cloud, selected.id);
  const viewTracked = useRef(false);

  useEffect(() => {
    if (viewTracked.current) return;
    viewTracked.current = true;
    trackEvent("comparison_view", { scenario_id: scenarioId });
  }, [scenarioId]);

  const selectScenario = (id: string) => {
    setScenarioId(id);
    trackEvent("scenario_select", { scenario_id: id });
  };

  return (
    <div className="p-0 sm:rounded-2xl sm:border sm:border-oh-accent/40 sm:bg-card sm:p-6">
      <fieldset>
        <legend className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-oh-accent">
          Your workload
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((scenario) => {
            const active = scenario.id === selected.id;
            return (
              <button
                key={scenario.id}
                type="button"
                aria-pressed={active}
                onClick={() => selectScenario(scenario.id)}
                className={`flex min-h-11 items-center rounded-xl border px-4 py-2.5 text-left font-montserrat text-sm font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  active
                    ? "border-oh-accent/60 bg-oh-accent/10 text-foreground"
                    : "hover:border-oh-accent/40 border-border bg-background/60 text-muted-foreground hover:text-foreground"
                }`}
              >
                {scenario.label}
              </button>
            );
          })}
        </div>
      </fieldset>
      <p className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">
        {selected.workload.assumption}
      </p>

      <p
        aria-live="polite"
        className="mt-5 max-w-2xl font-montserrat text-base font-semibold leading-relaxed text-foreground"
      >
        {verdict.text}
      </p>

      {scenarios.map((scenario) => (
        <ScenarioTable
          key={scenario.id}
          scenario={scenario}
          hidden={scenario.id !== selected.id}
        />
      ))}

      <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <ConsoleLink
          href={startUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) =>
            trackEvent("checkout_start", {
              scenario_id: selected.id,
              link_url: event.currentTarget.href,
            })
          }
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-oh-solid px-6 py-3 text-center font-montserrat text-sm font-semibold text-black shadow-lg transition-colors hover:bg-green-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {consoleStartLink().label}
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </ConsoleLink>
        <ConsoleStartButton link={buyCreditLink()} variant="secondary" />
      </div>
      <p className="mt-3 max-w-2xl font-montserrat text-sm leading-relaxed text-muted-foreground">
        {START_PATH_NOTE}{" "}
        <Link
          href="/pricing"
          className={`decoration-oh-accent/40 inline-flex min-h-11 items-center gap-1 rounded-md font-semibold text-oh-accent underline underline-offset-4 transition-colors hover:text-foreground ${focusRing}`}
        >
          See Console pricing <span aria-hidden="true">→</span>
        </Link>
      </p>

      <p className="mt-4 max-w-4xl font-montserrat text-xs leading-relaxed text-muted-foreground">
        New cash: what you pay this month, with any minimum pack, seat or plan
        fee, and no one-time credits. Fixed monthly fee: what you pay at zero
        use. Metered: the usage value. “est.” marks an estimate.
      </p>
      <p className="mt-2 max-w-4xl font-mono text-xs leading-relaxed text-muted-foreground">
        {scope} Sources verified {reviewedOn}.
      </p>

      {estimates.length > 0 ? (
        <details className="mt-2 max-w-4xl">
          <summary
            className={`min-h-11 cursor-pointer rounded-md py-2.5 font-montserrat text-sm font-semibold text-foreground ${focusRing}`}
          >
            How we estimate
          </summary>
          <ul className="mt-1 space-y-2">
            {estimates.map((row) => (
              <li
                key={row.provider.id}
                className="font-mono text-xs leading-relaxed text-muted-foreground"
              >
                {row.provider.name}: {row.cost.estimate}
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  );
}
