import type { Metadata } from "next";
import Link from "next/link";
import TopNavBar from "@/components/nav/TopNavBar";
import CompareTable, {
  PublishedTerms,
} from "@/components/pricing/CompareTable";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/config/app";
import { billingExamples } from "@/config/billing-scenarios";
import {
  cloudNodePlans,
  countWord,
  planBySpec,
  TOP_UP_AMOUNTS_USD,
} from "@/config/cloud-pricing";
import competitorData from "@/data/competitors.v1.json";
import {
  buildComparison,
  cheaperInEveryWorkload,
  formatCents,
  joinNames,
  largerDiskAt4Gb,
  MIFUNE_PROVIDER_ID,
  type CompetitorData,
} from "@/data/competitors";
import { MEMBER_REVIEW_FOOTNOTE } from "@/config/pricing-copy";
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
const includedDiskSizes = cloudNodePlans.map((plan) => plan.diskGb);
const smallestPackUsd = TOP_UP_AMOUNTS_USD[0];

type DocsLink = { href: string; label: string };

type FitLine = {
  lead: string;
  detail: string;
  note?: string;
  links?: DocsLink[];
};

const docsLinkClassName =
  "decoration-oh-accent/40 inline-flex min-h-11 items-center gap-1 rounded-md font-montserrat text-sm font-semibold text-oh-accent underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus";

const TEAM_SIZE = 3;
const TEAM_SCENARIO_ID = "brain-4gb-730h-plus-hands-150h";
const SEAT_PROVIDER_ID = "boat";

function teamExample(): string {
  const scenario = scenarios.find(({ id }) => id === TEAM_SCENARIO_ID);
  const mifune = scenario?.rows.find(
    ({ provider }) => provider.id === MIFUNE_PROVIDER_ID,
  );
  const seatProvider = alternatives.find(({ id }) => id === SEAT_PROVIDER_ID);
  if (!scenario || !mifune || seatProvider?.pricing.model !== "seat-allowance") {
    throw new Error(`No team example for ${TEAM_SCENARIO_ID}`);
  }
  const [brain, ...hands] = scenario.workload.nodes;
  const handHours = hands.reduce((total, node) => total + node.hours, 0);
  const teamWord = countWord(TEAM_SIZE);
  const seatUsd = TEAM_SIZE * seatProvider.pricing.seatMonthlyUsd;
  const seatHours = TEAM_SIZE * seatProvider.pricing.includedDefaultHours;
  return `${teamWord} teammates on one ${brain.memoryGb} GB brain and ${handHours} h of hands pay ${formatCents(mifune.cost.newCashCents)} for ${brain.hours + handHours} h on Mifune Console, no per-seat fee. ${teamWord.charAt(0).toUpperCase()}${teamWord.slice(1)} ${seatProvider.name} seats cost at least $${seatUsd} and include ${seatHours.toLocaleString("en-US")} h.`;
}

const mifuneWins: FitLine[] = [
  {
    lead: "A managed AGRO workspace",
    detail: "Mifune operates it, and you operate your agents and repositories.",
  },
  { lead: "No fixed monthly fee", detail: "" },
  {
    lead: "No per-seat fee",
    detail: "invite your whole team free, one shared wallet.",
  },
  {
    lead: "Team example",
    detail: teamExample(),
    note: MEMBER_REVIEW_FOOTNOTE,
    links: [
      { href: "#compare-heading", label: "See the compare table" },
      {
        href: "/docs/console/organizations#invite-a-member-by-email",
        label: "Member invite docs",
      },
    ],
  },
  { lead: "Prepaid credit that never expires", detail: "" },
  {
    lead: "A dedicated VM for each node",
    detail: `with ${Math.min(...includedDiskSizes)} to ${Math.max(...includedDiskSizes)} GB of disk.`,
  },
  {
    lead: "Idle auto-pause",
    detail: "a paused node stops compute and keeps its disk.",
    links: [
      { href: "/docs/console/nodes#lifecycle", label: "Node lifecycle docs" },
    ],
  },
  {
    lead: "A way out",
    detail: "move the workspace to self-hosted AGRO.",
  },
];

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
    detail: `the smallest prepaid pack is $${smallestPackUsd}; unused credit stays in your wallet.`,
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
            <p className="mt-4 max-w-3xl font-montserrat text-base leading-relaxed text-muted-foreground md:text-lg">
              Pick a workload to see this month&apos;s cost on Mifune Console
              and {countWord(alternatives.length)} alternatives.
            </p>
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
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
}
