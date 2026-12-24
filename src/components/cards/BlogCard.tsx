import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { formatDate } from "@/utils/format";

export interface BlogCardSummary {
  slug: string;
  title: string;
  date: string;
  excerpt?: string;
  coverImage?: string;
  categories?: string[];
  readingMinutes: number;
  author?: {
    name: string;
    picture: string;
  };
}

const DEFAULT_AVATAR =
  "https://avatars.githubusercontent.com/u/40816745?s=400&u=f2d7532a21510a6d122dfb725453daf88d614947&v=4";

export function AuthorBadge({
  name,
  published,
  img = DEFAULT_AVATAR,
}: {
  name: string;
  published: string;
  img?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <Image
        src={img}
        alt={name}
        width={36}
        height={36}
        className="h-9 w-9 shrink-0 rounded-full border border-border object-cover"
      />
      <div className="min-w-0">
        <p className="truncate font-montserrat text-sm font-semibold text-foreground">
          {name}
        </p>
        <p className="font-mono text-xs text-foreground/65">
          {formatDate(new Date(published).getTime())}
        </p>
      </div>
    </div>
  );
}

interface BlogCardProps {
  post: BlogCardSummary;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  const imageSrc = post.coverImage || "/brand/mifune/og-1200x630.png";

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-md shadow-black/5 ring-1 ring-border/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-green-500/45 hover:shadow-xl motion-reduce:transition-none motion-reduce:transform-none dark:shadow-black/35">
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-video w-full overflow-hidden border-b border-border bg-muted/40 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-oh-focus"
      >
        <Image
          src={imageSrc}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-border/80 bg-background/90 px-2.5 py-1 font-mono text-[11px] font-medium text-foreground backdrop-blur-xs">
          <Clock className="h-3 w-3 text-oh-accent" aria-hidden="true" />
          {post.readingMinutes} min read
        </span>
      </Link>

      <div className="flex grow flex-col p-5 sm:p-6">
        {post.categories && post.categories.length > 0 ? (
          <div className="mb-3 flex flex-wrap gap-1.5">
            {post.categories.slice(0, 3).map((category) => (
              <span
                key={category}
                className="rounded-full border border-green-500/30 bg-green-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-oh-accent"
              >
                {category}
              </span>
            ))}
          </div>
        ) : null}

        <Link
          href={`/blog/${post.slug}`}
          className="block focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
        >
          <h3 className="font-montserrat text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-oh-accent">
            {post.title}
          </h3>
        </Link>

        {post.excerpt ? (
          <p className="mt-2.5 line-clamp-3 grow font-montserrat text-sm leading-relaxed text-foreground/80">
            {post.excerpt}
          </p>
        ) : (
          <div className="grow" />
        )}

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
          <AuthorBadge
            name={post.author?.name || "Mifune Team"}
            published={post.date}
            img={post.author?.picture}
          />
          <Link
            href={`/blog/${post.slug}`}
            aria-label={`Read ${post.title}`}
            className="inline-flex h-11 w-11 min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-background/70 text-foreground/75 transition-colors group-hover:border-green-500/45 group-hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
