import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { planBySpec } from "../../config/cloud-pricing.ts";
import { AGENTS } from "../../config/harnesses.ts";
import * as entry from "./brain-and-hands.ts";
import {
  commandText,
  connectorsById,
  placeLabel,
  specLabel,
  type ArchitecturePattern,
  type Computer,
} from "./pattern.ts";
import { patternProblems } from "./validate.ts";

const {
  BRAIN,
  BRAIN_HARNESSES,
  CONNECT,
  CONNECTIONS,
  CONNECTORS,
  HANDS,
  brainAndHands,
} = entry;
const { walkthrough, setup } = brainAndHands;

const docs = (path: string) =>
  readFileSync(
    new URL(`../../../content/docs/${path}.md`, import.meta.url),
    "utf8",
  );

const { roadmap, ...withoutRoadmap } = brainAndHands;
const copy = JSON.stringify({ ...entry, brainAndHands: withoutRoadmap });
const commands = setup.steps.map((step) =>
  step.commands.map((command) => commandText(brainAndHands, step, command)),
);

describe("graph structure", () => {
  it("has no problem in ids, connectors, walkthrough, or setup", () => {
    assert.deepEqual(patternProblems(brainAndHands), []);
  });

  it("gives each connector that leaves the Brain a label with its source", () => {
    for (const { from, to, label, stackedLabel } of Object.values(CONNECTORS)) {
      if (!from.startsWith("advisor") || !to.startsWith("hand")) continue;
      assert.ok(label);
      assert.ok(stackedLabel?.startsWith(from));
    }
  });

  it("has unique connection options and known harnesses", () => {
    assert.equal(CONNECTIONS.length, 6);
    assert.equal(new Set(CONNECTIONS.map(({ id }) => id)).size, 6);
    for (const logo of BRAIN_HARNESSES)
      assert.ok(
        AGENTS.some((agent) => agent.logo === logo),
        logo,
      );
  });
});

describe("walkthrough steps", () => {
  it("has six to eight steps with short captions", () => {
    assert.ok(walkthrough.length >= 6 && walkthrough.length <= 8);
    for (const { caption } of walkthrough)
      assert.ok(caption.length > 0 && caption.length <= 110, caption);
  });

  it("starts at the node that holds the trigger", () => {
    assert.equal(walkthrough[0].target, entry.OPERATOR.id);
  });

  it("covers each connector and each Hand", () => {
    const edges = new Set(walkthrough.flatMap((step) => step.edges));
    const nodes = new Set(walkthrough.flatMap((step) => step.nodes));
    assert.deepEqual([...edges].sort(), Object.keys(CONNECTORS).sort());
    for (const { id } of HANDS) assert.ok(nodes.has(id), id);
  });
});

describe("product claims", () => {
  it("writes each spec from the plans", () => {
    for (const { spec } of [BRAIN, ...HANDS]) {
      const plan = planBySpec(spec);
      assert.equal(
        specLabel(spec),
        `${plan.spec} · ${plan.vcpu} vCPU · ${plan.ramGb} GB RAM`,
      );
    }
  });

  it("shows Always On only for specs with a reservation price", () => {
    for (const { billing, spec } of HANDS)
      if (billing === "Always On")
        assert.ok(planBySpec(spec).alwaysOnMonthlyUsd, spec);
    assert.ok(planBySpec(BRAIN.spec).alwaysOnMonthlyUsd);
  });

  it("has no GPU, estimate, first-person, or third-party tool copy", () => {
    assert.doesNotMatch(
      copy,
      /\bGPU|\bEst\.|estimate|roadmap|\bmy\b (?:setup|choice)|Post-Bridge|OpenScreen|horizontal scaling/i,
    );
  });

  it("names GPU support only as a roadmap item that is not available", () => {
    assert.ok(roadmap);
    assert.match(roadmap.label, /^Roadmap: GPU support/);
    assert.match(roadmap.status, /^Not available yet\.$/);
    assert.doesNotMatch(
      `${roadmap.label} ${roadmap.status}`,
      /\d|\$|\bsoon\b|\bwill\b/,
    );
  });

  const sources: [string, string, RegExp][] = [
    ["browser terminal", "console/connect", /Ghostty terminal in your browser/],
    ["browser editor", "console/connect", /code-server in your browser/],
    ["T3 on a phone", "console/connect", /T3 on your phone over your tailnet/],
    [
      "remote desktop",
      "console/connect",
      /Linux desktop over RDP through your tailnet/,
    ],
    ["SSH command", "console/connect", /ssh ssh\.mifune\.dev/],
    ["VS Code", "console/connect", /Remote - SSH extension/],
    [
      "Brain-to-Hand SSH",
      "console/connect",
      /A brain connects to a private hand/,
    ],
    ["own subscription", "console/nodes", /your own subscription or API key/],
    ["Supervisor", "console/nodes", /you talk only to the supervisor/],
    [
      "Advisor tabs",
      "console/nodes",
      /opens an `advisor-\*` tab for each task/,
    ],
    ["fork", "console/nodes", /The whole disk carries over/],
    ["promotion", "console/nodes", /Promote the app to a fork \| `admin`/],
    [
      "node tools",
      "console/nodes",
      /\*\*Agro\*\*, \*\*Docker\*\*, or \*\*Desktop\*\*/,
    ],
    ["app URL", "console/apps", /https:\/\/<alias>\.mifune\.app/],
    ["custom domain", "console/custom-domains", /app\.example\.com/],
    ["pause", "console/billing", /A paused node incurs no compute charge/],
    ["paused storage", "console/billing", /bills at \$[\d.]+ per GB-month/],
    ["Always On pilot", "console/billing", /`US-EAST-VA-1` pilot/],
    ["no auto-pause", "console/billing", /Always On turns off idle auto-pause/],
    ["paid n8", "console/nodes", /A free node uses the `n2` or `n4` spec/],
    ["node picker", "console/connect", /Select a node from the picker/],
    [
      "harness install",
      "console/getting-started",
      /agro harness install claude --host/,
    ],
    [
      "automatic grant",
      "console/connect",
      /A hand that the brain creates[^.]*has the grant automatically/,
    ],
    ["app port", "console/apps", /The default port is `3000`/],
    ["private app", "console/apps", /A new app is private/],
    [
      "copied credentials",
      "console/nodes",
      /The fork copies the credentials on the disk/,
    ],
    [
      "stopped processes",
      "console/nodes",
      /Running processes do not carry over/,
    ],
    [
      "app before promotion",
      "console/nodes",
      /The app runs on the fork on the same port/,
    ],
    [
      "DNS records",
      "agro/lifecycle-commands",
      /`domain add` prints a CNAME record and a TXT record/,
    ],
    [
      "published domain",
      "console/custom-domains",
      /serves only a \[published app\]/,
    ],
    ["Always On role", "console/nodes", /Switch to Always On \| `admin`/],
    ["Always On return", "console/nodes", /irreversible without migration/],
    [
      "Brain creates Hands",
      "console/nodes",
      /A brain creates hands\. A brain token cannot create `--profile brain`/,
    ],
    [
      "Brain forks and pauses its Hands",
      "console/nodes",
      /Run `agro node pause <hand>`[^\n]*`agro node fork <hand>` to copy the hand[^\n]*The brain token acts only on your hands/,
    ],
    [
      "refused Brain token",
      "agro/lifecycle-commands",
      /The console refuses a brain token for each app and domain route/,
    ],
    [
      "unlisted operator Hands",
      "agro/lifecycle-commands",
      /A brain token does not list the hands that `--operator` created/,
    ],
    [
      "SSH access approval",
      "console/connect",
      /For each other hand, grant access before the brain connects/,
    ],
    [
      "app before fork",
      "agro/lifecycle-commands",
      /The app must exist before the fork/,
    ],
    [
      "node references",
      "agro/lifecycle-commands",
      /accept an index, an alias, or a UUID\. A display name does\s+not resolve/,
    ],
  ];
  for (const [claim, page, evidence] of sources) {
    it(`finds the ${claim} claim in ${page}.md`, () => {
      assert.match(docs(page), evidence);
    });
  }

  it("links to the setup guide", () => {
    assert.equal(CONNECT.guide.href, "/docs/console/connect");
  });
});

const EXPECTED_COMMANDS = [
  [
    "agro auth login",
    "agro node create --name Brain --spec n8 --profile brain --code-server --t3 --desktop --operator",
    "ssh ssh.mifune.dev",
  ],
  [
    "agro harness install claude --host",
    "agro tool install herdr --host",
    "herdr",
  ],
  [
    "agro node create --name Hand-A --spec n4",
    "agro node create --name Hand-C --spec n8 --desktop",
  ],
  ["agro app create --node <hand-a> --port 3000 --operator"],
  [
    "agro node fork <hand-a> --name Hand-B --operator",
    "agro app promote --node <hand-a> --to <hand-b> --operator",
  ],
  [
    "agro app publish --node <hand-b> --operator",
    "agro domain add app.example.com --node <hand-b> --operator",
    "agro domain verify app.example.com --node <hand-b> --operator",
  ],
  [],
  ["agro node pause <hand-a>", "agro node pause <hand-c>"],
];

const promptText = setup.prompt.text;
const codeSpans = (text: string) =>
  [...text.matchAll(/`([^`]+)`/g)].map((match) => match[1]);
const promptCommands = codeSpans(promptText);

const flagValue = (command: string, flag: string) =>
  command.match(new RegExp(` --${flag} (\\S+)`))?.[1];

function drift(lines: string[], computers: Computer[]) {
  const made = lines.filter((line) => /^agro node (create|fork) /.test(line));
  const missing = computers.filter(
    ({ name }) =>
      made.filter((line) => flagValue(line, "name") === name).length !== 1,
  );
  const wrong = made.filter((line) => {
    const computer = computers.find(
      ({ name }) => name === flagValue(line, "name"),
    );
    if (!computer) return true;
    if (computer.forkOf)
      return (
        !line.includes(` fork <${computer.forkOf}> `) ||
        computer.spec !==
          computers.find(({ id }) => id === computer.forkOf)?.spec
      );
    const tools = (["code-server", "t3", "desktop"] as const).filter((tool) =>
      line.split(" ").includes(`--${tool}`),
    );
    return (
      flagValue(line, "spec") !== computer.spec ||
      (flagValue(line, "profile") ?? "hand") !== computer.role ||
      tools.join() !== computer.tools.filter((tool) => tool !== "docker").join()
    );
  });
  return [...missing.map(({ name }) => name), ...wrong];
}

describe("setup commands", () => {
  it("gives exactly the verified commands in order", () => {
    assert.deepEqual(commands, EXPECTED_COMMANDS);
  });

  it("names the place of each step", () => {
    assert.deepEqual(
      setup.steps.map(({ place }) => placeLabel(brainAndHands, place)),
      [
        "On your computer",
        "On the Brain",
        "On the Brain",
        "On your computer",
        "On your computer",
        "On your computer",
        "In the Console",
        "On the Brain",
      ],
    );
  });

  it("creates each computer of the graph with its name, size, and tools", () => {
    assert.deepEqual(drift(EXPECTED_COMMANDS.flat(), [BRAIN, ...HANDS]), []);
  });

  for (const [change, from, to] of [
    ["name", "--name Hand-A", "--name Hand-X"],
    ["size", "--name Hand-C --spec n8", "--name Hand-C --spec n4"],
    ["tool", "--spec n8 --desktop", "--spec n8"],
    ["fork source", "fork <hand-a>", "fork <hand-c>"],
  ]) {
    it(`finds a changed ${change}`, () => {
      const changed = EXPECTED_COMMANDS.flat().map((line) =>
        line.replace(from, to),
      );
      assert.notDeepEqual(drift(changed, [BRAIN, ...HANDS]), []);
    });
  }

  it("turns on each Brain tool that the connection options show", () => {
    const options = CONNECTIONS.map(({ id }) => id as string);
    for (const [tool, option] of [
      ["code-server", "editor"],
      ["t3", "t3"],
      ["desktop", "desktop"],
    ] as const) {
      assert.ok(BRAIN.tools.includes(tool), tool);
      assert.ok(options.includes(option), option);
    }
  });

  it("uses the custom domain of Hand-B", () => {
    const host = entry.HAND_B.address?.host;
    assert.ok(host);
    for (const line of commands.flat())
      if (/^agro domain /.test(line)) assert.ok(line.includes(` ${host} `));
  });

  it("uses only verbs and flags that the CLI reference shows", () => {
    const reference = docs("agro/lifecycle-commands").replaceAll("\\|", "|");
    const spans = [...reference.matchAll(/`(agro [^`\n]+)`/g)].map((m) => m[1]);
    const rows = reference.split("\n").filter((line) => line.startsWith("| `"));
    for (const line of [...commands.flat(), ...promptCommands]) {
      if (!line.startsWith("agro ")) continue;
      const [, group, verb] = line.split(" ");
      const matches = (span: string) => {
        const [, spanGroup, spanVerb = ""] = span.split(" ");
        return spanGroup === group && spanVerb.split("|").includes(verb);
      };
      const usages = spans.filter(matches);
      assert.ok(usages.length > 0, line);
      const shared = rows
        .filter((row) => row.includes(`agro ${group} `))
        .flatMap((row) => [...row.matchAll(/`(--[^`]+)`/g)].map((m) => m[1]));
      const flags = new Set(
        [...usages, ...shared].flatMap(
          (usage) => usage.match(/--[\w-]+/g) ?? [],
        ),
      );
      for (const flag of line.match(/--[\w-]+/g) ?? [])
        assert.ok(flags.has(flag), `${flag} in ${line}`);
    }
  });
});

const HAND_FACTS = [
  "- Hand-A: n4 · 2 vCPU · 4 GB RAM. Tools: Docker. Billing: Pay as you go. Job: Development.",
  "- Hand-B: n4 · 2 vCPU · 4 GB RAM. Tools: Docker. Billing: Always On. Job: Live app. Make it as a fork of Hand-A, not as a new node.",
  "- Hand-C: n8 · 4 vCPU · 8 GB RAM. Tools: Desktop. Billing: Pay as you go. Job: Demo desktop.",
];

const PROMPT_COMMANDS = [
  "agro node list --json",
  "agro node create --name Hand-A --spec n4",
  "agro node create --name Hand-C --spec n8 --desktop",
  "agro node fork <hand-a> --name Hand-B",
  "agro node pause <hand-a>",
  "agro node pause <hand-c>",
  "agro auth login",
  "agro app create --node <hand-a> --port 3000 --operator",
  "agro app promote --node <hand-a> --to <hand-b> --operator",
  "agro app publish --node <hand-b> --operator",
  "agro domain add app.example.com --node <hand-b> --operator",
  "agro domain verify app.example.com --node <hand-b> --operator",
];

const TOOL_NAMES = { docker: "Docker", desktop: "Desktop" };

function promptDrift(text: string) {
  const problems: string[] = [];
  const rows = [...text.matchAll(/^- (.+?): (n\d+) · (.+)$/gm)];
  if (rows.map((row) => row[1]).join() !== HANDS.map((h) => h.name).join())
    problems.push("names");
  HANDS.forEach(({ spec, tools, billing, job }, index) => {
    const [, , size, facts] = rows[index] ?? ["", "", "", ""];
    const { vcpu, ramGb } = planBySpec(spec);
    if (size !== spec || !facts.startsWith(`${vcpu} vCPU · ${ramGb} GB RAM.`))
      problems.push(`size ${index}`);
    const names = tools.map((tool) => TOOL_NAMES[tool as "docker" | "desktop"]);
    if (facts.match(/Tools: ([^.]+)\./)?.[1] !== names.join(", "))
      problems.push(`tools ${index}`);
    if (!facts.includes(`Billing: ${billing}. Job: ${job}.`))
      problems.push(`job ${index}`);
  });
  problems.push(
    ...drift(
      codeSpans(text),
      HANDS.map((hand) => hand as Computer),
    ),
  );
  const graphPort = flagValue(commands.flat().join("\n"), "port");
  const ports = [...text.matchAll(/\bport (\d+)/g)].map((match) => match[1]);
  if (ports.length < 3 || ports.some((port) => port !== graphPort))
    problems.push("port");
  const hosts = text.match(/\b[\w-]+(?:\.[\w-]+)*\.(?:com|app|dev)\b/g) ?? [];
  if (
    hosts.length < 3 ||
    hosts.some((host) => host !== entry.HAND_B.address?.host)
  )
    problems.push("domain");
  return problems;
}

describe("Brain prompt", () => {
  it("gives the exact facts of each Hand", () => {
    for (const line of HAND_FACTS)
      assert.ok(promptText.split("\n").includes(line), line);
  });

  it("gives exactly the verified commands in order", () => {
    assert.deepEqual(promptCommands, PROMPT_COMMANDS);
    assert.doesNotMatch(
      promptText.replace(/`[^`]+`/g, ""),
      /\bagro (node|app|domain|auth|tool|harness)\b/,
    );
  });

  it("agrees with the graph", () => {
    assert.deepEqual(promptDrift(promptText), []);
  });

  for (const [change, from, to] of [
    ["name", "- Hand-A:", "- Hand-X:"],
    ["name in a command", "--name Hand-B", "--name Hand-X"],
    ["size", "n8 · 4 vCPU", "n4 · 4 vCPU"],
    ["memory size", "8 GB RAM", "16 GB RAM"],
    ["size in a command", "--spec n8", "--spec n4"],
    ["tool", "Tools: Desktop", "Tools: Docker"],
    ["tool in a command", " --desktop", ""],
    ["port", "--port 3000", "--port 4000"],
    ["port in a step", "on port 3000", "on port 4000"],
    ["domain", "domain add app.example.com", "domain add web.example.com"],
    ["domain in a step", "app.example.com is", "web.example.com is"],
    ["fork source", "fork <hand-a>", "fork <hand-c>"],
  ])
    it(`finds a changed ${change}`, () => {
      assert.ok(promptText.includes(from), from);
      assert.notDeepEqual(promptDrift(promptText.replace(from, to)), []);
    });

  it("asks before it creates a paid Hand", () => {
    const ask = promptText.indexOf(
      "Wait for my OK before you create, fork, or resume a paid Hand.",
    );
    assert.ok(ask > 0);
    assert.ok(ask < promptText.indexOf("agro node create"));
  });

  it("hands each operator command to the operator", () => {
    const [before, after] = promptText.split("\n\nCommands that I run:\n");
    assert.ok(after);
    assert.ok(
      !codeSpans(before).some((line) =>
        /^agro (app|domain)|--operator/.test(line),
      ),
    );
    for (const line of codeSpans(after))
      assert.match(line, /^agro (app|domain) .+ --operator$|^agro auth login$/);
    assert.match(after, /I run it on my own computer[^\n]*Wait for my reply\./);
    assert.match(
      after,
      /Do not sign in as me and do not ask for my credentials/,
    );
    for (const letter of "ABCDE") {
      assert.match(before, new RegExp(`commands? [^.]*\\b${letter}\\b`));
      assert.match(after, new RegExp(`^${letter}\\. `, "m"));
    }
  });

  it("names each agent tab and its part", () => {
    for (const { title, tab } of [
      entry.DEV_ADVISOR,
      entry.VIDEO_ADVISOR,
      entry.SOCIAL_ADVISOR,
    ])
      assert.ok(promptText.includes(`- ${title} (${tab}): `), tab);
    assert.match(promptText, /You are the Supervisor\. Open one Herdr tab/);
  });

  it("has unique lines and stays short", () => {
    const lines = promptText.split("\n").filter(Boolean);
    assert.equal(new Set(lines).size, lines.length);
    assert.ok(lines.length <= 40, String(lines.length));
  });
});

const computer = (
  data: Pick<Computer, "id" | "role" | "provider"> & Partial<Computer>,
): Computer => ({ name: data.id, tools: [], ...data });

const distributed: ArchitecturePattern = {
  name: "Distributed",
  title: "Two Brains",
  subtitle: "Two Brains with Hands on three providers.",
  caption: "Test data.",
  parts: ["operator"],
  computers: [
    computer({ id: "lead", role: "brain", provider: "console", spec: "n8" }),
    computer({ id: "lab", role: "brain", provider: "docker", spec: "n4" }),
    computer({ id: "api", role: "hand", provider: "console", spec: "n4" }),
    computer({ id: "web", role: "hand", provider: "docker", spec: "n2" }),
    computer({
      id: "web-2",
      role: "hand",
      provider: "docker",
      spec: "n4",
      forkOf: "web",
    }),
    computer({ id: "edge", role: "hand", provider: "exedev" }),
    computer({ id: "check", role: "base", provider: "docker", spec: "n2" }),
  ],
  connectors: connectorsById({
    ask: { from: "operator", to: "lead", label: "", meaning: "Asks." },
    chain: { from: "lead", to: "lab", label: "", meaning: "Directs." },
  }),
  walkthrough: [
    { target: "lab", nodes: ["lead", "lab"], edges: ["chain"], caption: "Go." },
  ],
  setup: {
    title: "Build it",
    prompt: {
      intro: "Paste it into lead.",
      text: [
        "Use lab and make these computers:",
        "- api: n4 · 2 vCPU · 4 GB RAM.",
        "- web: n2 · 1 vCPU · 2 GB RAM.",
        "- web-2: n4 · 2 vCPU · 4 GB RAM. Fork <web>.",
        "- edge: Default size.",
        "- check: n2 · 1 vCPU · 2 GB RAM.",
      ].join("\n"),
    },
    intro: "Test data.",
    steps: [
      {
        title: "Brains",
        place: "operator",
        note: "",
        commands: [{ create: "lead" }, { create: "lab" }],
      },
      {
        title: "Hands of lead",
        place: { computer: "lead" },
        note: "",
        commands: [{ create: "api" }, { create: "edge" }],
      },
      {
        title: "Hands of lab",
        place: { computer: "lab" },
        note: "",
        commands: [
          { create: "web" },
          { create: "check" },
          "agro node pause <web> --provider docker",
          { fork: "web-2" },
        ],
      },
    ],
  },
};

describe("a distributed pattern", () => {
  it("passes the same validation", () => {
    assert.deepEqual(patternProblems(distributed), []);
  });

  it("builds the commands of each provider", () => {
    assert.deepEqual(
      distributed.setup.steps.map((step) => [
        placeLabel(distributed, step.place),
        ...step.commands.map((command) =>
          commandText(distributed, step, command),
        ),
      ]),
      [
        [
          "On your computer",
          "agro node create --name lead --spec n8 --profile brain --operator",
          "agro node create --provider docker --name lab --spec n4 --profile brain",
        ],
        [
          "On lead",
          "agro node create --name api --spec n4",
          "agro node create --provider exedev --name edge",
        ],
        [
          "On lab",
          "agro node create --provider docker --name web --spec n2",
          "agro node create --provider docker --name check --spec n2 --profile base",
          "agro node pause <web> --provider docker",
          "agro node fork <web> --provider docker --spec n4 --name web-2",
        ],
      ],
    );
  });

  const withSteps = (
    steps: ArchitecturePattern["setup"]["steps"],
  ): ArchitecturePattern => ({
    ...distributed,
    setup: { ...distributed.setup, steps },
  });
  const [brains, leadHands, labHands] = distributed.setup.steps;

  const withPrompt = (
    prompt: Partial<ArchitecturePattern["setup"]["prompt"]>,
  ): ArchitecturePattern => ({
    ...distributed,
    setup: {
      ...distributed.setup,
      prompt: { ...distributed.setup.prompt, ...prompt },
    },
  });
  const { text } = distributed.setup.prompt;

  const broken: [string, ArchitecturePattern, RegExp][] = [
    [
      "a roadmap note that reads as available",
      {
        ...distributed,
        roadmap: { label: "Roadmap: GPU support.", status: "Try it." },
      },
      /roadmap: not marked as unavailable/,
    ],
    [
      "a repeated id",
      { ...distributed, parts: ["operator", "lead"] },
      /not unique/,
    ],
    [
      "an unknown connector end",
      {
        ...distributed,
        connectors: connectorsById({
          ...distributed.connectors,
          lost: { from: "lab", to: "nowhere", label: "", meaning: "Lost." },
        }),
      },
      /lost: unknown node nowhere/,
    ],
    [
      "an unknown walkthrough part",
      {
        ...distributed,
        walkthrough: [
          { target: "lab", nodes: ["lab", "gone"], edges: ["no"], caption: "" },
        ],
      },
      /unknown node gone[^]*unknown connector no/,
    ],
    [
      "a computer without a command",
      withSteps([brains, leadHands]),
      /web: no setup command/,
    ],
    [
      "a second create command",
      withSteps([brains, brains, leadHands, labHands]),
      /lead is created twice/,
    ],
    [
      "a placeholder without a computer",
      withSteps([
        brains,
        leadHands,
        { ...labHands, commands: [...labHands.commands, "agro x <ghost>"] },
      ]),
      /unknown computer ghost/,
    ],
    [
      "a use before the create command",
      withSteps([leadHands, brains, labHands]),
      /lead is not created yet/,
    ],
    [
      "a typed create command",
      withSteps([
        ...distributed.setup.steps,
        { ...brains, commands: ["agro node create --name extra"] },
      ]),
      /come from the computers/,
    ],
    ["an empty prompt", withPrompt({ text: "" }), /no summary of api/],
    [
      "a prompt without an intro",
      withPrompt({ intro: "" }),
      /prompt: no intro/,
    ],
    [
      "a prompt with a changed size",
      withPrompt({ text: text.replace("web: n2", "web: n4") }),
      /^prompt: no summary of web$/,
    ],
    [
      "a prompt with an unknown computer",
      withPrompt({ text: `${text} Pause <ghost>.` }),
      /prompt: unknown computer ghost/,
    ],
    [
      "console tools on another provider",
      {
        ...distributed,
        computers: distributed.computers.map((item) =>
          item.id === "web" ? { ...item, tools: ["desktop"] } : item,
        ),
      },
      /web: only the console has tools/,
    ],
  ];
  for (const [name, pattern, problem] of broken)
    it(`rejects ${name}`, () => {
      assert.match(patternProblems(pattern).join("\n"), problem);
    });
});
