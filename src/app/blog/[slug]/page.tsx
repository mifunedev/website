import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowLeft, ArrowRight, BookOpen, Clock, Layers, Wrench } from "lucide-react";
import "./code-highlight.css";
import TopNavbar from "@/components/nav/TopNavBar";
import BlogCard, { type BlogCardSummary } from "@/components/cards/BlogCard";
import { ImageWithPreview } from "@/components/ui/ImageWithPreview";
import { MarkdownContent } from "@/components/ui/MarkdownContent";
import {
  estimateReadingMinutes,
  extractH2Headings,
  getAllPostSlugs,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/posts";
import { formatDate } from "@/utils/format";
import JsonLd from "@/components/seo/JsonLd";
import { blogPostingSchema, breadcrumbSchema } from "@/lib/schema";
import { SITE_URL } from "@/config/app";
import CTASection from "@/sections/CTASection";
import FooterSection from "@/sections/FooterSection";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mifune.dev";
  const defaultImage = `${siteUrl}/brand/mifune/og-1200x630.png`;

  let imageUrl = post.socialImage || defaultImage;

  if (imageUrl && !imageUrl.startsWith("http")) {
    try {
      imageUrl = new URL(imageUrl, siteUrl).href;
    } catch (e) {
      console.error("Failed to construct absolute URL for social image", e);
      imageUrl = defaultImage;
    }
  }

  const description =
    post.excerpt ||
    post.content.slice(0, 160).replace(/\n/g, " ").trim() + "...";

  return {
    title: post.title,
    description: description,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    keywords: post.categories,
    robots: post.archived ? { index: false } : undefined,
    authors:
      post.authors?.map((author) => ({ name: author.name, url: author.url })) ??
      (post.author ? [{ name: post.author.name }] : undefined),
    openGraph: {
      title: post.title,
      description: description,
      type: "article",
      url: `${siteUrl}/blog/${post.slug}`,
      publishedTime: post.date,
      authors:
        post.authors?.map((author) => author.name) ??
        (post.author ? [post.author.name] : undefined),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: description,
      images: [imageUrl],
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const readingMinutes = estimateReadingMinutes(post.content);
  const headings = extractH2Headings(post.content);
  const relatedPosts: BlogCardSummary[] = getRelatedPosts(post, 3).map(
    (relatedPost) => ({
      slug: relatedPost.slug,
      title: relatedPost.title,
      date: relatedPost.date,
      excerpt: relatedPost.excerpt,
      coverImage: relatedPost.coverImage,
      categories: relatedPost.categories,
      readingMinutes: estimateReadingMinutes(relatedPost.content),
      author: relatedPost.author,
    }),
  );

  return (
    <>
      <JsonLd data={blogPostingSchema(post)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Mifune", url: SITE_URL },
          { name: "Blog", url: `${SITE_URL}/blog` },
          { name: post.title, url: `${SITE_URL}/blog/${post.slug}` },
        ])}
      />
      <header>
        <TopNavbar />
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="relative min-h-screen overflow-x-clip scroll-mt-20 bg-background"
      >
        <div className="pointer-events-none absolute inset-0 h-[50vh] bg-[linear-gradient(to_right,#80808024_1px,transparent_1px),linear-gradient(to_bottom,#80808024_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <article className="container relative z-10 mx-auto max-w-4xl px-4 pb-20 pt-28 sm:pt-32">
          <nav aria-label="Blog navigation" className="mb-6">
            <Link
              href="/blog"
              className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 font-montserrat text-sm font-medium text-muted-foreground transition-colors hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus motion-reduce:transition-none"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to blog
            </Link>
          </nav>

          <header className="mb-12">
            {post.categories && (
              <div className="mb-4 flex flex-wrap gap-2">
                {post.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-green-500/20 bg-green-500/10 px-2.5 py-1 font-space text-xs font-bold text-oh-accent"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            )}
            <h1 className="font-space mb-6 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-montserrat text-muted-foreground">
              {post.authors?.map((author) => (
                <a
                  key={author.key}
                  href={author.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center rounded-md transition-colors hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus motion-reduce:transition-none"
                >
                  <Image
                    src={author.imageUrl}
                    alt={author.name}
                    width={40}
                    height={40}
                    className="mr-3 rounded-full"
                  />
                  <span>{author.name}</span>
                </a>
              ))}
              {!post.authors && post.author && (
                <div className="flex min-h-11 items-center">
                  {post.author.picture && (
                    <Image
                      src={post.author.picture}
                      alt={post.author.name}
                      width={40}
                      height={40}
                      className="mr-3 rounded-full"
                    />
                  )}
                  <span>{post.author.name}</span>
                </div>
              )}
              <time dateTime={post.date}>
                {formatDate(new Date(post.date).getTime())}
              </time>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs font-medium text-foreground/85">
                <Clock className="h-3.5 w-3.5 text-oh-accent" aria-hidden="true" />
                {readingMinutes} min read
              </span>
            </div>
          </header>

          {post.archived && (
            <div
              role="note"
              className="mb-8 rounded-lg border border-border bg-muted px-4 py-3 font-montserrat text-sm text-muted-foreground"
            >
              This post is archived and can be out of date.{" "}
              <Link
                href="/blog"
                className="inline-flex min-h-11 items-center rounded-md font-medium text-foreground underline underline-offset-4 transition-colors hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus motion-reduce:transition-none"
              >
                Read current posts
              </Link>
            </div>
          )}

          {post.coverImage && (
            <ImageWithPreview
              src={post.coverImage}
              alt={post.title}
              containerClassName="relative mb-12 aspect-video w-full overflow-hidden rounded-xl md:aspect-auto md:h-[400px]"
              imageClassName="h-full w-full object-cover"
            />
          )}

          {headings.length >= 3 && (
            <nav
              aria-label="On this page"
              className="mb-10 rounded-2xl border border-border bg-card/70 p-4 sm:p-5"
            >
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                On this page
              </p>
              <ul className="grid list-none grid-cols-1 gap-1 sm:grid-cols-2">
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      className="inline-flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 font-montserrat text-sm text-foreground/85 transition-colors hover:bg-muted/60 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus motion-reduce:transition-none"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-oh-accent/60"
                      />
                      <span className="leading-snug">{heading.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-space prose-headings:tracking-tight prose-headings:text-foreground prose-p:text-foreground/90 prose-li:text-foreground/90 prose-strong:text-foreground prose-a:text-oh-accent prose-a:underline-offset-4 prose-blockquote:border-oh-accent/50 prose-blockquote:text-foreground/85 prose-code:text-foreground prose-th:text-foreground prose-td:text-foreground/90">
            <MarkdownContent content={post.content} />
          </div>
        </article>

        {relatedPosts.length > 0 && (
          <section
            aria-labelledby="keep-reading-heading"
            className="relative z-10 border-t border-border/80 bg-muted/25 px-4 py-16 sm:py-20"
          >
            <div className="mx-auto max-w-6xl">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <h2
                  id="keep-reading-heading"
                  className="font-space text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
                >
                  Keep reading
                </h2>
                <Link
                  href="/blog"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 font-montserrat text-sm font-semibold text-oh-accent transition-colors hover:text-oh-accent/80 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus motion-reduce:transition-none"
                >
                  View all posts
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {relatedPosts.map((relatedPost) => (
                  <BlogCard key={relatedPost.slug} post={relatedPost} />
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-4 sm:p-5">
                <span className="mr-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Next steps
                </span>
                <Link
                  href="/docs/agro/intro"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 font-montserrat text-sm font-medium text-foreground transition-colors hover:border-green-500/45 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus motion-reduce:transition-none"
                >
                  <BookOpen className="h-4 w-4 text-oh-accent" aria-hidden="true" />
                  AGRO docs
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 font-montserrat text-sm font-medium text-foreground transition-colors hover:border-green-500/45 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus motion-reduce:transition-none"
                >
                  <Layers className="h-4 w-4 text-oh-accent" aria-hidden="true" />
                  Mifune Console pricing &amp; 12 free hours
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 font-montserrat text-sm font-medium text-foreground transition-colors hover:border-green-500/45 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus motion-reduce:transition-none"
                >
                  <Wrench className="h-4 w-4 text-oh-accent" aria-hidden="true" />
                  Engineering support
                </Link>
                <Link
                  href="/blog"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 font-montserrat text-sm font-medium text-foreground transition-colors hover:border-green-500/45 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus motion-reduce:transition-none"
                >
                  All engineering posts
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        )}

        <CTASection referrer="blog-post-deployment-form" freeHoursFirst />
      </main>
      <FooterSection />
    </>
  );
}
