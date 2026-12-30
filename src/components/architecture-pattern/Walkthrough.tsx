"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";
import type { WalkthroughStep } from "@/lib/architecture-patterns/pattern";

const WalkthroughContext = createContext<{
  step: WalkthroughStep | null;
  start: () => void;
  triggerRef: RefObject<HTMLButtonElement | null> | null;
}>({ step: null, start: () => {}, triggerRef: null });

export const controlClassName =
  "inline-flex min-h-(--graph-control) max-w-full min-w-(--graph-control) items-center justify-center gap-2 rounded-lg border border-(--graph-border) bg-(--graph-card) text-sm font-semibold text-(--graph-ink) transition-colors hover:bg-(--graph-tint) aria-disabled:cursor-not-allowed aria-disabled:border-(--graph-rule) aria-disabled:text-(--graph-muted) aria-disabled:hover:bg-(--graph-card)";

const glowClassName =
  "before:pointer-events-none before:absolute before:-inset-px before:animate-glow-breathe before:rounded-2xl before:shadow-[0_0_12px_1px_rgb(34_197_94/0.34),0_0_32px_5px_rgb(34_197_94/0.30)] focus-visible:before:animate-none focus-visible:before:opacity-0 motion-reduce:before:animate-none motion-reduce:before:opacity-0";

export function GraphNode({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  const { step } = useContext(WalkthroughContext);
  const ref = useRef<HTMLDivElement>(null);
  const isTarget = step?.target === id;

  useEffect(() => {
    if (!isTarget) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    ref.current?.scrollIntoView({
      block: "start",
      behavior: reduced ? "instant" : "smooth",
    });
  }, [isTarget]);

  return (
    <div
      ref={ref}
      data-node={id}
      aria-current={step?.nodes.includes(id) ? "step" : undefined}
      className={`relative min-w-0 scroll-mt-[min(11rem,30vh)] outline-0 outline-(--graph-edge) aria-[current=step]:outline-3 ${className ?? ""}`}
    >
      {children}
    </div>
  );
}

export function GraphEdge({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  const { step } = useContext(WalkthroughContext);
  return (
    <div
      data-edge={id}
      data-active={step?.edges.includes(id) || undefined}
      className={`group/edge ${className ?? ""}`}
    >
      {children}
    </div>
  );
}

export function WalkthroughTrigger({
  id,
  icon,
  title,
  className = "",
  children,
}: {
  id: string;
  icon: ReactNode;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  const { step, start, triggerRef } = useContext(WalkthroughContext);
  const isOpen = step !== null;
  const cueClassName = "col-start-1 row-start-1";

  return (
    <GraphNode id={id} className={`rounded-2xl ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={start}
        className={`relative flex min-h-(--graph-control) w-full cursor-pointer flex-col items-start gap-x-4 gap-y-2 rounded-2xl border border-(--graph-edge) bg-(--graph-card) px-4 py-3 text-left transition-colors hover:bg-(--graph-tint) @min-[18rem]:flex-row @min-[18rem]:items-center ${
          isOpen ? "" : glowClassName
        }`}
      >
        {icon}
        <span className="block min-w-0">
          <span className="block text-lg font-bold tracking-tight">
            {title}
          </span>{" "}
          <span className="block text-sm leading-relaxed text-(--graph-muted)">
            {children}
          </span>{" "}
          <span className="mt-1.5 flex items-start gap-2 text-sm font-semibold text-(--graph-accent)">
            <Play
              className="mt-0.75 size-3.5 shrink-0 fill-current"
              aria-hidden="true"
            />
            <span className="grid">
              <span className={`${cueClassName} ${isOpen ? "invisible" : ""}`}>
                Press to start the walkthrough
              </span>
              <span className={`${cueClassName} ${isOpen ? "" : "invisible"}`}>
                Press to return to step 1
              </span>
            </span>
          </span>
        </span>
      </button>
    </GraphNode>
  );
}

export function Walkthrough({
  label,
  steps,
  caption,
  children,
}: {
  label: string;
  steps: WalkthroughStep[];
  caption: string;
  children: ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const captionId = useId();
  const stepCaptionId = useId();
  const step = index === null ? null : steps[index];
  const isOpen = step !== null;
  const last = steps.length - 1;

  const start = () => {
    setIndex(0);
    nextRef.current?.focus({ preventScroll: true });
  };
  const close = () => {
    setIndex(null);
    triggerRef.current?.focus({ preventScroll: true });
  };
  const move = (by: number) =>
    setIndex((current) =>
      current === null ? null : Math.min(last, Math.max(0, current + by)),
    );

  useEffect(() => {
    if (isOpen) nextRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  return (
    <WalkthroughContext value={{ step, start, triggerRef }}>
      <figure
        aria-label={label}
        aria-describedby={captionId}
        className="mt-8 min-w-0"
        onKeyDown={(event) => {
          if (isOpen && event.key === "Escape") close();
        }}
      >
        <div className="wrap-anywhere hyphens-auto @min-[18rem]:hyphens-manual">
          {children}

          <div
            role="group"
            aria-label="Walkthrough"
            className={
              isOpen
                ? "sticky bottom-[calc(0.75rem+var(--consent-banner-height,0px))] z-20 mx-auto mt-6 flex max-w-2xl flex-wrap items-center gap-2 rounded-xl border-2 border-(--graph-edge) bg-(--graph-card) p-2 shadow-lg shadow-black/20 [--graph-control:44px] @min-[18rem]:gap-3 @min-[18rem]:p-3 @min-[61rem]:max-w-4xl @min-[61rem]:flex-nowrap @min-[61rem]:pl-5"
                : "hidden"
            }
          >
            <p className="shrink-0 font-mono text-sm font-semibold text-(--graph-accent)">
              <span className="sr-only">Step </span>
              {(index ?? 0) + 1} / {steps.length}
            </p>
            <div className="ml-auto flex flex-wrap gap-2 @min-[61rem]:order-3">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-disabled={index === 0}
                aria-label="Previous step"
                className={controlClassName}
              >
                <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                ref={nextRef}
                type="button"
                onClick={() => move(1)}
                aria-disabled={index === last}
                aria-label="Next step"
                aria-describedby={stepCaptionId}
                className={controlClassName}
              >
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={close}
                aria-label="Close walkthrough"
                className={controlClassName}
              >
                <X className="size-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
            <p
              id={stepCaptionId}
              aria-live="polite"
              className="basis-full text-xs leading-snug @min-[18rem]:text-sm @min-[18rem]:leading-relaxed @min-[61rem]:order-2 @min-[61rem]:flex-1 @min-[61rem]:basis-0"
            >
              {step?.caption}
            </p>
          </div>
        </div>

        <figcaption
          id={captionId}
          className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-(--graph-muted) @min-[61rem]:max-w-none"
        >
          {caption}
        </figcaption>
      </figure>
    </WalkthroughContext>
  );
}
