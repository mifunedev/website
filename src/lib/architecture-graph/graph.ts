import {
  planBySpec,
  type CloudNodePlan,
  type NodeSpec,
} from "../../config/cloud-pricing.ts";

export const NODE_IDS = [
  "operator",
  "connect",
  "brain",
  "supervisor",
  "advisor-dev",
  "workers",
  "advisor-editor",
  "advisor-social",
  "hand-a",
  "hand-b",
  "hand-c",
  "address-a",
  "address-b",
] as const;

export type NodeId = (typeof NODE_IDS)[number];

export type Edge = {
  from: NodeId;
  to: NodeId;
  label: string;
  stackedLabel?: string;
  meaning: string;
};

export const EDGES = {
  open: {
    from: "operator",
    to: "connect",
    label: "",
    meaning: "The Operator connects to the Brain.",
  },
  request: {
    from: "connect",
    to: "brain",
    label: "request",
    meaning: "The request goes to the Supervisor on the Brain.",
  },
  briefs: {
    from: "supervisor",
    to: "advisor-dev",
    label: "briefs all 3",
    meaning: "The Supervisor briefs all three Advisors.",
  },
  paths: {
    from: "advisor-editor",
    to: "advisor-social",
    label: "shares file paths",
    meaning:
      "The Video Advisor shares file paths with the Social Media Advisor.",
  },
  ssh: {
    from: "advisor-dev",
    to: "hand-a",
    label: "manages over SSH",
    stackedLabel: "advisor-dev manages over SSH",
    meaning: "The Development Advisor manages Hand-A over SSH.",
  },
  fork: {
    from: "advisor-dev",
    to: "hand-b",
    label: "fork A + promote",
    stackedLabel: "advisor-dev: fork A + promote",
    meaning: "Hand-B is a fork of Hand-A. The app is promoted to it.",
  },
  desktop: {
    from: "advisor-editor",
    to: "hand-c",
    label: "controls desktop",
    stackedLabel: "advisor-editor controls desktop",
    meaning: "The Video Advisor controls the desktop of Hand-C.",
  },
  files: {
    from: "hand-c",
    to: "advisor-social",
    label: "MP4 files",
    stackedLabel: "MP4 files to the Brain",
    meaning: "The MP4 files go from Hand-C back to the Social Media Advisor.",
  },
  "url-a": {
    from: "hand-a",
    to: "address-a",
    label: "",
    meaning: "Hand-A serves this address before promotion.",
  },
  "url-b": {
    from: "hand-b",
    to: "address-b",
    label: "",
    meaning: "Hand-B serves this address after promotion.",
  },
} as const satisfies Record<string, Edge>;

export type EdgeId = keyof typeof EDGES;

export const edge = (id: EdgeId): Edge => EDGES[id];

export function specLabel({ spec, vcpu, ramGb }: CloudNodePlan) {
  return `${spec} · ${vcpu} vCPU · ${ramGb} GB RAM`;
}

export const GRAPH_INTRO = {
  title: "One request, one\u00a0Brain, three\u00a0Hands",
  summary: "An example: build a feature, host the app, and record a demo.",
  caption:
    "Pausing a pay-as-you-go computer stops compute charges. Storage may still cost extra. Always On is a pilot for persistent n4 and n8 nodes in US-EAST-VA-1.",
};

export const OPERATOR = {
  name: "Operator",
  request: "Ship email sign-in and promote it with a demo.",
};

export type ConnectionId =
  "terminal" | "editor" | "t3" | "desktop" | "ssh" | "vscode";

export type ConnectionOption = {
  id: ConnectionId;
  label: string;
  title: string;
  detail: string;
  command?: string;
};

export const CONNECT = {
  title: "Connect to the Brain",
  guide: { label: "Setup guide", href: "/docs/console/connect" },
};

export const CONNECTIONS: ConnectionOption[] = [
  {
    id: "terminal",
    label: "Terminal",
    title: "Browser terminal",
    detail: "Opens Ghostty in a browser tab. No SSH key needed.",
  },
  {
    id: "editor",
    label: "Editor",
    title: "Browser editor",
    detail: "Opens code-server in a browser tab. No SSH key needed.",
  },
  {
    id: "t3",
    label: "T3 Code",
    title: "Agent chat",
    detail: "Runs in your browser, or on your phone over Tailscale.",
  },
  {
    id: "desktop",
    label: "Desktop",
    title: "Remote desktop",
    detail: "Uses your RDP client over Tailscale. No SSH key needed.",
  },
  {
    id: "ssh",
    label: "SSH",
    title: "Your own terminal",
    detail: "Approve your key, then pick the Brain:",
    command: "ssh ssh.mifune.dev",
  },
  {
    id: "vscode",
    label: "VS Code",
    title: "Your own editor",
    detail: "Uses the Remote - SSH extension and your SSH key.",
  },
];

export const BRAIN = {
  name: "Brain",
  spec: specLabel(planBySpec("n8")),
  modes: "Always On, or pay as you go and pause between sessions",
  harnessTitle: "Bring your own subscription or API key",
};

export const BRAIN_HARNESSES = [
  "claude-code",
  "codex",
  "pi",
  "antigravity-cli",
  "t3-code",
] as const;

export type Session = {
  id: NodeId;
  tab: string;
  number: string;
  title: string;
  description: string;
};

export const SUPERVISOR: Session = {
  id: "supervisor",
  tab: "supervisor",
  number: "Tab 01",
  title: "Supervisor agent",
  description:
    "You talk only to the Supervisor. It opens an Advisor tab for each task and confirms that each Advisor keeps working.",
};

export const DEV_ADVISOR: Session = {
  id: "advisor-dev",
  tab: "advisor-dev",
  number: "Tab 02",
  title: "Development Advisor",
  description: "Splits the story between two workers and verifies the result.",
};

export const USER_STORY = {
  id: "US-01",
  text: "As a returning user, I want to sign in with a code sent to my email.",
};

export const WORKERS = [
  { name: "UI worker", task: "Build the code entry form." },
  { name: "API worker", task: "Verify the code on the server." },
];

export const DEV_CHECKS = {
  title: "Checks on Hand-A",
  items: ["A valid code signs the user in", "An expired code fails"],
};

export const VIDEO_ADVISOR: Session = {
  id: "advisor-editor",
  tab: "advisor-editor",
  number: "Tab 03",
  title: "Video Advisor",
  description: "Records the demo and saves two MP4 files on Hand-C.",
};

export const SOCIAL_ADVISOR: Session = {
  id: "advisor-social",
  tab: "advisor-social",
  number: "Tab 04",
  title: "Social Media Advisor",
  description: "Copies both files to the Brain and writes the captions.",
};

export const CHANNELS = [
  { cut: "Demo", names: ["LinkedIn", "YouTube"] },
  { cut: "Clip", names: ["X", "Instagram"] },
];

export type HandArtKind = "terminal" | "globe" | "video";

export type Hand = {
  id: NodeId;
  name: string;
  role: string;
  art: HandArtKind;
  description: string;
  nodeSpec: NodeSpec;
  spec: string;
  billing: "Pay as you go" | "Always On";
  note: string;
  tool: "Docker" | "Desktop";
  address?: { id: NodeId; label: string; host: string };
};

const hand = (data: Omit<Hand, "spec">): Hand => ({
  ...data,
  spec: specLabel(planBySpec(data.nodeSpec)),
});

export const HAND_A = hand({
  id: "hand-a",
  name: "Hand-A",
  role: "Development",
  art: "terminal",
  description: "The dev server and a PostgreSQL container for the new feature.",
  nodeSpec: "n4",
  billing: "Pay as you go",
  note: "Pause it between dev sessions.",
  tool: "Docker",
  address: {
    id: "address-a",
    label: "Before promotion",
    host: "<alias>.mifune.app",
  },
});

export const HAND_B = hand({
  id: "hand-b",
  name: "Hand-B",
  role: "Live app",
  art: "globe",
  description: "The app and PostgreSQL, forked with the whole disk of Hand-A.",
  nodeSpec: "n4",
  billing: "Always On",
  note: "Stays on when Hand-A pauses.",
  tool: "Docker",
  address: {
    id: "address-b",
    label: "Custom domain",
    host: "app.example.com",
  },
});

export const HAND_C = hand({
  id: "hand-c",
  name: "Hand-C",
  role: "Demo desktop",
  art: "video",
  description: "A Linux desktop to open the app and record the demo.",
  nodeSpec: "n8",
  billing: "Pay as you go",
  note: "Pause it after the file transfer.",
  tool: "Desktop",
});

export const HANDS = [HAND_A, HAND_B, HAND_C];

export type Step = {
  target: NodeId;
  nodes: NodeId[];
  edges: EdgeId[];
  caption: string;
};

export const STEPS: Step[] = [
  {
    target: "operator",
    nodes: ["operator"],
    edges: [],
    caption: "The Operator asks for email sign-in and a demo to promote it.",
  },
  {
    target: "connect",
    nodes: ["connect"],
    edges: ["open", "request"],
    caption:
      "Any of these six options opens the Brain. The request goes to the Supervisor.",
  },
  {
    target: "supervisor",
    nodes: ["supervisor", "advisor-dev", "advisor-editor", "advisor-social"],
    edges: ["briefs"],
    caption:
      "The Supervisor opens one tab for each Advisor and briefs all three.",
  },
  {
    target: "workers",
    nodes: ["advisor-dev", "workers"],
    edges: [],
    caption:
      "The Development Advisor gives the form to one worker and the server check to the other.",
  },
  {
    target: "hand-a",
    nodes: ["advisor-dev", "hand-a", "address-a"],
    edges: ["ssh", "url-a"],
    caption:
      "The work runs on Hand-A over SSH. The Advisor checks it at the app URL.",
  },
  {
    target: "hand-b",
    nodes: ["hand-b", "address-b"],
    edges: ["fork", "url-b"],
    caption:
      "A fork of Hand-A becomes Hand-B. An admin promotes the app, and Hand-B serves the custom domain.",
  },
  {
    target: "hand-c",
    nodes: ["advisor-editor", "hand-c"],
    edges: ["desktop"],
    caption: "The Video Advisor records the live app on the desktop of Hand-C.",
  },
  {
    target: "advisor-social",
    nodes: ["advisor-editor", "advisor-social"],
    edges: ["paths", "files"],
    caption:
      "The MP4 files come back to the Brain for the posts. Hand-A and Hand-C can then pause.",
  },
];
