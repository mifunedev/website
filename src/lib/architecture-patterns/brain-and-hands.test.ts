import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { planBySpec, type NodeSpec } from "../../config/cloud-pricing.ts";
import { AGENTS } from "../../config/harnesses.ts";
import * as entry from "./brain-and-hands.ts";
import {
  commandText,
  connectorsById,
  placeLabel,
  specLabel,
  type ArchitecturePattern,
  type Computer,
  type Selection,
} from "./pattern.ts";
import {
  allowedSpecs,
  AUTO_PAUSE_GUIDE,
  autoPauseNote,
  changeNotice,
  fullSelection,
  FREE_TIER_STATUS,
  resolveSetup,
  withSpec,
  withToggle,
} from "./selection.ts";
import { patternProblems, setupProblems } from "./validate.ts";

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
const commandsOf = (
  resolved: Pick<ReturnType<typeof resolveSetup>, "computers" | "steps">,
) =>
  resolved.steps.map((step) =>
    step.commands.map((command) => commandText(resolved, step, command)),
  );
const FULL = fullSelection(brainAndHands.computers);
const full = resolveSetup(brainAndHands, FULL);
const commands = commandsOf(full);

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
    ...(
      [
        [
          "free nodes",
          "free-tier",
          /Up to two free nodes with the `n2` or `n4`/,
        ],
        ["free hours", "free-tier", /one-time 12-hour starter allowance/],
        [
          "free space",
          "free-tier",
          /only for personal accounts, in your personal space/,
        ],
        ["access review", "free-tier", /needs an approved access review/],
        ["one paused free node", "free-tier", /at most one paused free node/],
        ["browser route", "getting-started", /select \*\*Create free node\*\*/],
        [
          "free billing choice",
          "nodes",
          /In \*\*Billing\*\*, select \*\*Free\*\*/,
        ],
        ["Brain role", "nodes", /In \*\*Role\*\*, select \*\*Brain\*\*/],
        [
          "fork disk",
          "nodes",
          /A size with less disk than the source node is not available/,
        ],
        ["Create app", "apps", /Select \*\*Create app\*\*/],
        ["Ready", "apps", /the status shows \*\*Ready\*\*/],
        [
          "Retry",
          "apps",
          /Start the app on the node\.[^|]*select \*\*Retry\*\*/,
        ],
        [
          "Auto-pause",
          "nodes",
          /\*\*Auto-pause when idle\*\* \| 2 to 60 minutes\. Default 30 minutes/,
        ],
        [
          "idle node",
          "nodes",
          /An idle node has no SSH session, no agent process/,
        ],
        [
          "Always On without Auto-pause",
          "nodes",
          /Auto-pause and \*\*Pause at node age\*\* do not apply to[^.]*Always On node/,
        ],
        [
          "paused free hours",
          "free-tier",
          /A paused free node uses no free hours/,
        ],
        ["wake page", "apps", /goes to the wake page of the node/],
        [
          "promoted address",
          "nodes",
          /The app URL and each custom domain of the app serve the fork/,
        ],
        ["private after promotion", "nodes", /a private app stays private/],
        ["paused app", "apps", /\| \[Pause\][^\n]*503 app_paused/],
        [
          "private app access",
          "apps",
          /Only the operators and the admins[^.]*can open the app URL/,
        ],
      ] as [string, string, RegExp][]
    ).map(([claim, page, evidence]): [string, string, RegExp] => [
      claim,
      `console/${page}`,
      evidence,
    ]),
    ["desktop size", "agro/lifecycle-commands", /desktop needs at least `n4`/],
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

const promptText = full.prompt.text;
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
    if (computer.forkOf) {
      const source = computers.find(({ id }) => id === computer.forkOf)?.spec;
      return (
        !line.includes(` fork <${computer.forkOf}> `) ||
        flagValue(line, "spec") !==
          (computer.spec === source ? undefined : computer.spec)
      );
    }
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
      full.steps.map(({ place }) => placeLabel(brainAndHands, place)),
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

  const domainDrift = (lines: string[]) =>
    lines.filter(
      (line) =>
        /^agro domain /.test(line) &&
        line.split(" ")[3] !== entry.HAND_B.address?.host,
    );

  it("uses the custom domain of Hand-B", () => {
    const lines = commands.flat();
    assert.equal(lines.filter((line) => line.includes(" domain ")).length, 2);
    assert.deepEqual(domainDrift(lines), []);
    assert.notDeepEqual(
      domainDrift(
        lines.map((line) => line.replace("app.example", "web.example")),
      ),
      [],
    );
  });

  it("marks the domain step as optional", () => {
    const step = full.steps.find((_, index) =>
      commands[index].some((line) => line.startsWith("agro domain ")),
    );
    assert.match(step?.title ?? "", /^Optional: /);
    assert.match(step?.note ?? "", /also works at its mifune\.app address/);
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
  "agro app create --node <hand-a> --port 3000 --operator",
  "agro node fork <hand-a> --name Hand-B",
  "agro app promote --node <hand-a> --to <hand-b> --operator",
  "agro app publish --node <hand-b> --operator",
  "agro node pause <hand-c>",
  "agro node pause <hand-a>",
  "agro auth login",
];

const TOOL_NAMES = { docker: "Docker", desktop: "Desktop" };

const advisorsIn = (text: string) =>
  [...text.matchAll(/^- (advisor-[\w-]+): /gm)].map((match) => match[1]);

const DOMAIN_SETUP =
  /\bdomain|\bDNS\b|\bCNAME\b|\bTXT\b|example\.com|agro domain/i;

function promptDrift(text: string, computers: Computer[] = HANDS) {
  const problems: string[] = [];
  const rows = [...text.matchAll(/^- (.+?): (n\d+) · (.+)$/gm)];
  if (rows.map((row) => row[1]).join() !== computers.map((h) => h.name).join())
    problems.push("names");
  computers.forEach(({ spec, tools, billing, job }, index) => {
    const [, , size, facts] = rows[index] ?? ["", "", "", ""];
    assert.ok(spec);
    const { vcpu, ramGb } = planBySpec(spec);
    if (size !== spec || !facts.startsWith(`${vcpu} vCPU · ${ramGb} GB RAM.`))
      problems.push(`size ${index}`);
    const names = tools.map((tool) => TOOL_NAMES[tool as "docker" | "desktop"]);
    if (facts.match(/Tools: ([^.]+)\./)?.[1] !== names.join(", "))
      problems.push(`tools ${index}`);
    if (facts.match(/Billing: ([^.]+)\./)?.[1] !== billing)
      problems.push(`billing ${index}`);
    if (!facts.includes(` Job: ${job}.`)) problems.push(`job ${index}`);
  });
  problems.push(...drift(codeSpans(text), computers));
  const ids = computers.map(({ id }) => id);
  const ports = [...text.matchAll(/\bport (\d+)/g)].map((match) => match[1]);
  if (
    ports.some((port) => port !== "3000") ||
    ids.includes("hand-a") !== ports.length > 0
  )
    problems.push("port");
  if (DOMAIN_SETUP.test(text)) problems.push("domain");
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
    ["address to a domain", "the same app URL", "app.example.com"],
    ["fork source", "fork <hand-a>", "fork <hand-c>"],
  ])
    it(`finds a changed ${change}`, () => {
      assert.ok(promptText.includes(from), from);
      assert.notDeepEqual(promptDrift(promptText.replace(from, to)), []);
    });

  it("ends the full setup at the generated app address", () => {
    assert.match(
      promptText,
      /After the promotion, the same app URL serves Hand-B, and I confirm/,
    );
    assert.match(promptText, /https:\/\/<alias>\.mifune\.app/);
    assert.match(
      promptText,
      /Only if I want everyone to open it, give me `agro app publish/,
    );
  });

  it("asks before it creates a paid Hand", () => {
    const ask = promptText.indexOf(
      "Wait for my OK before you create, fork, or resume a paid Hand.",
    );
    assert.ok(ask > 0);
    assert.ok(ask < promptText.indexOf("agro node create"));
  });

  it("hands each operator command to the operator", () => {
    for (const line of promptText.split("\n"))
      if (/`agro (app|domain) /.test(line)) assert.match(line, /\bgive me\b/i);
    for (const line of promptCommands)
      assert.equal(/^agro (app|domain) /.test(line), / --operator$/.test(line));
    assert.match(
      promptText,
      /I run it on my own computer[^\n]*Wait for my reply/,
    );
    assert.match(
      promptText,
      /Do not sign in as me and do not ask for my credentials/,
    );
  });

  it("assigns each advisor of the graph", () => {
    assert.deepEqual(
      advisorsIn(promptText),
      [entry.DEV_ADVISOR, entry.VIDEO_ADVISOR, entry.SOCIAL_ADVISOR].map(
        ({ tab }) => tab,
      ),
    );
  });

  it("names the folder that loads the supervisor skill", () => {
    const folder = ".agro/workspaces/harness";
    assert.ok(docs("console/getting-started").includes(folder));
    for (const { steps, prompt } of [
      full,
      resolveSetup(brainAndHands, setup.presets[0].selection),
    ]) {
      assert.ok(steps[1].note.includes(`~/${folder}`));
      assert.match(prompt.intro, /inside Herdr in the AGRO workspace folder/);
    }
  });

  it("has unique lines and stays short", () => {
    const lines = promptText.split("\n").filter(Boolean);
    assert.equal(new Set(lines).size, lines.length);
    assert.ok(lines.length <= 40, String(lines.length));
  });
});

const FREE_COMMANDS = [
  [
    "agro auth login",
    "agro node create --name Brain --spec n4 --profile brain --code-server --t3 --desktop --operator",
    "ssh ssh.mifune.dev",
  ],
  [
    "agro harness install claude --host",
    "agro tool install herdr --host",
    "herdr",
  ],
  ["agro node create --name Hand-A --spec n4"],
  ["agro app create --node <hand-a> --port 3000 --operator"],
  ["agro node pause <hand-a>"],
];

const FREE_PROMPT = `Act as /supervisor in this AGRO Brain.
- I talk only to you. Brief the advisors below, monitor them, and bring me each approval and each step that needs me. Write no app code yourself.
- Each advisor owns its result and works on its Hand over SSH. Builds, tests, servers and apps run on the Hand, never on the Brain.

Goal:
Build and host sysmonitor, a system monitor for Hand-A: one web page with its live CPU, memory, disk and uptime.

Launch exactly these advisors, each in its own Herdr tab:
- advisor-sysmonitor: owns Hand-A. It builds and hosts sysmonitor there.

The Hands:
- Hand-A: n4 · 2 vCPU · 4 GB RAM. Tools: Docker. Job: Development.

Before you create anything:
- Run \`agro node list --json\` and reuse each Hand that already has a name from the list above. The command does not show Hands that I created with --operator, so ask me if I have any.
- Show me the Hand and its size. Wait for my OK before you create it.
- Stay inside the free tier: at most two free nodes, n2 or n4. If the Console refuses, stop and tell me.

Steps:
1. Create Hand-A: \`agro node create --name Hand-A --spec n4\`.
2. Build the page on Hand-A. It refreshes every few seconds and is readable on a phone. Use few dependencies and no external API, key, account, database or CDN.
3. Keep it read-only: no command input, file access or process control. It shows no environment values or secrets.
4. Run it on port 3000 as a service that survives a closed terminal and starts again after Hand-A resumes.
5. Ask me to create the app address in the Console: open the page of Hand-A, find the Apps card, keep port 3000 and select Create app, wait for Ready, then open the URL. As an alternative, give me \`agro app create --node <hand-a> --port 3000 --operator\`.
6. Ask me for the URL and the status. If the status stays Starting or shows Unavailable, start sysmonitor again. After Unavailable, also tell me to select Retry.
7. When the work is done, offer to build my own app on Hand-A next or to run \`agro node pause <hand-a>\`. Tell me that Hand-A auto-pauses when it is idle, even while sysmonitor runs. When I open the URL later, I can wake it there.
8. Tell me that my free hours are a one-time 12 hours and that each running node uses them. The free tier allows one paused node at a time.

What I do myself:
- The Console refuses your Brain token for the app commands. Give me each command with real node indexes in place of the angle brackets. I run it on my own computer after \`agro auth login\`. Wait for my reply.
- Do not sign in as me and do not ask for my credentials. If you cannot connect to a Hand, tell me what to approve and wait.

Done when:
- sysmonitor answers on port 3000 on Hand-A, and its numbers match \`free\`, \`df\` and \`uptime\` there.
- I created the app in the Console, and https://<alias>.mifune.app shows me live values. The app is private, so I open it while I am signed in.
- You reported each Hand and its state to me.`;

const SPECS: NodeSpec[] = ["n2", "n4", "n8", "n16", "n32", "n64"];

function everySelection() {
  const selections: Selection[] = [];
  for (const brain of SPECS.slice(1)) {
    for (const a of SPECS) {
      selections.push({ brain, "hand-a": a });
      const forks = a === "n2" ? SPECS : SPECS.slice(1);
      for (const b of forks)
        selections.push({ brain, "hand-a": a, "hand-b": b });
      for (const c of SPECS.slice(1)) {
        selections.push({ brain, "hand-a": a, "hand-c": c });
        for (const b of forks)
          selections.push({ brain, "hand-a": a, "hand-b": b, "hand-c": c });
      }
    }
    for (const c of SPECS.slice(1)) selections.push({ brain, "hand-c": c });
  }
  return selections;
}

describe("Hand and size selection", () => {
  const { computers } = brainAndHands;
  const free = resolveSetup(brainAndHands, setup.presets[0].selection);
  const freeOutput = [
    free.prompt.intro,
    free.prompt.text,
    ...free.steps.flatMap(({ title, note }) => [title, note]),
    ...commandsOf(free).flat(),
  ].join("\n");

  it("gives the literal commands and prompt of the free tier preset", () => {
    assert.deepEqual(
      setup.presets.map(({ name }) => name),
      ["Free tier", "Full setup"],
    );
    assert.deepEqual(commandsOf(free), FREE_COMMANDS);
    assert.equal(free.prompt.text, FREE_PROMPT);
    assert.equal(free.fitsFreeTier, true);
    assert.deepEqual(setup.presets[0].selection, {
      brain: "n4",
      "hand-a": "n4",
    });
    assert.match(setup.hint, /^Start with one free Hand, or add Hands/);
    const lines = free.prompt.text.split("\n").filter(Boolean);
    assert.ok(lines.length <= 30, String(lines.length));
  });

  it("states what Auto-pause does for the selection", () => {
    assert.equal(
      autoPauseNote(free.computers),
      "Idle nodes pause after 30 minutes by default, which saves your free hours. Close the agent when you finish, because a running agent keeps its node awake.",
    );
    assert.equal(
      autoPauseNote(full.computers),
      "Idle nodes other than Hand-B pause after 30 minutes by default, which stops their compute charges. Always On turns this off for Hand-B. Close the agent when you finish, because a running agent keeps its node awake.",
    );
    const large = resolveSetup(brainAndHands, { ...FULL, "hand-b": "n16" });
    assert.doesNotMatch(autoPauseNote(large.computers), /Hand-B|Always On/);
    assert.match(docs("console/nodes"), /^## Lifecycle$/m);
    assert.equal(AUTO_PAUSE_GUIDE.href, "/docs/console/nodes#lifecycle");
    assert.match(
      free.prompt.text,
      /Hand-A auto-pauses when it is idle[^\n]*open the URL[^\n]*wake it/,
    );
  });

  it("leads the free tier to an app address without a paid step", () => {
    for (const text of [free.prompt.text, free.steps[3].note])
      for (const fact of [/mifune\.app/, /port 3000/, /Create app/])
        assert.match(text, fact);
    assert.match(
      free.prompt.text,
      /sysmonitor, a system monitor for Hand-A[^\n]*CPU, memory, disk and uptime/,
    );
    for (const text of [free.steps[3].note, setup.presets[0].outcome])
      assert.match(text, /sysmonitor, a system monitor for Hand-A/);
    assert.match(
      free.prompt.text,
      /answers on port 3000 on Hand-A, and its numbers match[^\n]*\n- I created the app in the Console, and https:\/\/<alias>\.mifune\.app shows me live values/,
    );
    assert.doesNotMatch(
      freeOutput,
      /custom domain|\bDNS\b|CNAME|Always On|\bfork|promot|\bn8\b|Hand-B|Hand-C|payment|snapshot|repository|GPU/i,
    );
    assert.doesNotMatch(
      freeOutput,
      /\b(?:give|send|tell|ask) \w+ [^.\n]*\bkey\b/i,
    );
  });

  it("states the free tier limits", () => {
    assert.equal(
      FREE_TIER_STATUS.fits,
      "Fits the free tier: up to two n2 or n4 nodes in your personal space, after an access review. They share a one-time 12 running hours.",
    );
    assert.equal(
      FREE_TIER_STATUS.paid,
      "Needs paid usage: the free tier covers two n2 or n4 nodes.",
    );
  });

  it("gives a true setup for each valid selection", () => {
    const selections = everySelection();
    assert.equal(selections.length, 1135);
    for (const selection of selections) {
      const where = JSON.stringify(selection);
      assert.deepEqual(setupProblems(brainAndHands, selection), [], where);
      const resolved = resolveSetup(brainAndHands, selection);
      const lines = commandsOf(resolved).flat();
      const isFree =
        !("hand-b" in selection) &&
        Object.keys(selection).length === 2 &&
        Object.values(selection).every(
          (spec) => spec === "n2" || spec === "n4",
        );
      const expected = [BRAIN, ...HANDS]
        .filter(({ id }) => id in selection)
        .map((item: Computer): Computer => {
          const spec = selection[item.id];
          const isReserved =
            item.id === "hand-b" && (spec === "n4" || spec === "n8");
          return {
            ...item,
            spec,
            billing:
              isFree || item.id === "brain"
                ? undefined
                : isReserved
                  ? "Always On"
                  : "Pay as you go",
          };
        });
      assert.equal(resolved.fitsFreeTier, isFree, where);
      assert.deepEqual(drift(lines, expected), [], where);
      assert.deepEqual(
        promptDrift(resolved.prompt.text, expected.slice(1)),
        [],
        where,
      );
      const output = JSON.stringify([resolved.prompt, resolved.steps, lines]);
      for (const { id, name } of HANDS)
        if (!(id in selection))
          assert.ok(
            !output.includes(name) && !output.includes(`<${id}>`),
            where,
          );
      const hasB = "hand-b" in selection;
      assert.doesNotMatch(resolved.prompt.text, DOMAIN_SETUP, where);
      assert.equal(/promote|\bfork|DNS/.test(output), hasB, where);
      assert.equal(
        output.includes("Always On"),
        selection["hand-b"] === "n4" || selection["hand-b"] === "n8",
        where,
      );
      assert.equal(/demo|MP4/i.test(output), "hand-c" in selection, where);
      const hasMonitor = "hand-a" in selection && !hasB;
      assert.equal(output.includes("sysmonitor"), hasMonitor, where);
      assert.doesNotMatch(
        [...lines, ...codeSpans(resolved.prompt.text)].join("\n"),
        /sysmonitor/,
      );
      assert.doesNotMatch(output, /sysmonitor[\w-]*\.mifune\.app/);
      assert.match(resolved.prompt.text, /^Act as \/supervisor in this AGRO/);
      assert.deepEqual(
        advisorsIn(resolved.prompt.text),
        [
          ...(hasMonitor ? ["advisor-sysmonitor"] : []),
          ...(hasB ? ["advisor-dev"] : []),
          ...("hand-c" in selection
            ? ["advisor-editor", "advisor-social"]
            : []),
        ],
        where,
      );
      assert.match(
        resolved.prompt.text,
        /servers and apps run on the Hand, never on the Brain/,
      );
      assert.equal(
        output.includes("is a paid size"),
        !["n2", "n4"].includes(selection.brain!),
      );
      assert.doesNotMatch(output, /\{\w+ |undefined|GPU/, where);
    }
  });

  it("offers only sizes that fit", () => {
    assert.deepEqual(allowedSpecs(computers, FULL, "brain"), SPECS.slice(1));
    assert.deepEqual(allowedSpecs(computers, FULL, "hand-a"), SPECS);
    assert.deepEqual(allowedSpecs(computers, FULL, "hand-b"), SPECS.slice(1));
    assert.deepEqual(allowedSpecs(computers, FULL, "hand-c"), SPECS.slice(1));
    assert.deepEqual(
      allowedSpecs(computers, { ...FULL, "hand-a": "n2" }, "hand-b"),
      SPECS,
    );
  });

  it("moves a fork to the nearest size that fits", () => {
    const small: Selection = { brain: "n4", "hand-a": "n2", "hand-b": "n2" };
    const next = withSpec(computers, small, "hand-a", "n8");
    assert.deepEqual(next, { brain: "n4", "hand-a": "n8", "hand-b": "n4" });
    assert.equal(
      changeNotice(computers, small, next, "hand-a"),
      "Moved Hand-B to n4, because a fork needs as much disk as its source.",
    );
  });

  it("keeps a fork and its source together", () => {
    const onlyC: Selection = { brain: "n4", "hand-c": "n4" };
    const added = withToggle(computers, onlyC, "hand-b");
    assert.deepEqual(added, { ...onlyC, "hand-a": "n4", "hand-b": "n4" });
    assert.equal(
      changeNotice(computers, onlyC, added, "hand-b"),
      "Added Hand-A, because Hand-B is a fork of it.",
    );
    const removed = withToggle(computers, added, "hand-a");
    assert.deepEqual(removed, onlyC);
    assert.equal(
      changeNotice(computers, added, removed, "hand-a"),
      "Removed Hand-B, because it is a fork of Hand-A.",
    );
  });

  it("keeps the last Hand", () => {
    for (const last of [
      { brain: "n4", "hand-c": "n4" },
      { brain: "n4", "hand-a": "n4", "hand-b": "n4" },
    ] satisfies Selection[]) {
      const id = "hand-c" in last ? "hand-c" : "hand-a";
      const next = withToggle(computers, last, id);
      assert.deepEqual(next, last);
      assert.equal(
        changeNotice(computers, last, next, id),
        "Keep at least one Hand.",
      );
    }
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
    hint: "Pick.",
    presets: [
      {
        name: "All",
        outcome: "Everything.",
        selection: {
          lead: "n8",
          lab: "n4",
          api: "n4",
          web: "n2",
          "web-2": "n4",
          edge: undefined,
          check: "n2",
        },
      },
      {
        name: "Small",
        outcome: "One API.",
        selection: { lead: "n4", lab: "n4", api: "n2" },
      },
    ],
    prompt: {
      intro: "Paste it into lead.",
      sections: [
        {
          label: "Computers:",
          list: "bullets",
          lines: [
            "{summary api}",
            "{summary web}",
            "{summary web-2} Run `agro node pause <web>` first.",
            "{summary edge}",
            "{summary check}",
          ],
        },
      ],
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

  const everything = resolveSetup(
    distributed,
    fullSelection(distributed.computers),
  );

  it("builds the prompt of each selection", () => {
    assert.equal(
      everything.prompt.text,
      [
        "Computers:",
        "- api: n4 · 2 vCPU · 4 GB RAM.",
        "- web: n2 · 1 vCPU · 2 GB RAM.",
        "- web-2: n4 · 2 vCPU · 4 GB RAM. Run `agro node pause <web>` first.",
        "- edge: Default size.",
        "- check: n2 · 1 vCPU · 2 GB RAM.",
      ].join("\n"),
    );
    const small = resolveSetup(
      distributed,
      distributed.setup.presets[1].selection,
    );
    assert.equal(
      small.prompt.text,
      "Computers:\n- api: n2 · 1 vCPU · 2 GB RAM.",
    );
    assert.deepEqual(commandsOf(small).slice(1), [
      ["agro node create --name api --spec n2"],
    ]);
    assert.equal(small.fitsFreeTier, false);
  });

  it("builds the commands of each provider", () => {
    assert.deepEqual(
      everything.steps.map((step, index) => [
        placeLabel(distributed, step.place),
        ...commandsOf(everything)[index],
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
  const withPresets = (selection: Selection): ArchitecturePattern => ({
    ...distributed,
    setup: {
      ...distributed.setup,
      presets: [
        ...distributed.setup.presets,
        { name: "Odd", outcome: "Odd.", selection },
      ],
    },
  });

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
    [
      "a prompt without a computer",
      withPrompt({ sections: [] }),
      /no summary of api/,
    ],
    [
      "a prompt without an intro",
      withPrompt({ intro: "" }),
      /prompt: no intro/,
    ],
    [
      "a prompt with an unknown computer",
      withPrompt({
        sections: [
          ...distributed.setup.prompt.sections,
          { label: "End", lines: ["Run `agro node pause <ghost>`."] },
        ],
      }),
      /prompt: unknown computer ghost/,
    ],
    [
      "a prompt that names a removed computer",
      withPrompt({
        sections: [
          ...distributed.setup.prompt.sections,
          { label: "End", lines: ["Stop edge."] },
        ],
      }),
      /^Small: setup: names edge, which is not selected$/,
    ],
    [
      "a preset with a size that does not fit",
      withPresets({ lead: "n2", lab: "n4", api: "n4" }),
      /Odd: selection: n2 does not fit lead/,
    ],
    [
      "a preset with a fork and no source",
      withPresets({ lead: "n4", lab: "n4", "web-2": "n4" }),
      /Odd: selection: web-2 has no source/,
    ],
    [
      "a preset without a Hand",
      withPresets({ lead: "n4", lab: "n4" }),
      /Odd: selection: no hand/,
    ],
    [
      "presets without the full setup",
      {
        ...distributed,
        setup: {
          ...distributed.setup,
          presets: [distributed.setup.presets[1]],
        },
      },
      /no preset for the full setup/,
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
