import type { ReactNode } from "react";
import { Clock, Globe, Pause } from "lucide-react";
import {
  CONNECTORS,
  HAND_A,
  HAND_B,
  HAND_C,
  type Hand,
} from "@/lib/architecture-patterns/brain-and-hands";
import {
  specLabel,
  TOOL_LABELS,
  type ComputerTool,
  type Connector,
} from "@/lib/architecture-patterns/pattern";
import { HandArt } from "./art";
import { BrandMark } from "./BrandMark";
import {
  Arrowhead,
  DownEdge,
  EdgeLabel,
  EdgeMeaning,
  VerticalStroke,
} from "../edges";
import { GraphEdge, GraphNode } from "../Walkthrough";

function ToolList({ tools }: { tools: ComputerTool[] }) {
  return tools.map((tool, index) => (
    <span key={tool} className="inline-flex items-center gap-1.5">
      {tool === "docker" ? <BrandMark name="Docker" /> : null}
      {TOOL_LABELS[tool]}
      {index < tools.length - 1 ? "," : null}
    </span>
  ));
}

function HandCard({ hand }: { hand: Hand }) {
  const NoteIcon = hand.billing === "Always On" ? Clock : Pause;
  const facts: [string, ReactNode][] = [
    ["Node", specLabel(hand.spec)],
    ["Billing", hand.billing],
    ["Tools", <ToolList key="tools" tools={hand.tools} />],
  ];
  return (
    <GraphNode id={hand.id} className="rounded-2xl">
      <article className="flex h-full flex-col rounded-2xl border border-(--graph-border) bg-(--graph-card) p-2.5 @min-[18rem]:p-4 @min-[61rem]:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-xl font-bold tracking-tight">{hand.name}</h3>
            <p className="mt-1.5 inline-block rounded-md bg-(--graph-tint) px-2 py-0.5 text-xs font-semibold text-(--graph-accent)">
              {hand.job}
            </p>
          </div>
          <HandArt kind={hand.art} />
        </div>
        <p className="mt-3 mb-4 text-sm leading-relaxed text-(--graph-muted)">
          {hand.description}
        </p>
        <dl className="mt-auto grid gap-1.5 border-t border-(--graph-rule) pt-3 text-sm">
          {facts.map(([term, value]) => (
            <div key={term} className="flex flex-wrap justify-between gap-x-3">
              <dt className="text-(--graph-muted)">{term}</dt>
              <dd className="flex flex-wrap gap-x-2 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 flex items-start gap-2 border-t border-(--graph-rule) pt-3 text-sm leading-relaxed font-medium text-(--graph-accent)">
          <NoteIcon className="mt-1 size-3.5 shrink-0" aria-hidden="true" />
          {hand.note}
        </p>
      </article>
    </GraphNode>
  );
}

function HandColumn({
  hand,
  connector,
  addressEdge,
}: {
  hand: Hand;
  connector: ReactNode;
  addressEdge?: Connector;
}) {
  return (
    <div className="@min-[61rem]:row-span-4 @min-[61rem]:grid @min-[61rem]:min-w-0 @min-[61rem]:grid-rows-subgrid">
      {connector}
      <HandCard hand={hand} />
      {addressEdge && hand.address ? (
        <>
          <DownEdge connector={addressEdge} />
          <GraphNode
            id={hand.address.id}
            className="mx-auto w-full max-w-72 rounded-xl"
          >
            <div className="flex h-full items-center gap-3 rounded-xl border border-(--graph-border) bg-(--graph-card) px-4 py-3">
              <Globe
                className="size-6 shrink-0 text-(--graph-accent)"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold">{hand.address.label}</p>
                <p className="font-mono text-sm wrap-anywhere text-(--graph-accent)">
                  {hand.address.host}
                </p>
              </div>
            </div>
          </GraphNode>
        </>
      ) : null}
    </div>
  );
}

function DesktopEdges() {
  return (
    <div className="mt-6 grid grid-cols-2 gap-3 @min-[61rem]:mt-0 @min-[61rem]:flex @min-[61rem]:justify-between">
      <GraphEdge
        id={CONNECTORS.desktop.id}
        className="flex flex-col items-center @min-[61rem]:order-2 @min-[61rem]:items-end"
      >
        <EdgeMeaning connector={CONNECTORS.desktop} />
        <VerticalStroke className="min-h-5 flex-1 @min-[61rem]:mr-3" />
        <EdgeLabel connector={CONNECTORS.desktop} />
        <VerticalStroke className="h-4 @min-[61rem]:mr-3" />
        <span className="flex w-0.5 justify-center @min-[61rem]:mr-3">
          <Arrowhead />
        </span>
      </GraphEdge>
      <GraphEdge
        id={CONNECTORS.files.id}
        className="flex flex-col items-center @min-[61rem]:w-[44%]"
      >
        <EdgeMeaning connector={CONNECTORS.files} />
        <Arrowhead direction="up" className="@min-[61rem]:hidden" />
        <VerticalStroke className="min-h-3 flex-1 @min-[61rem]:min-h-5" />
        <EdgeLabel connector={CONNECTORS.files} />
        <VerticalStroke className="h-[1.5625rem]" />
      </GraphEdge>
    </div>
  );
}

export function Hands() {
  return (
    <div className="@min-[61rem]:grid @min-[61rem]:grid-cols-3 @min-[61rem]:gap-x-6 @min-[61rem]:px-6">
      <HandColumn
        hand={HAND_A}
        connector={<DownEdge connector={CONNECTORS.ssh} />}
        addressEdge={CONNECTORS["url-a"]}
      />
      <HandColumn
        hand={HAND_B}
        connector={
          <DownEdge
            connector={CONNECTORS.fork}
            className="mt-6 @min-[61rem]:mt-0"
          />
        }
        addressEdge={CONNECTORS["url-b"]}
      />
      <HandColumn hand={HAND_C} connector={<DesktopEdges />} />
    </div>
  );
}
