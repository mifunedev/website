import type { Metadata } from "next";
import TopNavBar from "@/components/nav/TopNavBar";
import { principles } from "@/data/principles";
import FooterSection from "@/sections/FooterSection";

const PRINCIPLES_DESCRIPTION =
  "The seven Mifune principles. Each principle has a commitment, a line that it rules out, and a test.";

export const metadata: Metadata = {
  title: "Principles",
  description: PRINCIPLES_DESCRIPTION,
  alternates: {
    canonical: "/principles",
  },
  openGraph: {
    type: "website",
    url: "/principles",
    title: "Principles | Mifune",
    description: PRINCIPLES_DESCRIPTION,
    images: [
      {
        url: "/brand/mifune/og-1200x630.png",
        width: 1200,
        height: 630,
        alt: "Mifune principles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Principles | Mifune",
    description: PRINCIPLES_DESCRIPTION,
    images: ["/brand/mifune/og-1200x630.png"],
  },
};

const termClassName =
  "font-mono text-xs font-semibold uppercase tracking-[0.16em] text-oh-accent";

const detailClassName =
  "mt-2 font-montserrat text-base leading-relaxed text-foreground/80";

export default function PrinciplesPage() {
  return (
    <>
      <header>
        <TopNavBar />
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="scroll-mt-20 bg-background"
      >
        <section className="px-4 pb-16 pt-28">
          <div className="mx-auto max-w-6xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-oh-accent">
              Principles
            </p>
            <h1 className="mt-3 text-balance font-montserrat text-4xl font-bold leading-[1.08] tracking-tight text-foreground md:text-5xl md:leading-none">
              Mifune principles
            </h1>
            <p className="mt-4 max-w-3xl font-montserrat text-base font-semibold leading-relaxed text-foreground md:text-lg">
              Seven commitments behind Mifune. Each one has a line that it rules
              out and a test.
            </p>
            <p className="mt-3 max-w-3xl font-montserrat text-base leading-relaxed text-muted-foreground">
              The canonical source is{" "}
              <code className="font-mono text-sm text-foreground">
                docs/principles.md
              </code>{" "}
              in{" "}
              <code className="font-mono text-sm text-foreground">
                mifunedev/agro-console
              </code>
              . That repository is private, so this page has no link to it.
            </p>

            <ol className="mt-10 list-none space-y-6">
              {principles.map((principle, index) => (
                <li
                  key={principle.name}
                  className="rounded-2xl border border-border bg-card p-6 shadow-md shadow-black/5 ring-1 ring-border/70 dark:shadow-black/35 sm:p-7"
                >
                  <h2 className="font-montserrat text-xl font-semibold text-foreground">
                    {`${index + 1}. ${principle.name}`}
                  </h2>
                  <dl className="mt-5 grid gap-5 border-t border-border pt-5 lg:grid-cols-[2fr_1fr_1fr] lg:gap-8">
                    <div>
                      <dt className={termClassName}>Commitment</dt>
                      <dd className={detailClassName}>
                        {principle.commitment}
                      </dd>
                    </div>
                    <div>
                      <dt className={termClassName}>Rules out</dt>
                      <dd className={detailClassName}>{principle.rulesOut}</dd>
                    </div>
                    <div>
                      <dt className={termClassName}>Test</dt>
                      <dd className={detailClassName}>{principle.test}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
}
