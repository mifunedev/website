import {
  sessionSteps,
  shellNodes,
  type Focus,
  type SceneEvent,
  type SessionStep,
  type Shell,
  type StageLinkId,
  type StageNodeId,
} from "../../data/heroTerminal.ts";
import type { SessionEntry, SessionView } from "./sessionTimeline.ts";
import type { StageState } from "./stage.ts";

export type FocusStep = Pick<
  SessionStep,
  "focus" | "output" | "shellFocus" | "settle"
>;

export type FocusState = {
  step: number;
  nodes: StageNodeId[];
  links: StageLinkId[];
  region: boolean;
  packets: StageLinkId | null;
  running: boolean;
  flashKey: number | null;
  calm: boolean;
  preview: boolean;
};

type Level = { rest: number; dim: number; focus: number };

export const OPACITY = {
  node: { rest: 0.9, dim: 0.65, focus: 1 },
  link: { rest: 0.9, dim: 0.65, focus: 1 },
  text: { rest: 0.95, dim: 0.85, focus: 1 },
} satisfies Record<string, Level>;

export type Emphasis = {
  birthStep: number | null;
  packets: StageLinkId | null;
  ring: "breathe" | "flash" | null;
};

const active = (focus: FocusState | null): focus is FocusState =>
  Boolean(focus && !focus.calm);

export function deriveEmphasis(
  focus: FocusState | null,
  stage: StageState,
): Emphasis {
  if (!active(focus) || focus.preview)
    return { birthStep: null, packets: null, ring: null };
  const birth = stage.nodes.some((node) => node.step === focus.step);
  const packets =
    focus.packets && stage.links.some((link) => link.id === focus.packets)
      ? focus.packets
      : null;
  const ring =
    birth || packets
      ? null
      : focus.running
        ? "breathe"
        : focus.flashKey != null
          ? "flash"
          : null;
  return { birthStep: birth ? focus.step : null, packets, ring };
}

const level = (o: Level, focus: FocusState | null, inFocus: boolean) =>
  !focus ? o.rest : focus.calm || inFocus ? o.focus : o.dim;

const touches = (focus: FocusState | null, id: StageNodeId) =>
  active(focus) && focus.nodes.includes(id);

const touchesLink = (focus: FocusState | null, id: StageLinkId) =>
  active(focus) && focus.links.includes(id);

export const isLit = (id: StageNodeId, focus: FocusState | null) =>
  touches(focus, id) && !focus!.preview;

export const isAccented = (id: StageNodeId, focus: FocusState | null) =>
  Boolean(focus?.calm) || touches(focus, id);

export const isLinkAccented = (id: StageLinkId, focus: FocusState | null) =>
  Boolean(focus?.calm) || touchesLink(focus, id);

export const isRegionAccented = (focus: FocusState | null) =>
  Boolean(focus?.calm || focus?.region);

export const isLinkLit = (id: StageLinkId, focus: FocusState | null) =>
  touchesLink(focus, id) && !focus!.preview;

export const isRegionLit = (focus: FocusState | null) =>
  active(focus) && focus.region && !focus.preview;

export const nodeOpacity = (id: StageNodeId, focus: FocusState | null) =>
  level(OPACITY.node, focus, touches(focus, id));

export const nodeTextOpacity = (id: StageNodeId, focus: FocusState | null) =>
  level(OPACITY.text, focus, touches(focus, id));

export const linkOpacity = (id: StageLinkId, focus: FocusState | null) =>
  level(OPACITY.link, focus, touchesLink(focus, id));

export const labelOpacity = (id: StageLinkId, focus: FocusState | null) =>
  level(OPACITY.text, focus, touchesLink(focus, id));

export const regionOpacity = (focus: FocusState | null) =>
  level(OPACITY.node, focus, Boolean(focus?.region));

export const regionTextOpacity = (focus: FocusState | null) =>
  level(OPACITY.text, focus, Boolean(focus?.region));

const union = <T>(a: T[], b: T[]) => [
  ...a,
  ...b.filter((item) => !a.includes(item)),
];

export const hereOf = (shell: Shell): StageNodeId | null =>
  shellNodes[shell.host] ?? null;

export function createdFocus(
  scene: SceneEvent[] = [],
): Required<Omit<Focus, "packets">> | null {
  const nodes = scene.flatMap((event) => ("add" in event ? [event.add] : []));
  if (nodes.length === 0) return null;
  return {
    nodes,
    links: scene.flatMap((event) => ("link" in event ? [event.link] : [])),
    region: scene.some((event) => "region" in event),
  };
}

const quiet = (step: number) => ({
  step,
  packets: null,
  running: false,
  flashKey: null,
});

const calmAt = (step: number): FocusState => ({
  ...quiet(step),
  nodes: [],
  links: [],
  region: false,
  calm: true,
  preview: false,
});

export function previewOf(step: FocusStep): Required<Omit<Focus, "packets">> {
  const parts = [
    step.focus,
    ...step.output.flatMap((line) => [line.focus, createdFocus(line.scene)]),
  ].filter((part): part is Focus => Boolean(part));
  return {
    nodes: parts.reduce<StageNodeId[]>(
      (all, part) => union(all, part.nodes),
      [],
    ),
    links: parts.reduce<StageLinkId[]>(
      (all, part) => union(all, part.links),
      [],
    ),
    region: parts.some((part) => part.region),
  };
}

export function deriveFocus(
  {
    entries,
    draft,
    shell,
    stepIndex,
  }: Pick<SessionView, "entries" | "draft" | "shell" | "stepIndex">,
  steps: FocusStep[] = sessionSteps,
): FocusState | null {
  if (draft) {
    const lit = litSet(
      entries,
      shell,
      shell,
      previewOf(steps[stepIndex]),
      false,
      () => settledLit(entries, shell, steps),
    );
    return { ...quiet(stepIndex), ...lit, calm: false, preview: true };
  }
  const prompts = entries.flatMap((entry, i) =>
    entry.kind === "prompt" ? [i] : [],
  );
  if (prompts.length === 0) return null;
  const start = prompts[prompts.length - 1];
  const step = prompts.length - 1;
  if (steps[step].settle && draft === "") return calmAt(step);

  const prompt = entries[start] as Extract<SessionEntry, { kind: "prompt" }>;
  const switched = prompt.shell.host !== shell.host;
  const focus = (switched && steps[step].shellFocus) || steps[step].focus;
  let nodes = [...focus.nodes];
  let links = [...focus.links];
  let region = focus.region ?? false;
  let named = false;
  let running = false;
  let flashKey: number | null = null;
  for (let i = start + 1; i < entries.length; i++) {
    const entry = entries[i];
    if (entry.kind !== "output") continue;
    if (entry.spinning) {
      running = true;
      continue;
    }
    const { line } = entry;
    if (line.spinnerMs || line.scene || line.focus) flashKey = i;
    const created = createdFocus(line.scene);
    if (created) ({ nodes, links, region } = created);
    if (line.focus) {
      nodes = union(nodes, line.focus.nodes);
      links = union(links, line.focus.links);
      region ||= line.focus.region ?? false;
    }
    named ||= Boolean(created || line.focus);
  }
  const previous = () =>
    settledLit(entries.slice(0, start), prompt.shell, steps);
  const lit = litSet(
    entries,
    prompt.shell,
    shell,
    { nodes, links, region },
    named,
    previous,
  );
  return {
    step,
    ...lit,
    packets: focus.packets ?? null,
    running,
    flashKey,
    calm: false,
    preview: false,
  };
}

type Parts = { nodes: StageNodeId[]; links: StageLinkId[]; region: boolean };

const NONE: Parts = { nodes: [], links: [], region: false };

const merge = (...parts: Parts[]): Parts => ({
  nodes: parts.reduce<StageNodeId[]>((all, part) => union(all, part.nodes), []),
  links: parts.reduce<StageLinkId[]>((all, part) => union(all, part.links), []),
  region: parts.some((part) => part.region),
});

function onStage(entries: SessionEntry[]): Parts {
  return merge(
    ...entries.flatMap((entry) =>
      entry.kind === "output" && !entry.spinning
        ? [createdFocus(entry.line.scene) ?? NONE]
        : [],
    ),
  );
}

export function chainOf(shell: Shell): Parts {
  const here = hereOf(shell);
  if (here === "brain")
    return {
      nodes: ["laptop", "brain"],
      links: ["laptop→brain"],
      region: false,
    };
  return { nodes: here ? [here] : [], links: [], region: false };
}

export function pathOf(
  host: StageNodeId | null,
  target: StageNodeId,
  stageLinks: StageLinkId[],
): Parts {
  const nodes = [target];
  const links: StageLinkId[] = [];
  let at = target;
  while (at !== host) {
    const link = stageLinks.find((id) => id.endsWith(`→${at}`));
    if (!link) break;
    links.push(link);
    at = link.slice(0, link.indexOf("→")) as StageNodeId;
    nodes.push(at);
  }
  return {
    nodes: at === host ? nodes : [target],
    links: at === host ? links : [],
    region: false,
  };
}

function settledLit(
  entries: SessionEntry[],
  shell: Shell,
  steps: FocusStep[],
): Parts {
  const settled = deriveFocus(
    { entries, draft: "", shell, stepIndex: 0 },
    steps,
  );
  return settled
    ? { nodes: settled.nodes, links: settled.links, region: settled.region }
    : NONE;
}

function litSet(
  entries: SessionEntry[],
  host: Shell,
  shell: Shell,
  own: Parts,
  named: boolean,
  previous: () => Parts,
): Parts {
  const stage = onStage(entries);
  const hostNode = hereOf(host);
  const always = merge(chainOf(shell), {
    nodes: hostNode ? [hostNode] : [],
    links: [],
    region: false,
  });
  const targets = own.nodes.filter((id) => stage.nodes.includes(id));
  const path = merge(
    own,
    ...targets.map((id) => pathOf(hostNode, id, stage.links)),
  );
  const fresh =
    named ||
    (path.region && stage.region) ||
    path.nodes.some(
      (id) => stage.nodes.includes(id) && !always.nodes.includes(id),
    ) ||
    path.links.some(
      (id) => stage.links.includes(id) && !always.links.includes(id),
    );
  return merge(always, fresh ? path : previous());
}
