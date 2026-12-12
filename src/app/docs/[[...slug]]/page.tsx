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

  return (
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
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    alternates: { canonical: page.url },
  };
}
