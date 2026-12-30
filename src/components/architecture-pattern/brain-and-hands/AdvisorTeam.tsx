import { Check } from "lucide-react";
import {
  CHANNELS,
  CONNECTORS,
  DEMO_TOOLS,
  DEV_ADVISOR,
  DEV_CHECKS,
  PRODUCT_DEMO_ADVISOR,
  SOCIAL_ADVISOR,
  USER_STORY,
  WORKERS,
} from "@/lib/architecture-patterns/brain-and-hands";
import {
  Arrowhead,
  DesktopOnly,
  DownEdge,
  EdgeLabel,
  EdgeMeaning,
  HorizontalStroke,
  VerticalStroke,
} from "../edges";
import { BrandMark } from "./BrandMark";
import { SessionCard } from "../SessionCard";
import { GraphEdge, GraphNode } from "../Walkthrough";

const insetClassName =
  "rounded-lg border border-(--graph-session-rule) bg-(--graph-session-inset) p-2 text-sm @min-[18rem]:p-3 leading-relaxed";

const stackedRailClassName = "absolute -left-5 w-5 @min-[61rem]:hidden";

function StackedRail({ isLast = false }: { isLast?: boolean }) {
  return (
    <GraphEdge
      id={CONNECTORS.briefs.id}
      className={`${stackedRailClassName} -top-4 bottom-0`}
    >
      <VerticalStroke
        className={`absolute left-2 ${isLast ? "top-0 h-9.5" : "inset-y-0"}`}
      />
      <div className="absolute top-9 right-0 left-2 flex h-0.5 items-center">
        <HorizontalStroke className="flex-1" />
        <Arrowhead direction="right" />
      </div>
    </GraphEdge>
  );
}

export function BriefsEdge() {
  return (
    <GraphEdge id={CONNECTORS.briefs.id}>
      <EdgeMeaning connector={CONNECTORS.briefs} />
      <div className="flex flex-col items-start @min-[61rem]:hidden">
        <VerticalStroke className="ml-2 h-4" />
        <EdgeLabel connector={CONNECTORS.briefs} />
        <VerticalStroke className="ml-2 h-5" />
      </div>
      <DesktopOnly>
        <div className="flex flex-col items-center">
          <VerticalStroke className="h-4" />
          <EdgeLabel connector={CONNECTORS.briefs} />
          <VerticalStroke className="h-3" />
        </div>
        <div className="grid h-7 grid-cols-3 gap-x-6">
          <div className="relative col-span-2">
            <HorizontalStroke className="absolute top-0 -right-6 left-1/2" />
            <div className="absolute inset-y-0 left-1/2 flex w-4 -translate-x-1/2 flex-col items-center">
              <VerticalStroke className="flex-1" />
              <Arrowhead />
            </div>
          </div>
          <div className="relative">
            <HorizontalStroke className="absolute top-0 right-[calc(50%-0.875rem)] left-0" />
            <VerticalStroke className="absolute inset-y-0 left-3" />
            <div className="absolute inset-y-0 left-[calc(50%+0.875rem)] flex w-4 -translate-x-1/2 flex-col items-center">
              <VerticalStroke className="flex-1" />
              <Arrowhead />
            </div>
          </div>
        </div>
      </DesktopOnly>
    </GraphEdge>
  );
}

function WorkerBranch({ joins = false }: { joins?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative min-h-6 flex-1 *:absolute *:bg-(--graph-session-accent) ${joins ? "-scale-y-100" : ""}`}
    >
      <span className="top-0 left-1/2 h-1/2 w-0.5 -translate-x-1/2" />
      <span className="top-1/2 bottom-0 left-1/2 w-0.5 -translate-x-1/2 @min-[20rem]:hidden" />
      <span className="top-1/2 right-[calc(25%-0.25rem)] left-[calc(25%-0.25rem)] hidden h-0.5 @min-[20rem]:block" />
      <span className="top-1/2 bottom-0 left-[calc(25%-0.25rem)] hidden w-0.5 @min-[20rem]:block" />
      <span className="top-1/2 right-[calc(25%-0.25rem)] bottom-0 hidden w-0.5 @min-[20rem]:block" />
    </div>
  );
}

function DevelopmentAdvisor() {
  return (
    <SessionCard session={DEV_ADVISOR} className="h-full">
      <p className={`mt-4 ${insetClassName}`}>
        <strong className="mr-1 font-mono text-(--graph-session-accent)">
          {USER_STORY.id}
        </strong>{" "}
        {USER_STORY.text}
      </p>
      <GraphNode
        id={WORKERS.id}
        className="flex flex-1 flex-col rounded-lg outline-(--graph-session-accent)"
      >
        <WorkerBranch />
        <ul
          aria-label="Worker subagents"
          className="grid gap-3 @min-[20rem]:grid-cols-2 @min-[20rem]:gap-4"
        >
          {WORKERS.items.map(({ name, task }) => (
            <li key={name} className={insetClassName}>
              <strong className="block font-semibold text-(--graph-session-accent)">
                {name}
              </strong>
              {task}
            </li>
          ))}
        </ul>
        <WorkerBranch joins />
      </GraphNode>
      <div className={insetClassName}>
        <p className="font-semibold">{DEV_CHECKS.title}</p>
        <ul className="mt-1.5 grid gap-x-4 gap-y-1 text-(--graph-session-muted) @min-[30rem]:grid-cols-2">
          {DEV_CHECKS.items.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check
                className="mt-0.5 size-4 shrink-0 text-(--graph-session-accent)"
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </SessionCard>
  );
}

function DemoTools() {
  return (
    <dl className={`mt-4 grid gap-1 ${insetClassName}`}>
      {DEMO_TOOLS.map(({ use, names }) => (
        <div key={use} className="flex flex-wrap justify-between gap-x-3">
          <dt className="font-semibold text-(--graph-session-accent)">{use}</dt>
          <dd>{names.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}

function Channels() {
  return (
    <dl className={`mt-4 grid gap-1 ${insetClassName}`}>
      {CHANNELS.map(({ cut, names }) => (
        <div key={cut} className="flex flex-wrap justify-between gap-x-3">
          <dt className="font-semibold text-(--graph-session-accent)">{cut}</dt>
          <dd className="flex flex-wrap gap-x-3">
            {names.map((name) => (
              <span key={name} className="inline-flex items-center gap-1.5">
                <BrandMark name={name} />
                {name}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function AdvisorTeam() {
  return (
    <>
      <div className="flex flex-col gap-4 pl-5 @min-[61rem]:grid @min-[61rem]:grid-cols-3 @min-[61rem]:gap-x-6 @min-[61rem]:gap-y-0 @min-[61rem]:pl-0">
        <div className="relative @min-[61rem]:col-span-2">
          <StackedRail />
          <DevelopmentAdvisor />
        </div>
        <div className="flex flex-col">
          <div className="relative @min-[61rem]:pl-7">
            <StackedRail />
            <DesktopOnly>
              <GraphEdge
                id={CONNECTORS.briefs.id}
                className="absolute inset-y-0 left-3 flex w-0.5 flex-col items-center"
              >
                <VerticalStroke className="flex-1" />
                <Arrowhead />
              </GraphEdge>
            </DesktopOnly>
            <SessionCard session={PRODUCT_DEMO_ADVISOR}>
              <DemoTools />
            </SessionCard>
            <div className="relative @min-[61rem]:-ml-7">
              <DownEdge connector={CONNECTORS.paths} />
              <DesktopOnly>
                <GraphEdge
                  id={CONNECTORS.desktop.id}
                  className="absolute inset-y-0 right-3"
                >
                  <VerticalStroke className="h-full" />
                </GraphEdge>
              </DesktopOnly>
            </div>
          </div>
          <div className="relative flex flex-1 flex-col @min-[61rem]:pr-7">
            <StackedRail isLast />
            <SessionCard session={SOCIAL_ADVISOR} className="flex-1">
              <Channels />
            </SessionCard>
            <DesktopOnly>
              <GraphEdge
                id={CONNECTORS.desktop.id}
                className="absolute inset-y-0 right-3"
              >
                <VerticalStroke className="h-full" />
              </GraphEdge>
            </DesktopOnly>
          </div>
        </div>
      </div>
      <DesktopOnly>
        <div className="grid h-6 grid-cols-3 gap-x-6">
          <GraphEdge id={CONNECTORS.ssh.id} className="flex justify-center">
            <VerticalStroke className="h-full" />
          </GraphEdge>
          <GraphEdge id={CONNECTORS.fork.id} className="flex justify-center">
            <VerticalStroke className="h-full" />
          </GraphEdge>
          <div className="relative">
            <GraphEdge
              id={CONNECTORS.files.id}
              className="flex h-full w-[44%] flex-col items-center"
            >
              <Arrowhead direction="up" />
              <VerticalStroke className="flex-1" />
            </GraphEdge>
            <GraphEdge
              id={CONNECTORS.desktop.id}
              className="absolute inset-y-0 right-3"
            >
              <VerticalStroke className="h-full" />
            </GraphEdge>
          </div>
        </div>
      </DesktopOnly>
    </>
  );
}
