import type { Metadata } from "next";
import Link from "next/link";
import AgroBrandBar from "@/components/brand/AgroBrandBar";
import TopNavBar from "@/components/nav/TopNavBar";
import CompareTable from "@/components/pricing/CompareTable";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/config/app";
import billingExamples from "@/config/billing-examples.v1.json";
import competitorData from "@/data/competitors.v1.json";
import {
  buildComparison,
  type BillingExamples,
  type CompetitorData,
} from "@/data/competitors";
import { breadcrumbSchema } from "@/lib/schema";
import FooterSection from "@/sections/FooterSection";

const title = "Compare Mifune Console by workload";

const description =
  "Compare the monthly cost of six agent workspace and sandbox providers for the same workload. See credit consumed, new cash required, recurring commitment, sources, and verification dates.";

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
const scenarios = buildComparison(
  data,
  billingExamples as unknown as BillingExamples,
);

export default function ComparePage() {
  return (
    <>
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
        <section className="relative overflow-hidden px-4 pb-12 pt-32">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808024_1px,transparent_1px),linear-gradient(to_bottom,#80808024_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_85%_60%_at_50%_0%,#000_65%,transparent_100%)]" />
          <div className="relative mx-auto max-w-4xl text-center">
            <AgroBrandBar
              density="hero"
              status="Workload comparison by Mifune"
              className="mx-auto mb-7 w-fit justify-center text-foreground"
            />
            <h1 className="text-balance font-montserrat text-4xl font-bold leading-[1.08] tracking-tight text-foreground md:text-5xl md:leading-none">
              Compare the cost of the same workload.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl font-montserrat text-lg leading-relaxed text-muted-foreground">
              Select a workload. The table shows what each provider charges
              for it, from the published unit prices. These offers have
              different guarantees, disk sizes, and operators, so read the
              terms and the fit notes with the price.
            </p>
            <p className="mx-auto mt-6 max-w-3xl font-mono text-xs leading-relaxed text-muted-foreground">
              {data.scope} Sources reviewed {data.reviewedOn}. “est.” marks an
              estimate. “unknown” marks a term that the provider does not
              publish.
            </p>
          </div>
        </section>

        <section
          className="px-4 pb-16 sm:pb-20"
          aria-labelledby="compare-heading"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
                Cost by scenario
              </p>
              <h2
                id="compare-heading"
                className="text-balance font-montserrat text-3xl font-semibold text-foreground sm:text-4xl"
              >
                What each provider charges
              </h2>
              <p className="mt-5 font-montserrat text-base leading-relaxed text-muted-foreground">
                Credit consumed is the metered value of the workload. New cash
                required is what you pay for the month, including any minimum
                payment, seat fee, or plan fee, and excluding one-time sign-up
                credits. Recurring commitment is the fixed monthly fee that you
                pay at zero use.
              </p>
            </div>

            <CompareTable scenarios={scenarios} />

            <p className="mt-10 max-w-3xl font-montserrat text-sm leading-relaxed text-muted-foreground">
              Mifune Console rates, included disk, and pause billing are on the{" "}
              <Link
                href="/pricing"
                className="decoration-oh-accent/40 inline-flex min-h-11 items-center gap-1 rounded-md font-semibold text-oh-accent underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
              >
                pricing page <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
}
