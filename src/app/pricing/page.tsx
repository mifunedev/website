import type { Metadata } from "next";
import Link from "next/link";
import { Check, ExternalLink } from "lucide-react";
import AgroBrandBar from "@/components/brand/AgroBrandBar";
import TopNavBar from "@/components/nav/TopNavBar";
import FleetCalculator from "@/components/pricing/FleetCalculator";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/config/app";
import {
  COLD_PAUSED_DISK_USD_PER_GB_MONTH,
  countWord,
  DISK_SIZE_STEP_GB,
  entryPlan,
  EXTRA_DISK_USD_PER_GB_MONTH,
  formatHourlyUsd,
  formatPausedMonthlyList,
  formatSpecList,
  FREE_PAUSED_DAYS,
  FREE_TIER_ENROLLMENT_CAP,
  FREE_TIER_NODE_COUNT,
  FREE_TIER_NODE_SPECS,
  FREE_TIER_PAUSED_RETENTION_DAYS,
  FREE_TIER_STARTER_HOURS,
  fullHourUsd,
  GRACE_WINDOW_HOURS,
  LOW_BALANCE_WARNING_HOURS,
  MAX_DISK_GB,
  MAX_PLAN_MONTHLY_USD,
  MINIMUM_BILLED_SECONDS,
  NODE_LIMIT_SUPPORT_EMAIL,
  PAID_NODE_LIMIT_PER_ORG,
  PAUSED_DISK_USD_PER_GB_MONTH,
  PLAN_FREE_PAUSED_DAYS,
  PLUS_PLAN_MONTHLY_USD,
  PRO_PLAN_MONTHLY_USD,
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

const minTopUpUsd = TOP_UP_AMOUNTS_USD[0];
const maxTopUpUsd = TOP_UP_AMOUNTS_USD[TOP_UP_AMOUNTS_USD.length - 1];
const entryHourlyLabel = `${formatHourlyUsd(fullHourUsd(entryPlan))}/hr`;

const title = "Mifune Console pricing";

const description = `Mifune Console nodes bill per second they run on a dedicated VM, starting at ${entryHourlyLabel} with included disk. Start on Free Beta (${FREE_TIER_ENROLLMENT_CAP} reviewed seats, ${FREE_TIER_STARTER_HOURS} one-time starter hours), pick a solo-developer monthly plan (Plus $${PLUS_PLAN_MONTHLY_USD}/mo, Pro $${PRO_PLAN_MONTHLY_USD}/mo, Max $${MAX_PLAN_MONTHLY_USD}/mo), or scale small teams, agencies, and orgs with Pay-As-You-Go packs from $${minTopUpUsd}. AI usage is not included — sign in to each agent CLI with your own account. Or self-host the Apache-2.0 licensed project yourself.`;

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

type PlanCard = {
  id: "free-beta" | "plus" | "pro" | "max";
  eyebrow: string;
  name: string;
  price: string;
  cadence: string;
  summary: string;
  bullets: string[];
  cta: string;
  primary: boolean;
};

const planCards: PlanCard[] = [
  {
    id: "free-beta",
    eyebrow: `Closed beta · ${FREE_TIER_ENROLLMENT_CAP} seats`,
    name: "Free Beta",
    price: "$0",
    cadence: "reviewed access",
    summary: "Try the Console free. No card needed.",
    bullets: [
      `${FREE_TIER_STARTER_HOURS} one-time starter hours`,
      `Up to ${freeNodeWord} ${formatSpecList(FREE_TIER_NODE_SPECS)} nodes`,
      `$0 paused for up to ${FREE_TIER_PAUSED_RETENTION_DAYS} days`,
      "Idle auto-pause (2–60 min)",
      "No manual snapshots",
    ],
    cta: "Request Free Beta",
    primary: false,
  },
  {
    id: "plus",
    eyebrow: "Solo · Predictable part-time",
    name: "Plus",
    price: `$${PLUS_PLAN_MONTHLY_USD}`,
    cadence: "/mo",
    summary: "A part-time brain with on-demand hands.",
    bullets: [
      `$${PLUS_PLAN_MONTHLY_USD} credit each month (~415 h on n4)`,
      `${PLAN_FREE_PAUSED_DAYS} free paused days per node`,
      "Manual snapshots",
      "Priority bare metal & direct SSH",
      `All sizes from ${entryHourlyLabel}`,
    ],
    cta: "Start Plus",
    primary: false,
  },
  {
    id: "pro",
    eyebrow: "Recommended · Solo always-on",
    name: "Pro",
    price: `$${PRO_PLAN_MONTHLY_USD}`,
    cadence: "/mo",
    summary: "An always-on brain plus hands for daily work.",
    bullets: [
      `$${PRO_PLAN_MONTHLY_USD} credit each month`,
      "Covers a 4 GB always-on brain + ~307 h of hands",
      `${PLAN_FREE_PAUSED_DAYS} free paused days per node`,
      "Manual snapshots & priority bare metal",
      "Overage draws from PAYG credit",
    ],
    cta: "Start Pro",
    primary: true,
  },
  {
    id: "max",
    eyebrow: "Solo · Heavy parallel hands",
    name: "Max",
    price: `$${MAX_PLAN_MONTHLY_USD}`,
    cadence: "/mo",
    summary: "An always-on brain with heavy parallel hands.",
    bullets: [
      `$${MAX_PLAN_MONTHLY_USD} credit each month`,
      "Brain + ~1,344 h of hands, or 2 brains + ~614 h",
      `${PLAN_FREE_PAUSED_DAYS} free paused days per node`,
      "Manual snapshots & priority bare metal",
      "Higher paid node cap",
      "Overage draws from PAYG credit",
    ],
    cta: "Start Max",
    primary: false,
  },
];

const paygBullets = [
  `Packs from $${minTopUpUsd} to $${maxTopUpUsd}`,
  "Share across members and multiple brains",
  `${FREE_PAUSED_DAYS} free paused days per node`,
  "Manual snapshots",
  "Also covers overage on any monthly plan",
];

const billingFacts = [
  {
    title: "A dedicated VM",
    detail:
      "Each node is its own virtual machine, not shared infrastructure. Its vCPU, memory, and disk are yours while the node exists.",
  },
  {
    title: "Per-second running meter",
    detail: `Nodes bill per second while they run, from ${entryHourlyLabel} with disk included. Each run bills at least ${MINIMUM_BILLED_SECONDS} seconds.`,
  },
  {
    title: "Included disk, no separate storage line",
    detail: `The rate includes 20 GB of disk on 2 GB nodes and 25 GB on 4 GB and larger. Extra disk costs $${EXTRA_DISK_USD_PER_GB_MONTH.toFixed(2)} per GB-month, in ${DISK_SIZE_STEP_GB} GB steps up to ${MAX_DISK_GB} GB.`,
  },
  {
    title: "Monthly plans & PAYG wallet",
    detail: `Usage spends plan credit first, then PAYG credit. Below ${LOW_BALANCE_WARNING_HOURS} hours of balance, admins get an email; a negative balance starts a ${GRACE_WINDOW_HOURS}-hour grace window before paid nodes pause.`,
  },
  {
    title: "Queued and failed time is free",
    detail:
      "Queued, building, and failed-build time is not billed. The meter starts when the node runs.",
  },
  {
    title: "Pause, snapshots, or destroy",
    detail: `Pausing stops the running charge and keeps /home/sandbox. After free paused days (${PLAN_FREE_PAUSED_DAYS} per node each UTC month on plans, ${FREE_PAUSED_DAYS} on PAYG), paused paid nodes cost $${PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)}/GB-month hot (${formatPausedMonthlyList()} at included disk) or $${COLD_PAUSED_DISK_USD_PER_GB_MONTH.toFixed(2)}/GB-month cold.`,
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
              A node is a dedicated cloud VM running your AGRO workspace,
              billed per second with disk included. AI usage is separate: sign
              in to Claude Code, Codex, or Hermes with your own account and pay
              that provider directly. Mifune holds no model credential.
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

            <p className="mx-auto mt-7 max-w-3xl font-mono text-xs leading-relaxed text-muted-foreground sm:text-sm sm:leading-5">
              {`Free Beta (${FREE_TIER_ENROLLMENT_CAP} seats · ${FREE_TIER_STARTER_HOURS} one-time hrs) · Solo plans: Plus $${PLUS_PLAN_MONTHLY_USD}/mo · Pro $${PRO_PLAN_MONTHLY_USD}/mo · Max $${MAX_PLAN_MONTHLY_USD}/mo · Teams & orgs: Pay-As-You-Go from $${minTopUpUsd} · Paid nodes from ${entryHourlyLabel}`}
            </p>
          </div>
        </section>

        <section className="px-4 pb-16" aria-labelledby="plans-heading">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
                Monthly predictability · Solo developers
              </p>
              <h2
                id="plans-heading"
                className="mt-3 text-balance font-montserrat text-3xl font-semibold text-foreground sm:text-4xl"
              >
                Predictable monthly plans for solo developers. Pay-As-You-Go for teams and orgs.
              </h2>
              <p className="mt-4 font-montserrat text-base leading-relaxed text-muted-foreground">
                Pick a monthly plan for a predictable bill, or prepay credit
                that scales with your team.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {planCards.map((plan) => (
                <article
                  key={plan.id}
                  className={`flex min-w-0 flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                    plan.primary
                      ? "border-green-500/50 bg-green-500/10 shadow-xl"
                      : "border-border bg-card"
                  }`}
                >
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
                      {plan.eyebrow}
                    </p>
                    <h3 className="mt-2 font-montserrat text-2xl font-semibold text-foreground">
                      {plan.name}
                    </h3>
                    <p className="mt-4 flex items-baseline gap-1.5 font-montserrat text-foreground">
                      <span className="text-4xl font-bold tabular-nums">
                        {plan.price}
                      </span>
                      <span className="font-mono text-sm text-muted-foreground">
                        {plan.cadence}
                      </span>
                    </p>
                    <p className="mt-4 font-montserrat text-sm leading-relaxed text-muted-foreground">
                      {plan.summary}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-border pt-6">
                      {plan.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 font-montserrat text-sm text-muted-foreground"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-oh-accent"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={OFFERING_URLS.cloud}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-8 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-center font-montserrat text-sm font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      plan.primary
                        ? "bg-oh-solid text-black shadow-lg hover:bg-green-400"
                        : "border border-border bg-background text-foreground hover:border-green-500/50 hover:text-oh-accent"
                    }`}
                  >
                    {plan.cta}
                    <ExternalLink
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </article>
              ))}
            </div>

            <article
              aria-labelledby="payg-heading"
              className="border-oh-accent/40 mt-8 rounded-2xl border bg-card p-6 shadow-lg sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center">
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-oh-accent">
                    Flexible scaling · Small teams, agencies &amp; orgs
                  </p>
                  <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3
                      id="payg-heading"
                      className="font-montserrat text-2xl font-semibold text-foreground sm:text-3xl"
                    >
                      Pay-As-You-Go
                    </h3>
                    <p className="flex items-baseline gap-1.5 font-montserrat text-foreground">
                      <span className="text-3xl font-bold tabular-nums text-oh-accent">
                        From ${minTopUpUsd}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        ${minTopUpUsd}–${maxTopUpUsd} packs
                      </span>
                    </p>
                  </div>
                  <p className="mt-4 font-montserrat text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Prepay shared credit for your org. No monthly commitment,
                    and credit never expires.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <a
                      href={OFFERING_URLS.cloud}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-oh-solid px-6 py-3 text-center font-montserrat text-sm font-semibold text-black shadow-lg transition-colors hover:bg-green-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      Buy Pay-As-You-Go credit
                      <ExternalLink
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                    <span className="font-mono text-xs text-muted-foreground">
                      Up to {PAID_NODE_LIMIT_PER_ORG} paid nodes by default (more on request)
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  {paygBullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 font-montserrat text-sm text-muted-foreground"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-oh-accent"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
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
                Hourly rates &amp; estimator
              </p>
              <h2
                id="node-pricing-heading"
                className="text-balance font-montserrat text-3xl font-semibold text-foreground sm:text-4xl"
              >
                What a node costs
              </h2>
              <p className="mt-5 font-montserrat text-lg leading-relaxed text-muted-foreground">
                Estimate a Brain + Hands workflow or price a custom fleet.
              </p>
            </div>

            <FleetCalculator />

            <p className="mt-8 max-w-3xl font-montserrat text-sm leading-relaxed text-muted-foreground">
              Console customers can add hands-on help with adoption from our
              team:{" "}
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
                  AGRO is Apache-2.0 licensed and genuinely free. Clone it, run
                  the workspace on your own laptop or VM, and pay Mifune
                  nothing. The Console is for teams that would rather not
                  operate the machine.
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
