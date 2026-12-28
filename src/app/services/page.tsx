import {
  ArrowDown,
  ArrowRight,
  Check,
  Code2,
  ExternalLink,
  Settings,
  ShieldCheck,
  Waypoints,
} from "lucide-react";
import Link from "next/link";
import { ConsoleLink } from "@/components/ConsoleLink";
import TopNavBar from "@/components/nav/TopNavBar";
import JsonLd from "@/components/seo/JsonLd";
import SupportScopePreview from "@/components/support/SupportScopePreview";
import { SITE_URL } from "@/config/app";
import { monthlyPlansEnabled } from "@/config/features";
import { OFFERING_URLS } from "@/config/offerings";
import {
  compareStartPath,
  consoleStartLink,
  DEPLOYMENT_PLANNING,
  type SupportArea,
} from "@/config/pricing-copy";
import { breadcrumbSchema, supportServiceSchema } from "@/lib/schema";
import CTASection from "@/sections/CTASection";
import FooterSection from "@/sections/FooterSection";

const heroFacts = [
  "For Console customers.",
  "No deployment needed first.",
  "We agree on scope before work starts.",
];

const docsLinkClassName =
  "decoration-oh-accent/40 inline-flex min-h-11 items-center gap-1 rounded-md font-montserrat text-sm font-semibold text-oh-accent underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus";

const supportAreas: (SupportArea & {
  step: string;
  icon: typeof Waypoints;
  highlights: string[];
})[] = [
  {
    step: "01",
    icon: Waypoints,
    ...DEPLOYMENT_PLANNING,
    highlights: [
      "Brain and hand node sizing",
      "Auto-pause and spend controls",
    ],
  },
  {
    step: "02",
    icon: Code2,
    title: "Implementation and integration",
    description:
      "Implement AGRO, configure the deployment, and integrate your systems and workflows.",
    highlights: [
      "Harnesses, devcontainers, and worktrees",
      "GitHub, Slack, and custom domains",
    ],
  },
  {
    step: "03",
    icon: Settings,
    title: "Troubleshooting and handoff",
    description:
      "Work through deployment problems, then leave your team an agreed operating plan.",
    highlights: [
      "Live debugging with Mifune engineers",
      "Operating runbook your team owns",
    ],
  },
];

const engagementSteps = [
  {
    step: "01",
    title: "Share your workflow",
    description: "Tell us how your team works and which constraints matter.",
  },
  {
    step: "02",
    title: "Agree on scope",
    description: "Pick the work Mifune engineers take on with your team.",
  },
  {
    step: "03",
    title: "Deliver and hand off",
    description: "Deliver the agreed scope together, then hand off cleanly.",
  },
];

export default function ServicesPage() {
  const startLink = consoleStartLink();

  return (
    <>
      <JsonLd data={supportServiceSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Mifune", url: SITE_URL },
          {
            name: "Mifune Console engineering support",
            url: `${SITE_URL}/services`,
          },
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
        <section className="relative overflow-hidden px-4 pb-16 pt-24 sm:pt-28 lg:pb-20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808024_1px,transparent_1px),linear-gradient(to_bottom,#80808024_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_90%_60%_at_50%_0%,#000_65%,transparent_100%)]" />
          <div className="absolute left-1/2 top-1/4 h-112 w-[min(50rem,100vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/15 blur-[120px]" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
            <div className="min-w-0">
              <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
                Mifune Console engineering support
              </p>
              <h1 className="text-balance font-montserrat text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.04]">
                Hands-on Mifune engineering for your{" "}
                <span className="font-space text-oh-accent">
                  Console deployment.
                </span>
              </h1>
              <p className="mt-5 max-w-xl font-montserrat text-base leading-relaxed text-foreground/80 md:text-lg">
                Mifune Console runs dedicated cloud VMs with idle auto-pause on
                your own harness and subscription, backed by Apache-2.0 AGRO you
                can self-host. Our engineers plan, implement, integrate,
                troubleshoot, and hand off your deployment with your team.
              </p>

              <ul className="mt-6 space-y-2.5">
                {heroFacts.map((fact) => (
                  <li
                    key={fact}
                    className="flex items-start gap-2.5 font-montserrat text-base text-foreground/90"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-oh-accent"
                      aria-hidden="true"
                    />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
                <a
                  href="#deploy"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-oh-solid px-6 py-3 font-montserrat text-base font-semibold text-black shadow-lg transition-colors hover:bg-green-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Discuss your deployment
                  <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <Link
                  href="/pricing"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 font-montserrat text-base font-semibold text-foreground transition-colors hover:border-green-500/50 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  See Console pricing
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              <p className="mt-5 max-w-xl font-montserrat text-sm leading-relaxed text-foreground/75">
                No Console account?{" "}
                <ConsoleLink
                  href={OFFERING_URLS.cloud}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={docsLinkClassName}
                >
                  {startLink.label}
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </ConsoleLink>
                . {compareStartPath(monthlyPlansEnabled())}
              </p>
            </div>

            <SupportScopePreview />
          </div>
        </section>

        <section
          className="border-t border-border bg-card/30 px-4 py-16 sm:py-20"
          aria-labelledby="support-scope-heading"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 max-w-3xl">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
                Scope of work
              </p>
              <h2
                id="support-scope-heading"
                className="text-balance font-montserrat text-3xl font-bold text-foreground sm:text-4xl"
              >
                What support covers
              </h2>
              <p className="mt-3 font-montserrat text-base leading-relaxed text-foreground/80">
                Engage Mifune engineers for one focused milestone or end-to-end
                rollout.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {supportAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <article
                    key={area.title}
                    className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-md shadow-black/5 ring-1 ring-border/70 transition-colors hover:border-green-500/45 dark:shadow-black/35 sm:p-7"
                  >
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-green-500/35 bg-green-500/12">
                        <Icon
                          className="h-5 w-5 text-oh-accent"
                          aria-hidden="true"
                        />
                      </div>
                      <span className="font-mono text-xs font-semibold text-foreground/60">
                        {area.step}
                      </span>
                    </div>
                    <h3 className="font-montserrat text-xl font-semibold text-foreground">
                      {area.title}
                    </h3>
                    <p className="mt-3 font-montserrat text-sm leading-relaxed text-foreground/80">
                      {area.description}
                    </p>
                    <ul className="mt-5 flex-1 space-y-2 border-t border-border pt-4">
                      {area.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 font-montserrat text-sm text-foreground/85"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-oh-accent"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    {area.links ? (
                      <span className="mt-3 flex flex-wrap gap-x-5">
                        {area.links.map((link) => (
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
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="px-4 py-16 sm:py-20"
          aria-labelledby="engagement-heading"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 max-w-3xl">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
                How we work
              </p>
              <h2
                id="engagement-heading"
                className="text-balance font-montserrat text-3xl font-bold text-foreground sm:text-4xl"
              >
                How an engagement starts
              </h2>
            </div>

            <ol className="grid gap-5 md:grid-cols-3">
              {engagementSteps.map((item) => (
                <li
                  key={item.step}
                  className="rounded-2xl border border-border bg-card p-6 shadow-md shadow-black/5 ring-1 ring-border/70 transition-colors hover:border-green-500/45 dark:shadow-black/35"
                >
                  <span className="inline-flex rounded-lg border border-green-500/35 bg-green-500/12 px-2.5 py-1 font-mono text-xs font-semibold text-oh-accent">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-montserrat text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 font-montserrat text-sm leading-relaxed text-foreground/80">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-green-500/35 bg-green-500/10 p-5 shadow-sm ring-1 ring-green-500/20 sm:px-6">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-oh-accent"
                  aria-hidden="true"
                />
                <p className="font-montserrat text-sm leading-relaxed text-foreground/85 sm:text-base">
                  <strong className="font-semibold text-foreground">
                    Your team keeps full ownership.
                  </strong>{" "}
                  Every engagement ends with documented configuration and an
                  operating plan you can run independently.
                </p>
              </div>
              <a
                href="#deploy"
                className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-montserrat text-sm font-semibold text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
              >
                Start a conversation
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <CTASection
          referrer="support-page-deployment-form"
          freeHoursFirst
          hideSupportLink
        />
      </main>
      <FooterSection />
    </>
  );
}
