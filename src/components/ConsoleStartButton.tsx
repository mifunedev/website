import { ExternalLink } from "lucide-react";
import type { CopyLink } from "@/config/pricing-copy";

const buttonClassName =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-oh-solid px-6 py-3 text-center font-montserrat text-base font-semibold text-black shadow-lg transition-colors hover:bg-green-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto";

export default function ConsoleStartButton({ link }: { link: CopyLink }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClassName}
    >
      {link.label}
      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
