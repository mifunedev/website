import Image from "next/image";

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

const imageLogos = {
  "claude-code": "/brand/agents/claude-code.png",
  codex: "/brand/agents/codex.png",
  hermes: "/brand/agents/hermes.ico",
  "grok-build": "/brand/agents/grok-build.ico",
  "t3-code": "/brand/agents/t3-code.png",
  "muse-code": "/brand/agents/muse-code.ico",
  "antigravity-cli": "/brand/agents/antigravity-cli.png",
  fx: "/brand/agents/fx.png",
  "prime-agent": "/brand/agents/prime-agent.png",
  openclaw: "/brand/agents/openclaw.png",
} as const;

export function AgentLogo({
  logo,
  size = 28,
  className = "h-7 w-7",
}: {
  logo: Agent["logo"];
  size?: number;
  className?: string;
}) {
  if (logo in imageLogos) {
    return (
      <Image
        src={imageLogos[logo as keyof typeof imageLogos]}
        alt=""
        width={size}
        height={size}
        unoptimized
        className={`${className} shrink-0 object-contain`}
      />
    );
  }

  if (logo === "opencode") {
    return (
      <svg
        viewBox="0 6 24 30"
        width={size}
        height={size}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${className} shrink-0 text-foreground`}
      >
        <path fill="currentColor" opacity="0.3" d="M18 30H6V18H18V30Z" />
        <path fill="currentColor" d="M18 12H6V30H18V12ZM24 36H0V6H24V36Z" />
      </svg>
    );
  }

  if (logo === "pi") {
    return (
      <svg
        viewBox="140 140 520 520"
        width={size}
        height={size}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${className} shrink-0`}
      >
        <path fill="#F09082" d="M165.29 165.29H517.36V400H400V282.65H165.29Z" />
        <path
          fill="#4D9ABF"
          d="M165.29 282.65H282.65V400H400V517.36H282.65V634.72H165.29Z"
        />
        <path fill="#F1BE58" d="M517.36 400H634.72V634.72H517.36Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 28 28"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} shrink-0`}
    >
      <rect
        x="3"
        y="3"
        width="22"
        height="22"
        rx="5"
        fill="currentColor"
        opacity="0.14"
      />
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9.5 8.2c1.4 1.6 1.9 3.6 1.5 6.1" />
        <path d="M14 7.6c1.5 1.8 2 4 1.6 6.8" />
        <path d="M18.5 8.2c1.4 1.6 1.9 3.6 1.5 6.1" />
        <path d="M9 18.4c1.7 1.6 3.2 2.4 5 2.4s3.3-.8 5-2.4" />
      </g>
    </svg>
  );
}

export function HarnessCardsGrid({
  ariaLabelledBy,
  columnsClassName = "grid-cols-2 sm:grid-cols-3",
}: {
  ariaLabelledBy?: string;
  columnsClassName?: string;
}) {
  return (
    <ul
      className={`grid list-none gap-3 p-0 ${columnsClassName}`}
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabelledBy ? undefined : "Supported harnesses"}
    >
      {AGENTS.map((agent) => (
        <li key={agent.name} className="min-w-0">
          <a
            href={`${DOCS_BASE_URL}${agent.docsPath}`}
            className="group flex h-full min-h-11 min-w-0 items-center gap-3 rounded-xl border border-border bg-card p-3 text-foreground no-underline transition-colors hover:border-green-500/50 hover:bg-green-500/5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background/70 text-green-500"
              aria-hidden="true"
            >
              <AgentLogo logo={agent.logo} />
            </span>
            <span className="min-w-0 wrap-break-word font-montserrat text-sm font-semibold text-current transition-colors group-hover:text-oh-accent">
              {agent.name}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function AgentPickerSection() {
  return (
    <section
      id="agents"
      className="relative scroll-mt-20 overflow-hidden border-y border-border bg-card/25 px-4 py-20 sm:py-24"
      aria-labelledby="pick-your-agent-heading"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[32px_32px]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-4xl text-center">
          <h2
            id="pick-your-agent-heading"
            className="text-balance font-montserrat text-3xl font-bold text-foreground sm:text-4xl"
          >
            Pick your agent.
          </h2>
          <p className="mx-auto mt-4 font-montserrat text-base leading-relaxed text-muted-foreground sm:text-lg sm:leading-7">
            The workspace starts with no agent. Add one with{" "}
            <code className="font-mono text-sm text-foreground">
              agro harness install &lt;id&gt;
            </code>
            , then switch between them.
          </p>
        </div>

        <HarnessCardsGrid
          ariaLabelledBy="pick-your-agent-heading"
          columnsClassName="grid-cols-2 sm:grid-cols-3 xl:grid-cols-6"
        />
      </div>
    </section>
  );
}
