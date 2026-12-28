"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Menu, X } from "lucide-react";
import { FaGithub, FaYoutube } from "react-icons/fa";
import { ConsoleLink } from "@/components/ConsoleLink";
import MifuneLockup from "@/components/brand/MifuneLockup";
import { ModeToggle } from "@/components/mode-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { OFFERING_URLS } from "@/config/offerings";
import { YOUTUBE_CHANNEL_URL } from "@/lib/youtube";

const menuItems = [
  {
    href: OFFERING_URLS.pricing,
    label: "Pricing",
    external: false,
  },
  { href: OFFERING_URLS.support, label: "Support", external: false },
  { href: "/blog", label: "Blog", external: false },
  {
    href: OFFERING_URLS.docs,
    label: "Docs",
    external: false,
  },
  {
    href: YOUTUBE_CHANNEL_URL,
    label: "Videos",
    external: true,
    icon: FaYoutube,
  },
  {
    href: OFFERING_URLS.openSource,
    label: "GitHub",
    external: true,
    icon: FaGithub,
  },
];

const TopNavbar = () => {
  const pathname = usePathname();
  const [showSolidBackground, setShowSolidBackground] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowSolidBackground(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only inline-flex min-h-11 items-center rounded-md bg-background px-4 py-3 font-montserrat text-sm font-semibold text-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-100 focus:shadow-xl focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        Skip to main content
      </a>
      <nav
        aria-label="Primary navigation"
        className={`fixed left-0 top-0 z-50 w-full transition-colors duration-200 ${
          showSolidBackground
            ? "border-b border-border bg-background/95 shadow-lg"
            : "bg-background/90"
        }`}
      >
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4">
          <div className="flex min-w-0 shrink-0 items-center">
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className="flex min-h-11 shrink-0 items-center rounded-md pr-2 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
              aria-label="Mifune home"
            >
              <MifuneLockup size={34} />
            </Link>
          </div>

          <div className="hidden min-w-0 items-center gap-0.5 lg:flex xl:gap-1">
            {menuItems.map((item) => {
              const isCurrent =
                !item.external &&
                (pathname === item.href ||
                  (item.href === "/blog" && pathname.startsWith("/blog/")));

              const linkClassName = `inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 font-montserrat text-sm font-medium transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus xl:px-3 ${
                isCurrent
                  ? "bg-green-500/10 text-foreground shadow-[inset_0_-2px_0_0_var(--oh-accent)]"
                  : "text-muted-foreground"
              }`;

              if (item.external) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClassName}
                  >
                    {"icon" in item && item.icon ? (
                      <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : null}
                    {item.label}
                    <ExternalLink
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={linkClassName}
                >
                  {item.label}
                </Link>
              );
            })}

            <ConsoleLink
              href={OFFERING_URLS.cloud}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1.5 inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-oh-solid px-3 font-montserrat text-sm font-semibold text-black transition-colors hover:bg-green-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background xl:ml-2 xl:px-4"
            >
              Open Console
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </ConsoleLink>

            <div className="ml-1">
              <ModeToggle />
            </div>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ModeToggle />
            <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Toggle navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-md border border-input bg-background text-foreground transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
                >
                  {menuOpen ? (
                    <X className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60 p-2">
                {menuItems.map((item) => {
                  const isCurrent =
                    !item.external &&
                    (pathname === item.href ||
                      (item.href === "/blog" && pathname.startsWith("/blog/")));

                  const itemClassName = `flex min-h-11 w-full items-center justify-between px-3 font-montserrat text-sm ${
                    isCurrent
                      ? "bg-green-500/10 font-semibold text-foreground"
                      : "text-muted-foreground"
                  }`;

                  return (
                    <DropdownMenuItem key={item.href} asChild>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={itemClassName}
                        >
                          <span className="inline-flex items-center gap-2">
                            {"icon" in item && item.icon ? (
                              <item.icon
                                className="h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                            ) : null}
                            {item.label}
                          </span>
                          <ExternalLink
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          <span className="sr-only">
                            (opens in a new tab)
                          </span>
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          aria-current={isCurrent ? "page" : undefined}
                          onClick={() => setMenuOpen(false)}
                          className={itemClassName}
                        >
                          <span className="inline-flex items-center gap-2">
                            {item.label}
                          </span>
                        </Link>
                      )}
                    </DropdownMenuItem>
                  );
                })}
                <DropdownMenuItem asChild>
                  <ConsoleLink
                    href={OFFERING_URLS.cloud}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-oh-solid px-4 font-montserrat text-sm font-semibold text-black focus:bg-green-400 focus:text-black"
                  >
                    Open Console
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </ConsoleLink>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </nav>
    </>
  );
};

export default TopNavbar;
