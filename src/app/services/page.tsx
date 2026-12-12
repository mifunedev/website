import { ArrowRight, Check, Code2, Settings, Waypoints } from "lucide-react";
import Link from "next/link";
import TopNavBar from "@/components/nav/TopNavBar";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/config/app";
import { monthlyPlansEnabled } from "@/config/features";
import {
  DEPLOYMENT_PLANNING,
  type SupportArea,
  supportStartPath,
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

const supportAreas: (SupportArea & { icon: typeof Waypoints })[] = [
  { icon: Waypoints, ...DEPLOYMENT_PLANNING },
  {
    icon: Code2,
    title: "Implementation and integration",
    description:
      "Implement AGRO, configure the deployment, and integrate your systems and workflows.",
  },
  {
    icon: Settings,
    title: "Troubleshooting and handoff",
    description:
      "Work through deployment problems, then leave your team an agreed operating plan.",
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
    description: "Deliver the agreed scope together, then hand off.",
  },
];

export default function ServicesPage() {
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
        <section className="relative overflow-hidden px-4 pb-20 pt-28 sm:pt-32">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808024_1px,transparent_1px),linear-gradient(to_bottom,#80808024_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_90%_60%_at_50%_0%,#000_65%,transparent_100%)]" />
          <div className="absolute left-1/2 top-1/4 h-112 w-[min(50rem,100vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/15 blur-[120px]" />

          <div className="relative mx-auto max-w-2xl text-center sm:text-left lg:max-w-3xl">
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-oh-accent">
              Mifune Console engineering support
            </p>
            <h1 className="text-balance font-montserrat text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl sm:leading-none lg:text-6xl lg:leading-none">
              Hands-on Mifune engineering for your{" "}
              <span className="font-space text-oh-accent">
                Console deployment.
              </span>
            </h1>
            <p className="mt-6 font-montserrat text-lg leading-relaxed text-muted-foreground lg:text-xl lg:leading-7">
              Mifune engineers plan, implement, integrate, troubleshoot, and
              hand off your Console deployment with your team.
            </p>

            <ul className="mx-auto mt-6 w-fit space-y-2 text-left sm:mx-0">
              {heroFacts.map((fact) => (
                <li
                  key={fact}
                  className="flex items-start gap-2 font-montserrat text-base text-foreground"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-oh-accent"
                    aria-hidden="true"
                  />
                  {fact}
                </li>
              ))}
            </ul>

            <a
              href="#deploy"
              className="mt-8 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-border bg-background px-7 py-3 font-montserrat text-base font-semibold text-foreground transition-colors hover:border-green-500/50 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-fit"
            >
              Discuss your deployment
            </a>

            <p className="mt-5 font-montserrat text-sm leading-relaxed text-muted-foreground">
              {supportStartPath(monthlyPlansEnabled())}{" "}
              <Link
                href="/pricing"
                className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-sm font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
              >
                See Console pricing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>

        <section className="px-4 py-24" aria-labelledby="support-scope-heading">
          <div className="mx-auto max-w-6xl">
            <h2
              id="support-scope-heading"
              className="mx-auto mb-14 max-w-3xl text-balance text-center font-montserrat text-3xl font-semibold text-foreground sm:text-4xl md:text-5xl"
            >
              What support covers
            </h2>

            <div className="grid gap-6 lg:grid-cols-3">
              {supportAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <article
                    key={area.title}
                    className="flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-7"
                  >
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-green-500/30 bg-green-500/10">
                      <Icon
                        className="h-5 w-5 text-oh-accent"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-montserrat text-xl font-semibold text-foreground">
                      {area.title}
                    </h3>
                    <p className="mt-3 flex-1 font-montserrat text-sm leading-relaxed text-muted-foreground">
                      {area.description}
                    </p>
                    {area.links ? (
                      <span className="mt-2 flex flex-wrap gap-x-6">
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

        <section className="px-4 pb-24" aria-labelledby="engagement-heading">
          <div className="mx-auto max-w-5xl">
            <h2
              id="engagement-heading"
              className="mb-12 text-center font-montserrat text-3xl font-semibold text-foreground sm:text-4xl"
            >
              How an engagement starts
            </h2>

            <ol className="grid gap-5 md:grid-cols-3">
              {engagementSteps.map((item) => (
                <li
                  key={item.step}
                  className="rounded-2xl border border-border bg-card p-6"
                >
                  <span className="font-mono text-sm font-semibold text-oh-accent">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-montserrat text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-montserrat text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <CTASection referrer="support-page-deployment-form" freeHoursFirst />
      </main>
      <FooterSection />
    </>
  );
}
