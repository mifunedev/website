import { ExternalLink } from "lucide-react";
import { FaGithub, FaStar } from "react-icons/fa";
import { OFFERING_URLS } from "@/config/offerings";
import { GITHUB_ORG_URL, type FlagshipRepo } from "@/lib/github";

const AGRO_REPO = "mifunedev/agro";

const linkClassName =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3 font-montserrat text-sm font-medium text-foreground transition-colors hover:border-green-500/40 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default function OpenSourceShowcase({
  repos,
}: {
  repos: FlagshipRepo[];
}) {
  const agroRepo = repos.find((repo) => repo.fullName === AGRO_REPO);
  const starCount = agroRepo?.starsVerified
    ? agroRepo.stars.toLocaleString("en-US")
    : "Count unavailable";

  return (
    <section
      id="open-source"
      aria-labelledby="open-source-heading"
      className="relative scroll-mt-20 px-4 py-20 sm:py-24"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <h2
          id="open-source-heading"
          className="text-balance font-montserrat text-3xl font-bold text-foreground md:text-4xl"
        >
          Built in public.
        </h2>

        <div className="mt-8 flex min-w-0 flex-col items-center rounded-2xl border border-border bg-card px-8 py-5 shadow-xs">
          <p className="flex min-w-0 items-center gap-2 font-montserrat text-4xl font-bold tracking-tight text-foreground">
            <FaStar
              className="h-7 w-7 shrink-0 text-green-500"
              aria-hidden="true"
            />
            <span className="min-w-0 wrap-break-word">{starCount}</span>
          </p>
          <p className="mt-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            GitHub stars
          </p>
          <p className="mt-1 break-all font-mono text-xs text-muted-foreground">
            {AGRO_REPO}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={OFFERING_URLS.openSource}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            <FaStar className="h-4 w-4" aria-hidden="true" />
            Star on GitHub
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={GITHUB_ORG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            <FaGithub className="h-4 w-4" aria-hidden="true" />
            All Mifune projects
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
