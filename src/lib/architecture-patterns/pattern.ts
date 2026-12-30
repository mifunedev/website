import { planBySpec, type NodeSpec } from "../../config/cloud-pricing.ts";

export type ComputerTool = "code-server" | "t3" | "docker" | "desktop";

export type Computer = {
  id: string;
  name: string;
  role: "brain" | "hand" | "base";
  provider: "console" | "docker" | "exedev";
  spec?: NodeSpec;
  tools: ComputerTool[];
  forkOf?: string;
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

export type ArchitecturePattern = {
  name: string;
  title: string;
  subtitle: string;
  caption: string;
  parts: string[];
  computers: Computer[];
  connectors: Record<string, Connector>;
  walkthrough: WalkthroughStep[];
  setup: { title: string; intro: string; steps: SetupStep[] };
};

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

export function computerById({ computers }: ArchitecturePattern, id: string) {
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
  pattern: ArchitecturePattern,
  { place }: SetupStep,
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

export function placeLabel(
  pattern: ArchitecturePattern,
  place: SetupStep["place"],
) {
  if (place === "operator") return "On your computer";
  if (place === "console") return "In the Console";
  const { name, role } = computerById(pattern, place.computer);
  return name.toLowerCase() === role ? `On the ${name}` : `On ${name}`;
}
