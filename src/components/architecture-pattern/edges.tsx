import type { ReactNode } from "react";
import type { Connector } from "@/lib/architecture-patterns/pattern";
import { GraphEdge } from "./Walkthrough";

export function VerticalStroke({ className = "h-5" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block w-0.5 bg-(--graph-edge) group-data-active/edge:outline-1 group-data-active/edge:outline-(--graph-edge) ${className}`}
    />
  );
}

export function HorizontalStroke({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-0.5 bg-(--graph-edge) group-data-active/edge:outline-1 group-data-active/edge:outline-(--graph-edge) ${className}`}
    />
  );
}

const ARROWS = {
  down: {
    viewBox: "0 0 12 9",
    path: "M0 0h12L6 9Z",
    size: "h-[0.5625rem] w-3",
  },
  up: { viewBox: "0 0 12 9", path: "M0 9h12L6 0Z", size: "h-[0.5625rem] w-3" },
  right: {
    viewBox: "0 0 9 12",
    path: "M0 0v12l9-6Z",
    size: "h-3 w-[0.5625rem]",
  },
} as const;

export function Arrowhead({
  direction = "down",
  className = "",
}: {
  direction?: keyof typeof ARROWS;
  className?: string;
}) {
  const { viewBox, path, size } = ARROWS[direction];
  return (
    <svg
      viewBox={viewBox}
      aria-hidden="true"
      className={`block shrink-0 fill-(--graph-edge) ${size} ${className}`}
    >
      <path d={path} />
    </svg>
  );
}

export function EdgeLabel({ connector }: { connector: Connector }) {
  const { label, stackedLabel } = connector;
  return (
    <span
      aria-hidden="true"
      className="relative rounded-md border border-(--graph-edge) bg-(--graph-card) px-2.5 py-1 text-center font-mono text-xs leading-snug font-semibold text-(--graph-accent) group-data-active/edge:outline-1 group-data-active/edge:outline-(--graph-edge)"
    >
      {stackedLabel ? (
        <>
          <span className="@min-[61rem]:hidden">{stackedLabel}</span>
          <span className="hidden @min-[61rem]:inline">{label}</span>
        </>
      ) : (
        label
      )}
    </span>
  );
}

export function EdgeMeaning({ connector }: { connector: Connector }) {
  return <p className="sr-only">{connector.meaning}</p>;
}

export function DownEdge({
  connector,
  className = "",
}: {
  connector: Connector;
  className?: string;
}) {
  return (
    <GraphEdge
      id={connector.id}
      className={`flex flex-col items-center ${className}`}
    >
      <EdgeMeaning connector={connector} />
      <VerticalStroke className="h-5 min-h-5 flex-auto" />
      {connector.label ? (
        <>
          <EdgeLabel connector={connector} />
          <VerticalStroke className="h-4" />
        </>
      ) : null}
      <Arrowhead />
    </GraphEdge>
  );
}

export function DesktopOnly({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className={`hidden @min-[61rem]:block ${className}`}
    >
      {children}
    </div>
  );
}
