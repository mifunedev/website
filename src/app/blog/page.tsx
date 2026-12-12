import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import TopNavBar from "@/components/nav/TopNavBar";
import BlogDirectory from "@/components/blog/BlogDirectory";
import type { BlogCardSummary } from "@/components/cards/BlogCard";
import ConsoleStartButton from "@/components/ConsoleStartButton";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/config/app";
import { consoleStartLink } from "@/config/pricing-copy";
import { getSortedPosts } from "@/lib/posts";
import { breadcrumbSchema } from "@/lib/schema";
import CTASection from "@/sections/CTASection";
import FooterSection from "@/sections/FooterSection";

const BLOG_DESCRIPTION =
  "Engineering notes on running coding agents in isolated workspaces and dedicated cloud VMs, covering AGRO, Mifune Console, and unattended workflows.";

export const metadata: Metadata = {
  title: "Blog",
  description: BLOG_DESCRIPTION,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    type: "website",
    url: "/blog",
    title: "Blog | Mifune",
    description: BLOG_DESCRIPTION,
    images: [
      {
        url: "/brand/mifune/og-1200x630.png",
        width: 1200,
        height: 630,
        alt: "Mifune Engineering Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Mifune",
    description: BLOG_DESCRIPTION,
    images: ["/brand/mifune/og-1200x630.png"],
  },
};

function estimateReadingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export default function BlogIndex() {
  const posts = getSortedPosts();
  const summaries: BlogCardSummary[] = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    excerpt: post.excerpt,
    coverImage: post.coverImage,
    categories: post.categories,
    readingMinutes: estimateReadingMinutes(post.content),
    author: post.author,
  }));

  const blogCollectionSchema = {
    "@context": "https://schema.org",
    "@type": ["CollectionPage", "Blog"],
    "@id": `${SITE_URL}/blog#blog`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog` },
    name: "Mifune Engineering Blog",
    description: BLOG_DESCRIPTION,
    url: `${SITE_URL}/blog`,
    publisher: { "@id": `${SITE_URL}/#organization` },
    blogPost: posts.slice(0, 10).map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: post.date,
    })),
  };

  return (
    <>
      <JsonLd data={blogCollectionSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Mifune", url: SITE_URL },
          { name: "Blog", url: `${SITE_URL}/blog` },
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
        <section className="relative overflow-hidden px-4 pb-12 pt-24 sm:pt-28">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808024_1px,transparent_1px),linear-gradient(to_bottom,#80808024_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_85%_60%_at_50%_0%,#000_65%,transparent_100%)]" />
          <div className="absolute left-1/2 top-1/4 h-96 w-[min(46rem,100vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/15 blur-[120px]" />

          <div className="relative mx-auto flex max-w-6xl flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
                Mifune Engineering Blog
              </p>
              <h1 className="mt-3 text-balance font-montserrat text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.04]">
                Notes from the{" "}
                <span className="font-space text-oh-accent">
                  agent runtime.
                </span>
              </h1>
              <p className="mt-4 font-montserrat text-base leading-relaxed text-foreground/80 md:text-lg">
                Engineering notes on running coding agents in isolated
                workspaces and dedicated cloud VMs with idle auto-pause. Topics
                cover Mifune Console, Apache-2.0 self-hosted AGRO, sandbox
                security, and unattended workflows with your own harness and
                subscription.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ConsoleStartButton link={consoleStartLink()} />
              <Link
                href="/docs/agro/intro"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-3 font-montserrat text-sm font-semibold text-foreground transition-colors hover:border-green-500/50 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <BookOpen className="h-4 w-4 text-oh-accent" aria-hidden="true" />
                Read docs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="px-4 pb-20 sm:pb-24" aria-label="Blog articles">
          <BlogDirectory posts={summaries} />
        </section>

        <CTASection referrer="blog-index-deployment-form" freeHoursFirst />
      </main>
      <FooterSection />
    </>
  );
}
