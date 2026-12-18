"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import ConsoleStartButton from "@/components/ConsoleStartButton";
import { monthlyPlansEnabled } from "@/config/features";
import { OFFERING_URLS } from "@/config/offerings";
import { compareStartPath, consoleStartLink } from "@/config/pricing-copy";
import type { Contact } from "@/types";
import { apiClient } from "@/utils/client";

type Status = "idle" | "loading" | "success" | "error";

const fieldClassName =
  "min-h-11 w-full min-w-0 rounded-xl border border-oh-rule bg-oh-paper px-4 py-3 font-montserrat text-base text-oh-ink placeholder:text-oh-ink/50 transition-colors hover:border-green-500/40 focus-visible:border-oh-focus focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus disabled:cursor-not-allowed disabled:opacity-60";

type CTASectionProps = {
  referrer?: string;
  freeHoursFirst?: boolean;
  freeHoursLink?: { href: string; label: string } | null;
  hideSupportLink?: boolean;
};

export default function CTASection({
  referrer = "agro-deployment-form",
  freeHoursFirst = false,
  freeHoursLink = { href: OFFERING_URLS.pricing, label: "See pricing" },
  hideSupportLink = false,
}: CTASectionProps) {
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [Phone, setPhone] = useState("");
  const [Message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const resultRef = useRef<HTMLDivElement>(null);
  const submittingRef = useRef(false);

  const loading = status === "loading";
  const successful = status === "success";
  const controlsDisabled = loading || successful;

  useEffect(() => {
    if (status === "success" || status === "error") {
      resultRef.current?.focus();
    }
  }, [status]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submittingRef.current || successful) {
      return;
    }

    submittingRef.current = true;
    setStatus("loading");

    const payload: Contact = {
      Name,
      Email,
      Phone,
      Message,
      Referrer: referrer,
    };

    try {
      const response = await apiClient.contactFormSubmit(payload);
      setStatus(response.ok ? "success" : "error");
    } catch {
      setStatus("error");
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <section
      id="deploy"
      aria-labelledby="deployment-heading"
      className="relative scroll-mt-24 overflow-hidden border-y border-oh-rule bg-oh-paper px-4 py-20 text-oh-ink sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--oh-rule)_1px,transparent_1px),linear-gradient(to_bottom,var(--oh-rule)_1px,transparent_1px)] bg-size-[32px_32px] opacity-20"
      />

      <div className="relative mx-auto grid min-w-0 max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-12">
        <div className="min-w-0">
          {freeHoursFirst ? (
            <div className="mb-8 rounded-2xl border border-green-500/45 bg-green-500/12 p-5 shadow-md shadow-black/5 ring-1 ring-green-500/20 dark:shadow-black/35 sm:p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-oh-accent">
                Start in minutes · 12 free hours
              </p>
              <p className="mt-2 font-montserrat text-base font-semibold leading-relaxed text-oh-ink sm:text-lg">
                {compareStartPath(monthlyPlansEnabled())}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <ConsoleStartButton
                  link={consoleStartLink()}
                  variant="secondary"
                />
                {freeHoursLink ? (
                  <Link
                    href={freeHoursLink.href}
                    className="inline-flex min-h-11 items-center gap-1.5 font-montserrat text-sm font-semibold text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-oh-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
                  >
                    {freeHoursLink.label}
                    <ArrowRight
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                ) : null}
              </div>
            </div>
          ) : null}
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-oh-ink/70">
            Forward-deployed support
          </p>
          <h2
            id="deployment-heading"
            className="text-balance font-montserrat text-3xl font-bold leading-tight tracking-tight text-oh-ink sm:text-4xl sm:leading-none"
          >
            Discuss your deployment.
          </h2>
          <p className="mt-4 max-w-xl font-montserrat text-base leading-relaxed text-oh-ink/75">
            Tell us about your repos and harnesses. We reply within 24 hours.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
            <a
              href={`mailto:${OFFERING_URLS.supportEmail}`}
              className="inline-flex min-h-11 items-center gap-2 font-montserrat font-medium text-oh-ink transition-colors hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
            >
              <Mail className="h-4 w-4 text-oh-accent" aria-hidden="true" />
              {OFFERING_URLS.supportEmail}
            </a>
            {!hideSupportLink ? (
              <Link
                href={OFFERING_URLS.support}
                className="inline-flex min-h-11 items-center gap-1.5 font-montserrat font-semibold text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-oh-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
              >
                Engineering support
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            ) : null}
          </div>
        </div>

        <div className="min-w-0 space-y-5 rounded-2xl border border-oh-rule bg-oh-raised p-5 shadow-md shadow-black/5 ring-1 ring-oh-rule/60 dark:shadow-black/35 sm:p-7">
          {status === "success" ? (
            <div
              ref={resultRef}
              role="status"
              aria-live="polite"
              tabIndex={-1}
              className="wrap-break-word rounded-xl border border-green-500/40 bg-green-500/10 px-4 py-4 font-montserrat text-sm leading-relaxed text-(--oh-success-text) focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
            >
              Thanks — we received your deployment request. We’ll reply to{" "}
              {Email} within 24 hours.
            </div>
          ) : null}

          {status === "error" ? (
            <div
              ref={resultRef}
              role="alert"
              tabIndex={-1}
              className="wrap-break-word rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-4 font-montserrat text-sm leading-relaxed text-red-700 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus dark:text-red-300"
            >
              Something went wrong. Please try again, or email{" "}
              <a
                href={`mailto:${OFFERING_URLS.supportEmail}`}
                className="font-semibold underline underline-offset-4 hover:text-oh-accent-raised"
              >
                {OFFERING_URLS.supportEmail}
              </a>
              .
            </div>
          ) : null}

          <form
            aria-labelledby="deployment-heading"
            aria-busy={loading}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <span className="sr-only" role="status" aria-live="polite">
              {loading ? "Sending your deployment request." : ""}
            </span>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="deployment-name"
                  className="mb-1.5 block font-montserrat text-sm font-medium text-oh-ink"
                >
                  Name{" "}
                  <span className="font-normal text-oh-muted">(required)</span>
                </label>
                <input
                  id="deployment-name"
                  name="Name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Jane Smith"
                  value={Name}
                  onChange={(event) => setName(event.target.value)}
                  disabled={controlsDisabled}
                  className={fieldClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="deployment-email"
                  className="mb-1.5 block font-montserrat text-sm font-medium text-oh-ink"
                >
                  Work email{" "}
                  <span className="font-normal text-oh-muted">(required)</span>
                </label>
                <input
                  id="deployment-email"
                  name="Email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="jane@company.com"
                  value={Email}
                  onChange={(event) => setEmail(event.target.value)}
                  disabled={controlsDisabled}
                  className={fieldClassName}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="deployment-phone"
                className="mb-1.5 block font-montserrat text-sm font-medium text-oh-ink"
              >
                Phone{" "}
                <span className="font-normal text-oh-muted">(optional)</span>
              </label>
              <input
                id="deployment-phone"
                name="Phone"
                type="tel"
                autoComplete="tel"
                placeholder="+1 (555) 000-0000"
                value={Phone}
                onChange={(event) => setPhone(event.target.value)}
                disabled={controlsDisabled}
                className={fieldClassName}
              />
            </div>

            <div>
              <label
                htmlFor="deployment-message"
                className="mb-1.5 block font-montserrat text-sm font-medium text-oh-ink"
              >
                What are you planning to deploy?{" "}
                <span className="font-normal text-oh-muted">(required)</span>
              </label>
              <textarea
                id="deployment-message"
                name="Message"
                rows={3}
                required
                placeholder="Your repos, harnesses, and where you want help."
                value={Message}
                onChange={(event) => setMessage(event.target.value)}
                disabled={controlsDisabled}
                className={`${fieldClassName} resize-y`}
              />
            </div>

            <button
              type="submit"
              disabled={controlsDisabled}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-oh-solid px-6 py-3 font-montserrat text-base font-semibold text-black transition-colors hover:bg-green-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-oh-raised disabled:cursor-not-allowed disabled:opacity-60"
            >
              {successful
                ? "Request sent"
                : loading
                  ? "Sending…"
                  : "Discuss my deployment"}
            </button>

            <p className="text-center font-montserrat text-xs leading-relaxed text-oh-muted">
              No spam. We use your details only to reply.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
