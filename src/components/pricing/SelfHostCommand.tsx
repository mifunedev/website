"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

const INSTALL_COMMAND = "curl -fsSL https://mifune.dev/install.sh | bash";

export default function SelfHostCommand() {
  const [copied, setCopied] = useState(false);

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-6 flex w-full max-w-xl min-w-0 items-center gap-2 overflow-hidden rounded-xl border border-oh-rule bg-oh-raised py-1.5 pl-3.5 pr-1.5 text-left shadow-xs">
      <span
        aria-hidden="true"
        className="shrink-0 font-mono text-sm text-oh-accent-raised"
      >
        $
      </span>
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-sm text-oh-ink [scrollbar-width:thin]">
        {INSTALL_COMMAND}
      </code>
      <button
        type="button"
        onClick={copyCommand}
        className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-oh-rule bg-oh-paper px-3 font-montserrat text-xs font-semibold text-oh-ink transition-colors hover:border-green-500/50 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-oh-accent" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
        <span className="sr-only sm:hidden">
          {copied ? "Copied install command" : "Copy install command"}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Install command copied to clipboard" : ""}
      </span>
    </div>
  );
}
