import {
  AUTO_PAUSE_DEFAULT_IDLE_MINUTES,
  cloudNodePlans,
  countWord,
  DEFAULT_NODE_SPEC,
  FREE_TIER_NODE_COUNT,
  FREE_TIER_NODE_SPECS,
  FREE_TIER_STARTER_HOURS,
  formatSpecList,
  isFreeTierEligible,
  planBySpec,
  type NodeSpec,
} from "../../config/cloud-pricing.ts";
import {
  commandText,
  computerById,
  computerSummary,
  type ArchitecturePattern,
  type Computer,
  type Need,
  type Selection,
  type SetupCommand,
  type SetupStep,
  type Text,
} from "./pattern.ts";

type Selectable = Pick<ArchitecturePattern, "computers" | "setup">;

export type ResolvedSetup = {
  computers: Computer[];
  fitsFreeTier: boolean;
  prompt: { intro: string; text: string };
  steps: SetupStep[];
};

const FREE_NODES = `${countWord(FREE_TIER_NODE_COUNT)} ${formatSpecList(FREE_TIER_NODE_SPECS)} nodes`;

export const FREE_TIER_STATUS = {
  fits: `Fits the free tier: up to ${FREE_NODES} in your personal space, after an access review. They share a one-time ${FREE_TIER_STARTER_HOURS} running hours.`,
  paid: `Needs paid usage: the free tier covers ${FREE_NODES}.`,
};

export const AUTO_PAUSE_GUIDE = {
  label: "How Auto-pause works",
  href: "/docs/console/nodes#lifecycle",
};

export function autoPauseNote(computers: Computer[]) {
  const alwaysOn = computers
    .filter(({ billing }) => billing === "Always On")
    .map(({ name }) => name)
    .join(" and ");
  const nodes = alwaysOn ? `Idle nodes other than ${alwaysOn}` : "Idle nodes";
  const benefit = fitsFreeTier(computers)
    ? "saves your free hours"
    : "stops their compute charges";
  return [
    `${nodes} pause after ${AUTO_PAUSE_DEFAULT_IDLE_MINUTES} minutes by default, which ${benefit}.`,
    ...(alwaysOn ? [`Always On turns this off for ${alwaysOn}.`] : []),
    "Close the agent when you finish, because a running agent keeps its node awake.",
  ].join(" ");
}

const isKept = ({ role }: Computer) => role === "brain";

export const fullSelection = (computers: Computer[]): Selection =>
  Object.fromEntries(computers.map(({ id, spec }) => [id, spec]));

export function isSameSelection(a: Selection, b: Selection) {
  const ids = Object.keys(a);
  return (
    ids.length === Object.keys(b).length &&
    ids.every((id) => id in b && a[id] === b[id])
  );
}

export function allowedSpecs(
  computers: Computer[],
  selection: Selection,
  id: string,
): NodeSpec[] {
  const { spec, role, tools, forkOf } = computerById({ computers }, id);
  if (!spec) return [];
  const source = forkOf ? selection[forkOf] : undefined;
  const minRamGb =
    role === "brain" || tools.includes("desktop")
      ? planBySpec(DEFAULT_NODE_SPEC).ramGb
      : 0;
  const minDiskGb = source ? planBySpec(source).diskGb : 0;
  return cloudNodePlans
    .filter(({ ramGb, diskGb }) => ramGb >= minRamGb && diskGb >= minDiskGb)
    .map((plan) => plan.spec);
}

function withValidSpecs(computers: Computer[], selection: Selection) {
  const order = cloudNodePlans.map(({ spec }) => spec);
  const valid = { ...selection };
  for (const { id } of computers) {
    const spec = valid[id];
    const allowed = allowedSpecs(computers, valid, id);
    if (!spec || allowed.includes(spec)) continue;
    const distance = (candidate: NodeSpec) =>
      Math.abs(order.indexOf(candidate) - order.indexOf(spec));
    valid[id] = allowed.reduce((nearest, candidate) =>
      distance(candidate) < distance(nearest) ? candidate : nearest,
    );
  }
  return valid;
}

export const withSpec = (
  computers: Computer[],
  selection: Selection,
  id: string,
  spec: NodeSpec,
) => withValidSpecs(computers, { ...selection, [id]: spec });

export function withToggle(
  computers: Computer[],
  selection: Selection,
  id: string,
): Selection {
  const next = { ...selection };
  if (id in selection) {
    const remove = (removed: string) => {
      delete next[removed];
      for (const { id: fork, forkOf } of computers)
        if (forkOf === removed) remove(fork);
    };
    remove(id);
    const hasHand = computers.some(
      (computer) => !isKept(computer) && computer.id in next,
    );
    return hasHand ? next : selection;
  }
  for (let added: string | undefined = id; added && !(added in next);) {
    const computer = computerById({ computers }, added);
    next[added] = computer.spec;
    added = computer.forkOf;
  }
  return withValidSpecs(computers, next);
}

export function changeNotice(
  computers: Computer[],
  before: Selection,
  after: Selection,
  changedId: string,
) {
  if (isSameSelection(before, after)) return "Keep at least one Hand.";
  const changed = computerById({ computers }, changedId).name;
  return computers
    .filter(({ id }) => id !== changedId)
    .flatMap(({ id, name }) => {
      if (id in after && !(id in before))
        return [`Added ${name}, because ${changed} is a fork of it.`];
      if (id in before && !(id in after))
        return [`Removed ${name}, because it is a fork of ${changed}.`];
      if (before[id] !== after[id])
        return [
          `Moved ${name} to ${after[id]}, because a fork needs as much disk as its source.`,
        ];
      return [];
    })
    .join(" ");
}

export function fitsFreeTier(computers: Computer[]) {
  return (
    computers.length <= FREE_TIER_NODE_COUNT &&
    computers.every(
      ({ provider, spec }) =>
        provider === "console" && spec && isFreeTierEligible(spec),
    )
  );
}

function selectedComputers(all: Computer[], selection: Selection) {
  const computers = all
    .filter(({ id }) => id in selection)
    .map((computer) => ({ ...computer, spec: selection[computer.id] }));
  const isFree = fitsFreeTier(computers);
  return computers.map((computer): Computer => {
    const { billing, spec } = computer;
    if (isFree) return { ...computer, billing: undefined };
    const hasReservation = spec && planBySpec(spec).alwaysOnMonthlyUsd;
    return billing === "Always On" && !hasReservation
      ? { ...computer, billing: "Pay as you go" }
      : computer;
  });
}

const TOKEN = /\{(create|fork|summary|spec|names) ([^}]+)\}/g;
const REFERENCES = /\{(?:create|fork|summary|spec) ([^}]+)\}|<([^>]+)>/g;

export function resolveSetup(
  { computers: all, setup }: Selectable,
  selection: Selection,
): ResolvedSetup {
  const computers = selectedComputers(all, selection);
  const isFree = fitsFreeTier(computers);
  const byId = new Map(computers.map((computer) => [computer.id, computer]));
  const isRemoved = (id: string) =>
    !byId.has(id) && all.some((computer) => computer.id === id);

  const isMet = (need: Need) =>
    (need.with ?? []).every((id) => byId.has(id)) &&
    !(need.without ?? []).some((id) => byId.has(id)) &&
    (!need.alwaysOn || byId.get(need.alwaysOn)?.billing === "Always On") &&
    (!need.paidSize ||
      !isFreeTierEligible(
        byId.get(need.paidSize)?.spec ?? FREE_TIER_NODE_SPECS[0],
      )) &&
    (need.freeTier === undefined || need.freeTier === isFree);

  const hasNoRemoved = (text: string) =>
    ![...text.matchAll(REFERENCES)].some(([, token, placeholder]) =>
      isRemoved(token ?? placeholder),
    );

  const fill = (text: string) =>
    text.replace(TOKEN, (_, token: string, value: string) => {
      if (token === "names")
        return value
          .split(" ")
          .flatMap((id) => byId.get(id)?.name ?? [])
          .join(" and ");
      const computer = computerById({ computers }, value);
      if (token === "summary") return computerSummary(computer);
      if (token === "spec") return computer.spec ?? "";
      const command: SetupCommand =
        token === "create" ? { create: value } : { fork: value };
      return commandText(
        { computers },
        { place: { computer: value } },
        command,
      );
    });

  const linesOf = (text: Text) =>
    (typeof text === "string" ? [text] : text)
      .map((line) => (typeof line === "string" ? { text: line } : line))
      .filter((line) => isMet(line) && hasNoRemoved(line.text))
      .map((line) => fill(line.text));

  const hasNoRemovedCommand = (command: SetupCommand) => {
    if (typeof command === "string") return hasNoRemoved(command);
    return !isRemoved("create" in command ? command.create : command.fork);
  };

  const sections = setup.prompt.sections.flatMap(({ label, list, lines }) => {
    const kept = linesOf(lines).map((line, index) => {
      if (list === "numbers") return `${index + 1}. ${line}`;
      return list === "bullets" ? `- ${line}` : line;
    });
    return kept.length > 0 ? [[`${label}:`, ...kept].join("\n")] : [];
  });

  const steps = setup.steps.flatMap((step): SetupStep[] => {
    const { title, place, note, link } = step;
    const commands = step.commands.filter(hasNoRemovedCommand);
    if (!isMet(step) || (step.commands.length > 0 && commands.length === 0))
      return [];
    return [
      {
        title: fill(title),
        place,
        note: linesOf(note).join(" "),
        commands,
        ...(link && isMet(link)
          ? { link: { label: link.label, href: link.href } }
          : {}),
      },
    ];
  });

  return {
    computers,
    fitsFreeTier: isFree,
    prompt: {
      intro: linesOf(setup.prompt.intro).join(" "),
      text: sections.join("\n\n"),
    },
    steps,
  };
}
