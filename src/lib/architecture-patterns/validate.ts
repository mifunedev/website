import {
  computerSummary,
  type ArchitecturePattern,
  type Computer,
} from "./pattern.ts";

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

export function patternProblems(pattern: ArchitecturePattern): string[] {
  const { roadmap, parts, computers, connectors, walkthrough, setup } = pattern;
  const problems = computers.flatMap(computerProblems);
  const ids = [...parts, ...computers.map(({ id }) => id)];
  const nodes = new Set(ids);
  const byId = new Map(computers.map((computer) => [computer.id, computer]));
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

  setup.steps.forEach(({ place, commands }, index) => {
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
  if (
    roadmap &&
    !(
      /\broadmap\b/i.test(roadmap.label) &&
      /\bnot available\b/i.test(roadmap.status)
    )
  )
    problems.push("roadmap: not marked as unavailable");

  if (!setup.prompt.intro) problems.push("prompt: no intro");
  for (const computer of computers)
    if (
      computer.role !== "brain" &&
      !setup.prompt.text.includes(computerSummary(computer))
    )
      problems.push(`prompt: no summary of ${computer.id}`);
  for (const [, id] of setup.prompt.text.matchAll(/<([^>]+)>/g))
    requireMade(id, "prompt");

  for (const { id } of computers)
    if (!made.has(id)) problems.push(`${id}: no setup command`);

  return problems;
}
