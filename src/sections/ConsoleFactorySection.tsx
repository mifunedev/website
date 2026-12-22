import { ArrowRight, Check, Cpu, ExternalLink, Globe, Layers } from "lucide-react";
import Link from "next/link";
import ConsoleStartButton from "@/components/ConsoleStartButton";
import BrainAndHandsGraphic from "@/components/mocks/BrainAndHandsGraphic";
import { demosPlaylistUrl } from "@/config/demos";
import { homeFactoryCopy } from "@/config/pricing-copy";

const {
  eyebrow,
  heading,
  lead,
  roles,
  links,
  cta,
} = homeFactoryCopy();

const ROLE_ICONS = {
  Brain: Cpu,
  Hands: Layers,
  Ship: Globe,
} as const;

const linkClassName =
  "inline-flex min-h-11 items-center gap-2 font-montserrat text-base font-semibold text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-oh-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default function ConsoleFactorySection() {
  const demosUrl = demosPlaylistUrl();

  return (
    <section
      id="agents"
      className="relative scroll-mt-20 overflow-x-clip border-y border-oh-rule bg-oh-paper px-4 py-16 text-oh-ink sm:py-20"
      aria-labelledby="console-factory-heading"
    >
      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
            {eyebrow}
          </p>
          <h2
            id="console-factory-heading"
            className="text-balance font-montserrat text-3xl font-bold leading-tight tracking-tight text-oh-ink sm:text-5xl sm:leading-none"
          >
            {heading}
          </h2>
          <p className="mt-4 font-montserrat text-lg leading-relaxed text-oh-muted sm:text-xl">
            {lead}
          </p>
        </div>

        <BrainAndHandsGraphic />

        <ol className="mt-8 grid list-none gap-5 p-0 md:grid-cols-3">
          {roles.map((role, index) => {
            const Icon =
              ROLE_ICONS[role.title as keyof typeof ROLE_ICONS] ?? Cpu;
            return (
              <li
                key={role.title}
                className="relative flex flex-col rounded-2xl border border-oh-rule bg-oh-raised p-6 text-oh-ink shadow-md shadow-black/5 ring-1 ring-oh-rule/60 transition-all hover:-translate-y-0.5 hover:border-green-500/45 hover:shadow-lg motion-reduce:transition-none motion-reduce:transform-none dark:shadow-black/35"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-green-500/40 bg-green-500/15 text-oh-accent"
                      aria-hidden="true"
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="font-mono text-xs font-semibold tracking-wider text-oh-ink/70">
                      {role.step}
                    </span>
                  </div>
                  <span className="rounded-full border border-oh-rule bg-oh-paper px-2.5 py-1 font-mono text-xs font-medium text-oh-ink/80">
                    {role.badge}
                  </span>
                </div>

                <h3 className="mt-5 font-montserrat text-xl font-bold text-oh-ink">
                  {role.title}
                </h3>
                <p className="mt-2 font-montserrat text-sm leading-relaxed text-oh-ink/75 sm:text-base">
                  {role.description}
                </p>

                <ul className="mt-5 flex flex-col gap-2 border-t border-oh-rule pt-4">
                  {role.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-montserrat text-sm text-oh-ink"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-oh-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {index < roles.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-4 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-oh-rule bg-oh-paper text-oh-accent shadow-xs md:flex"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-8">
          <ConsoleStartButton link={cta} />
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={linkClassName}>
              {link.label}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          ))}
          {demosUrl ? (
            <a
              href={demosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClassName}
            >
              Watch demos on YouTube
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
