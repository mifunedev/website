"use client";

import { Fragment, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, ExternalLink } from "lucide-react";
import { ConsoleLink } from "@/components/ConsoleLink";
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
    href: OFFERING_URLS.cloud,
    external: true,
  },
  { match: "support@mifune.dev", href: "mailto:support@mifune.dev", external: true },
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
    { label: "Mifune Console", href: OFFERING_URLS.cloud, external: true },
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
    { label: "Open Console", href: OFFERING_URLS.cloud, external: true },
    { label: "AGRO docs", href: "/docs/agro/intro" },
  ],
  "How does billing work?": [
    { label: "Billing docs", href: "/docs/console/billing" },
    { label: "Node lifecycle", href: "/docs/console/nodes#lifecycle" },
  ],
  "What does a node cost?": [
    { label: "Compare providers", href: "/pricing/compare" },
    { label: "Brain and hands docs", href: "/docs/console/nodes#brain-and-hands" },
  ],
  "Is there a monthly ceiling?": [
    { label: "Billing docs", href: "/docs/console/billing" },
  ],
  "How do I control spend?": [
    { label: "Budget controls", href: "/pricing#billing-mechanics-heading" },
    { label: "Auto top-up docs", href: "/docs/console/billing#set-auto-top-up" },
  ],
  "Is AI usage included?": [
    { label: "Supported harnesses", href: "/docs/agro/harnesses/overview" },
  ],
  "Do I need a card to start?": [
    { label: "Free tier docs", href: "/docs/console/free-tier" },
    { label: "Open Console", href: OFFERING_URLS.cloud, external: true },
  ],
  "Can my team try it first?": [
    { label: "Organizations docs", href: "/docs/console/organizations#invite-a-member-by-email" },
  ],
  "Are manual snapshots included?": [
    { label: "Snapshots docs", href: "/docs/console/snapshots" },
  ],
  "How does Pay-As-You-Go credit work?": [
    { label: "Billing docs", href: "/docs/console/billing" },
    { label: "Refund policy", href: OFFERING_URLS.refunds, external: true },
    { label: "Open Console", href: OFFERING_URLS.cloud, external: true },
  ],
  "What happens when my free hours run out?": [
    { label: "Free tier docs", href: "/docs/console/free-tier" },
  ],
  "Do I need an SSH key?": [
    { label: "Connecting docs", href: "/docs/console/connect" },
  ],
  "How many nodes can I run?": [
    { label: "Engineering support", href: "/services" },
  ],
};

const inlineLinkClassName =
  "font-medium text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus";

const pillLinkClassName =
  "inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border bg-background/70 px-3 py-1.5 font-montserrat text-xs font-semibold text-foreground transition-colors hover:border-green-500/50 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus";

function renderInlineLink(rule: InlineRule, key: string): ReactNode {
  if (rule.external) {
    const isMailto = rule.href.startsWith("mailto:");
    return (
      <ConsoleLink
        key={key}
        href={rule.href}
        target={isMailto ? undefined : "_blank"}
        rel={isMailto ? undefined : "noopener noreferrer"}
        className={inlineLinkClassName}
      >
        {rule.match}
      </ConsoleLink>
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
  isOpen,
  onToggle,
}: {
  faq: Faq;
  index: number;
  idPrefix: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const triggerId = `${idPrefix}-${index}-trigger`;
  const panelId = `${idPrefix}-${index}-panel`;
  const links = FAQ_LINKS[faq.question];
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={`border-b border-border transition-colors last:border-0 ${
        isOpen ? "bg-muted/25" : ""
      }`}
    >
      <h3>
        <button
          id={triggerId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-11 w-full items-center justify-between gap-4 px-5 py-5 text-left font-montserrat text-base font-semibold text-foreground transition-colors hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-oh-focus sm:px-8 sm:text-lg"
        >
          <span>{faq.question}</span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
              isOpen ? "rotate-180 text-oh-accent" : "text-foreground/65"
            }`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-6 sm:px-8 sm:pr-12">
              <p className="max-w-3xl font-montserrat text-[0.95rem] leading-7 text-foreground/80 sm:text-base">
                {renderFaqAnswer(faq.answer)}
              </p>
              {links && links.length > 0 ? (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {links.map((item) =>
                    item.external ? (
                      <ConsoleLink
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
                      </ConsoleLink>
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
          </motion.div>
        ) : null}
      </AnimatePresence>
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
  const [openIndices, setOpenIndices] = useState<Set<number>>(() => new Set([0]));
  const allOpen = openIndices.size === faqs.length && faqs.length > 0;

  const toggleIndex = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const toggleAll = () => {
    setOpenIndices(allOpen ? new Set() : new Set(faqs.map((_, i) => i)));
  };

  return (
    <section
      id="faq"
      className="relative scroll-mt-24 bg-background px-4 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 flex flex-col items-center text-center">
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
            {eyebrow}
          </p>
          <h2 className="text-balance font-montserrat text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            {heading}
          </h2>
          {subheading ? (
            <p className="mx-auto mt-4 max-w-2xl font-montserrat text-lg text-foreground/75">
              {subheading}
            </p>
          ) : null}
          <button
            type="button"
            onClick={toggleAll}
            className="mt-5 inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-3.5 py-1.5 font-mono text-xs font-semibold text-foreground/80 transition-colors hover:border-green-500/50 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
          >
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-md shadow-black/5 ring-1 ring-border/70 dark:shadow-black/35">
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.question}
              faq={faq}
              index={index}
              idPrefix={idPrefix}
              isOpen={openIndices.has(index)}
              onToggle={() => toggleIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
