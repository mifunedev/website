import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ConsoleStartButton from "@/components/ConsoleStartButton";
import { homeFactoryCopy, START_PATH_NOTE } from "@/config/pricing-copy";

const { eyebrow, heading, lead, roles, links, cta } = homeFactoryCopy();

const linkClassName =
  "inline-flex min-h-11 items-center gap-2 font-montserrat text-base font-semibold text-oh-accent underline decoration-current/40 underline-offset-4 transition-colors hover:text-oh-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default function ConsoleFactorySection() {
  return (
    <section
      className="relative border-b border-oh-rule bg-oh-paper px-4 py-20 text-oh-ink sm:py-24"
      aria-labelledby="console-factory-heading"
    >
      <div className="relative mx-auto max-w-6xl">
        <p className="mb-4 font-montserrat text-sm font-medium uppercase tracking-[0.22em] text-oh-accent">
          {eyebrow}
        </p>
        <h2
          id="console-factory-heading"
          className="max-w-3xl text-balance font-montserrat text-4xl font-bold leading-tight tracking-tight text-oh-ink sm:text-5xl sm:leading-none"
        >
          {heading}
        </h2>
        <p className="mt-5 max-w-3xl font-montserrat text-lg leading-relaxed text-oh-muted sm:text-xl">
          {lead}
        </p>

        <ol className="mt-10 grid list-none gap-5 p-0 md:grid-cols-3">
          {roles.map((role) => (
            <li
              key={role.title}
              className="rounded-2xl border border-oh-rule bg-oh-raised p-6 text-oh-ink"
            >
              <p className="font-montserrat text-base leading-relaxed text-oh-muted">
                <strong className="font-semibold text-oh-ink">
                  {role.title}:
                </strong>{" "}
                {role.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-8">
          <ConsoleStartButton link={cta} />
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={linkClassName}>
              {link.label}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
        <p className="mt-3 max-w-3xl font-montserrat text-sm leading-relaxed text-oh-muted">
          {START_PATH_NOTE}
        </p>
      </div>
    </section>
  );
}
