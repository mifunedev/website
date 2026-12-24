export const DEV_PORT = 3000;

export type ChapterId =
  "install" | "brain" | "hand" | "base" | "console" | "fleet";

export type Shell = { user: string; host: string; cwd: string };

export type StageNodeId = "laptop" | "brain" | "hand" | "base" | "consoleHand";

export type StageLinkId = `${StageNodeId}→${StageNodeId}`;

export type StageLinkKind = "socket" | "ssh" | "api" | "exec";

export type SceneEvent =
  | { add: StageNodeId; from?: StageNodeId }
  | { badge: StageNodeId; text: string }
  | { chip: StageNodeId; text: string }
  | { caption: StageNodeId; text: string }
  | { link: StageLinkId; kind: StageLinkKind; label: string }
  | { repo: StageNodeId; text: string }
  | { tests: StageNodeId; total: number }
  | { region: "console" };

export type Focus = {
  nodes: StageNodeId[];
  links: StageLinkId[];
  region?: boolean;
  packets?: StageLinkId;
};

export type OutputStyle = "plain" | "ok" | "dim" | "tableHead" | "tableRow";

export type OutputLine = {
  text: string;
  style?: OutputStyle;
  spinnerMs?: number;
  took?: string;
  scene?: SceneEvent[];
  focus?: Focus;
  afterMs?: number;
};

export type SessionStep = {
  chapter: ChapterId;
  cmd: string;
  output: OutputLine[];
  focus: Focus;
  enterShell?: Shell;
  shellFocus?: Focus;
  settle?: boolean;
  holdMs: number;
};

export type SandboxProfile = "brain" | "hand" | "base";

export const sandboxName = (profile: SandboxProfile, ordinal = 1) =>
  ordinal > 1 ? `agro-${profile}-${ordinal}` : `agro-${profile}`;

const BRAIN = sandboxName("brain");
const HAND = sandboxName("hand");
const HAND_2 = sandboxName("hand", 2);
const BASE = sandboxName("base");

export const chapters: { id: Exclude<ChapterId, "install">; label: string }[] =
  [
    { id: "brain", label: "Brain" },
    { id: "hand", label: "Hand" },
    { id: "base", label: "Base" },
    { id: "console", label: "Console" },
    { id: "fleet", label: "Fleet" },
  ];

export const stageNodes: Record<StageNodeId, { name: string; label: string }> =
  {
    laptop: { name: "laptop", label: "you@laptop" },
    brain: { name: "brain", label: BRAIN },
    hand: { name: "hand", label: HAND },
    base: { name: "base", label: BASE },
    consoleHand: { name: "hand-2", label: HAND_2 },
  };

export const consoleRegionLabel = "mifune-console";

export const laptopShell: Shell = { user: "you", host: "laptop", cwd: "~" };

export const brainShell: Shell = {
  user: "mifunetu",
  host: BRAIN,
  cwd: "~/harness",
};

export const shellNodes: Record<string, StageNodeId> = {
  [laptopShell.host]: "laptop",
  [brainShell.host]: "brain",
};

const ok = (
  text: string,
  spinnerMs: number,
  took: string,
  scene?: SceneEvent[],
): OutputLine => ({
  text,
  style: "ok",
  spinnerMs,
  took,
  scene,
});

const dim = (text: string, scene?: SceneEvent[]): OutputLine => ({
  text,
  style: "dim",
  scene,
});

const row = (text: string, focus: Focus): OutputLine => ({
  text,
  style: "tableRow",
  focus,
  afterMs: 550,
});

const DEFAULT_SIZE = dim("  size n4 (default)");

const FLEET_HEAD = "NAME         PROVIDER  PROFILE  SIZE  STATUS";

const FLEET_ROWS = {
  brain: `${BRAIN}   docker    brain    n4    running`,
  hand: `${HAND}    docker    hand     n4    running`,
  consoleHand: `${HAND_2}  console   hand     n4    running`,
  base: `${BASE}    docker    base     n4    running`,
};

export const sessionSteps: SessionStep[] = [
  {
    chapter: "install",
    cmd: "npm install -g @mifune/agro",
    output: [
      ok("Installed @mifune/agro", 1400, "2.1s", [
        { add: "laptop" },
        { badge: "laptop", text: "agro" },
      ]),
    ],
    focus: { nodes: ["laptop"], links: [] },
    holdMs: 720,
  },
  {
    chapter: "brain",
    cmd: `agro node create ${BRAIN} --profile brain --harness claude`,
    output: [
      ok("Docker socket mounted", 500, "0.4s", [
        { add: "brain", from: "laptop" },
        { link: "laptop→brain", kind: "socket", label: "docker.sock" },
      ]),
      ok(`Workspace created: ${BRAIN}`, 800, "1.2s", [
        { chip: "brain", text: "workspace" },
      ]),
      ok("claude installed", 1200, "3.8s", [{ chip: "brain", text: "claude" }]),
      DEFAULT_SIZE,
    ],
    focus: { nodes: ["laptop"], links: [] },
    holdMs: 500,
  },
  {
    chapter: "brain",
    cmd: `agro node shell ${BRAIN}`,
    output: [dim(`Attached to ${BRAIN} · Herdr session ready`)],
    focus: { nodes: ["brain"], links: ["laptop→brain"] },
    enterShell: brainShell,
    shellFocus: {
      nodes: ["brain"],
      links: ["laptop→brain"],
      packets: "laptop→brain",
    },
    holdMs: 1500,
  },
  {
    chapter: "hand",
    cmd: `agro node create ${HAND} --profile hand --project mifunedev/website`,
    output: [
      ok("Cloned mifunedev/website", 900, "1.6s", [
        { add: "hand", from: "brain" },
        { link: "brain→hand", kind: "ssh", label: "ssh" },
        { repo: "hand", text: "mifunedev/website" },
      ]),
      ok(`Hand ${HAND} running`, 900, "2.3s"),
      DEFAULT_SIZE,
    ],
    focus: { nodes: ["brain"], links: [] },
    holdMs: 1500,
  },
  {
    chapter: "hand",
    cmd: `agro node exec ${HAND} -- pnpm dev`,
    output: [
      ok("Dev server ready", 1400, "3.1s", [
        { badge: "hand", text: `● dev :${DEV_PORT}` },
      ]),
      dim(`  Local: http://localhost:${DEV_PORT}`),
    ],
    focus: {
      nodes: ["brain", "hand"],
      links: ["brain→hand"],
      packets: "brain→hand",
    },
    holdMs: 900,
  },
  {
    chapter: "base",
    cmd: `agro node create ${BASE} --profile base --project mifunedev/website`,
    output: [
      ok("Checked out mifunedev/website", 700, "1.2s", [
        { add: "base", from: "brain" },
        { link: "brain→base", kind: "exec", label: "docker exec" },
        { caption: "base", text: "no agro · no socket" },
      ]),
      ok(`Sandbox ${BASE} running`, 500, "0.9s"),
      dim("  no agro, no Docker socket"),
      DEFAULT_SIZE,
    ],
    focus: { nodes: ["brain"], links: [] },
    holdMs: 1670,
  },
  {
    chapter: "base",
    cmd: `agro node exec ${BASE} -- sh -c 'pnpm build && pnpm test'`,
    output: [
      ok("Build complete", 1100, "8.4s"),
      ok("18 test files passed", 1600, "6.2s", [{ tests: "base", total: 18 }]),
      dim(`  ran on ${BASE}; the dev server on ${HAND} kept its CPU`),
    ],
    focus: { nodes: ["brain", "base"], links: ["brain→base"] },
    holdMs: 700,
  },
  {
    chapter: "console",
    cmd: "agro auth login",
    output: [ok("Signed in to mifune-console", 700, "0.8s")],
    focus: { nodes: ["brain"], links: [] },
    holdMs: 400,
  },
  {
    chapter: "console",
    cmd: `agro node create ${HAND_2} --provider console --profile hand --spec n4 --operator`,
    output: [
      ok(`Node ${HAND_2} running`, 1600, "14.2s", [
        { region: "console" },
        { add: "consoleHand", from: "brain" },
        { link: "brain→consoleHand", kind: "api", label: "api" },
        { chip: "consoleHand", text: "console" },
      ]),
      dim("  n4 · 2 vCPU · 4 GB", [
        { chip: "consoleHand", text: "n4 · 2 vCPU · 4 GB" },
      ]),
    ],
    focus: { nodes: ["brain"], links: [], packets: "brain→consoleHand" },
    holdMs: 2800,
  },
  {
    chapter: "fleet",
    cmd: "agro node list",
    output: [
      { text: FLEET_HEAD, style: "tableHead" },
      row(FLEET_ROWS.brain, { nodes: ["brain"], links: ["laptop→brain"] }),
      row(FLEET_ROWS.hand, { nodes: ["hand"], links: ["brain→hand"] }),
      row(FLEET_ROWS.consoleHand, {
        nodes: ["consoleHand"],
        links: ["brain→consoleHand"],
        region: true,
      }),
      row(FLEET_ROWS.base, { nodes: ["base"], links: ["brain→base"] }),
    ],
    focus: { nodes: [], links: [] },
    settle: true,
    holdMs: 0,
  },
];

export const SESSION_END_HOLD_MS = 4000;

export type DirectionLine = {
  kind: "prompt" | "command" | "output";
  hero: string;
  current: string;
};

const NOT_RECORDED = "No output recorded in the host run.";
const SPEC_N4 =
  "The host run printed `spec: n4`, also when `--memory` overrode the size (finding 2). `agro node list --provider docker` showed the real size `2c/1280m` or `2c/640m`.";
const BASE_PROJECT_REFUSED =
  'No base create in the host run. v0.53.0 refuses `--project` on a base: "--project needs sshd and agro, and a base has no sshd and no agro CLI; use --profile hand".';
const NO_CONSOLE_NODE =
  "No console node in the host run. A v0.53.0 console create prints `index:`, `alias:`, and `ssh host:`.";

export const DIRECTION_LINES: DirectionLine[] = [
  {
    kind: "prompt",
    hero: `${laptopShell.user}@${laptopShell.host}:${laptopShell.cwd}$`,
    current:
      "`sandbox@serene-hill-5kkggw:~$`: the host prompt of the host run.",
  },
  {
    kind: "prompt",
    hero: `${brainShell.user}@${brainShell.host}:${brainShell.cwd}$`,
    current:
      "`sandbox@agro-hand-agro-brain-e7:~$`: the brain prompt is the user `sandbox`, the container host name `agro-hand-<brain>`, and the folder `~`.",
  },
  {
    kind: "command",
    hero: "npm install -g @mifune/agro",
    current: `${NOT_RECORDED} The run used @mifune/agro@0.53.0.`,
  },
  {
    kind: "command",
    hero: `agro node create ${BRAIN} --profile brain --harness claude`,
    current:
      'v0.53.0 takes the name with `--name`, and a brain needs `--provider docker`; a positional name fails with: agro node create: unexpected argument "agro-brain". `--harness` exists in v0.53.0 (default `claude`). The host run: `agro node create --provider docker --name agro-brain-e7 --profile brain` printed "agro node create: refusing n4: hand memory caps would total 4.0 GiB, above the 75% limit of 2.8 GiB of host memory"; with `--memory 1280m` it passed.',
  },
  {
    kind: "command",
    hero: `agro node shell ${BRAIN}`,
    current:
      "The shell command and the brain banner were not pasted. The brain prompt in the host run was `sandbox@agro-hand-agro-brain-e7:~$`.",
  },
  {
    kind: "command",
    hero: `agro node create ${HAND} --profile hand --project mifunedev/website`,
    current:
      "`--project` exists in v0.53.0 but the host run did not use it; a positional name fails with `unexpected argument`. The host run: `agro node create --provider docker --name agro-hand-e7 --memory 640m` printed `name: agro-hand-e7`, `status: running`, `spec: n4`, `ssh host: agro-hand-agro-hand-e7`.",
  },
  {
    kind: "command",
    hero: `agro node exec ${HAND} -- pnpm dev`,
    current:
      "v0.53.0 syntax; no dev server run recorded. The host run: `agro node exec agro-hand-e7 --provider docker -- hostname` printed a known-hosts warning for a container ID and `agro-hand-agro-hand-e7`. Exec prints only the output of the command.",
  },
  {
    kind: "command",
    hero: `agro node create ${BASE} --profile base --project mifunedev/website`,
    current: BASE_PROJECT_REFUSED,
  },
  {
    kind: "command",
    hero: `agro node exec ${BASE} -- sh -c 'pnpm build && pnpm test'`,
    current: `${NOT_RECORDED} v0.53.0 reaches a base through docker exec from the host or a brain and prints only the output of the command.`,
  },
  {
    kind: "command",
    hero: "agro auth login",
    current: `${NOT_RECORDED} v0.53.0 prints "Open <url> and enter the code <code>", "Waiting for approval...", then "logged in to <url> as <login>".`,
  },
  {
    kind: "command",
    hero: `agro node create ${HAND_2} --provider console --profile hand --spec n4 --operator`,
    current:
      'No console create in the host run. `--provider console`, `--spec`, and `--operator` exist in v0.53.0. v0.53.0 fails a positional name with `unexpected argument`, and a console `--profile hand` with "--profile must be agro or sandbox".',
  },
  {
    kind: "command",
    hero: "agro node list",
    current:
      "The host run used `agro node list --provider docker`. Without `--provider`, v0.53.0 lists console, exedev, and docker.",
  },
  {
    kind: "output",
    hero: "Installed @mifune/agro",
    current: NOT_RECORDED,
  },
  {
    kind: "output",
    hero: "Docker socket mounted",
    current:
      "The brain create output was not pasted. A v0.53.0 docker create prints `name:`, `status:`, `spec:`, and `ssh host:`.",
  },
  {
    kind: "output",
    hero: `Workspace created: ${BRAIN}`,
    current:
      "Not recorded. v0.53.0 brain create runs `agro workspace create` in the brain.",
  },
  {
    kind: "output",
    hero: "claude installed",
    current:
      "Not recorded. v0.53.0 brain create runs `agro harness install claude` in the brain.",
  },
  {
    kind: "output",
    hero: DEFAULT_SIZE.text,
    current: SPEC_N4,
  },
  {
    kind: "output",
    hero: `Attached to ${BRAIN} · Herdr session ready`,
    current:
      "Not recorded for the brain. The v0.53.0 login banner prints four lines; the hand banner of the host run: `name: agro-hand-e7`, `profile: hand`, `volume: agro-hand-agro-hand-e7 → /home/sandbox (persists across recreate)`, `next: agro workspace create`.",
  },
  {
    kind: "output",
    hero: "Cloned mifunedev/website",
    current:
      "Not recorded. v0.53.0 create with `--project` prints `project: ~/projects/mifunedev/website`.",
  },
  {
    kind: "output",
    hero: `Hand ${HAND} running`,
    current: "`name: agro-hand-e7` and `status: running`.",
  },
  {
    kind: "output",
    hero: "Dev server ready",
    current: NOT_RECORDED,
  },
  {
    kind: "output",
    hero: `  Local: http://localhost:${DEV_PORT}`,
    current: NOT_RECORDED,
  },
  {
    kind: "output",
    hero: "Checked out mifunedev/website",
    current: BASE_PROJECT_REFUSED,
  },
  {
    kind: "output",
    hero: `Sandbox ${BASE} running`,
    current: `${NOT_RECORDED} A v0.53.0 docker create prints \`name:\` and \`status:\`.`,
  },
  {
    kind: "output",
    hero: "  no agro, no Docker socket",
    current:
      "Not printed by v0.53.0 create. The v0.53.0 login banner of a base prints `profile: base`.",
  },
  {
    kind: "output",
    hero: "Build complete",
    current: NOT_RECORDED,
  },
  {
    kind: "output",
    hero: "18 test files passed",
    current: NOT_RECORDED,
  },
  {
    kind: "output",
    hero: `  ran on ${BASE}; the dev server on ${HAND} kept its CPU`,
    current: "Not printed by agro.",
  },
  {
    kind: "output",
    hero: "Signed in to mifune-console",
    current:
      'Not recorded. v0.53.0 prints "logged in to <url> as <login>" after the device approval.',
  },
  {
    kind: "output",
    hero: `Node ${HAND_2} running`,
    current: NO_CONSOLE_NODE,
  },
  {
    kind: "output",
    hero: "  n4 · 2 vCPU · 4 GB",
    current: `Not printed by v0.53.0. ${NO_CONSOLE_NODE}`,
  },
  {
    kind: "output",
    hero: FLEET_HEAD,
    current:
      "`NAME           PROVIDER  PROFILE  SIZE      STATUS` (column widths follow the longest value).",
  },
  {
    kind: "output",
    hero: FLEET_ROWS.brain,
    current: "`agro-brain-e7  docker    brain    2c/1280m  running`",
  },
  {
    kind: "output",
    hero: FLEET_ROWS.hand,
    current: "`agro-hand-e7   docker    hand     2c/640m   running`",
  },
  {
    kind: "output",
    hero: FLEET_ROWS.consoleHand,
    current: NO_CONSOLE_NODE,
  },
  {
    kind: "output",
    hero: FLEET_ROWS.base,
    current: "No base in the host run.",
  },
];
