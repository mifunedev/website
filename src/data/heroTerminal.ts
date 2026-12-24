export type ChapterId = "install" | "brain" | "hand" | "base" | "console";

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
  ];

export const laptopShell: Shell = { user: "operator", host: "host", cwd: "~" };

export const brainShell: Shell = {
  user: "sandbox",
  host: `agro-hand-${BRAIN}`,
  cwd: "~",
};

export const stageNodes: Record<StageNodeId, { name: string; label: string }> =
  {
    laptop: {
      name: "laptop",
      label: `${laptopShell.user}@${laptopShell.host}`,
    },
    brain: { name: "brain", label: BRAIN },
    hand: { name: "hand", label: HAND },
    base: { name: "base", label: BASE },
    consoleHand: { name: "hand-2", label: HAND_2 },
  };

export const consoleRegionLabel = "mifune-console";

export const shellNodes: Record<string, StageNodeId> = {
  [laptopShell.host]: "laptop",
  [brainShell.host]: "brain",
};

const plain = (text: string, scene?: SceneEvent[]): OutputLine => ({
  text,
  scene,
});

const silent = (scene: SceneEvent[], afterMs?: number): OutputLine => ({
  text: "",
  scene,
  afterMs,
});

const head = (text: string): OutputLine => ({ text, style: "tableHead" });

const row = (text: string, focus: Focus): OutputLine => ({
  text,
  style: "tableRow",
  focus,
  afterMs: 550,
});

const LIST_HEAD = "NAME           PROVIDER  PROFILE  SIZE      STATUS";
const BRAIN_ROW = row(`${BRAIN}     docker    brain    2c/1280m  running`, {
  nodes: ["brain"],
  links: ["laptop→brain"],
});
const HAND_ROW = row(`${HAND}      docker    hand     2c/640m   running`, {
  nodes: ["hand"],
  links: ["brain→hand"],
});

export const sessionSteps: SessionStep[] = [
  {
    chapter: "install",
    cmd: "npm install -g @mifune/agro",
    output: [silent([{ add: "laptop" }, { badge: "laptop", text: "agro" }])],
    focus: { nodes: ["laptop"], links: [] },
    holdMs: 1400,
  },
  {
    chapter: "brain",
    cmd: `agro node create --provider docker --name ${BRAIN} --profile brain --memory 1280m`,
    output: [
      silent([
        { add: "brain", from: "laptop" },
        { link: "laptop→brain", kind: "socket", label: "docker.sock" },
        { chip: "brain", text: "workspace" },
      ]),
    ],
    focus: { nodes: ["laptop"], links: [] },
    holdMs: 2500,
  },
  {
    chapter: "brain",
    cmd: "agro node list --provider docker",
    output: [head(LIST_HEAD), BRAIN_ROW],
    focus: { nodes: ["laptop"], links: [] },
    holdMs: 700,
  },
  {
    chapter: "brain",
    cmd: `agro node shell ${BRAIN}`,
    output: [],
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
    cmd: `agro node create --provider docker --name ${HAND} --memory 640m`,
    output: [
      plain(`name: ${HAND}`, [
        { add: "hand", from: "brain" },
        { link: "brain→hand", kind: "ssh", label: "ssh" },
      ]),
      plain("status: running"),
      plain(`ssh host: agro-hand-${HAND}`),
    ],
    focus: { nodes: ["brain"], links: [] },
    holdMs: 2300,
  },
  {
    chapter: "hand",
    cmd: "agro node list --provider docker",
    output: [head(LIST_HEAD), HAND_ROW, BRAIN_ROW],
    focus: { nodes: ["brain"], links: [] },
    holdMs: 700,
  },
  {
    chapter: "hand",
    cmd: `agro node exec ${HAND} --provider docker -- hostname`,
    output: [plain(`agro-hand-${HAND}`)],
    focus: {
      nodes: ["brain", "hand"],
      links: ["brain→hand"],
      packets: "brain→hand",
    },
    holdMs: 900,
  },
  {
    chapter: "base",
    cmd: `agro node create --provider docker --name ${BASE} --profile base`,
    output: [
      silent([
        { add: "base", from: "brain" },
        { link: "brain→base", kind: "exec", label: "docker exec" },
        { caption: "base", text: "no agro · no socket" },
      ]),
    ],
    focus: { nodes: ["brain"], links: [] },
    holdMs: 2500,
  },
  {
    chapter: "console",
    cmd: "agro auth login",
    output: [],
    focus: { nodes: ["brain"], links: [] },
    holdMs: 400,
  },
  {
    chapter: "console",
    cmd: `agro node create --provider console --operator --name ${HAND_2} --profile agro`,
    output: [
      silent(
        [
          { region: "console" },
          { add: "consoleHand", from: "brain" },
          { link: "brain→consoleHand", kind: "api", label: "api" },
          { chip: "consoleHand", text: "console" },
        ],
        2800,
      ),
    ],
    focus: { nodes: ["brain"], links: [], packets: "brain→consoleHand" },
    settle: true,
    holdMs: 0,
  },
];

export const SESSION_END_HOLD_MS = 4000;
