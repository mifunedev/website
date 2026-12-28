import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import { createRelativeLink } from "fumadocs-ui/mdx";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "fumadocs-ui/page";
import { ConsoleLink, DocsLink } from "@/components/ConsoleLink";
import { getMDXComponents } from "@/components/docs/mdx-components";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/config/app";
import { FREE_TIER_STARTER_HOURS } from "@/config/cloud-pricing";
import { OFFERING_URLS } from "@/config/offerings";
import { breadcrumbSchema } from "@/lib/schema";
import { source } from "@/lib/source";
import { HarnessCardsGrid } from "@/sections/AgentPickerSection";

const HARNESSES_OVERVIEW_SLUG = "agro/harnesses/overview";

type Props = { params: Promise<{ slug?: string[] }> };

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const hasHeading = page.data.toc.some((item) => item.depth === 1);
  const isHarnessesOverview = slug?.join("/") === HARNESSES_OVERVIEW_SLUG;
  const breadcrumbs = [
    { name: "Mifune", url: SITE_URL },
    { name: "Docs", url: `${SITE_URL}/docs` },
    ...(page.url !== "/docs"
      ? [{ name: page.data.title, url: `${SITE_URL}${page.url}` }]
      : []),
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <DocsPage toc={page.data.toc} full={page.data.full}>
        {hasHeading ? null : <DocsTitle>{page.data.title}</DocsTitle>}
        <DocsDescription>{page.data.description}</DocsDescription>
        <DocsBody>
          {isHarnessesOverview ? (
            <div className="not-prose mb-8">
              <HarnessCardsGrid />
            </div>
          ) : null}
          <MDX
            components={getMDXComponents({
              a: createRelativeLink(source, page, DocsLink),
            })}
          />
          {isHarnessesOverview ? (
            <section
              aria-label="Next steps"
              className="not-prose mt-10 rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-oh-accent">
                Next steps
              </p>
              <h2 className="mt-2 font-montserrat text-xl font-bold text-foreground">
                Run any supported harness in a persistent workspace
              </h2>
              <p className="mt-2 font-montserrat text-sm leading-relaxed text-foreground/80">
                Bring your own harness and model subscription on Mifune Console,
                or self-host AGRO under Apache-2.0. Start with{" "}
                {FREE_TIER_STARTER_HOURS} free hours and no card required.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <ConsoleLink
                  href={OFFERING_URLS.cloud}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-oh-solid px-5 py-2.5 font-montserrat text-sm font-semibold text-black shadow-sm transition-colors hover:bg-green-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Start free on Mifune Console
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </ConsoleLink>
                <Link
                  href="/pricing"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 font-montserrat text-sm font-semibold text-foreground transition-colors hover:border-green-500/50 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  See pricing
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/docs/agro/intro"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 font-montserrat text-sm font-semibold text-foreground transition-colors hover:border-green-500/50 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Self-host AGRO (Apache-2.0)
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </section>
          ) : null}
        </DocsBody>
      </DocsPage>
    </>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const title = page.data.title;
  const description =
    page.data.description ||
    "AGRO and Mifune Console documentation for isolated, persistent coding-agent workspaces.";
  const ogImage = "/brand/mifune/og-1200x630.png";

  return {
    title,
    description,
    alternates: { canonical: page.url },
    openGraph: {
      type: "article",
      url: page.url,
      title: `${title} | Mifune Docs`,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Mifune Docs`,
      description,
      images: [ogImage],
    },
  };
}
