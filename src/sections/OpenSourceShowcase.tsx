"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Box,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Laptop,
} from "lucide-react";
import { FaGithub, FaStar } from "react-icons/fa";
import { OFFERING_URLS } from "@/config/offerings";
import { GITHUB_ORG_URL, type FlagshipRepo } from "@/lib/github";

const AGRO_REPO = "mifunedev/agro";

const WORKSPACE_REPOS = [
  {
    path: "~/projects/acme/api",
    branch: "feat/auth",
    tag: "worktree",
    note: "Isolated Node & Postgres toolchain · parallel branch",
    active: true,
  },
  {
    path: "~/projects/acme/web",
    branch: "feat/pricing",
    tag: "worktree",
    note: "Independent Next.js dev server · zero branch collisions",
    active: true,
  },
  {
    path: "~/projects/acme/infra",
    branch: "main",
    tag: "clean",
    note: "Ready for a new worktree or agent session",
    active: false,
  },
] as const;

const PILLARS = [
  {
    icon: Box,
    title: "Isolated",
    detail: "Toolchains stay off your host.",
  },
  {
    icon: GitBranch,
    title: "Parallel",
    detail: "Worktrees keep branches apart.",
  },
  {
    icon: Laptop,
    title: "Portable",
    detail: "Same setup on laptop or cloud VM.",
  },
] as const;

const linkClassName =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background/80 px-4 py-2.5 font-montserrat text-sm font-medium text-foreground transition-colors hover:border-green-500/40 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default function OpenSourceShowcase({
  repos,
}: {
  repos: FlagshipRepo[];
}) {
  const [selectedPath, setSelectedPath] = useState<string>(
    WORKSPACE_REPOS[0].path,
  );
  const reduceMotion = useReducedMotion();
  const selectedRepo =
    WORKSPACE_REPOS.find((repo) => repo.path === selectedPath) ??
    WORKSPACE_REPOS[0];
  const agroRepo = repos.find((repo) => repo.fullName === AGRO_REPO);
  const starCount = agroRepo?.starsVerified
    ? agroRepo.stars.toLocaleString("en-US")
    : "Count unavailable";

  return (
    <section
      id="open-source"
      aria-labelledby="open-source-heading"
      className="relative scroll-mt-20 border-b border-oh-rule bg-oh-paper/40 px-4 py-16 text-foreground sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
            Open-source foundation · Apache-2.0
          </p>
          <h2
            id="open-source-heading"
            className="text-balance font-montserrat text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl sm:leading-none"
          >
            One workspace. Any repo. Built in public.
          </h2>
        </div>

        <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-md shadow-black/5 ring-1 ring-border/70 dark:shadow-black/35 sm:p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-foreground">
                  <FolderGit2
                    className="h-4 w-4 text-oh-accent"
                    aria-hidden="true"
                  />
                  ~/projects/&lt;owner&gt;/&lt;repo&gt;
                </span>
                <span className="rounded-full border border-border bg-muted/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground/80">
                  Click a repo
                </span>
              </div>

              <ul className="mt-3 flex list-none flex-col gap-2 p-0">
                {WORKSPACE_REPOS.map((repo) => {
                  const isSelected = repo.path === selectedRepo.path;
                  return (
                    <li key={repo.path}>
                      <button
                        type="button"
                        onClick={() => setSelectedPath(repo.path)}
                        aria-pressed={isSelected}
                        className={`flex min-h-11 w-full flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left shadow-2xs transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus ${
                          isSelected
                            ? "border-green-500/55 bg-background ring-1 ring-green-500/20"
                            : "border-border/90 bg-background/90 hover:border-green-500/40 dark:bg-background/75"
                        }`}
                      >
                        <span className="font-mono text-xs font-semibold text-foreground sm:text-sm">
                          {repo.path}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-medium text-foreground/75">
                            {repo.branch}
                          </span>
                          <span
                            className={`rounded-full border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                              repo.active
                                ? "border-green-500/40 bg-green-500/15 text-oh-accent"
                                : "border-border bg-muted/70 text-foreground/80"
                            }`}
                          >
                            {repo.tag}
                          </span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <motion.p
                key={selectedRepo.path}
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="mt-3 rounded-lg border border-border/80 bg-muted/45 px-3 py-2 font-mono text-xs text-foreground/80"
              >
                {selectedRepo.note}
              </motion.p>
            </div>

            <ul className="mt-5 grid list-none gap-3 border-t border-border pt-4 p-0 sm:grid-cols-3">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <li key={pillar.title} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-oh-accent"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-montserrat text-sm font-semibold text-foreground">
                        {pillar.title}
                      </p>
                      <p className="font-montserrat text-xs leading-relaxed text-foreground/75">
                        {pillar.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-md shadow-black/5 ring-1 ring-border/70 transition-colors hover:border-green-500/40 dark:shadow-black/35">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-foreground/70">
                {AGRO_REPO}
              </p>
              <div className="mt-4 flex items-baseline gap-3">
                <p className="flex items-center gap-2 font-montserrat text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  <FaStar
                    className="h-7 w-7 shrink-0 text-green-500"
                    aria-hidden="true"
                  />
                  <span>{starCount}</span>
                </p>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/70">
                  GitHub stars
                </span>
              </div>
              <p className="mt-4 font-montserrat text-sm leading-relaxed text-foreground/75">
                Inspect the AGRO harness, Docker runtime, and skills on GitHub.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
              <a
                href={OFFERING_URLS.openSource}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClassName}
              >
                <FaStar className="h-4 w-4 text-green-500" aria-hidden="true" />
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
        </div>
      </div>
    </section>
  );
}
