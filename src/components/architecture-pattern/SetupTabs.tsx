"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import { ArrowRight, Brain, Check, Copy, SquareTerminal } from "lucide-react";
import type { ArchitecturePattern } from "@/lib/architecture-patterns/pattern";
import { CommandWords } from "./CommandWords";
import { controlClassName } from "./Walkthrough";

type Prompt = ArchitecturePattern["setup"]["prompt"];

const COPIED_MS = 2000;
const CODE_SPANS = /(`[^`]+`)/;
const CLI_TAB = 1;

const tabClassName =
  "inline-flex min-h-(--graph-control) cursor-pointer items-center justify-center gap-2 rounded-lg border border-(--graph-border) bg-(--graph-inset) px-2 py-2 text-left text-sm font-semibold transition-colors hover:border-(--graph-edge) data-selected:border-(--graph-selected) data-selected:bg-(--graph-selected) data-selected:text-(--graph-selected-ink) data-selected:underline data-selected:decoration-2 data-selected:underline-offset-4 @min-[30rem]:px-5";

const panelClassName =
  "mt-5 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--oh-focus)";

function CopyPrompt({ text }: { text: string }) {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const isCopied = result === "copied";

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      clearTimeout(timer.current);
      setResult("copied");
      timer.current = setTimeout(() => setResult(null), COPIED_MS);
    } catch {
      setResult("failed");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-(--graph-rule) p-3 @min-[18rem]:p-4 @min-[61rem]:px-5">
      <button
        type="button"
        onClick={copy}
        className={`${controlClassName} cursor-pointer px-4`}
      >
        {isCopied ? (
          <Check className="size-4 shrink-0" aria-hidden="true" />
        ) : (
          <Copy className="size-4 shrink-0" aria-hidden="true" />
        )}
        <span className="grid text-left">
          <span
            className={`col-start-1 row-start-1 ${isCopied ? "invisible" : ""}`}
          >
            Copy prompt
          </span>
          <span
            className={`col-start-1 row-start-1 ${isCopied ? "" : "invisible"}`}
          >
            Copied
          </span>
        </span>
      </button>
      <p
        role="status"
        className={
          result === "failed" ? "min-w-0 text-sm font-semibold" : "sr-only"
        }
      >
        {isCopied ? "Prompt copied to the clipboard." : null}
        {result === "failed"
          ? "Copy failed. Select the prompt text below and copy it."
          : null}
      </p>
    </div>
  );
}

function lineClassName(line: string) {
  if (line.startsWith("- ")) return "pl-2.5 -indent-2.5";
  return /^\w\. /.test(line) ? "pl-4 -indent-4" : undefined;
}

function PromptText({ text }: { text: string }) {
  return text.split("\n\n").map((group) => {
    const [label, ...lines] = group.split("\n");
    return (
      <div
        key={label}
        className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-2 p-3 @min-[18rem]:p-4 @min-[61rem]:grid-cols-[minmax(0,1fr)_minmax(0,4fr)] @min-[61rem]:p-5"
      >
        <p className="text-base font-bold tracking-tight">{label}</p>
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2 text-sm leading-relaxed hyphens-auto @min-[18rem]:hyphens-manual">
          {lines.map((line) => (
            <p key={line} className={lineClassName(line)}>
              {line.split(CODE_SPANS).map((part, index) =>
                index % 2 === 1 ? (
                  <code key={index} className="font-mono text-(--graph-accent)">
                    <CommandWords text={part} />
                  </code>
                ) : (
                  part
                ),
              )}
            </p>
          ))}
        </div>
      </div>
    );
  });
}

export function SetupTabs({
  prompt,
  children,
}: {
  prompt: Prompt;
  children: ReactNode;
}) {
  const [selected, setSelected] = useState(0);
  const cliTabRef = useRef<HTMLButtonElement>(null);

  const showCommands = () => {
    setSelected(CLI_TAB);
    cliTabRef.current?.focus();
  };

  return (
    <TabGroup selectedIndex={selected} onChange={setSelected} className="mt-4">
      <TabList
        aria-label="Ways to build this setup"
        className="grid grid-cols-[minmax(0,1fr)] gap-2 @min-[18rem]:grid-cols-2 @min-[30rem]:flex"
      >
        <Tab className={tabClassName}>
          <Brain className="size-4.5 shrink-0" aria-hidden="true" />
          Prompt your Brain
        </Tab>
        <Tab ref={cliTabRef} className={tabClassName}>
          <SquareTerminal className="size-4.5 shrink-0" aria-hidden="true" />
          CLI commands
        </Tab>
      </TabList>
      <TabPanels>
        <TabPanel unmount={false} className={panelClassName}>
          <p className="max-w-3xl text-base leading-relaxed text-(--graph-muted)">
            {prompt.intro}
          </p>
          <button
            type="button"
            onClick={showCommands}
            className="inline-flex min-h-(--graph-control) cursor-pointer items-center gap-2 rounded text-left text-sm font-semibold text-(--graph-accent) underline decoration-current/40 underline-offset-4 hover:text-(--graph-ink)"
          >
            Show the CLI commands
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </button>
          <div className="mt-3 rounded-2xl border border-(--graph-border) bg-(--graph-card)">
            <CopyPrompt text={prompt.text} />
            <div className="divide-y divide-(--graph-rule)">
              <PromptText text={prompt.text} />
            </div>
          </div>
        </TabPanel>
        <TabPanel unmount={false} className={panelClassName}>
          {children}
        </TabPanel>
      </TabPanels>
    </TabGroup>
  );
}
