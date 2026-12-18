export const DOCS_BASE_URL = "/docs/agro";

export type Agent = {
  name: string;
  docsPath: string;
  logo:
    | "claude-code"
    | "codex"
    | "opencode"
    | "pi"
    | "hermes"
    | "grok-build"
    | "muse-code"
    | "antigravity-cli"
    | "fx"
    | "prime-agent"
    | "t3-code"
    | "openclaw";
};

export const AGENTS: Agent[] = [
  {
    name: "Claude Code",
    docsPath: "/harnesses/claude-code",
    logo: "claude-code",
  },
  {
    name: "Antigravity",
    docsPath: "/harnesses/antigravity-cli",
    logo: "antigravity-cli",
  },
  {
    name: "Pi",
    docsPath: "/harnesses/pi",
    logo: "pi",
  },
  {
    name: "Codex",
    docsPath: "/harnesses/codex",
    logo: "codex",
  },
  {
    name: "Hermes",
    docsPath: "/harnesses/hermes",
    logo: "hermes",
  },
  {
    name: "T3 Code",
    docsPath: "/harnesses/t3code",
    logo: "t3-code",
  },
  {
    name: "OpenCode",
    docsPath: "/harnesses/opencode",
    logo: "opencode",
  },
  {
    name: "OpenClaw",
    docsPath: "/harnesses/openclaw",
    logo: "openclaw",
  },
  {
    name: "Grok Build",
    docsPath: "/harnesses/grok-build",
    logo: "grok-build",
  },
  {
    name: "Muse Code",
    docsPath: "/harnesses/muse-code",
    logo: "muse-code",
  },
  {
    name: "fx",
    docsPath: "/harnesses/fx",
    logo: "fx",
  },
  {
    name: "Prime Agent",
    docsPath: "/harnesses/prime-agent",
    logo: "prime-agent",
  },
];
