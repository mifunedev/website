import { Brain } from "lucide-react";
import {
  BRAIN,
  BRAIN_HARNESSES,
  OPERATOR,
  SUPERVISOR,
} from "@/lib/architecture-graph/graph";
import { AgentLogo, AGENTS } from "@/sections/AgentPickerSection";
import { AdvisorTeam, BriefsEdge } from "./AdvisorTeam";
import { OperatorPortrait } from "./art";
import { ConnectPanel } from "./ConnectPanel";
import { DownEdge } from "./edges";
import { Hands } from "./HandColumn";
import { SessionCard } from "./SessionCard";
import { GraphNode, Walkthrough } from "./Walkthrough";
import "./architecture-graph.css";

const harnesses = BRAIN_HARNESSES.flatMap((logo) =>
  AGENTS.filter((agent) => agent.logo === logo),
);

function OperatorCard() {
  return (
    <GraphNode id="operator" className="mx-auto w-full max-w-md rounded-2xl">
      <div className="flex flex-col items-start gap-x-4 gap-y-2 rounded-2xl border border-(--graph-border) bg-(--graph-card) px-4 py-3 @min-[18rem]:flex-row @min-[18rem]:items-center">
        <OperatorPortrait />
        <div className="min-w-0">
          <h4 className="text-lg font-bold tracking-tight">{OPERATOR.name}</h4>
          <p className="text-sm leading-relaxed text-(--graph-muted)">
            <q>{OPERATOR.request}</q>
          </p>
        </div>
      </div>
    </GraphNode>
  );
}

function BrainPanel() {
  return (
    <GraphNode id="brain" className="rounded-2xl">
      <div className="rounded-2xl border border-(--graph-edge) bg-(--graph-brain) p-2 @min-[18rem]:p-3 @min-[30rem]:p-4 @min-[61rem]:px-[calc(1.5rem-1px)] @min-[61rem]:pt-5 @min-[61rem]:pb-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <Brain
            className="size-7 shrink-0 text-(--graph-accent)"
            aria-hidden="true"
          />
          <h4 className="text-2xl font-bold tracking-tight">{BRAIN.name}</h4>
          <p className="font-mono text-sm font-semibold text-(--graph-accent)">
            {BRAIN.spec}
          </p>
          <p className="text-sm text-(--graph-muted) @min-[61rem]:ml-auto">
            {BRAIN.modes}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-xl border border-(--graph-border) bg-(--graph-card) px-4 py-3">
          <p className="text-sm font-semibold">{BRAIN.harnessTitle}</p>
          <ul
            aria-label="Harnesses on the Brain"
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {harnesses.map(({ name, logo }) => (
              <li
                key={name}
                className="flex items-center gap-2 text-sm font-medium"
              >
                <AgentLogo logo={logo} size={20} className="size-5 rounded" />
                {name}
              </li>
            ))}
          </ul>
        </div>
        <SessionCard session={SUPERVISOR} className="mt-4" />
        <BriefsEdge />
        <AdvisorTeam />
      </div>
    </GraphNode>
  );
}

export default function ArchitectureGraph() {
  return (
    <Walkthrough>
      <div className="mx-auto max-w-2xl @min-[61rem]:max-w-none">
        <OperatorCard />
        <DownEdge id="open" />
        <GraphNode id="connect" className="mx-auto max-w-4xl rounded-2xl">
          <ConnectPanel />
        </GraphNode>
        <DownEdge id="request" />
        <BrainPanel />
        <Hands />
      </div>
    </Walkthrough>
  );
}
