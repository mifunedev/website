import Link from "next/link";
import { ExternalLink, Mail } from "lucide-react";
import { ConsoleLink } from "@/components/ConsoleLink";
import MifuneLockup from "@/components/brand/MifuneLockup";
import { CookieSettingsButton } from "@/components/consent/AnalyticsConsent";
import { socialIcons } from "@/config/app";
import { LEGAL_LINKS, LEGAL_NAME, OFFERING_URLS } from "@/config/offerings";

const footerLinkClass =
  "inline-flex min-h-11 items-center gap-1.5 rounded-md font-montserrat text-sm text-muted-foreground transition-colors hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus";

const FooterSection = () => {
  return (
    <footer className="border-t border-border bg-background text-muted-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 border-b border-border pb-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr_1fr]">
          <div className="max-w-sm sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-md pr-2 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
              aria-label="Mifune home"
            >
              <MifuneLockup size={36} />
            </Link>
            <p className="mt-3 font-montserrat text-sm leading-relaxed text-muted-foreground">
              Cloud workspaces for coding agents—one brain, isolated hands, BYO
              subscription—built on open-source AGRO.
            </p>
          </div>

          <div>
            <h2 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
              Product
            </h2>
            <ul className="space-y-0.5">
              <li>
                <ConsoleLink
                  href={OFFERING_URLS.cloud}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  Mifune Console
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </ConsoleLink>
              </li>
              <li>
                <Link href={OFFERING_URLS.pricing} className={footerLinkClass}>
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/pricing/compare" className={footerLinkClass}>
                  Compare providers
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/console/nodes#brain-and-hands"
                  className={footerLinkClass}
                >
                  Brain &amp; hands
                </Link>
              </li>
              <li>
                <Link href="/principles" className={footerLinkClass}>
                  Principles
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
              AGRO
            </h2>
            <ul className="space-y-0.5">
              <li>
                <a
                  href={OFFERING_URLS.openSource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  Open source
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <Link
                  href="/docs/agro/harnesses/overview"
                  className={footerLinkClass}
                >
                  Supported harnesses
                </Link>
              </li>
              <li>
                <Link href={OFFERING_URLS.docs} className={footerLinkClass}>
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/blog" className={footerLinkClass}>
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
              Engineering
            </h2>
            <ul className="space-y-0.5">
              <li>
                <Link href={OFFERING_URLS.support} className={footerLinkClass}>
                  Console support
                </Link>
              </li>
              <li>
                <a
                  href={OFFERING_URLS.supportContact}
                  className={footerLinkClass}
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {OFFERING_URLS.supportEmail}
                </a>
              </li>
              <li>
                <Link href="/socials" className={footerLinkClass}>
                  Socials
                </Link>
              </li>
              <li>
                <CookieSettingsButton className={footerLinkClass} />
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
              Legal
            </h2>
            <ul className="space-y-0.5">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <ConsoleLink
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={footerLinkClass}
                  >
                    {link.label}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </ConsoleLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-montserrat text-sm text-muted-foreground">
            © {new Date().getFullYear()} {LEGAL_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            {socialIcons
              .filter((social) => social.link.startsWith("http"))
              .map((social) => {
                const Icon = social.Icon;
                return (
                  <a
                    key={social.key}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
                    aria-label={`${social.tooltip} (opens in a new tab)`}
                  >
                    <Icon size={19} aria-hidden="true" />
                  </a>
                );
              })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
