import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  Check,
  Clock,
  Cpu,
  ExternalLink,
  HardDrive,
  PauseCircle,
  ShieldCheck,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import AgroBrandBar from "@/components/brand/AgroBrandBar";
import ConsoleStartButton from "@/components/ConsoleStartButton";
import TopNavBar from "@/components/nav/TopNavBar";
import AlwaysOnMathExplainer from "@/components/pricing/AlwaysOnMathExplainer";
import FleetCalculator from "@/components/pricing/FleetCalculator";
import PricingMeterPreview from "@/components/pricing/PricingMeterPreview";
import SelfHostCommand from "@/components/pricing/SelfHostCommand";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/config/app";
import {
  ALWAYS_ON_SWITCH_FEE_USD,
  formatCapUsd,
  formatUsdTotal,
  PAID_NODE_LIMIT_PER_ORG,
  TOP_UP_AMOUNTS_USD,
} from "@/config/cloud-pricing";
import { alwaysOnEnabled, monthlyPlansEnabled } from "@/config/features";
import { OFFERING_URLS } from "@/config/offerings";
import {
  alwaysOnCardCopy,
  autoPausedBrainExample,
  autoPausedBrainExampleSentence,
  billingLimits,
  billingMeter,
  buyCreditLink,
  consoleStartLink,
  MEMBER_REVIEW_FOOTNOTE,
  paygCardCopy,
  planCards,
  plansSectionCopy,
  PRICE_CURRENCY_SENTENCE,
  pricingHeroStats,
  pricingPageDescription,
  type PlanCard,
} from "@/config/pricing-copy";
import { pricingFaqs } from "@/data/faqs";
import {
  breadcrumbSchema,
  cloudServiceSchema,
  faqPageSchema,
  agroSoftwareSchema,
} from "@/lib/schema";
import { cn } from "@/lib/utils";
import CTASection from "@/sections/CTASection";
import FAQSection from "@/sections/FAQSection";
import FooterSection from "@/sections/FooterSection";

const minTopUpUsd = TOP_UP_AMOUNTS_USD[0];
const maxTopUpUsd = TOP_UP_AMOUNTS_USD[TOP_UP_AMOUNTS_USD.length - 1];

const title = "Mifune Console pricing";

const monthlyPlans = monthlyPlansEnabled();
const alwaysOnOffered = alwaysOnEnabled();

const description = pricingPageDescription(monthlyPlans);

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

const plans = planCards(monthlyPlans);
const plansSection = plansSectionCopy(monthlyPlans);
const payg = paygCardCopy(monthlyPlans);
const alwaysOn = alwaysOnCardCopy();
const seatBullet = payg.bullets[1];
const heroStats = pricingHeroStats(monthlyPlans);
const meter = billingMeter(monthlyPlans);
const limits = billingLimits();
const pausedExample = autoPausedBrainExample();
const autoPausedBrainExampleText = autoPausedBrainExampleSentence();

type DocsLink = { href: string; label: string };

const docsLinkClassName =
  "decoration-oh-accent/40 inline-flex min-h-11 items-center gap-1 rounded-md font-montserrat text-sm font-semibold text-oh-accent underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus";

const planDocsLinks: Partial<Record<PlanCard["id"], DocsLink>> = {
  "free-tier": { href: "/docs/console/free-tier", label: "Free tier docs" },
};

const memberInviteDocsLink: DocsLink = {
  href: "/docs/console/organizations#invite-a-member-by-email",
  label: "Member invite docs",
};

const freeTierTermsLink: DocsLink = {
  href: OFFERING_URLS.freeTierTerms,
  label: "Free tier limits in the terms",
};

const refundPolicyLink: DocsLink = {
  href: OFFERING_URLS.refunds,
  label: "Refund policy",
};

const billingDocsLinks: DocsLink[] = [
  { href: "/docs/console/nodes#lifecycle", label: "Node lifecycle docs" },
  { href: "/docs/console/billing#set-auto-top-up", label: "Auto top-up docs" },
];

const meterIcons = [Clock, Cpu, PauseCircle] as const;

const limitIcons: Record<string, typeof ShieldCheck> = {
  Ceiling: ShieldCheck,
  "Auto top-up limit": Wallet,
  "Spend alerts": Bell,
  "Grace window": Clock,
  "Extra disk": HardDrive,
  "Auto-pause": PauseCircle,
  "Wake on request": Zap,
};

function DocsLinkAnchor({
  link,
  className,
}: {
  link: DocsLink;
  className?: string;
}) {
  return (
    <Link href={link.href} className={cn(className, docsLinkClassName)}>
      {link.label} <span aria-hidden="true">→</span>
    </Link>
  );
}

function PolicyLinkAnchor({
  link,
  className,
}: {
  link: DocsLink;
  className?: string;
}) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(className, docsLinkClassName)}
    >
      {link.label}
      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

const paygLayoutClasses = {
  banner: {
    article:
      "border-oh-accent/45 mt-8 rounded-2xl border bg-card p-6 shadow-md shadow-black/5 ring-1 ring-border/70 dark:shadow-black/35 sm:p-8",
    grid: "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center",
    bullets:
      "space-y-3 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0",
  },
  column: {
    article:
      "flex min-w-0 flex-col rounded-2xl border border-green-500/45 bg-green-500/10 p-6 shadow-xl shadow-black/10 ring-1 ring-green-500/20 dark:shadow-black/40 sm:p-8",
    grid: "grid gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] sm:items-start",
    bullets:
      "space-y-3 border-t border-border pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0",
  },
} as const;

function PlanCardArticle({ plan }: { plan: PlanCard }) {
  const docsLink = planDocsLinks[plan.id];
  return (
    <article
      className={`flex min-w-0 flex-col justify-between rounded-2xl border p-6 transition-colors sm:p-7 ${
        plan.primary
          ? "border-green-500/45 bg-green-500/10 shadow-xl shadow-black/10 ring-1 ring-green-500/20 dark:shadow-black/40"
          : "border-border bg-card shadow-md shadow-black/5 ring-1 ring-border/70 hover:border-green-500/40 dark:shadow-black/35"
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
          <span className="text-4xl font-bold tabular-nums">{plan.price}</span>
          <span className="font-mono text-sm text-foreground/70">
            {plan.cadence}
          </span>
        </p>
        <p className="mt-4 font-montserrat text-sm leading-relaxed text-foreground/80">
          {plan.summary}
        </p>
        {docsLink ? (
          <DocsLinkAnchor link={docsLink} className="mt-2" />
        ) : null}
        {plan.id === "free-tier" ? (
          <div>
            <PolicyLinkAnchor link={freeTierTermsLink} />
          </div>
        ) : null}

        <ul className="mt-6 space-y-3 border-t border-border pt-6">
          {plan.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2.5 font-montserrat text-sm text-foreground/80"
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
        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </article>
  );
}

function PaygCard({ layout }: { layout: keyof typeof paygLayoutClasses }) {
  const isPrimaryCard = layout === "column";
  return (
    <article
      aria-labelledby="payg-heading"
      className={paygLayoutClasses[layout].article}
    >
      <div className={paygLayoutClasses[layout].grid}>
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-oh-accent">
            {payg.eyebrow}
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
              <span className="font-mono text-xs text-foreground/70">
                ${minTopUpUsd}–${maxTopUpUsd} packs
              </span>
            </p>
          </div>
          <p className="mt-4 font-montserrat text-sm leading-relaxed text-foreground/80 sm:text-base">
            {payg.summary}
          </p>
          <PolicyLinkAnchor link={refundPolicyLink} className="mt-2" />
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <ConsoleStartButton
              link={buyCreditLink()}
              variant={isPrimaryCard ? "primary" : "secondary"}
            />
            <span className="font-mono text-xs text-foreground/70">
              Up to {PAID_NODE_LIMIT_PER_ORG} paid nodes by default (more on
              request)
            </span>
          </div>
        </div>

        <ul className={paygLayoutClasses[layout].bullets}>
          {payg.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2.5 font-montserrat text-sm text-foreground/85"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-oh-accent"
                aria-hidden="true"
              />
              <span>
                {bullet}
                {bullet === seatBullet ? (
                  <>
                    <span className="mt-1 block font-mono text-xs leading-relaxed text-foreground/70">
                      {MEMBER_REVIEW_FOOTNOTE}
                    </span>
                    <DocsLinkAnchor link={memberInviteDocsLink} />
                  </>
                ) : null}
              </span>
            </li>
          ))}
          {payg.capNote ? (
            <li className="font-mono text-xs leading-relaxed text-foreground/70">
              {payg.capNote}
            </li>
          ) : null}
        </ul>
      </div>
    </article>
  );
}

function AlwaysOnHeroCard() {
  const switchFee = formatCapUsd(ALWAYS_ON_SWITCH_FEE_USD);
  return (
    <article
      aria-labelledby="always-on-hero-heading"
      className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-green-500/45 bg-card p-5 shadow-xl shadow-black/10 ring-1 ring-green-500/20 dark:shadow-black/40 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
          {alwaysOn.eyebrow}
        </p>
      </div>
      <h2
        id="always-on-hero-heading"
        className="mt-2 font-montserrat text-2xl font-bold text-foreground sm:text-[1.65rem]"
      >
        {alwaysOn.heading}
      </h2>
      <p className="mt-1.5 font-montserrat text-sm leading-relaxed text-foreground/80">
        {alwaysOn.summary}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {alwaysOn.tiers.map((tier) => (
          <div
            key={tier.spec}
            className="flex min-w-0 flex-col justify-between rounded-xl border border-green-500/30 bg-background/85 p-3.5 sm:p-4"
          >
            <div>
              <div className="flex items-center justify-between gap-1.5">
                <span className="font-montserrat text-sm font-semibold text-foreground sm:text-base">
                  {tier.label}
                </span>
                <span className="rounded-md border border-green-500/35 bg-green-500/12 px-2 py-0.5 font-mono text-xs font-semibold text-oh-accent">
                  {tier.spec}
                </span>
              </div>
              <p className="mt-2.5 flex items-baseline gap-1 font-montserrat text-foreground">
                <span className="text-3xl font-bold tabular-nums sm:text-4xl">
                  {tier.price}
                </span>
                <span className="font-mono text-xs text-foreground/70">
                  {tier.cadence}
                </span>
              </p>
              <p className="mt-1.5 font-mono text-[11px] leading-snug text-foreground/75">
                {tier.specsSummary}
              </p>
            </div>
            <p className="mt-2.5 border-t border-border pt-2 font-mono text-[11px] leading-snug text-oh-accent">
              {tier.comparison}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <ConsoleStartButton link={alwaysOn.cta} variant="primary" />
        <a href="#always-on-heading" className={docsLinkClassName}>
          Terms &amp; pro-rata math
          <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>

      <p className="mt-3 border-t border-border pt-3 font-mono text-[11px] leading-relaxed text-foreground/75">
        UTC calendar proration on entry · {switchFee} in-place switch fee ·
        Intermittent workloads stay cheaper on Pay-As-You-Go.
      </p>
    </article>
  );
}

function AlwaysOnCard() {
  return (
    <article
      aria-labelledby="always-on-heading"
      className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-md shadow-black/5 ring-1 ring-border/70 dark:shadow-black/35 sm:p-8"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start">
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-oh-accent">
            {alwaysOn.eyebrow}
          </p>
          <h3
            id="always-on-heading"
            className="mt-2 font-montserrat text-2xl font-semibold text-foreground sm:text-3xl"
          >
            {alwaysOn.heading}
          </h3>
          <p className="mt-4 font-montserrat text-sm leading-relaxed text-foreground/80 sm:text-base">
            {alwaysOn.summary}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {alwaysOn.tiers.map((tier) => (
              <div
                key={tier.spec}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-border bg-background/70 p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-montserrat text-base font-semibold text-foreground">
                      {tier.label}
                    </span>
                    <span className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-xs font-semibold text-oh-accent">
                      {tier.spec}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-foreground/70">
                    {tier.specsSummary}
                  </p>
                  <p className="mt-4 flex items-baseline gap-1 font-montserrat text-foreground">
                    <span className="text-3xl font-bold tabular-nums">
                      {tier.price}
                    </span>
                    <span className="font-mono text-xs text-foreground/70">
                      {tier.cadence}
                    </span>
                  </p>
                </div>
                <p className="mt-3 border-t border-border pt-3 font-mono text-xs leading-relaxed text-foreground/75">
                  {tier.comparison}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <ConsoleStartButton link={alwaysOn.cta} variant="secondary" />
            <span className="font-mono text-xs text-foreground/70">
              {alwaysOn.regionLabel}
            </span>
          </div>
        </div>

        <ul className="space-y-3 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          {alwaysOn.disclosures.map((disclosure) => (
            <li
              key={disclosure}
              className="flex items-start gap-2.5 font-montserrat text-sm text-foreground/85"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-oh-accent"
                aria-hidden="true"
              />
              <span>{disclosure}</span>
            </li>
          ))}
        </ul>
      </div>

      <AlwaysOnMathExplainer />
    </article>
  );
}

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
        <section className="relative overflow-hidden px-4 pb-14 pt-20 sm:pt-24 lg:pb-16 lg:pt-24">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808024_1px,transparent_1px),linear-gradient(to_bottom,#80808024_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_85%_60%_at_50%_0%,#000_65%,transparent_100%)]" />
          <div className="absolute left-1/2 top-1/4 h-100 w-[min(44rem,100vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/15 blur-[120px]" />

          <div className="relative mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-center lg:gap-x-12 lg:gap-y-6">
            <div className="min-w-0 lg:col-start-1 lg:row-start-1">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
                Mifune Console pricing
              </p>
              <h1 className="mt-3 text-balance font-montserrat text-3xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.04]">
                {alwaysOnOffered ? "Reserve Always On, or" : "Pay for the time your"}{" "}
                <span className="font-space text-oh-accent">
                  {alwaysOnOffered ? "pay per second." : "node runs."}
                </span>
              </h1>
              <p className="mt-3.5 max-w-xl font-montserrat text-sm leading-relaxed text-foreground/80 sm:text-base md:text-lg">
                Dedicated VMs for your coding agents.{" "}
                {alwaysOnOffered
                  ? "Lock in flat-rate Always On nodes for continuous work, or use hourly Pay-As-You-Go with idle auto-pause."
                  : "Idle nodes auto-pause and compute stops."}{" "}
                Bring your own AI account — no token markup.
              </p>
            </div>

            <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
              {alwaysOnOffered ? <AlwaysOnHeroCard /> : <PricingMeterPreview />}
            </div>

            <div className="min-w-0 lg:col-start-1 lg:row-start-2">
              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
                <ConsoleStartButton link={consoleStartLink()} />
                <a
                  href="#node-pricing-heading"
                  className="inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-center font-montserrat text-base font-semibold text-foreground transition-colors hover:border-green-500/50 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Estimate your month
                  <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-3 font-montserrat text-sm text-foreground/75">
                Prefer your own infrastructure?{" "}
                <a href="#self-host" className={docsLinkClassName}>
                  Self-host AGRO free (Apache-2.0){" "}
                  <span aria-hidden="true">→</span>
                </a>
              </p>

              <dl className="mt-6 grid divide-y divide-border rounded-2xl border border-border bg-card/85 shadow-sm ring-1 ring-border/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {heroStats.map((stat) => (
                  <div
                    key={stat.value}
                    className="flex items-baseline justify-between gap-4 px-4 py-3 sm:flex-col sm:items-start sm:justify-start sm:gap-1"
                  >
                    <dt className="shrink-0 whitespace-nowrap font-montserrat text-xl font-bold tabular-nums text-foreground sm:text-2xl">
                      {stat.value}
                    </dt>
                    <dd className="min-w-0 font-montserrat text-xs leading-snug text-foreground/75">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="px-4 pb-16 sm:pb-20" aria-labelledby="plans-heading">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
                {plansSection.eyebrow}
              </p>
              <h2
                id="plans-heading"
                className="mt-3 text-balance font-montserrat text-3xl font-bold text-foreground sm:text-4xl"
              >
                {plansSection.heading}
              </h2>
              <p className="mt-4 font-montserrat text-base leading-relaxed text-foreground/80">
                {plansSection.intro}
              </p>
              <p className="mt-2 font-montserrat text-sm leading-relaxed text-foreground/75">
                {PRICE_CURRENCY_SENTENCE}
              </p>
            </div>

            {monthlyPlans ? (
              <>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                  {plans.map((plan) => (
                    <PlanCardArticle key={plan.id} plan={plan} />
                  ))}
                </div>
                <PaygCard layout="banner" />
              </>
            ) : (
              <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
                {plans.map((plan) => (
                  <PlanCardArticle key={plan.id} plan={plan} />
                ))}
                <PaygCard layout="column" />
              </div>
            )}
            {alwaysOnOffered ? <AlwaysOnCard /> : null}
          </div>
        </section>

        <section
          className="border-t border-border bg-card/30 px-4 py-16 sm:py-20"
          aria-labelledby="node-pricing-heading"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-3xl">
                <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
                  Hourly rates &amp; estimator
                </p>
                <h2
                  id="node-pricing-heading"
                  className="scroll-mt-24 text-balance font-montserrat text-3xl font-bold text-foreground sm:text-4xl"
                >
                  What a node costs
                </h2>
                <p className="mt-3 font-montserrat text-base leading-relaxed text-foreground/80 sm:text-lg">
                  Estimate a Brain + Hands workflow or price a custom fleet.
                </p>
              </div>
              <Link
                href="/pricing/compare"
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 font-montserrat text-sm font-semibold text-foreground transition-colors hover:border-green-500/50 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
              >
                Compare with other providers
                <ArrowRight className="h-4 w-4 text-oh-accent" aria-hidden="true" />
              </Link>
            </div>

            <FleetCalculator />

            <p className="mt-8 max-w-3xl font-montserrat text-sm leading-relaxed text-foreground/80">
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
          className="border-y border-border bg-background px-4 py-16 sm:py-20"
          aria-labelledby="billing-mechanics-heading"
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-12">
              <div className="min-w-0">
                <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
                  Transparent metering
                </p>
                <h2
                  id="billing-mechanics-heading"
                  className="text-balance font-montserrat text-3xl font-bold text-foreground sm:text-4xl"
                >
                  How billing works
                </h2>
                <p className="mt-4 font-montserrat text-base leading-relaxed text-foreground/80">
                  For Pay-As-You-Go nodes, compute bills per second only while a
                  node is running, and idle nodes auto-pause so compute stops.
                </p>
              </div>
              {alwaysOnOffered ? <PricingMeterPreview /> : null}
            </div>

            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {meter.map((step, index) => {
                const Icon = meterIcons[index] ?? Cpu;
                return (
                  <li
                    key={step.term}
                    className="flex min-w-0 flex-col rounded-2xl border border-border bg-card p-6 shadow-md shadow-black/5 ring-1 ring-border/70 transition-colors hover:border-green-500/40 dark:shadow-black/35"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-green-500/30 bg-green-500/12 text-oh-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-foreground/60">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-4 font-montserrat text-base font-semibold text-foreground">
                      {step.term}
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold tabular-nums text-oh-accent">
                      {step.value}
                    </p>
                    {step.note ? (
                      <p className="mt-2.5 font-montserrat text-sm leading-relaxed text-foreground/80">
                        {step.note}
                      </p>
                    ) : (
                      <p className="mt-2.5 font-montserrat text-sm leading-relaxed text-foreground/80">
                        You never pay while a node is provisioning or if a build
                        fails.
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>

            <div className="mt-8 rounded-2xl border border-green-500/40 bg-green-500/10 p-5 shadow-md shadow-black/5 ring-1 ring-green-500/20 dark:shadow-black/35 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-oh-accent">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Worked cost breakdown ({pausedExample.label} RAM brain)
                </p>
                <span className="rounded-full bg-oh-solid px-2.5 py-1 font-mono text-xs font-bold text-black">
                  {formatUsdTotal(pausedExample.runningUsd)} running +{" "}
                  {formatUsdTotal(pausedExample.pausedDiskUsd)} paused disk
                </span>
              </div>
              <p className="mt-3 max-w-4xl font-montserrat text-sm leading-relaxed text-foreground/85 sm:text-base">
                {autoPausedBrainExampleText}
              </p>
              <div className="mt-2 flex flex-wrap gap-x-6">
                {billingDocsLinks.map((link) => (
                  <DocsLinkAnchor key={link.href} link={link} />
                ))}
              </div>
            </div>

            <dl className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {limits.map((limit) => {
                const LimitIcon = limitIcons[limit.term] ?? ShieldCheck;
                return (
                  <div
                    key={limit.term}
                    className="min-w-0 rounded-2xl border border-border bg-card p-6 shadow-md shadow-black/5 ring-1 ring-border/70 transition-colors hover:border-green-500/40 dark:shadow-black/35"
                  >
                    <dt className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-oh-accent">
                      <LimitIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{limit.term}</span>
                    </dt>
                    <dd className="mt-3 font-montserrat text-sm leading-relaxed text-foreground/80">
                      {limit.detail}
                    </dd>
                  </div>
                );
              })}
            </dl>

            <a
              href="#faq"
              className="decoration-oh-accent/40 mt-8 inline-flex min-h-11 items-center gap-1 rounded-md font-montserrat text-sm font-semibold text-oh-accent underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
            >
              Rules and worked examples
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          id="self-host"
          className="relative scroll-mt-20 overflow-hidden border-y border-oh-rule bg-oh-paper px-4 py-20 text-oh-ink sm:py-24"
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
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] lg:items-center lg:gap-12">
              <div className="min-w-0">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
                  Self-hosted · Apache-2.0
                </p>
                <h2
                  id="self-host-heading"
                  className="mt-3 text-balance font-montserrat text-3xl font-bold text-oh-ink sm:text-4xl"
                >
                  Or run it yourself.
                </h2>
                <p className="mt-4 max-w-2xl font-montserrat text-base leading-relaxed text-oh-ink/80 sm:text-lg sm:leading-7">
                  AGRO is Apache-2.0 licensed and free. Run the workspace on
                  your own laptop or VM and pay Mifune nothing. Use the Console
                  when you want managed VMs and auto-pause without operating
                  infrastructure.
                </p>
                <SelfHostCommand />
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <a
                    href={OFFERING_URLS.openSource}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:border-oh-accent/50 inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-xl border border-oh-rule bg-oh-raised px-5 py-3 text-center font-montserrat text-sm font-semibold text-oh-ink transition-colors hover:text-oh-accent-raised focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-oh-paper"
                  >
                    <FaGithub className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Explore AGRO on GitHub
                    <ExternalLink
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                  <Link
                    href="/docs/agro/intro"
                    className="inline-flex min-h-11 items-center gap-1.5 font-montserrat text-sm font-semibold text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-oh-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
                  >
                    Read self-host docs
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="min-w-0 rounded-2xl border border-oh-rule bg-oh-raised p-6 shadow-md shadow-black/5 ring-1 ring-oh-rule/60 dark:shadow-black/35 sm:p-8">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent-raised">
                    Who operates it
                  </p>
                  <p className="mt-2 font-montserrat text-sm leading-relaxed text-oh-ink/80">
                    Your team operates its local or remote environment.
                  </p>
                </div>
                <div className="mt-6 border-t border-oh-rule pt-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oh-accent-raised">
                    Best fit
                  </p>
                  <p className="mt-2 font-montserrat text-sm leading-relaxed text-oh-ink/80">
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

        <CTASection
          referrer="pricing-page-deployment-form"
          freeHoursFirst
          freeHoursLink={{ href: "/pricing/compare", label: "Compare workloads" }}
        />
      </main>
      <FooterSection />
    </>
  );
}
