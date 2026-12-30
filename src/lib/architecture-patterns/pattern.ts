import { planBySpec, type NodeSpec } from "../../config/cloud-pricing.ts";

export type ComputerTool = "code-server" | "t3" | "docker" | "desktop";

export const TOOL_LABELS: Record<ComputerTool, string> = {
  "code-server": "Editor",
  t3: "T3 Code",
  docker: "Docker",
  desktop: "Desktop",
};

export type Computer = {
  id: string;
  name: string;
  role: "brain" | "hand" | "base";
  provider: "console" | "docker" | "exedev";
  spec?: NodeSpec;
  tools: ComputerTool[];
  forkOf?: string;
  job?: string;
  billing?: "Pay as you go" | "Always On";
};

export type Connector = {
  id: string;
  from: string;
  to: string;
  label: string;
  stackedLabel?: string;
  meaning: string;
};

export type WalkthroughStep = {
  target: string;
  nodes: string[];
  edges: string[];
  caption: string;
};

export type SetupCommand = string | { create: string } | { fork: string };

export type SetupStep = {
  title: string;
  place: "operator" | "console" | { computer: string };
  note: string;
  commands: SetupCommand[];
  link?: { label: string; href: string };
};

export type Selection = Record<string, NodeSpec | undefined>;

export type Need = {
  with?: string[];
  without?: string[];
  alwaysOn?: string;
  paidSize?: string;
  freeTier?: boolean;
};

export type Text = string | (string | (Need & { text: string }))[];

export type PromptSection = {
  heading: string;
  lines: Text;
};

export type SetupStepTemplate = Need &
  Omit<SetupStep, "note" | "link"> & {
    note: Text;
    link?: Need & NonNullable<SetupStep["link"]>;
  };

export type Preset = { name: string; outcome: string; selection: Selection };

export type ArchitecturePattern = {
  name: string;
  title: string;
  subtitle: string;
  caption: string;
  roadmap?: { label: string; status: string };
  credit?: { label: string; title: string; source: string; href: string };
  parts: string[];
  computers: Computer[];
  connectors: Record<string, Connector>;
  walkthrough: WalkthroughStep[];
  setup: {
    title: string;
    hint: string;
    presets: [Preset, ...Preset[]];
    prompt: { intro: Text; opening: string; sections: PromptSection[] };
    intro: string;
    steps: SetupStepTemplate[];
  };
};

type WithComputers = Pick<ArchitecturePattern, "computers">;

export function connectorsById<K extends string>(
  connectors: Record<K, Omit<Connector, "id">>,
) {
  return Object.fromEntries(
    Object.entries<Omit<Connector, "id">>(connectors).map(([id, connector]) => [
      id,
      { ...connector, id },
    ]),
  ) as Record<K, Connector>;
}

export function specLabel(name: NodeSpec) {
  const { spec, vcpu, ramGb } = planBySpec(name);
  return `${spec} · ${vcpu} vCPU · ${ramGb} GB RAM`;
}

export function computerSummary({ name, spec, tools, billing }: Computer) {
  const facts = [
    spec ? specLabel(spec).replace(spec, "`$&`") : "Default size",
    ...tools.map((tool) => TOOL_LABELS[tool]),
    ...(billing ? [billing] : []),
  ];
  return `${name}: ${facts.join(", ")}.`;
}

export function computerById({ computers }: WithComputers, id: string) {
  const computer = computers.find((candidate) => candidate.id === id);
  if (!computer) throw new Error(`unknown computer: ${id}`);
  return computer;
}

const providerFlags = ({ provider }: Computer) =>
  provider === "console" ? [] : ["--provider", provider];

const operatorFlags = ({ provider }: Computer, isOperator: boolean) =>
  provider === "console" && isOperator ? ["--operator"] : [];

function createCommand(computer: Computer, isOperator: boolean) {
  const { name, spec, role, tools } = computer;
  const toolFlags = tools
    .filter((tool) => tool !== "docker" || role === "brain")
    .map((tool) => `--${tool}`);
  return [
    "agro node create",
    ...providerFlags(computer),
    "--name",
    name,
    ...(spec ? ["--spec", spec] : []),
    ...(role === "hand" ? [] : ["--profile", role]),
    ...toolFlags,
    ...operatorFlags(computer, isOperator || role === "brain"),
  ].join(" ");
}

function forkCommand(fork: Computer, source: Computer, isOperator: boolean) {
  return [
    "agro node fork",
    `<${source.id}>`,
    ...providerFlags(fork),
    ...(fork.spec && fork.spec !== source.spec ? ["--spec", fork.spec] : []),
    "--name",
    fork.name,
    ...operatorFlags(fork, isOperator),
  ].join(" ");
}

export function commandText(
  pattern: WithComputers,
  { place }: Pick<SetupStep, "place">,
  command: SetupCommand,
) {
  if (typeof command === "string") return command;
  const isOperator = place === "operator";
  if ("create" in command)
    return createCommand(computerById(pattern, command.create), isOperator);
  const fork = computerById(pattern, command.fork);
  if (!fork.forkOf) throw new Error(`${fork.id} is not a fork`);
  return forkCommand(fork, computerById(pattern, fork.forkOf), isOperator);
}

export function placeLabel(pattern: WithComputers, place: SetupStep["place"]) {
  if (place === "operator") return "On your computer";
  if (place === "console") return "In the Console";
  const { name, role } = computerById(pattern, place.computer);
  return name.toLowerCase() === role ? `On the ${name}` : `On ${name}`;
}
