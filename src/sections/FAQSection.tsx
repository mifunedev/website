"use client";

import { Fragment, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ExternalLink } from "lucide-react";
import { OFFERING_URLS } from "@/config/offerings";
import { type Faq } from "@/data/faqs";

type ReferenceLink = {
  label: string;
  href: string;
  external?: boolean;
};

type InlineRule = {
  match: string;
  href: string;
  external?: boolean;
};

const INLINE_RULES: InlineRule[] = [
  { match: "mifune.dev/docs/agro/intro", href: "/docs/agro/intro" },
  { match: "mifune.dev/pricing", href: "/pricing" },
  {
    match: "github.com/mifunedev/agro",
    href: OFFERING_URLS.openSource,
    external: true,
  },
  {
    match: "console.mifune.dev",
    href: OFFERING_URLS.console,
    external: true,
  },
  { match: "hello@mifune.dev", href: "mailto:hello@mifune.dev", external: true },
  {
    match: "Claude Code, Codex, Pi",
    href: "/docs/agro/harnesses/overview",
  },
  {
    match: "forward-deployed engineering support",
    href: "/services",
  },
  {
    match: "Forward-deployed support",
    href: "/services",
  },
  {
    match: "manual snapshots",
    href: "/docs/console/snapshots",
  },
  {
    match: "Spend alerts",
    href: "/pricing#billing-mechanics-heading",
  },
];

const FAQ_LINKS: Record<string, ReferenceLink[]> = {
  "What is AGRO?": [
    { label: "AGRO docs", href: "/docs/agro/intro" },
    { label: "Supported harnesses", href: "/docs/agro/harnesses/overview" },
  ],
  "What problem does it solve?": [
    { label: "AGRO docs", href: "/docs/agro/intro" },
    { label: "GitHub", href: OFFERING_URLS.openSource, external: true },
  ],
  "What does Mifune provide?": [
    { label: "Mifune Console", href: OFFERING_URLS.console, external: true },
    { label: "Engineering support", href: "/services" },
  ],
  "How do the Mifune Console and open source differ?": [
    { label: "See pricing", href: "/pricing" },
    { label: "Compare providers", href: "/pricing/compare" },
  ],
  "What is a brain and hands setup?": [
    { label: "Brain and hands docs", href: "/docs/console/nodes#brain-and-hands" },
    { label: "Node lifecycle", href: "/docs/console/nodes#lifecycle" },
  ],
  "When should I use engineering support?": [
    { label: "Engineering support", href: "/services" },
  ],
  "How do I start?": [
    { label: "Open Console", href: OFFERING_URLS.console, external: true },
    { label: "AGRO docs", href: "/docs/agro/intro" },
  ],
  "How do I control spend?": [
    { label: "Budget controls", href: "/pricing#billing-mechanics-heading" },
    { label: "Billing docs", href: "/docs/console/billing" },
  ],
  "Is AI usage included?": [
    { label: "Supported harnesses", href: "/docs/agro/harnesses/overview" },
  ],
  "Are manual snapshots included?": [
    { label: "Snapshots docs", href: "/docs/console/snapshots" },
  ],
  "Do I need an SSH key?": [
    { label: "Connecting docs", href: "/docs/console/connect" },
  ],
};

const inlineLinkClassName =
  "font-medium text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus";

const pillLinkClassName =
  "inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-background/70 px-3 py-1.5 font-montserrat text-xs font-semibold text-foreground transition-colors hover:border-green-500/50 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus";

function renderInlineLink(rule: InlineRule, key: string): ReactNode {
  if (rule.external) {
    const isMailto = rule.href.startsWith("mailto:");
    return (
      <a
        key={key}
        href={rule.href}
        target={isMailto ? undefined : "_blank"}
        rel={isMailto ? undefined : "noopener noreferrer"}
        className={inlineLinkClassName}
      >
        {rule.match}
      </a>
    );
  }
  return (
    <Link key={key} href={rule.href} className={inlineLinkClassName}>
      {rule.match}
    </Link>
  );
}

function renderFaqAnswer(answer: string): ReactNode {
  let nodes: ReactNode[] = [answer];

  for (const rule of INLINE_RULES) {
    const next: ReactNode[] = [];
    nodes.forEach((node, nodeIndex) => {
      if (typeof node !== "string" || !node.includes(rule.match)) {
        next.push(node);
        return;
      }
      const parts = node.split(rule.match);
      parts.forEach((part, partIndex) => {
        if (part) next.push(part);
        if (partIndex < parts.length - 1) {
          next.push(
            renderInlineLink(rule, `${rule.match}-${nodeIndex}-${partIndex}`),
          );
        }
      });
    });
    nodes = next;
  }

  return nodes.map((node, i) => <Fragment key={i}>{node}</Fragment>);
}

function FAQItem({
  faq,
  index,
  idPrefix,
}: {
  faq: Faq;
  index: number;
  idPrefix: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerId = `${idPrefix}-${index}-trigger`;
  const panelId = `${idPrefix}-${index}-panel`;
  const links = FAQ_LINKS[faq.question];

  return (
    <div className="border-b border-border last:border-0">
      <h3>
        <button
          id={triggerId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
          className="flex min-h-11 w-full items-center justify-between gap-4 py-5 text-left font-montserrat text-base font-semibold text-foreground transition-colors hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-oh-focus sm:text-lg"
        >
          <span>{faq.question}</span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        hidden={!isOpen}
        className="pb-6 pr-4 sm:pr-8"
      >
        <p className="max-w-3xl font-montserrat text-[0.95rem] leading-7 text-muted-foreground sm:text-base">
          {renderFaqAnswer(faq.answer)}
        </p>
        {links && links.length > 0 ? (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {links.map((item) =>
              item.external ? (
                <a
                  key={item.href + item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={pillLinkClassName}
                >
                  <span>{item.label}</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0 text-oh-accent"
                    aria-hidden="true"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  className={pillLinkClassName}
                >
                  <span>{item.label}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-oh-accent"
                    aria-hidden="true"
                  />
                </Link>
              ),
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

type FAQSectionProps = {
  faqs: Faq[];
  eyebrow: string;
  heading: string;
  subheading?: string;
  idPrefix: string;
};

export default function FAQSection({
  faqs,
  eyebrow,
  heading,
  subheading,
  idPrefix,
}: FAQSectionProps) {
  return (
    <section
      id="faq"
      className="relative scroll-mt-24 bg-background px-4 py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-4 font-montserrat text-sm font-medium uppercase tracking-[0.22em] text-oh-accent">
            {eyebrow}
          </p>
          <h2 className="text-balance font-montserrat text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            {heading}
          </h2>
          {subheading ? (
            <p className="mx-auto mt-5 max-w-2xl font-montserrat text-lg text-muted-foreground">
              {subheading}
            </p>
          ) : null}
        </div>

        <div className="rounded-2xl border border-border bg-card px-5 sm:px-8">
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.question}
              faq={faq}
              index={index}
              idPrefix={idPrefix}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
