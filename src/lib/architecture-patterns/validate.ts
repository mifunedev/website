import {
  computerSummary,
  type ArchitecturePattern,
  type Computer,
  type Selection,
} from "./pattern.ts";
import {
  allowedSpecs,
  fullSelection,
  isSameSelection,
  resolveSetup,
} from "./selection.ts";

function computerProblems({ id, provider, spec, role, tools }: Computer) {
  const problems: string[] = [];
  if (provider === "exedev" ? spec : !spec)
    problems.push(`${id}: ${provider} and spec do not fit`);
  if (provider === "exedev" && role !== "hand")
    problems.push(`${id}: exedev has only hands`);
  if (provider !== "console" && tools.length > 0)
    problems.push(`${id}: only the console has tools`);
  if (role !== "brain" && tools.some((tool) => /code-server|t3/.test(tool)))
    problems.push(`${id}: editor and T3 need a brain`);
  return problems;
}

const namePattern = (name: string) =>
  new RegExp(`(?<![\\w-])${name}(?![\\w-])`);

function selectionProblems(
  { computers }: ArchitecturePattern,
  selection: Selection,
) {
  const problems = computers.flatMap(({ id, role, spec, forkOf }) => {
    if (!(id in selection))
      return role === "brain" ? [`selection: no ${id}`] : [];
    if (forkOf && !(forkOf in selection))
      return [`selection: ${id} has no source`];
    const chosen = selection[id];
    if (!spec && !chosen) return [];
    return chosen && allowedSpecs(computers, selection, id).includes(chosen)
      ? []
      : [`selection: ${chosen} does not fit ${id}`];
  });
  if (!computers.some(({ id, role }) => role !== "brain" && id in selection))
    problems.push("selection: no hand");
  return problems;
}

export function setupProblems(
  pattern: ArchitecturePattern,
  selection: Selection,
): string[] {
  const problems = selectionProblems(pattern, selection);
  if (problems.length > 0) return problems;
  const { computers, prompt, steps } = resolveSetup(pattern, selection);
  const byId = new Map(computers.map((computer) => [computer.id, computer]));

  const made = new Set<string>();
  const requireMade = (id: string, where: string) => {
    if (!byId.has(id)) problems.push(`${where}: unknown computer ${id}`);
    else if (!made.has(id)) problems.push(`${where}: ${id} is not created yet`);
  };
  const make = (id: string, isFork: boolean, where: string) => {
    const computer = byId.get(id);
    if (!computer) problems.push(`${where}: unknown computer ${id}`);
    else if (Boolean(computer.forkOf) !== isFork)
      problems.push(`${where}: wrong command for ${id}`);
    if (computer?.forkOf) {
      requireMade(computer.forkOf, where);
      if (byId.get(computer.forkOf)?.provider !== computer.provider)
        problems.push(`${where}: ${id} changes the provider`);
    }
    if (made.has(id)) problems.push(`${where}: ${id} is created twice`);
    made.add(id);
  };

  steps.forEach(({ place, commands }, index) => {
    const where = `setup ${index + 1}`;
    if (typeof place === "object") requireMade(place.computer, where);
    for (const command of commands) {
      if (typeof command === "object") {
        if ("create" in command) make(command.create, false, where);
        else make(command.fork, true, where);
        continue;
      }
      if (/^agro node (create|fork)\b/.test(command))
        problems.push(`${where}: create and fork come from the computers`);
      for (const [, id] of command.matchAll(/<([^>]+)>/g))
        requireMade(id, where);
    }
  });
  if (!prompt.intro) problems.push("prompt: no intro");
  for (const computer of computers)
    if (
      computer.role !== "brain" &&
      !prompt.text.includes(computerSummary(computer))
    )
      problems.push(`prompt: no summary of ${computer.id}`);
  for (const [, id] of prompt.text.matchAll(/`agro [^`]*?<([^>]+)>/g))
    requireMade(id, "prompt");

  const output = [
    prompt.intro,
    prompt.text,
    ...steps.flatMap(({ title, note }) => [title, note]),
  ].join("\n");
  for (const { id, name } of pattern.computers)
    if (!byId.has(id) && namePattern(name).test(output))
      problems.push(`setup: names ${id}, which is not selected`);

  for (const { id } of computers)
    if (!made.has(id)) problems.push(`${id}: no setup command`);

  return problems;
}

export function patternProblems(pattern: ArchitecturePattern): string[] {
  const { roadmap, parts, computers, connectors, walkthrough, setup } = pattern;
  const full = fullSelection(computers);
  const problems = computers.flatMap(computerProblems);
  const ids = [...parts, ...computers.map(({ id }) => id)];
  const nodes = new Set(ids);
  const requireNode = (id: string, where: string) => {
    if (!nodes.has(id)) problems.push(`${where}: unknown node ${id}`);
  };

  if (nodes.size !== ids.length) problems.push("node ids are not unique");

  for (const { id, from, to, meaning } of Object.values(connectors)) {
    requireNode(from, id);
    requireNode(to, id);
    if (!meaning) problems.push(`${id}: no meaning`);
  }

  walkthrough.forEach(({ target, nodes: shown, edges }, index) => {
    const where = `walkthrough ${index + 1}`;
    if (!shown.includes(target)) problems.push(`${where}: target not shown`);
    for (const id of shown) requireNode(id, where);
    for (const id of edges)
      if (!connectors[id]) problems.push(`${where}: unknown connector ${id}`);
  });

  if (
    roadmap &&
    !(
      /\broadmap\b/i.test(roadmap.label) &&
      /\bnot available\b/i.test(roadmap.status)
    )
  )
    problems.push("roadmap: not marked as unavailable");

  if (!setup.presets.some(({ selection }) => isSameSelection(selection, full)))
    problems.push("presets: no preset for the full setup");

  return [
    ...problems,
    ...setupProblems(pattern, full),
    ...setup.presets
      .filter(({ selection }) => !isSameSelection(selection, full))
      .flatMap(({ name, selection }) =>
        setupProblems(pattern, selection).map((text) => `${name}: ${text}`),
      ),
  ];
}
