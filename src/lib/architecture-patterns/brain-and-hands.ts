import {
  ALWAYS_ON_PILOT_REGION,
  countWord,
  formatSpecList,
  FREE_TIER_NODE_COUNT,
  FREE_TIER_NODE_SPECS,
  FREE_TIER_PAUSED_NODE_CAP,
} from "../../config/cloud-pricing.ts";
import {
  connectorsById,
  type ArchitecturePattern,
  type Computer,
  type PromptSection,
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
      "The Product Demo Advisor shares file paths with the Social Media Advisor.",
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
    meaning: "The Product Demo Advisor controls the desktop of Hand-C.",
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

export const PRODUCT_DEMO_ADVISOR: Session = {
  id: "advisor-editor",
  tab: "advisor-editor",
  number: "Tab 03",
  title: "Product Demo Advisor",
  description:
    "Build your own product demo agent. It saves the demo and the clip as MP4 files on Hand-C.",
};

export const DEMO_TOOLS = [
  { use: "Record on Hand-C", names: ["OpenScreen"] },
  { use: "Explainer video", names: ["Playwright", "edge-tts", "ffmpeg"] },
];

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
    caption:
      "The Product Demo Advisor records the live app with OpenScreen on the desktop of Hand-C.",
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

const pauseCommand = ({ id }: Hand) => `agro node pause <${id}>`;

const WITH_APP = { with: [HAND_B.id] };
const WITH_MONITOR = { with: [HAND_A.id], without: [HAND_B.id] };
const WITH_DEMO = { with: [HAND_C.id] };
const DEMO_ONLY = { with: [HAND_C.id], without: [HAND_A.id] };

export const STARTER_APP = {
  name: "sysmonitor",
  description: `a system monitor for ${HAND_A.name}`,
};
const CREATE_APP = `open the page of ${HAND_A.name}, find the Apps card, keep port ${APP_PORT} and select Create app`;
const APP_ADDRESS = "https://<alias>.mifune.app";
const MONITOR = `\`${STARTER_APP.name}\``;
const FREE_NODE_LIMIT = `${countWord(FREE_TIER_NODE_COUNT)} free nodes, ${formatSpecList(FREE_TIER_NODE_SPECS).replace(/n\d+/g, "`$&`")}`;
const ONE_PAUSED_NODE = `The free tier allows ${countWord(FREE_TIER_PAUSED_NODE_CAP)} paused node at a time.`;

const summary = ({ id, job }: Hand) => `{summary ${id}} Job: ${job}.`;

const PROMPT: PromptSection[] = [
  {
    heading: "Goal",
    lines: [
      {
        ...WITH_APP,
        text: `Get my app live on ${HAND_B.name}. If I did not name the repository and the feature, ask me first.`,
      },
      {
        ...WITH_MONITOR,
        text: `Get ${MONITOR} live on ${HAND_A.name}: one web page with its live CPU, memory, disk and uptime.`,
      },
      {
        ...WITH_MONITOR,
        text: "The page refreshes every few seconds, is readable on a phone and needs no external service or key.",
      },
      {
        ...WITH_MONITOR,
        text: "It is read-only and shows no environment values or secrets.",
      },
      {
        ...WITH_MONITOR,
        text: `It runs on port \`${APP_PORT}\` as a service that starts again after ${HAND_A.name} resumes.`,
      },
      {
        ...WITH_APP,
        text: `The app listens on port \`${APP_PORT}\`. After the fork, start it again on ${HAND_B.name}.`,
      },
      {
        ...WITH_APP,
        text: `Remove development credentials from ${HAND_A.name} before the fork.`,
      },
      {
        with: [HAND_A.id, HAND_C.id],
        text: `When the app URL works, record a demo of it on ${HAND_C.name}.`,
      },
      {
        ...DEMO_ONLY,
        text: `Record a demo of a website on ${HAND_C.name}. Ask me for its address first.`,
      },
    ],
  },
  {
    heading: "Hands",
    lines: [
      summary(HAND_A),
      `${summary(HAND_B)} Fork of ${HAND_A.name}.`,
      summary(HAND_C),
      {
        freeTier: false,
        text: "Wait for my OK before you create or resume a paid Hand.",
      },
      {
        freeTier: true,
        text: `Wait for my OK before you create it. Stay in the free tier: at most ${FREE_NODE_LIMIT}.`,
      },
    ],
  },
  {
    heading: "Advisors",
    lines: [
      {
        ...WITH_MONITOR,
        text: `\`advisor-${STARTER_APP.name}\`: builds and runs ${MONITOR} on ${HAND_A.name}, not on the Brain.`,
      },
      {
        ...WITH_APP,
        text: `\`${DEV_ADVISOR.tab}\`: builds my app on ${HAND_A.name} and runs it on ${HAND_B.name}, not on the Brain. Pauses ${HAND_A.name} when it is idle.`,
      },
      {
        ...WITH_DEMO,
        text: `\`${PRODUCT_DEMO_ADVISOR.tab}\`: is the ${PRODUCT_DEMO_ADVISOR.title}. Works on the desktop of ${HAND_C.name}, not on the Brain. Records with OpenScreen, then makes the explainer video with Playwright, \`edge-tts\` and \`ffmpeg\`.`,
      },
      {
        ...WITH_DEMO,
        text: `\`${SOCIAL_ADVISOR.tab}\`: copies the MP4 files from ${HAND_C.name} to the Brain, then pauses ${HAND_C.name}.`,
      },
    ],
  },
  {
    heading: "My part",
    lines: [
      {
        with: [HAND_A.id],
        text: `I create the app address in the Console: ${HAND_A.name} page, Apps card, port \`${APP_PORT}\`, Create app. Ask me, then wait for the URL.`,
      },
      `Then, when the app runs on ${HAND_B.name}, give me \`${APP_COMMANDS.promote}\` with real node indexes. The Console refuses your Brain token.`,
      {
        alwaysOn: HAND_B.id,
        text: `An admin switches ${HAND_B.name} to Always On in the Console. Without migration, there is no way back to hourly billing.`,
      },
      "I do each sign-in myself. Never ask for my credentials.",
    ],
  },
  {
    heading: "Done when",
    lines: [
      {
        ...WITH_MONITOR,
        text: `Port \`${APP_PORT}\` answers on ${HAND_A.name}, and the numbers match \`free\`, \`df\` and \`uptime\` there.`,
      },
      {
        ...WITH_MONITOR,
        text: `\`${APP_ADDRESS}\` shows me live values.`,
      },
      {
        ...WITH_APP,
        text: `The same app URL, \`${APP_ADDRESS}\`, serves my app from ${HAND_B.name}.`,
      },
      { ...WITH_DEMO, text: "The MP4 files of the demo are on the Brain." },
    ],
  },
];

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
  credit: {
    label: "Concept",
    title: "Decouple the brain from the hands",
    source: "Anthropic",
    href: "https://www.anthropic.com/research/managed-agents#decouple-the-brain-from-the-hands",
  },
  parts: [
    OPERATOR.id,
    CONNECT.id,
    SUPERVISOR.id,
    DEV_ADVISOR.id,
    WORKERS.id,
    PRODUCT_DEMO_ADVISOR.id,
    SOCIAL_ADVISOR.id,
    "address-a",
    "address-b",
  ],
  computers: COMPUTERS,
  connectors: CONNECTORS,
  walkthrough: WALKTHROUGH,
  setup: {
    title: "Build this setup with agro",
    hint: "Start with one free Hand, or add Hands and larger sizes up to the full setup in the graph. Both tabs follow your selection.",
    presets: [
      {
        name: "Free tier",
        outcome: `${STARTER_APP.name}, ${STARTER_APP.description}, at its generated mifune.app address.`,
        selection: { [BRAIN.id]: "n4", [HAND_A.id]: "n4" },
      },
      {
        name: "Full setup",
        outcome: "Build your app, host it on its own Hand and record a demo.",
        selection: {
          [BRAIN.id]: BRAIN.spec,
          [HAND_A.id]: HAND_A.spec,
          [HAND_B.id]: HAND_B.spec,
          [HAND_C.id]: HAND_C.spec,
        },
      },
    ],
    prompt: {
      intro: [
        "Paste this prompt into the agent on your Brain. The Brain must exist, and the agent must run inside Herdr in the AGRO workspace folder. If not, /supervisor does not load. Steps 1 and 2 of the CLI commands create the Brain and start the agent.",
        {
          freeTier: true,
          text: "The free tier needs an approved access review and works only in your personal space.",
        },
      ],
      opening:
        "Act as `/supervisor` in this AGRO Brain. Use `/agro` for the Hands.",
      sections: PROMPT,
    },
    intro:
      "Replace each value in angle brackets with the index or alias that agro prints for that computer. A display name does not resolve.",
    steps: [
      {
        title: "Create the Brain",
        place: "operator",
        note: [
          "The three tool flags turn on the Editor, T3 Code and Desktop options shown above.",
          { paidSize: BRAIN.id, text: `{spec ${BRAIN.id}} is a paid size.` },
          {
            freeTier: true,
            text: "You can also create the Brain in the browser: select Free in Billing and Brain in Role.",
          },
          "After you connect, pick the Brain in the list.",
        ],
        link: {
          freeTier: true,
          label: "Create a free node in the browser",
          href: "/docs/console/getting-started#create-your-first-free-node",
        },
        commands: ["agro auth login", { create: BRAIN.id }, SSH_COMMAND],
      },
      {
        title: "Start the agents",
        place: ON_BRAIN,
        note: "Claude Code is one example of a harness. Start it inside Herdr in the AGRO workspace folder, ~/.agro/workspaces/harness, so that it loads /supervisor. Then give it the request. The Supervisor opens the Advisor tabs, so they need no command.",
        commands: [
          "agro harness install claude --host",
          "agro tool install herdr --host",
          "herdr",
        ],
      },
      {
        title: `Create {names ${HAND_A.id} ${HAND_C.id}}`,
        place: ON_BRAIN,
        note: "A Hand that the Brain creates gets its SSH grant automatically.",
        commands: [{ create: HAND_A.id }, { create: HAND_C.id }],
      },
      {
        title: "Give the app an address",
        place: "operator",
        note: [
          {
            ...WITH_APP,
            text: `The app must listen on port ${APP_PORT}. It starts private at its <alias>.mifune.app address.`,
          },
          {
            ...WITH_MONITOR,
            text: `First, let the agent build ${STARTER_APP.name}, ${STARTER_APP.description}, from the prompt. It must listen on port ${APP_PORT} on ${HAND_A.name}. It starts private at its <alias>.mifune.app address, so open it while you are signed in. You can also do this step in the Console: ${CREATE_APP}.`,
          },
        ],
        link: {
          ...WITH_MONITOR,
          label: "How to create the app in the Console",
          href: "/docs/console/apps#create-the-app",
        },
        commands: [APP_COMMANDS.create],
      },
      {
        title: "Fork Hand-A and promote the app",
        place: "operator",
        note: "Remove development credentials first, because the fork copies the whole disk. Start the app on Hand-B before you promote it, because running processes do not carry over.",
        commands: [{ fork: HAND_B.id }, APP_COMMANDS.promote],
      },
      {
        title: "Optional: add your domain",
        place: "operator",
        note: "The app also works at its mifune.app address. Before you verify, create the CNAME and TXT records that the add command prints.",
        commands: [
          APP_COMMANDS.publish,
          APP_COMMANDS.addDomain,
          APP_COMMANDS.verifyDomain,
        ],
      },
      {
        title: `Switch ${HAND_B.name} to Always On`,
        alwaysOn: HAND_B.id,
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
        note: [
          {
            ...WITH_DEMO,
            text: `Pause ${HAND_C.name} after the MP4 files are on the Brain.`,
          },
          {
            ...WITH_MONITOR,
            text: `The address does not serve the app while ${HAND_A.name} is paused.`,
          },
          { freeTier: true, text: ONE_PAUSED_NODE },
        ],
        commands: [HAND_A, HAND_C].map(pauseCommand),
      },
    ],
  },
};
