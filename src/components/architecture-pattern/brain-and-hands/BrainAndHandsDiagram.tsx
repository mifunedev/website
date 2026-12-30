import { Brain } from "lucide-react";
import {
  BRAIN,
  BRAIN_HARNESSES,
  CONNECT,
  CONNECTORS,
  OPERATOR,
  SUPERVISOR,
} from "@/lib/architecture-patterns/brain-and-hands";
import { specLabel } from "@/lib/architecture-patterns/pattern";
import { AgentLogo, AGENTS } from "@/sections/AgentPickerSection";
import { AdvisorTeam, BriefsEdge } from "./AdvisorTeam";
import { OperatorPortrait } from "./art";
import { ConnectPanel } from "./ConnectPanel";
import { DownEdge } from "../edges";
import { Hands } from "./Hands";
import { SessionCard } from "../SessionCard";
import { GraphNode, WalkthroughTrigger } from "../Walkthrough";

const harnesses = BRAIN_HARNESSES.flatMap((logo) =>
  AGENTS.filter((agent) => agent.logo === logo),
);

function BrainPanel() {
  return (
    <GraphNode id={BRAIN.id} className="rounded-2xl">
      <div className="rounded-2xl border border-(--graph-edge) bg-(--graph-brain) p-2 @min-[18rem]:p-3 @min-[30rem]:p-4 @min-[61rem]:px-[calc(1.5rem-1px)] @min-[61rem]:pt-5 @min-[61rem]:pb-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <Brain
            className="size-7 shrink-0 text-(--graph-accent)"
            aria-hidden="true"
          />
          <h3 className="text-2xl font-bold tracking-tight">{BRAIN.name}</h3>
          <p className="font-mono text-sm font-semibold text-(--graph-accent)">
            {specLabel(BRAIN.spec)}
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

export function BrainAndHandsDiagram() {
  return (
    <div className="mx-auto max-w-2xl @min-[61rem]:max-w-none">
      <WalkthroughTrigger
        id={OPERATOR.id}
        icon={<OperatorPortrait />}
        title={OPERATOR.name}
        className="mx-auto max-w-md"
      >
        <q>{OPERATOR.request}</q>
      </WalkthroughTrigger>
      <DownEdge connector={CONNECTORS.open} />
      <GraphNode id={CONNECT.id} className="mx-auto max-w-4xl rounded-2xl">
        <ConnectPanel />
      </GraphNode>
      <DownEdge connector={CONNECTORS.request} />
      <BrainPanel />
      <Hands />
    </div>
  );
}
