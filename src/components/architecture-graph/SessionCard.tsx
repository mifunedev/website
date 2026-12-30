import type { ReactNode } from "react";
import { SquareTerminal } from "lucide-react";
import type { Session } from "@/lib/architecture-graph/graph";
import { GraphNode } from "./Walkthrough";

export function SessionCard({
  session,
  className = "",
  children,
}: {
  session: Session;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <GraphNode id={session.id} className={`rounded-xl ${className}`}>
      <article className="flex h-full flex-col overflow-hidden rounded-xl border border-(--graph-session-border) bg-(--graph-session) text-(--graph-session-ink)">
        <div className="flex flex-wrap items-center justify-between gap-x-3 border-b border-(--graph-session-rule) bg-(--graph-session-bar) px-2.5 py-2.5 font-mono text-xs @min-[18rem]:px-4">
          <span className="flex min-w-0 items-center gap-2 font-semibold text-(--graph-session-accent)">
            <SquareTerminal className="size-4 shrink-0" aria-hidden="true" />
            {session.tab}
          </span>
          <span className="text-(--graph-session-muted)">{session.number}</span>
        </div>
        <div className="flex flex-1 flex-col p-2.5 @min-[18rem]:p-4 @min-[61rem]:p-5">
          <h5 className="text-lg font-bold tracking-tight">{session.title}</h5>
          <p className="mt-1.5 text-sm leading-relaxed text-(--graph-session-muted)">
            {session.description}
          </p>
          {children}
        </div>
      </article>
    </GraphNode>
  );
}
