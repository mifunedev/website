import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ConsoleStartButton from "@/components/ConsoleStartButton";
import TopNavBar from "@/components/nav/TopNavBar";
import CompareTable, {
  PublishedTerms,
} from "@/components/pricing/CompareTable";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/config/app";
import { billingExamples } from "@/config/billing-scenarios";
import {
  countWord,
  planBySpec,
  REVIEW_BYPASS_MIN_USD,
  TOP_UP_AMOUNTS_USD,
} from "@/config/cloud-pricing";
import { consoleStartLink } from "@/config/pricing-copy";
import competitorData from "@/data/competitors.v1.json";
import {
  buildComparison,
  cheaperInEveryWorkload,
  joinNames,
  largerDiskAt4Gb,
  MIFUNE_PROVIDER_ID,
  mifuneWins as buildMifuneWins,
  type CompetitorData,
  type FitLine,
} from "@/data/competitors";
import { breadcrumbSchema, cloudServiceSchema } from "@/lib/schema";
import FooterSection from "@/sections/FooterSection";

const title = "Compare Mifune Console by workload";

const description =
  "Monthly cost of one coding-agent workload on Mifune Console, Agent 37, exe.dev, boat, DigitalOcean, and Daytona, with new cash, fixed fees, sources, and dates. No per-seat fee.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/pricing/compare",
  },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/pricing/compare`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const data = competitorData as unknown as CompetitorData;
const scenarios = buildComparison(data, billingExamples);
const alternatives = data.providers.filter(
  (provider) => provider.id !== MIFUNE_PROVIDER_ID,
);
const providerNames = (providers: { name: string }[]) =>
  joinNames(providers.map((provider) => provider.name));
const cheaperEverywhere = cheaperInEveryWorkload(scenarios);
const largerDisk = largerDiskAt4Gb(data);
const smallestPackUsd = TOP_UP_AMOUNTS_USD[0];

const docsLinkClassName =
  "decoration-oh-accent/40 inline-flex min-h-11 items-center gap-1 rounded-md font-montserrat text-sm font-semibold text-oh-accent underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus";

const mifuneWins = buildMifuneWins(scenarios);

const lookElsewhere: FitLine[] = [
  ...(cheaperEverywhere.length > 0
    ? [
        {
          lead: "The lowest cash cost",
          detail: `${providerNames(cheaperEverywhere)} cost less for every workload above.`,
        },
      ]
    : []),
  {
    lead: `A short job under $${smallestPackUsd}`,
    detail: `the smallest prepaid pack is $${smallestPackUsd}, or $${REVIEW_BYPASS_MIN_USD} to skip the access review; unused credit stays in your wallet.`,
  },
  ...(largerDisk.length > 0
    ? [
        {
          lead: "More disk",
          detail: `${providerNames(largerDisk)} include more than ${planBySpec("n4").diskGb} GB.`,
        },
      ]
    : []),
  {
    lead: "A published CPU class",
    detail: "Mifune does not publish one.",
  },
];

export default function ComparePage() {
  return (
    <>
      <JsonLd data={cloudServiceSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Mifune", url: SITE_URL },
          { name: "Pricing", url: `${SITE_URL}/pricing` },
          { name: "Compare", url: `${SITE_URL}/pricing/compare` },
        ])}
      />
      <header>
        <TopNavBar />
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="scroll-mt-20 bg-background"
      >
        <section className="px-4 pb-6 pt-28">
          <div className="mx-auto max-w-6xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
              Workload cost comparison
            </p>
            <h1 className="mt-3 text-balance font-montserrat text-4xl font-bold leading-[1.08] tracking-tight text-foreground md:text-5xl md:leading-none">
              Compare Mifune Console by workload.
            </h1>
            <p className="mt-4 max-w-3xl font-montserrat text-base font-semibold leading-relaxed text-foreground md:text-lg">
              Idle nodes pause and compute stops, there is no per-seat fee,
              and your agents run on your own subscription or API key.
            </p>
            <p className="mt-3 max-w-3xl font-montserrat text-base leading-relaxed text-muted-foreground md:text-lg">
              Pick a workload to see this month&apos;s cost on Mifune Console
              and {countWord(alternatives.length)} alternatives.
            </p>
            <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
              <ConsoleStartButton link={consoleStartLink()} />
              <Link
                href="/pricing#node-pricing-heading"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-center font-montserrat text-base font-semibold text-foreground transition-colors hover:border-green-500/50 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Estimate your month
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="px-4 pb-16" aria-labelledby="compare-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="compare-heading" className="sr-only">
              Cost by workload
            </h2>
            <CompareTable
              scenarios={scenarios}
              scope={data.scope}
              reviewedOn={data.reviewedOn}
            />
          </div>
        </section>

        <section className="px-4 pb-16" aria-labelledby="fit-heading">
          <div className="mx-auto max-w-6xl">
            <h2
              id="fit-heading"
              className="max-w-3xl text-balance font-montserrat text-3xl font-semibold text-foreground sm:text-4xl"
            >
              Where Mifune Console wins, and where it costs more
            </h2>
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              {(
                [
                  ["Choose Mifune Console for", mifuneWins],
                  ["Look elsewhere for", lookElsewhere],
                ] as const
              ).map(([heading, lines]) => (
                <div key={heading}>
                  <h3 className="font-montserrat text-xl font-semibold text-foreground">
                    {heading}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {lines.map((line) => (
                      <li
                        key={line.lead}
                        className="font-montserrat text-base leading-relaxed text-muted-foreground"
                      >
                        <span className="font-semibold text-foreground">
                          {line.lead}
                          {line.detail ? ":" : "."}
                        </span>
                        {line.detail ? ` ${line.detail}` : null}
                        {line.note ? (
                          <span className="mt-1 block font-mono text-xs leading-relaxed">
                            {line.note}
                          </span>
                        ) : null}
                        {line.links ? (
                          <span className="flex flex-wrap gap-x-6">
                            {line.links.map((link) => (
                              <Link
                                key={link.href}
                                href={link.href}
                                className={docsLinkClassName}
                              >
                                {link.label} <span aria-hidden="true">→</span>
                              </Link>
                            ))}
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-16 sm:pb-20" aria-labelledby="other-fits-heading">
          <div className="mx-auto max-w-6xl">
            <h2
              id="other-fits-heading"
              className="text-balance font-montserrat text-3xl font-semibold text-foreground sm:text-4xl"
            >
              When another provider fits better
            </h2>
            <ul className="mt-6 max-w-4xl space-y-3">
              {alternatives.map((provider) => (
                <li
                  key={provider.id}
                  className="font-montserrat text-base leading-relaxed text-muted-foreground"
                >
                  <span className="font-semibold text-foreground">
                    {provider.name}:
                  </span>{" "}
                  {provider.betterFit}
                </li>
              ))}
            </ul>
            <PublishedTerms rows={scenarios[0].rows} />
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/pricing#node-pricing-heading"
                className={docsLinkClassName}
              >
                Estimate a custom fleet on /pricing{" "}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
}
