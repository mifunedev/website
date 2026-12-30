import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type ReactNode,
} from "react";
import { chapters, type OutputLine, type Shell } from "@/data/heroTerminal";
import type { SessionEntry } from "@/lib/hero-terminal/sessionTimeline";
import { useTerminalSession } from "@/lib/hero-terminal/useTerminalSession";
import { cn } from "@/lib/utils";
import "./hero-terminal.css";

const SPINNER = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

const SPINNER_FRAME_MS = 80;

const PINNED_TOLERANCE_PX = 4;

const FAINT = "text-(--terminal-faint)";

function Prompt({ shell }: { shell: Shell }) {
  return (
    <>
      <span className="text-oh-accent">
        {shell.user}@{shell.host}
      </span>
      <span className="text-muted-foreground">:</span>
      <span className="text-(--terminal-path)">{shell.cwd}</span>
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
      <CommandLine shell={entry.shell}>
        <span className="text-foreground">
          <Words text={entry.text} />
        </span>
      </CommandLine>
    );
  }
  return <Output line={entry.line} spinning={entry.spinning} frame={frame} />;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const subscribeToReducedMotion = (notify: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

export function TerminalSession() {
  const reduceMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocused, setKeyboardFocused] = useState(false);
  const held = !userPaused && (hovered || keyboardFocused);
  const paused = userPaused || held;
  const { view, ended, jumpTo, replay, chapter } = useTerminalSession({
    reducedMotion: reduceMotion,
    paused,
  });
  const [frame, setFrame] = useState(0);

  const scrollRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef(true);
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
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    pinnedRef.current = true;
  }, [view]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      if (pinnedRef.current) el.scrollTop = el.scrollHeight;
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const title = `${view.shell.user}@${view.shell.host}: ${view.shell.cwd} — zsh`;

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div
        className="terminal-frame bg-card border-oh-accent/30 flex flex-col overflow-hidden rounded-2xl border"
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
          {held && !ended && !reduceMotion ? (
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
          {reduceMotion ? null : (
            <button
              type="button"
              onClick={() => {
                if (ended) {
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
          )}
        </div>
        <div
          ref={scrollRef}
          role="region"
          aria-label="agro CLI session"
          aria-live="off"
          tabIndex={0}
          onScroll={({ currentTarget: el }) => {
            pinnedRef.current =
              el.scrollHeight - el.clientHeight - el.scrollTop <=
              PINNED_TOLERANCE_PX;
          }}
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
      <nav aria-label="Session chapters" className="flex flex-wrap gap-2">
        {chapters.map((c, i) => {
          const active = c.id === chapter;
          return (
            <button
              key={c.id}
              type="button"
              aria-current={active ? "step" : undefined}
              onClick={() => jumpTo(c.id)}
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
