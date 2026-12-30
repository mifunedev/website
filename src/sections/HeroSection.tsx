"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import {
  FREE_TIER_STARTER_HOURS,
  TOP_UP_AMOUNTS_USD,
} from "@/config/cloud-pricing";
import { monthlyPlansEnabled } from "@/config/features";
import { OFFERING_URLS } from "@/config/offerings";
import ConsoleStartButton from "@/components/ConsoleStartButton";
import { ExplainerVideoButton } from "@/components/ExplainerVideoButton";
import { TerminalSession } from "@/components/hero-terminal/TerminalSession";
import {
  consoleStartLink,
  homeConsoleCard,
  homeFactoryCopy,
} from "@/config/pricing-copy";
import { HEADLINE_PARTS } from "@/data/headline";
import {
  AgentLogo,
  AGENTS,
  DOCS_BASE_URL,
} from "@/sections/AgentPickerSection";

const FEATURED_HARNESSES = AGENTS.slice(0, 7);
const { harnessesLabel, harnessesMoreLabel, harnessesMoreHref } =
  homeFactoryCopy();
const minTopUpUsd = TOP_UP_AMOUNTS_USD[0];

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
    <div className="flex w-full min-w-0 items-center gap-2 overflow-hidden rounded-xl border border-border bg-background/80 py-1.5 pl-3 pr-1.5 text-left sm:gap-3 sm:pl-4">
      <span
        aria-hidden="true"
        className="shrink-0 font-mono text-[0.825rem] text-oh-accent sm:text-[0.975rem]"
      >
        $
      </span>
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[0.825rem] text-foreground [scrollbar-width:thin] sm:text-[0.975rem]">
        {INSTALL_COMMAND}
      </code>
      <button
        type="button"
        onClick={copyCommand}
        className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-border px-3 font-montserrat text-[0.825rem] font-medium text-muted-foreground transition-colors hover:border-green-500/50 hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-oh-accent" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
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

const focusRingClassName =
  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const HeroSection = () => {
  const consoleCard = homeConsoleCard(monthlyPlansEnabled());

  return (
    <section
      className="hero-surface relative flex min-w-0 max-w-full flex-col overflow-x-clip bg-background pb-14 pt-24 text-foreground sm:pb-16 sm:pt-28 lg:pt-16"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,transparent_65%,hsl(var(--background))_100%),linear-gradient(to_right,#80808024_1px,transparent_1px),linear-gradient(to_bottom,#80808024_1px,transparent_1px)] bg-size-[100%_100%,24px_24px,24px_24px]" />

      <div className="relative mx-auto w-full max-w-7xl min-w-0 px-4 pt-12 lg:pb-12">
        <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(min-content,0.9fr)_minmax(0,1.1fr)]">
          <div className="motion-safe:animate-in fade-in-0 duration-420 ease-out min-w-0 max-w-full text-center lg:text-left">
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
              Mifune Console · Powered by AGRO
            </p>
            <h1 className="text-balance font-montserrat text-[min(2.25rem,13.5vw)] font-bold leading-[1.06] tracking-tight wrap-break-word text-foreground sm:text-5xl sm:leading-none lg:text-[2.75rem] lg:leading-[1.05] xl:text-[3.25rem]">
              {HEADLINE_PARTS.lead}{" "}
              <span className="inline-block">{HEADLINE_PARTS.subject}</span>{" "}
              <span className="block text-oh-accent">
                {HEADLINE_PARTS.audience}
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl font-montserrat text-lg leading-relaxed text-muted-foreground lg:mx-0">
              {consoleCard.summary}
            </p>

            <div className="mx-auto mt-5 max-w-xl rounded-xl border border-green-500/25 bg-green-500/8 px-3.5 py-3 text-left lg:mx-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-oh-accent">
                  {harnessesLabel}
                </span>
                <span className="font-montserrat text-xs text-muted-foreground">
                  BYO subscription or API key · Zero token markup
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {FEATURED_HARNESSES.map((harness) => (
                  <Link
                    key={harness.name}
                    href={`${DOCS_BASE_URL}${harness.docsPath}`}
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border bg-background/85 px-2.5 py-1 font-montserrat text-xs font-semibold text-foreground transition-colors hover:border-green-500/50 hover:text-oh-accent ${focusRingClassName}`}
                  >
                    <AgentLogo
                      logo={harness.logo}
                      size={16}
                      className="h-4 w-4"
                    />
                    <span>{harness.name}</span>
                  </Link>
                ))}
                <Link
                  href={harnessesMoreHref}
                  className={`inline-flex min-h-11 items-center gap-1 rounded-lg px-2 py-1 font-montserrat text-xs font-semibold text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-foreground ${focusRingClassName}`}
                >
                  {harnessesMoreLabel}
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
              <ConsoleStartButton link={consoleStartLink()} />
              <ExplainerVideoButton />
              <Link
                href={OFFERING_URLS.pricing}
                className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 font-montserrat text-base font-semibold text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-foreground sm:w-auto lg:px-0 xl:px-4 ${focusRingClassName}`}
              >
                See pricing
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-3 font-mono text-xs text-muted-foreground">
              Short access review · {FREE_TIER_STARTER_HOURS} free hours, no
              card · PAYG credit from ${minTopUpUsd}
            </p>
          </div>

          <TerminalSession />
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-7xl min-w-0 px-4">
        <article
          aria-labelledby="hero-agro-heading"
          className="motion-safe:animate-in fade-in-0 slide-in-from-bottom-3 duration-450 delay-180 fill-mode-backwards ease-out mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-card/85 p-4 shadow-sm sm:p-5 lg:mt-0 lg:flex-row lg:items-center lg:justify-between lg:gap-6"
        >
          <div className="min-w-0 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
                Self-hosted · Apache-2.0
              </span>
              <span aria-hidden="true" className="text-border">
                /
              </span>
              <h2
                id="hero-agro-heading"
                className="font-montserrat text-base font-bold text-foreground"
              >
                AGRO open source
              </h2>
            </div>
            <p className="mt-1 font-montserrat text-sm text-muted-foreground">
              Run the same workspace free on your own laptop or VM.
            </p>
          </div>

          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="min-w-0 flex-1">
              <InstallCommand />
            </div>
            <a
              href={OFFERING_URLS.openSource}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View AGRO on GitHub (opens in a new tab)"
              title="View AGRO on GitHub"
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background/60 text-foreground transition-colors hover:border-green-500/50 hover:bg-green-500/5 hover:text-oh-accent ${focusRingClassName}`}
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="currentColor"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
              </svg>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
};

export default HeroSection;
