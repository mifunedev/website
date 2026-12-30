import { ALWAYS_ON_PILOT_REGION } from "../../config/cloud-pricing.ts";
import {
  commandText,
  computerSummary,
  connectorsById,
  type ArchitecturePattern,
  type Computer,
  type SetupCommand,
  type WalkthroughStep,
} from "./pattern.ts";

export const CONNECTORS = connectorsById({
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
});

export const OPERATOR = {
  id: "operator",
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
  id: "connect",
  title: "Connect to the Brain",
  guide: { label: "Setup guide", href: "/docs/console/connect" },
};

const SSH_COMMAND = "ssh ssh.mifune.dev";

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
    command: SSH_COMMAND,
  },
  {
    id: "vscode",
    label: "VS Code",
    title: "Your own editor",
    detail: "Uses the Remote - SSH extension and your SSH key.",
  },
];

export const BRAIN = {
  id: "brain",
  name: "Brain",
  role: "brain",
  provider: "console",
  spec: "n8",
  tools: ["code-server", "t3", "desktop"],
  modes: "Always On, or pay as you go and pause between sessions",
  harnessTitle: "Bring your own subscription or API key",
} satisfies Computer & Record<string, unknown>;

export const BRAIN_HARNESSES = [
  "claude-code",
  "codex",
  "pi",
  "antigravity-cli",
  "t3-code",
] as const;

export type Session = {
  id: string;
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

export const WORKERS = {
  id: "workers",
  items: [
    { name: "UI worker", task: "Build the code entry form." },
    { name: "API worker", task: "Verify the code on the server." },
  ],
};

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

export type Channel = "LinkedIn" | "YouTube" | "X" | "Instagram";

export const CHANNELS: { cut: string; names: Channel[] }[] = [
  { cut: "Demo", names: ["LinkedIn", "YouTube"] },
  { cut: "Clip", names: ["X", "Instagram"] },
];

export type HandArtKind = "terminal" | "globe" | "video";

export type Hand = Computer & {
  spec: NonNullable<Computer["spec"]>;
  job: string;
  art: HandArtKind;
  description: string;
  note: string;
  address?: { id: string; label: string; host: string };
};

const APP_DOMAIN = "app.example.com";

export const HAND_A: Hand = {
  id: "hand-a",
  name: "Hand-A",
  role: "hand",
  provider: "console",
  job: "Development",
  art: "terminal",
  description: "The dev server and a PostgreSQL container for the new feature.",
  spec: "n4",
  billing: "Pay as you go",
  note: "Pause it between dev sessions.",
  tools: ["docker"],
  address: {
    id: "address-a",
    label: "Before promotion",
    host: "<alias>.mifune.app",
  },
};

export const HAND_B: Hand = {
  id: "hand-b",
  name: "Hand-B",
  forkOf: "hand-a",
  role: "hand",
  provider: "console",
  job: "Live app",
  art: "globe",
  description: "The app and PostgreSQL, forked with the whole disk of Hand-A.",
  spec: "n4",
  billing: "Always On",
  note: "Stays on when Hand-A pauses.",
  tools: ["docker"],
  address: {
    id: "address-b",
    label: "Custom domain",
    host: APP_DOMAIN,
  },
};

export const HAND_C: Hand = {
  id: "hand-c",
  name: "Hand-C",
  role: "hand",
  provider: "console",
  job: "Demo desktop",
  art: "video",
  description: "A Linux desktop to open the app and record the demo.",
  spec: "n8",
  billing: "Pay as you go",
  note: "Pause it after the file transfer.",
  tools: ["desktop"],
};

export const HANDS = [HAND_A, HAND_B, HAND_C];

const WALKTHROUGH: WalkthroughStep[] = [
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

const APP_PORT = 3000;
const ON_BRAIN = { computer: BRAIN.id };
const COMPUTERS: Computer[] = [BRAIN, ...HANDS];

const APP_COMMANDS = {
  create: `agro app create --node <${HAND_A.id}> --port ${APP_PORT} --operator`,
  promote: `agro app promote --node <${HAND_A.id}> --to <${HAND_B.id}> --operator`,
  publish: `agro app publish --node <${HAND_B.id}> --operator`,
  addDomain: `agro domain add ${APP_DOMAIN} --node <${HAND_B.id}> --operator`,
  verifyDomain: `agro domain verify ${APP_DOMAIN} --node <${HAND_B.id}> --operator`,
};

const PAUSE_COMMANDS = [HAND_A, HAND_C].map(
  ({ id }) => `agro node pause <${id}>`,
);

const brainCommand = (command: SetupCommand) =>
  commandText({ computers: COMPUTERS }, { place: ON_BRAIN }, command);

const summary = (hand: Hand) => `${computerSummary(hand)} Job: ${hand.job}.`;

const PROMPT = `Goal:
You are the agent on my Brain. Use agro and three Hands to build an app, host it on my domain, and record a demo of it.
If I did not tell you which repository and which feature to use, ask me first.

Before you create anything:
- Run \`agro node list --json\`. If a Hand already has a name from the list below, reuse it. Do not make a duplicate.
- That list does not show Hands that I created with --operator. Ask me if I have any.
- Show me the three Hands with their sizes and billing. Wait for my OK before you create, fork, or resume a paid Hand.

The three Hands:
- ${summary(HAND_A)}
- ${summary(HAND_B)} Make it as a fork of ${HAND_A.name}, not as a new node.
- ${summary(HAND_C)}

The agents:
- You are the Supervisor. Open one Herdr tab for each Advisor and brief all three.
- ${DEV_ADVISOR.title} (${DEV_ADVISOR.tab}): manages ${HAND_A.name} over SSH, then forks it to ${HAND_B.name} and prepares the promotion.
- ${VIDEO_ADVISOR.title} (${VIDEO_ADVISOR.tab}): controls the desktop of ${HAND_C.name} and records the demo as MP4 files.
- ${SOCIAL_ADVISOR.title} (${SOCIAL_ADVISOR.tab}): copies the MP4 files from ${HAND_C.name} to the Brain.

Steps:
1. Create ${HAND_A.name} with \`${brainCommand({ create: HAND_A.id })}\` and ${HAND_C.name} with \`${brainCommand({ create: HAND_C.id })}\`.
2. Build and start the app on ${HAND_A.name}. It must listen on port ${APP_PORT}. Then hand me command A.
3. Remove development credentials from ${HAND_A.name}, because a fork copies the whole disk. Then run \`${brainCommand({ fork: HAND_B.id })}\`.
4. Start the app on ${HAND_B.name} on port ${APP_PORT}, because running processes do not carry over. Then hand me command B.
5. Ask me for my domain. ${APP_DOMAIN} is only an example. Then hand me commands C, D and E.
6. Ask an admin to switch ${HAND_B.name} to ${HAND_B.billing} in the Console. Without migration, there is no way back to hourly billing.
7. Record the live app on ${HAND_C.name} and copy the MP4 files to the Brain.
8. When they are idle, run ${PAUSE_COMMANDS.map((command) => `\`${command}\``).join(" and ")}.

Commands that I run:
The Console refuses your Brain token for these. Give me each one when its step comes, with real node indexes in place of the angle brackets. I run it on my own computer after \`agro auth login\`. Wait for my reply.
A. Give the app an address: \`${APP_COMMANDS.create}\`
B. Promote the app: \`${APP_COMMANDS.promote}\`
C. Publish the app: \`${APP_COMMANDS.publish}\`
D. Add the domain: \`${APP_COMMANDS.addDomain}\`. I create the two DNS records that it prints.
E. Verify the domain: \`${APP_COMMANDS.verifyDomain}\`
Do not sign in as me and do not ask for my credentials. If you cannot connect to a Hand or its desktop, tell me what to approve and wait.

At the end:
Report each Hand, its address, and its state.`;

export const brainAndHands: ArchitecturePattern = {
  name: "Brain & Hands",
  title: "One request, one Brain, three Hands",
  subtitle:
    "Your agent works on a primary computer (Brain). In this example, it uses three task computers (Hands) to build an app, host it and record a demo.",
  caption: `Pausing a pay-as-you-go computer stops compute charges. Storage may still cost extra. Always On is a pilot for persistent n4 and n8 nodes in ${ALWAYS_ON_PILOT_REGION}.`,
  roadmap: {
    label: "Roadmap: GPU support for these computers.",
    status: "Not available yet.",
  },
  parts: [
    OPERATOR.id,
    CONNECT.id,
    SUPERVISOR.id,
    DEV_ADVISOR.id,
    WORKERS.id,
    VIDEO_ADVISOR.id,
    SOCIAL_ADVISOR.id,
    "address-a",
    "address-b",
  ],
  computers: COMPUTERS,
  connectors: CONNECTORS,
  walkthrough: WALKTHROUGH,
  setup: {
    title: "Build this setup with agro",
    prompt: {
      intro:
        "Paste this prompt into the agent on your Brain. The Brain must exist, and you must be connected to it with an agent running. Steps 1 and 2 of the CLI commands create the Brain and start the agent.",
      text: PROMPT,
    },
    intro:
      "Replace each value in angle brackets with the index or alias that agro prints for that computer. A display name does not resolve.",
    steps: [
      {
        title: "Create the Brain",
        place: "operator",
        note: "The three tool flags turn on the Editor, T3 Code and Desktop options shown above. n8 is a paid size. After you connect, pick the Brain in the list.",
        commands: ["agro auth login", { create: BRAIN.id }, SSH_COMMAND],
      },
      {
        title: "Start the agents",
        place: ON_BRAIN,
        note: "Claude Code is one example of a harness. Start it in Herdr and give it the request. The Supervisor opens the three Advisor tabs, so they need no command.",
        commands: [
          "agro harness install claude --host",
          "agro tool install herdr --host",
          "herdr",
        ],
      },
      {
        title: "Create Hand-A and Hand-C",
        place: ON_BRAIN,
        note: "A Hand that the Brain creates gets its SSH grant automatically.",
        commands: [{ create: HAND_A.id }, { create: HAND_C.id }],
      },
      {
        title: "Give the app an address",
        place: "operator",
        note: `The app must listen on port ${APP_PORT}. It starts private at its <alias>.mifune.app address.`,
        commands: [APP_COMMANDS.create],
      },
      {
        title: "Fork Hand-A and promote the app",
        place: "operator",
        note: "Remove development credentials first, because the fork copies the whole disk. Start the app on Hand-B before you promote it, because running processes do not carry over.",
        commands: [{ fork: HAND_B.id }, APP_COMMANDS.promote],
      },
      {
        title: "Add your domain",
        place: "operator",
        note: "Before you verify, create the CNAME and TXT records that the add command prints.",
        commands: [
          APP_COMMANDS.publish,
          APP_COMMANDS.addDomain,
          APP_COMMANDS.verifyDomain,
        ],
      },
      {
        title: "Switch Hand-B to Always On",
        place: "console",
        note: `This needs the admin role and a node in the ${ALWAYS_ON_PILOT_REGION} pilot. Without migration, there is no way back to hourly billing.`,
        commands: [],
        link: {
          label: "How to switch to Always On",
          href: "/docs/console/nodes#switch-to-always-on",
        },
      },
      {
        title: "Pause what is idle",
        place: ON_BRAIN,
        note: "Pause Hand-C after the MP4 files are on the Brain.",
        commands: PAUSE_COMMANDS,
      },
    ],
  },
};
