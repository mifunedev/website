"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";
import {
  GRAPH_INTRO,
  STEPS,
  type EdgeId,
  type NodeId,
  type Step,
} from "@/lib/architecture-graph/graph";

const StepContext = createContext<Step | null>(null);

const controlClassName =
  "inline-flex min-h-(--graph-control) max-w-full min-w-(--graph-control) items-center justify-center gap-2 rounded-lg border border-(--graph-border) bg-(--graph-card) text-sm font-semibold text-(--graph-ink) transition-colors hover:bg-(--graph-tint) aria-disabled:cursor-not-allowed aria-disabled:border-(--graph-rule) aria-disabled:text-(--graph-muted) aria-disabled:hover:bg-(--graph-card)";

export function GraphNode({
  id,
  className,
  children,
}: {
  id: NodeId;
  className?: string;
  children: ReactNode;
}) {
  const step = useContext(StepContext);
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
  id: EdgeId;
  className?: string;
  children: ReactNode;
}) {
  const step = useContext(StepContext);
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

export function Walkthrough({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const startRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const captionId = useId();
  const stepCaptionId = useId();
  const step = index === null ? null : STEPS[index];
  const isOpen = step !== null;
  const last = STEPS.length - 1;

  const start = () => setIndex(0);
  const close = () => {
    setIndex(null);
    startRef.current?.focus({ preventScroll: true });
  };
  const move = (by: number) =>
    setIndex((current) =>
      current === null ? null : Math.min(last, Math.max(0, current + by)),
    );

  useEffect(() => {
    if (isOpen) nextRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  return (
    <StepContext value={step}>
      <figure
        data-media-slot="architecture-graph"
        aria-labelledby={titleId}
        aria-describedby={captionId}
        className="font-montserrat @container mt-8 min-w-0 text-(--graph-ink)"
      >
        <div className="wrap-anywhere hyphens-auto @min-[18rem]:hyphens-manual">
          <div className="border-oh-rule mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t pt-6 pb-8 @min-[61rem]:max-w-none">
            <div className="min-w-0 flex-1 basis-[min(100%,18rem)]">
              <h3
                id={titleId}
                className="text-xl font-bold tracking-tight text-balance"
              >
                {GRAPH_INTRO.title}
              </h3>
              <p className="mt-1 text-base text-(--graph-muted)">
                {GRAPH_INTRO.summary}
              </p>
            </div>
            <button
              ref={startRef}
              type="button"
              onClick={start}
              className={`${controlClassName} px-3`}
            >
              <Play
                className="size-4 shrink-0 fill-current"
                aria-hidden="true"
              />
              {isOpen ? "Restart walkthrough" : "Start walkthrough"}
            </button>
          </div>

          {children}

          <div
            role="group"
            aria-label="Walkthrough"
            onKeyDown={(event) => {
              if (event.key === "Escape") close();
            }}
            className={
              isOpen
                ? "sticky bottom-3 z-20 mx-auto mt-6 flex max-w-2xl flex-wrap items-center gap-2 rounded-xl border-2 border-(--graph-edge) bg-(--graph-card) p-2 shadow-lg shadow-black/20 [--graph-control:44px] @min-[18rem]:gap-3 @min-[18rem]:p-3 @min-[61rem]:max-w-4xl @min-[61rem]:flex-nowrap @min-[61rem]:pl-5"
                : "hidden"
            }
          >
            <p className="shrink-0 font-mono text-sm font-semibold text-(--graph-accent)">
              <span className="sr-only">Step </span>
              {(index ?? 0) + 1} / {STEPS.length}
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
          {GRAPH_INTRO.caption}
        </figcaption>
      </figure>
    </StepContext>
  );
}
