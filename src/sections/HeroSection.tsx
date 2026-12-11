"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Copy, ExternalLink } from "lucide-react";
import { monthlyPlansEnabled } from "@/config/features";
import { OFFERING_URLS } from "@/config/offerings";
import { homeConsoleCard } from "@/config/pricing-copy";

const INSTALL_COMMAND = "curl -fsSL https://mifune.dev/install.sh | bash";

const InstallCommand = () => {
  const [copied, setCopied] = useState(false);

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex w-full min-w-0 items-center gap-2 overflow-hidden rounded-xl border border-green-500/40 bg-card/90 py-2 pl-3 pr-2 text-left shadow-lg sm:gap-3 sm:pl-4">
      <span aria-hidden="true" className="shrink-0 font-mono text-xs text-oh-accent sm:text-sm">
        $
      </span>
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-foreground [scrollbar-width:thin] sm:text-sm md:text-base">
        {INSTALL_COMMAND}
      </code>
      <button
        type="button"
        onClick={copyCommand}
        className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-border px-3 font-montserrat text-sm font-medium text-muted-foreground transition-colors hover:border-green-500/50 hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
      >
        {copied ? (
          <Check className="h-4 w-4 text-oh-accent" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
        <span className="sr-only sm:hidden">
          {copied ? "Copied install command" : "Copy install command"}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Install command copied to clipboard" : ""}
      </span>
    </div>
  );
};

const cardClassName =
  "flex min-w-0 flex-col rounded-2xl border p-5 text-left shadow-lg sm:p-6";

const cardTagClassName =
  "font-mono text-xs font-semibold uppercase tracking-[0.18em] text-oh-accent";

const cardHeadingClassName =
  "mt-2 font-montserrat text-2xl font-bold text-foreground";

const cardTextClassName =
  "mt-3 font-montserrat text-base leading-relaxed text-muted-foreground";

const focusRingClassName =
  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const HeroSection = () => {
  const consoleCard = homeConsoleCard(monthlyPlansEnabled());

  return (
    <section className="relative flex min-w-0 max-w-full flex-col overflow-x-clip px-4 pb-16 pt-24 sm:pt-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,transparent_65%,hsl(var(--background))_100%),linear-gradient(to_right,#80808024_1px,transparent_1px),linear-gradient(to_bottom,#80808024_1px,transparent_1px)] bg-size-[100%_100%,24px_24px,24px_24px]" />
      <div className="absolute left-1/2 top-1/4 h-112 w-[min(50rem,100%)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(34,197,94,0.16),rgba(16,185,129,0.07)_55%,transparent)]" />

      <div className="relative mx-auto grid w-full min-w-0 max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="min-w-0 max-w-full text-center lg:text-left">
          <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
            Coding-agent workspaces
          </p>
          <h1 className="mb-6 text-balance font-montserrat text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl sm:leading-none lg:text-6xl lg:leading-none">
            A portable home for autonomous coding agents.
          </h1>

          <p className="mx-auto max-w-2xl font-montserrat text-lg leading-relaxed text-muted-foreground lg:mx-0 lg:text-xl lg:leading-7">
            Run Claude Code, Codex, Pi, or any harness in an isolated workspace
            that keeps working after you disconnect.
          </p>
        </div>

        <div className="grid min-w-0 gap-4 md:grid-cols-2 lg:grid-cols-1">
          <article
            aria-labelledby="hero-console-heading"
            className={`${cardClassName} border-green-500/40 bg-green-500/10`}
          >
            <p className={cardTagClassName}>Managed</p>
            <h2 id="hero-console-heading" className={cardHeadingClassName}>
              Mifune Console
            </h2>
            <p className={cardTextClassName}>{consoleCard.summary}</p>
            <p className="mt-2 font-montserrat text-base font-semibold leading-relaxed text-foreground">
              {consoleCard.price}
            </p>
            <p className="mt-2 font-montserrat text-base leading-relaxed text-muted-foreground">
              Bring your own AI account; no token markup.
            </p>
            <div className="mt-auto flex flex-col gap-3 pt-5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={OFFERING_URLS.cloud}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-oh-solid px-6 py-3 text-center font-montserrat text-base font-semibold text-black shadow-lg transition-colors hover:bg-green-400 sm:w-auto ${focusRingClassName}`}
              >
                Request Free Beta
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <Link
                href={OFFERING_URLS.pricing}
                className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 font-montserrat text-base font-semibold text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-foreground sm:w-auto ${focusRingClassName}`}
              >
                See pricing
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article
            aria-labelledby="hero-agro-heading"
            className={`${cardClassName} border-border bg-card/90`}
          >
            <p className={cardTagClassName}>Self-hosted</p>
            <h2 id="hero-agro-heading" className={cardHeadingClassName}>
              AGRO open source
            </h2>
            <p className={cardTextClassName}>
              You run it on a laptop or a VM. Apache-2.0, free.
            </p>
            <div className="mt-auto flex flex-col gap-3 pt-5">
              <InstallCommand />
              <a
                href={OFFERING_URLS.openSource}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-6 py-3 text-center font-montserrat text-base font-medium text-foreground transition-colors hover:border-green-500/50 hover:bg-green-500/5 sm:w-auto sm:self-start ${focusRingClassName}`}
              >
                View on GitHub
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
