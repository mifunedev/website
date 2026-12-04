"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import { OFFERING_URLS } from "@/config/offerings";
import {
  formatCents,
  type ComparisonRow,
  type ComparisonScenario,
} from "@/data/competitors";
import { checkoutUrl, trackEvent } from "@/lib/analytics-events";

const DEFAULT_SCENARIO_ID = "brain-4gb-730h";

const termColumns = [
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
  "px-4 py-3 text-left font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent";
const bodyCell =
  "px-4 py-3 align-top font-montserrat text-sm text-muted-foreground";

function EstimateMark({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <span className="ml-1 font-mono text-[11px] font-semibold text-oh-accent">
      est.
    </span>
  );
}

function CostCell({ cents, estimate }: { cents: number | null; estimate: boolean }) {
  if (cents === null) {
    return <span className="font-mono text-xs">Not metered</span>;
  }
  return (
    <span className="tabular-nums text-foreground">
      {formatCents(cents)}
      <EstimateMark show={estimate} />
    </span>
  );
}

function SourceLink({ row }: { row: ComparisonRow }) {
  return (
    <a
      href={row.provider.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="decoration-oh-accent/40 inline-flex min-h-11 items-center gap-1 rounded-md font-semibold text-foreground underline underline-offset-4 transition-colors hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
    >
      {row.provider.name}
      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="sr-only">(source, opens in a new tab)</span>
    </a>
  );
}

export default function CompareTable({
  scenarios,
}: {
  scenarios: ComparisonScenario[];
}) {
  const [scenarioId, setScenarioId] = useState(
    scenarios.some((scenario) => scenario.id === DEFAULT_SCENARIO_ID)
      ? DEFAULT_SCENARIO_ID
      : scenarios[0].id,
  );
  const selected =
    scenarios.find((scenario) => scenario.id === scenarioId) ?? scenarios[0];
  const estimates = selected.rows.filter((row) => row.cost.estimate !== null);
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
    <div className="mt-10 space-y-12">
      <div className="border-oh-accent/40 rounded-2xl border bg-card p-6 sm:p-8">
        <fieldset>
          <legend className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
            Workload scenario
          </legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {scenarios.map((scenario) => {
              const active = scenario.id === selected.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectScenario(scenario.id)}
                  className={`flex min-h-11 items-start rounded-xl border p-4 text-left font-montserrat text-sm font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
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
        <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
          {selected.workload.assumption}
        </p>

        <div className="mt-6 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[40rem] border-collapse">
            <caption className="sr-only">
              Monthly cost by provider for: {selected.label}
            </caption>
            <thead className="border-b border-border bg-background/60">
              <tr>
                <th scope="col" className={headerCell}>Provider</th>
                <th scope="col" className={headerCell}>Credit consumed</th>
                <th scope="col" className={headerCell}>New cash required</th>
                <th scope="col" className={headerCell}>Recurring commitment</th>
              </tr>
            </thead>
            <tbody>
              {selected.rows.map((row) => (
                <tr
                  key={row.provider.id}
                  className="border-b border-border last:border-b-0"
                >
                  <th scope="row" className={`${bodyCell} text-left`}>
                    <SourceLink row={row} />
                  </th>
                  <td className={bodyCell}>
                    <CostCell
                      cents={row.cost.creditCents}
                      estimate={row.cost.estimate !== null}
                    />
                  </td>
                  <td className={bodyCell}>
                    <CostCell
                      cents={row.cost.newCashCents}
                      estimate={row.cost.estimate !== null}
                    />
                  </td>
                  <td className={bodyCell}>
                    <CostCell cents={row.cost.commitmentCents} estimate={false} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={startUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("checkout_start", {
                scenario_id: selected.id,
                link_url: startUrl,
              })
            }
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-oh-solid px-6 py-3 text-center font-montserrat text-sm font-semibold text-black shadow-lg transition-colors hover:bg-green-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Start on Mifune
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        {estimates.length > 0 ? (
          <ul className="mt-4 space-y-2">
            {estimates.map((row) => (
              <li
                key={row.provider.id}
                className="font-mono text-xs leading-relaxed text-muted-foreground"
              >
                <span className="font-semibold text-oh-accent">est.</span>{" "}
                {row.provider.name}: {row.cost.estimate}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div>
        <h3 className="font-montserrat text-2xl font-semibold text-foreground">
          Published terms
        </h3>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full min-w-[72rem] border-collapse">
            <caption className="sr-only">
              Published terms, source, and verification date by provider
            </caption>
            <thead className="border-b border-border bg-background/60">
              <tr>
                <th scope="col" className={headerCell}>Provider</th>
                <th scope="col" className={headerCell}>Verified</th>
                {termColumns.map(([key, label]) => (
                  <th key={key} scope="col" className={headerCell}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {selected.rows.map((row) => (
                <tr
                  key={row.provider.id}
                  className="border-b border-border last:border-b-0"
                >
                  <th scope="row" className={`${bodyCell} text-left`}>
                    <SourceLink row={row} />
                  </th>
                  <td className={`${bodyCell} whitespace-nowrap font-mono text-xs`}>
                    {row.provider.verifiedOn}
                  </td>
                  {termColumns.map(([key]) => (
                    <td key={key} className={bodyCell}>
                      {row.terms[key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h3 className="font-montserrat text-2xl font-semibold text-foreground">
          When each is a better fit
        </h3>
        <ul className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {selected.rows.map((row) => (
            <li
              key={row.provider.id}
              className="min-w-0 rounded-2xl border border-border bg-card p-6"
            >
              <p className="font-montserrat text-lg font-semibold text-foreground">
                {row.provider.name}
              </p>
              <p className="mt-3 font-montserrat text-sm leading-relaxed text-muted-foreground">
                {row.provider.betterFit}
              </p>
              <dl className="mt-5 space-y-4 border-t border-border pt-5">
                {(
                  [
                    ["Who operates the workspace", row.provider.operator],
                    ["Capacity sharing", row.provider.capacity],
                    ["What survives a pause", row.provider.pause],
                  ] as const
                ).map(([term, detail]) => (
                  <div key={term}>
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
                      {term}
                    </dt>
                    <dd className="mt-1 font-montserrat text-sm leading-relaxed text-muted-foreground">
                      {detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
