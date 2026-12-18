"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Clock, Search, Sparkles, X } from "lucide-react";
import BlogCard, {
  AuthorBadge,
  type BlogCardSummary,
} from "@/components/cards/BlogCard";

interface BlogDirectoryProps {
  posts: BlogCardSummary[];
}

export default function BlogDirectory({ posts }: BlogDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const reduceMotion = useReducedMotion();

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const category of post.categories ?? []) {
        counts.set(category, (counts.get(category) ?? 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 7);
  }, [posts]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" ||
        (post.categories ?? []).includes(selectedCategory);
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        post.title,
        post.excerpt ?? "",
        ...(post.categories ?? []),
        post.author?.name ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [posts, selectedCategory, normalizedQuery]);

  const hasActiveFilters =
    selectedCategory !== "All" || normalizedQuery.length > 0;
  const showFeatured = !hasActiveFilters && filteredPosts.length > 0;

  const featuredPost = showFeatured ? filteredPosts[0] : null;
  const gridPosts = showFeatured ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div className="mx-auto max-w-6xl">
      {featuredPost ? (
        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="group mb-10 overflow-hidden rounded-2xl border border-green-500/45 bg-card shadow-xl shadow-black/10 ring-1 ring-border/70 transition-colors hover:border-green-500/65 dark:shadow-black/40"
        >
          <div className="grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="relative block aspect-video w-full overflow-hidden border-b border-border bg-muted/40 lg:aspect-auto lg:min-h-80 lg:border-b-0 lg:border-r focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-oh-focus"
            >
              <Image
                src={featuredPost.coverImage || "/brand/mifune/og-1200x630.png"}
                alt={featuredPost.title}
                fill
                priority
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-oh-solid px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-black shadow-md">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Latest
              </span>
            </Link>

            <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {(featuredPost.categories ?? []).slice(0, 3).map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full border border-green-500/30 bg-green-500/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-oh-accent"
                    >
                      {cat}
                    </span>
                  ))}
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-foreground/65">
                    <Clock className="h-3.5 w-3.5 text-oh-accent" aria-hidden="true" />
                    {featuredPost.readingMinutes} min read
                  </span>
                </div>

                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="mt-4 block focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
                >
                  <h2 className="text-balance font-montserrat text-2xl font-bold leading-tight text-foreground transition-colors group-hover:text-oh-accent sm:text-3xl">
                    {featuredPost.title}
                  </h2>
                </Link>

                {featuredPost.excerpt ? (
                  <p className="mt-3.5 font-montserrat text-sm leading-relaxed text-foreground/80 sm:text-base">
                    {featuredPost.excerpt}
                  </p>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <AuthorBadge
                  name={featuredPost.author?.name || "Mifune Team"}
                  published={featuredPost.date}
                  img={featuredPost.author?.picture}
                />
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 font-montserrat text-sm font-semibold text-foreground transition-colors hover:border-green-500/50 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
                >
                  Read article
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </motion.article>
      ) : null}

      <div className="mb-8 rounded-2xl border border-border bg-card/85 p-4 shadow-sm ring-1 ring-border/60 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/55"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles, topics, or authors..."
              aria-label="Search blog articles"
              className="min-h-11 w-full rounded-xl border border-border bg-background pl-10 pr-12 font-montserrat text-sm text-foreground placeholder:text-foreground/50 transition-colors focus-visible:border-oh-focus focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-0 top-1/2 flex h-11 w-11 min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-xl text-foreground/60 hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter articles by topic"
          >
            <button
              type="button"
              aria-pressed={selectedCategory === "All"}
              onClick={() => setSelectedCategory("All")}
              className={`min-h-11 rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
                selectedCategory === "All"
                  ? "border-green-500/55 bg-green-500/15 text-oh-accent shadow-xs ring-1 ring-green-500/25"
                  : "border-border bg-background/60 text-foreground/75 hover:border-green-500/40 hover:text-foreground"
              }`}
            >
              All ({posts.length})
            </button>
            {categories.map(([category, count]) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    setSelectedCategory(active ? "All" : category)
                  }
                  className={`min-h-11 rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
                    active
                      ? "border-green-500/55 bg-green-500/15 text-oh-accent shadow-xs ring-1 ring-green-500/25"
                      : "border-border bg-background/60 text-foreground/75 hover:border-green-500/40 hover:text-foreground"
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {hasActiveFilters ? (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-xs text-foreground/70">
            <span>
              Showing {filteredPosts.length} of {posts.length} articles
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="inline-flex min-h-11 items-center px-2 font-semibold text-oh-accent underline decoration-current/40 underline-offset-4 hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
            >
              Reset filters
            </button>
          </div>
        ) : null}
      </div>

      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card px-6 py-14 text-center shadow-sm">
          <p className="font-montserrat text-base font-semibold text-foreground">
            No matching articles found.
          </p>
          <p className="mt-2 font-montserrat text-sm text-foreground/75">
            Try another keyword or clear your topic filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-oh-solid px-4 py-2 font-montserrat text-sm font-semibold text-black transition-colors hover:bg-green-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
          >
            Show all articles
          </button>
        </div>
      ) : (
        <>
          <h2 className="sr-only">
            {hasActiveFilters ? "Matching articles" : "All articles"}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
