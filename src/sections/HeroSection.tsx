"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Copy, ExternalLink, Headphones } from "lucide-react";
import { OFFERING_URLS } from "@/config/offerings";

const INSTALL_COMMAND = "curl -fsSL https://mifune.dev/install.sh | bash";

const flowNodes = [
  {
    label: "Repository connected",
    detail: "One project linked to its workspace",
    emphasis: true,
  },
  {
    label: "Workspace isolated",
    detail: "Persistent environment; tools stay off host",
    emphasis: false,
  },
  {
    label: "Agent launched",
    detail: "Your preferred coding CLI runs inside the workspace",
    emphasis: false,
  },
  {
    label: "Operator chooses",
    detail: "Mifune Console or self-hosted",
    emphasis: true,
  },
] as const;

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
    <div className="mx-auto mb-3 flex w-full min-w-0 max-w-2xl items-center gap-2 overflow-hidden rounded-xl border border-green-500/40 bg-card/90 py-2 pl-3 pr-2 text-left shadow-lg sm:gap-3 sm:pl-4 lg:mx-0">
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

const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-svh min-w-0 max-w-full flex-col overflow-x-clip px-4 pb-16 pt-28 sm:pt-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,transparent_65%,hsl(var(--background))_100%),linear-gradient(to_right,#80808024_1px,transparent_1px),linear-gradient(to_bottom,#80808024_1px,transparent_1px)] bg-size-[100%_100%,24px_24px,24px_24px]" />
      <div className="absolute left-1/2 top-1/4 h-112 w-[min(50rem,100%)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(34,197,94,0.16),rgba(16,185,129,0.07)_55%,transparent)]" />

      <div className="relative mx-auto my-auto grid w-full min-w-0 max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="min-w-0 max-w-full text-center lg:text-left">
          <h1 className="mb-6 text-balance font-montserrat text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl sm:leading-none lg:text-6xl lg:leading-none">
            A portable home for autonomous coding agents.
          </h1>

          <p className="mx-auto mb-8 max-w-2xl font-montserrat text-lg leading-relaxed text-muted-foreground lg:mx-0 lg:text-xl lg:leading-7">
            Persistent workspaces for Claude Code, Codex, Pi, or any harness:
            isolated, and still working after you disconnect. Self-host it, or
            start free in your browser.
          </p>

          <p className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Install AGRO in one line
          </p>

          <InstallCommand />

          <a
            href={OFFERING_URLS.cloud}
            target="_blank"
            rel="noopener noreferrer"
            className="decoration-current/40 mb-6 inline-flex min-h-11 w-full min-w-0 max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-md px-1 text-pretty font-montserrat text-sm font-semibold text-oh-accent underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus lg:w-auto lg:justify-start"
          >
            <span className="min-w-0 text-wrap wrap-break-word">
              Or try the Mifune Console in your browser at console.mifune.dev
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>

          <div className="mb-3 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <a
              href={OFFERING_URLS.cloud}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-oh-solid px-7 py-3 text-center font-montserrat text-base font-semibold text-black shadow-lg transition-colors hover:bg-green-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Start your free workspace
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={OFFERING_URLS.openSource}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-7 py-3 text-center font-montserrat text-base font-medium text-foreground transition-colors hover:border-green-500/50 hover:bg-green-500/5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Self-host AGRO on GitHub
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          <p className="mb-5 font-mono text-xs leading-relaxed text-muted-foreground sm:text-sm sm:leading-5">
            Free for personal accounts · No card · No SSH key
          </p>

          <a
            href={OFFERING_URLS.support}
            className="decoration-current/40 inline-flex min-h-11 w-full min-w-0 max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-md px-1 text-pretty font-montserrat text-sm font-semibold text-oh-accent underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus lg:w-auto lg:justify-start"
          >
            <Headphones className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="min-w-0 text-wrap wrap-break-word">
              Need hands-on help? Explore Mifune engineering support
            </span>
          </a>

          <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground sm:text-sm sm:leading-5">
            Apache-2.0 · Agent Governance Runtime Orchestrator · works with any
            coding harness
          </p>
        </div>

        <motion.figure
          initial={shouldReduceMotion ? false : { opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={
            shouldReduceMotion ? { duration: 0 } : { duration: 0.6, delay: 0.3 }
          }
          className="relative mx-auto w-full min-w-0 max-w-xl overflow-x-clip px-1 pb-12 pt-5 sm:px-5 sm:pb-10 lg:overflow-visible lg:px-0 lg:py-7"
          aria-labelledby="cloud-operating-model-caption"
        >
          <div
            className="pointer-events-none absolute -inset-4 bg-[radial-gradient(closest-side,rgba(34,197,94,0.2),rgba(16,185,129,0.1)_60%,transparent)] sm:-inset-8"
            aria-hidden="true"
          />

          <div aria-hidden="true" className="relative z-10 min-w-0">
            <div className="relative mx-1 overflow-hidden rounded-2xl border border-border bg-card/95 shadow-[0_28px_80px_-30px_rgba(0,0,0,0.72)] sm:mx-4 lg:mx-0">
              <div className="flex min-h-11 min-w-0 items-center gap-2 border-b border-border px-4 py-3">
                <span className="h-3 w-3 shrink-0 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 shrink-0 rounded-full bg-yellow-500/80" />
                <span className="h-3 w-3 shrink-0 rounded-full bg-green-500/80" />
                <span className="ml-2 min-w-0 truncate font-mono text-[11px] text-muted-foreground sm:text-xs">
                  agro-flow.mifune
                </span>
              </div>

              <div className="space-y-0 p-3 sm:p-6">
                {flowNodes.map((node, index) => (
                  <div key={node.label}>
                    <motion.div
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, x: -20 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 0.5,
                              delay: 0.6 + index * 0.2,
                            }
                      }
                      className={`flex min-w-0 items-center gap-4 rounded-xl border bg-green-500/5 p-4 ${
                        node.emphasis
                          ? "border-green-500/50"
                          : "border-green-500/30"
                      }`}
                    >
                      <span className="relative shrink-0">
                        <svg
                          className="h-5 w-5 text-green-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {index === 0 ? (
                          <span className="absolute -right-1 -top-1 flex h-2 w-2">
                            {!shouldReduceMotion ? (
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                            ) : null}
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                          </span>
                        ) : null}
                      </span>
                      <span className="min-w-0">
                        <span className="block wrap-break-word font-montserrat text-sm font-semibold text-foreground">
                          {node.label}
                        </span>
                        <span className="mt-0.5 block wrap-break-word font-montserrat text-xs leading-relaxed text-muted-foreground">
                          {node.detail}
                        </span>
                      </span>
                    </motion.div>
                    {index < flowNodes.length - 1 ? (
                      <div className="ml-6 flex h-4 items-center">
                        <div className="h-full w-px bg-border" />
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.5, delay: 1.4 }
              }
              className="absolute bottom-0 left-0 rounded-xl border border-border bg-card px-4 py-2 shadow-lg sm:-left-1 lg:-bottom-4 lg:-left-4"
            >
              <p className="font-montserrat text-xs font-medium text-muted-foreground">
                Workspace
              </p>
              <p className="font-montserrat text-lg font-bold text-oh-accent">
                Isolated
              </p>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.5, delay: 1.6 }
              }
              className="absolute right-0 top-0 rounded-xl border border-border bg-card px-4 py-2 shadow-lg sm:-right-1 lg:-right-4 lg:-top-4"
            >
              <p className="font-montserrat text-xs font-medium text-muted-foreground">
                Coding agent
              </p>
              <p className="font-montserrat text-lg font-bold text-oh-accent">
                Your choice
              </p>
            </motion.div>
          </div>

          <figcaption id="cloud-operating-model-caption" className="sr-only">
            AGRO workspace flow: one repository connects to a
            persistent, isolated workspace, the operator launches a
            preferred coding agent inside it, and chooses the Mifune Console
            or self-hosting.
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
};

export default HeroSection;
