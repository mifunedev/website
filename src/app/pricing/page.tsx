import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import AgroBrandBar from "@/components/brand/AgroBrandBar";
import TopNavBar from "@/components/nav/TopNavBar";
import FleetCalculator from "@/components/pricing/FleetCalculator";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/config/app";
import {
  countWord,
  DISK_SIZE_STEP_GB,
  EXTRA_DISK_USD_PER_GB_MONTH,
  formatPausedMonthlyList,
  formatSpecList,
  formatTopUpAmounts,
  FREE_PAUSED_DAYS,
  FREE_TIER_ENROLLMENT_CAP,
  FREE_TIER_NODE_COUNT,
  FREE_TIER_NODE_SPECS,
  FREE_TIER_PAUSED_NODE_CAP,
  FREE_TIER_PAUSED_RETENTION_DAYS,
  FREE_TIER_RUNNING_HOURS_PER_MONTH,
  GRACE_WINDOW_HOURS,
  LOW_BALANCE_WARNING_HOURS,
  MAX_DISK_GB,
  MINIMUM_BILLED_SECONDS,
  NODE_LIMIT_SUPPORT_EMAIL,
  PAID_NODE_LIMIT_PER_ORG,
  PAUSED_DISK_USD_PER_GB_MONTH,
  TOP_UP_AMOUNTS_USD,
} from "@/config/cloud-pricing";
import { OFFERING_URLS } from "@/config/offerings";
import { pricingFaqs } from "@/data/faqs";
import {
  breadcrumbSchema,
  cloudServiceSchema,
  faqPageSchema,
  agroSoftwareSchema,
} from "@/lib/schema";
import CTASection from "@/sections/CTASection";
import FAQSection from "@/sections/FAQSection";
import FooterSection from "@/sections/FooterSection";

const title = "Mifune Console pricing";

const description =
  "Mifune Console nodes bill compute per second they run and storage for each started hour, from prepaid credit, on a dedicated VM. AI usage is not included — you sign in to each agent CLI you use, such as Claude Code, Codex, or Hermes, with your own account. Or self-host the Apache-2.0 licensed project yourself.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/pricing`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const freeNodeWord = countWord(FREE_TIER_NODE_COUNT);
const freePausedNodeWord = countWord(FREE_TIER_PAUSED_NODE_CAP);
const freePausedNodeLabel =
  FREE_TIER_PAUSED_NODE_CAP === 1 ? "paused free node" : "paused free nodes";

const billingFacts = [
  {
    title: "A dedicated VM",
    detail:
      "One node is a dedicated virtual machine, not shared infrastructure. Its vCPU, memory, and disk are yours for as long as the node exists.",
  },
  {
    title: "Per-second compute",
    detail: `Compute meters for each second your node runs, at the compute price for its size. Each run pays for at least ${MINIMUM_BILLED_SECONDS} seconds of compute.`,
  },
  {
    title: "Storage by the started hour",
    detail: `Storage for the node volumes meters for each started clock hour while your node runs, at the storage price for its size. A full running hour costs the compute price plus the storage price. Extra disk, in steps of ${DISK_SIZE_STEP_GB} GB up to ${MAX_DISK_GB} GB, costs $${EXTRA_DISK_USD_PER_GB_MONTH.toFixed(2)} per GB-month on every node with a data volume, free nodes included.`,
  },
  {
    title: "Prepaid credit",
    detail: `Paid nodes run from prepaid credit. Add ${formatTopUpAmounts(TOP_UP_AMOUNTS_USD)} at a time, or turn on automatic top-up in the same amounts. When your balance covers less than ${LOW_BALANCE_WARNING_HOURS} hours of spend, your org admins get an email. A negative balance starts a ${GRACE_WINDOW_HOURS}-hour grace window. If no top-up arrives in that window, the Console pauses your running paid nodes.`,
  },
  {
    title: "Queued and failed time is free",
    detail:
      "Time spent queued, building, or on a build that failed is not billed. The meter starts when the node is running.",
  },
  {
    title: "Pause or destroy to stop the running charge",
    detail: `Pause a node to stop the running charge and keep /home/sandbox, where your repositories live. Pause does not keep running processes, memory, or Docker volume data. Each paid node gets ${FREE_PAUSED_DAYS} free paused days per UTC calendar month, summed across all its pauses that month. A new pause does not restart the free days. After the free days, a paused paid node pays $${PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)} per GB-month for its whole disk, billed per second, and each billable paused second bills once. With the included disk, the paused price is ${formatPausedMonthlyList()}. Destroy a node to delete it for good.`,
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={cloudServiceSchema()} />
      <JsonLd data={agroSoftwareSchema()} />
      <JsonLd data={faqPageSchema(pricingFaqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Mifune", url: SITE_URL },
          { name: "Pricing", url: `${SITE_URL}/pricing` },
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
        <section className="relative overflow-hidden px-4 pb-16 pt-32">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808024_1px,transparent_1px),linear-gradient(to_bottom,#80808024_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_85%_60%_at_50%_0%,#000_65%,transparent_100%)]" />
          <div className="absolute left-1/2 top-1/4 h-100 w-[min(44rem,100vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/15 blur-[120px]" />

          <div className="relative mx-auto max-w-4xl text-center">
            <AgroBrandBar
              density="hero"
              status="Console pricing by Mifune"
              className="mx-auto mb-7 w-fit justify-center text-foreground"
            />
            <h1 className="text-balance font-montserrat text-4xl font-bold leading-[1.08] tracking-tight text-foreground md:text-5xl md:leading-none lg:text-6xl lg:leading-none">
              Pay by the second your node runs.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl font-montserrat text-lg leading-relaxed text-muted-foreground">
              A node is a dedicated cloud VM running your AGRO
              workspace, and you pay from prepaid credit for each second of
              compute and each started hour of storage while it runs. AI usage is not
              included: you sign in to each agent CLI you use, such as Claude
              Code, Codex, or Hermes, inside the workspace with your own
              account, and pay that provider directly. Mifune holds no model
              credential.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
              <a
                href={OFFERING_URLS.cloud}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-xl bg-oh-solid px-7 py-3 text-center font-montserrat text-base font-semibold text-black shadow-lg transition-colors hover:bg-green-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Open the Console
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a
                href={`mailto:${NODE_LIMIT_SUPPORT_EMAIL}`}
                className="decoration-oh-accent/40 inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-md px-1 font-montserrat text-sm font-semibold text-oh-accent underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
              >
                <span>
                  {`Need more than ${PAID_NODE_LIMIT_PER_ORG} paid nodes? Email ${NODE_LIMIT_SUPPORT_EMAIL}`}{" "}
                  <span aria-hidden="true">→</span>
                </span>
              </a>
            </div>

            <p className="mx-auto mt-7 max-w-2xl font-mono text-xs leading-relaxed text-muted-foreground sm:text-sm sm:leading-5">
              {`Free for personal accounts: ${freeNodeWord} live ${formatSpecList(FREE_TIER_NODE_SPECS)} nodes and ${freePausedNodeWord} ${freePausedNodeLabel} sharing ${FREE_TIER_RUNNING_HOURS_PER_MONTH} running hours each UTC month, no card, ${FREE_TIER_PAUSED_RETENTION_DAYS} days of paused retention · Limited to ${FREE_TIER_ENROLLMENT_CAP} free seats · Paid nodes run from prepaid credit`}
            </p>
          </div>
        </section>

        <section className="px-4 pb-16" aria-labelledby="free-tier-heading">
          <div className="border-oh-accent/40 mx-auto flex max-w-4xl flex-col gap-6 rounded-2xl border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
                Free tier
              </p>
              <h2
                id="free-tier-heading"
                className="mt-2 font-montserrat text-2xl font-semibold text-foreground"
              >
                Start your free workspace
              </h2>
              <p className="mt-3 max-w-xl font-montserrat text-sm leading-relaxed text-muted-foreground">
                {`Personal accounts get ${freeNodeWord} live free ${formatSpecList(FREE_TIER_NODE_SPECS)} nodes and ${freePausedNodeWord} ${freePausedNodeLabel} that share ${FREE_TIER_RUNNING_HOURS_PER_MONTH} running hours each UTC month. No credit card. No SSH key. A paused free node keeps its workspace for ${FREE_TIER_PAUSED_RETENTION_DAYS} days.`}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-2 sm:items-center">
              <a
                href={OFFERING_URLS.cloud}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-xl bg-oh-solid px-6 py-3 text-center font-montserrat text-base font-semibold text-black shadow-lg transition-colors hover:bg-green-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Create free node
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <p className="font-mono text-xs text-muted-foreground">
                {`Limited to ${FREE_TIER_ENROLLMENT_CAP} free seats.`}
              </p>
            </div>
          </div>
        </section>

        <section
          className="border-y border-border bg-card/40 px-4 py-16 sm:py-20"
          aria-labelledby="billing-mechanics-heading"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
                Billing mechanic
              </p>
              <h2
                id="billing-mechanics-heading"
                className="text-balance font-montserrat text-3xl font-semibold text-foreground sm:text-4xl"
              >
                How billing works
              </h2>
            </div>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {billingFacts.map((fact) => (
                <li
                  key={fact.title}
                  className="min-w-0 rounded-2xl border border-border bg-card p-6"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
                    {fact.title}
                  </p>
                  <p className="mt-3 font-montserrat text-sm leading-relaxed text-muted-foreground">
                    {fact.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="px-4 py-16 sm:py-20"
          aria-labelledby="node-pricing-heading"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
                Hourly rates
              </p>
              <h2
                id="node-pricing-heading"
                className="text-balance font-montserrat text-3xl font-semibold text-foreground sm:text-4xl"
              >
                What a node costs
              </h2>
              <p className="mt-5 font-montserrat text-lg leading-relaxed text-muted-foreground">
                Choose a size when you create the node. Run more than one and
                each node meters on its own.
              </p>
            </div>

            <FleetCalculator />

            <p className="mt-8 max-w-3xl font-montserrat text-sm leading-relaxed text-muted-foreground">
              Console customers can add hands-on help with adoption from our team:{" "}
              <Link
                href={OFFERING_URLS.support}
                className="decoration-oh-accent/40 inline-flex min-h-11 items-center gap-1 rounded-md font-semibold text-oh-accent underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
              >
                Mifune engineering support <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </section>

        <section
          className="relative overflow-hidden border-y border-oh-rule bg-oh-paper px-4 py-20 text-oh-ink sm:py-24"
          aria-labelledby="self-host-heading"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--oh-rule)_1px,transparent_1px),linear-gradient(to_bottom,var(--oh-rule)_1px,transparent_1px)] bg-size-[32px_32px] opacity-20"
          />
          <div className="relative mx-auto max-w-6xl">
            <AgroBrandBar
              density="card"
              context="OPEN SOURCE"
              className="mb-10 border-b border-oh-rule pb-5 text-oh-ink"
            />
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)] lg:gap-12">
              <div className="min-w-0">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
                  Self-hosted
                </p>
                <h2
                  id="self-host-heading"
                  className="mt-4 text-balance font-montserrat text-3xl font-semibold text-oh-ink sm:text-4xl"
                >
                  Or run it yourself.
                </h2>
                <p className="mt-5 max-w-2xl font-montserrat text-base leading-relaxed text-oh-muted sm:text-lg sm:leading-7">
                  AGRO is Apache-2.0 licensed and genuinely free. Clone
                  it, run the workspace on your own laptop or VM, and pay Mifune
                  nothing. The Console is for teams that would rather not operate the
                  machine.
                </p>
                <a
                  href={OFFERING_URLS.openSource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:border-oh-accent/50 mt-7 inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-xl border border-oh-rule bg-oh-raised px-5 py-3 text-center font-montserrat text-sm font-semibold text-oh-ink transition-colors hover:text-oh-accent-raised focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-oh-paper"
                >
                  Explore AGRO on GitHub
                  <ExternalLink
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>

              <div className="min-w-0 rounded-2xl border border-oh-rule bg-oh-raised p-6 sm:p-8">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent-raised">
                    Who operates it
                  </p>
                  <p className="mt-2 font-montserrat text-sm leading-relaxed text-oh-muted">
                    Your team operates its local or remote environment.
                  </p>
                </div>
                <div className="mt-6 border-t border-oh-rule pt-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent-raised">
                    Best fit
                  </p>
                  <p className="mt-2 font-montserrat text-sm leading-relaxed text-oh-muted">
                    Teams that want self-host control and are prepared to run
                    the workspace.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FAQSection
          faqs={pricingFaqs}
          eyebrow="Common questions"
          heading="Pricing questions, answered."
          subheading="What you pay for, what you don’t, and what happens before your first node."
          idPrefix="pricing-faq"
        />

        <CTASection referrer="pricing-page-deployment-form" />
      </main>
      <FooterSection />
    </>
  );
}
