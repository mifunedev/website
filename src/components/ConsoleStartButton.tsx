import { ExternalLink } from "lucide-react";
import { ConsoleLink } from "@/components/ConsoleLink";
import type { CopyLink } from "@/config/pricing-copy";

const baseClassName =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-center font-montserrat font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto";

const variantClassName = {
  primary:
    "bg-oh-solid text-base text-black text-shadow-none shadow-lg hover:bg-green-400",
  secondary:
    "border border-border bg-background text-sm text-foreground hover:border-green-500/50 hover:text-oh-accent",
} as const;

export default function ConsoleStartButton({
  link,
  variant = "primary",
}: {
  link: CopyLink;
  variant?: keyof typeof variantClassName;
}) {
  return (
    <ConsoleLink
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClassName} ${variantClassName[variant]}`}
    >
      {link.label}
      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </ConsoleLink>
  );
}
