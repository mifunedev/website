import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createRelativeLink } from "fumadocs-ui/mdx";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "fumadocs-ui/page";
import { getMDXComponents } from "@/components/docs/mdx-components";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/config/app";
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
              a: createRelativeLink(source, page),
            })}
          />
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
