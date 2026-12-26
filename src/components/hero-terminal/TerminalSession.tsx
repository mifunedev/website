import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { chapters, type OutputLine, type Shell } from "@/data/heroTerminal";
import { deriveEmphasis, deriveFocus, hereOf } from "@/lib/hero-terminal/focus";
import { COMPACT_HEIGHT, layoutCompact } from "@/lib/hero-terminal/heroLayout";
import { SPINNER_FRAME_MS } from "@/lib/hero-terminal/motion";
import type { SessionEntry } from "@/lib/hero-terminal/sessionTimeline";
import { deriveStage } from "@/lib/hero-terminal/stage";
import { useTerminalSession } from "@/lib/hero-terminal/useTerminalSession";
import { cn } from "@/lib/utils";
import { HeroStage, StageLayer } from "./HeroStage";
import { Measured } from "./Measured";

const SPINNER = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

const FAINT = "text-(--stage-faint)";

function Prompt({ shell }: { shell: Shell }) {
  return (
    <>
      <span className="text-oh-accent">
        {shell.user}@{shell.host}
      </span>
      <span className="text-muted-foreground">:</span>
      <span className="text-(--stage-path)">{shell.cwd}</span>
      <span className="text-muted-foreground">$ </span>
    </>
  );
}

function Caret({ blink }: { blink: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "bg-oh-accent/85 ml-px inline-block h-[1.1em] w-[0.6em] translate-y-[0.2em]",
        blink && "caret-blink",
      )}
    />
  );
}

function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 ? " " : null}
      <span className="whitespace-nowrap">{word}</span>
    </Fragment>
  ));
}

function CommandLine({
  shell,
  children,
}: {
  shell: Shell;
  children: ReactNode;
}) {
  return (
    <div className="pl-[4ch] -indent-[4ch]">
      <span className="whitespace-nowrap">
        <Prompt shell={shell} />
      </span>
      {children}
    </div>
  );
}

function Output({
  line,
  spinning,
  frame,
}: {
  line: OutputLine;
  spinning: boolean;
  frame: number;
}) {
  if (line.style === "ok") {
    return (
      <div className="text-muted-foreground">
        <span className="text-oh-accent">
          {spinning ? SPINNER[frame % SPINNER.length] : "✔"}
        </span>{" "}
        {line.text}
        {spinning ? (
          "…"
        ) : line.took ? (
          <span className={FAINT}> ({line.took})</span>
        ) : null}
      </div>
    );
  }
  if (line.style === "tableRow") {
    const status = line.text.match(/(\S+)$/)?.[1] ?? "";
    return (
      <div className="text-muted-foreground">
        {line.text.slice(0, line.text.length - status.length)}
        <span className="text-oh-accent">{status}</span>
      </div>
    );
  }
  return (
    <div
      className={line.style === "tableHead" ? FAINT : "text-muted-foreground"}
    >
      {line.text}
    </div>
  );
}

function Entry({ entry, frame }: { entry: SessionEntry; frame: number }) {
  if (entry.kind === "prompt") {
    return (
      <div data-chapter={entry.chapter}>
        <CommandLine shell={entry.shell}>
          <span className="text-foreground">
            <Words text={entry.text} />
          </span>
        </CommandLine>
      </div>
    );
  }
  return <Output line={entry.line} spinning={entry.spinning} frame={frame} />;
}

export function TerminalSession({
  reduceMotion,
  stageHost,
}: {
  reduceMotion: boolean;
  stageHost: HTMLElement | null;
}) {
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocused, setKeyboardFocused] = useState(false);
  const held = !userPaused && (hovered || keyboardFocused);
  const paused = userPaused || held;
  const { view, ended, jumpTo, replay, chapter } = useTerminalSession({
    reducedMotion: reduceMotion,
    paused,
  });
  const stage = useMemo(() => deriveStage(view.entries), [view.entries]);
  const focus = useMemo(() => deriveFocus(view), [view]);
  const here = hereOf(view.shell);
  const [restored, setRestored] = useState(false);
  const [frame, setFrame] = useState(0);

  if (restored && view.draft) setRestored(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const spinning = view.entries.some(
    (entry) => entry.kind === "output" && entry.spinning,
  );

  useEffect(() => {
    if (!spinning || paused || reduceMotion) return;
    const timer = setInterval(() => setFrame((f) => f + 1), SPINNER_FRAME_MS);
    return () => clearInterval(timer);
  }, [spinning, paused, reduceMotion]);

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [view]);

  const title = `${view.shell.user}@${view.shell.host}: ${view.shell.cwd} — zsh`;

  return (
    <div className="relative flex min-w-0 flex-col" data-stage="card">
      <div
        className="pointer-events-none absolute -inset-6 bg-[radial-gradient(closest-side,var(--stage-glow-core),var(--stage-glow-mid)_60%,transparent)]"
        aria-hidden="true"
      />
      <div
        className="border-border bg-card/95 relative flex flex-col overflow-hidden rounded-2xl border shadow-[0_28px_80px_-30px_var(--stage-terminal-shadow)]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={(event) =>
          setKeyboardFocused(
            (event.target as HTMLElement).matches(":focus-visible"),
          )
        }
        onBlur={(event: FocusEvent<HTMLDivElement>) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setKeyboardFocused(false);
        }}
      >
        <div className="border-border flex min-h-11 min-w-0 items-center gap-2 border-b py-1.5 pr-2 pl-4">
          <span className="h-3 w-3 shrink-0 rounded-full bg-red-500/80" />
          <span className="h-3 w-3 shrink-0 rounded-full bg-yellow-500/80" />
          <span className="h-3 w-3 shrink-0 rounded-full bg-green-500/80" />
          <span className="text-muted-foreground ml-2 min-w-0 flex-1 truncate text-center font-mono text-[11px] sm:text-xs">
            {title}
          </span>
          {held && !ended ? (
            <span
              aria-hidden="true"
              className={cn(
                "shrink-0 font-mono text-[11px] tracking-wider uppercase",
                FAINT,
              )}
            >
              held
            </span>
          ) : null}
          <button
            type="button"
            onClick={() => {
              if (ended) {
                setRestored(false);
                replay();
                setUserPaused(false);
              } else {
                setUserPaused((value) => !value);
              }
              setHovered(false);
              setKeyboardFocused(false);
            }}
            className={cn(
              "hover:text-foreground focus-visible:ring-oh-focus inline-flex min-h-8 min-w-[4.75rem] shrink-0 items-center justify-center gap-1.5 rounded-md border px-2 font-mono text-[11px] tracking-wider uppercase transition-colors hover:border-green-500/50 focus-visible:ring-2 focus-visible:outline-hidden",
              userPaused || ended
                ? "text-foreground border-green-500/60 bg-green-500/10"
                : "border-border text-muted-foreground",
            )}
          >
            <span aria-hidden="true" className="text-oh-accent">
              {ended ? "↻" : userPaused ? "▶" : "❚❚"}
            </span>
            {ended ? "Replay" : userPaused ? "Play" : "Pause"}
            <span className="sr-only"> session</span>
          </button>
        </div>
        <div
          ref={scrollRef}
          role="region"
          aria-label="agro CLI session"
          aria-live="off"
          tabIndex={0}
          className="terminal-scroll terminal-screen terminal-text text-foreground focus-visible:outline-oh-focus overflow-y-auto px-4 py-4 font-mono leading-[1.6] focus-visible:outline-2 sm:px-5"
        >
          <div className="break-words whitespace-pre-wrap">
            {view.entries.map((entry, i) => (
              <Entry key={i} entry={entry} frame={frame} />
            ))}
            {view.draft !== null ? (
              <CommandLine shell={view.shell}>
                <Words text={view.draft} />
                <Caret blink={!reduceMotion && !paused} />
              </CommandLine>
            ) : null}
          </div>
        </div>
      </div>
      <Measured
        layoutFor={layoutCompact}
        initialHeight={COMPACT_HEIGHT}
        data-stage-diagram
        className="mx-auto mt-6 w-full max-w-[29rem] lg:hidden"
      >
        {(layout) => (
          <StageLayer
            layout={layout}
            stage={stage}
            m={{
              focus,
              here,
              animate: !reduceMotion,
              births: !reduceMotion && !restored,
              paused,
              emphasis: deriveEmphasis(focus, stage),
            }}
          />
        )}
      </Measured>

      {stageHost
        ? createPortal(
            <HeroStage
              host={stageHost}
              stage={stage}
              focus={focus}
              here={here}
              animate={!reduceMotion}
              births={!reduceMotion && !restored}
              paused={paused}
            />,
            stageHost,
          )
        : null}
      <nav
        aria-label="Session chapters"
        className="relative order-first mb-3 flex flex-wrap justify-center gap-2 lg:order-none lg:mt-4 lg:mb-0 lg:justify-start"
      >
        {chapters.map((c, i) => {
          const active = c.id === chapter;
          return (
            <button
              key={c.id}
              type="button"
              aria-current={active ? "step" : undefined}
              onClick={() => {
                setRestored(true);
                jumpTo(c.id);
              }}
              className={cn(
                "focus-visible:ring-oh-focus inline-flex min-h-9 items-center gap-2 rounded-full border px-3 font-mono text-xs transition-colors focus-visible:ring-2 focus-visible:outline-hidden",
                active
                  ? "text-foreground border-green-500/60 bg-green-500/10"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-green-500/40",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "hidden sm:inline",
                  active ? "text-oh-accent" : FAINT,
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {c.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
