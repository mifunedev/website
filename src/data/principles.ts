export interface Principle {
  name: string;
  commitment: string;
  rulesOut: string;
  test: string;
}

export const principles: readonly Principle[] = [
  {
    name: "Harness-neutral",
    commitment:
      "Every supported harness gets the same workspace layout, skills, lifecycle, and price. Two or more agents can work in one environment at the same time. Mifune ships no agent of its own and favors no model vendor.",
    rulesOut:
      "A Mifune agent. A feature that works for one harness only. A model partnership that makes a harness exclusive.",
    test:
      "Can a user add Codex, Hermes, or Pi next to Claude Code on the same workspace tomorrow, and lose nothing?",
  },
  {
    name: "The user owns the box",
    commitment:
      "A workspace is a persistent machine that the user can enter, not a task API. The machine runs whatever the work needs: Docker Compose stacks, background services, and inbound HTTP. The git repository holds the durable state of the work. The machine holds the running state. Mifune documents each limit.",
    rulesOut: "A machine that exists only for one task. A hidden resource cap.",
    test:
      "Can the user SSH back into the same machine a week later and find each service and file where the user left it?",
  },
  {
    name: "Leave anytime",
    commitment:
      "The user's git repositories are the way to move. The open-source core, AGRO under Apache-2.0, runs the same workspace on a laptop, on the user's own VM, or on the Console. Everything that an agent needs inside a workspace is open. Mifune charges for the work of running many workspaces for other people: provisioning, the fleet, billing, roles, and hosted operations.",
    rulesOut:
      "A Console-only workspace format. Work that exists only on a Console node and cannot go to a git remote.",
    test:
      "Can a Console user push each repository to a git remote, then run the same work with self-hosted AGRO?",
  },
  {
    name: "Work outlives the operator's attention",
    commitment:
      "A disconnect, a sleep, or a reboot does not end the work. When an agent cannot continue, the agent escalates to a person instead of waiting in silence.",
    rulesOut:
      "A feature with a need for an attached terminal or an open laptop.",
    test:
      "Close the laptop for 24 hours. Did the work continue? If the work stopped, did a person get a message?",
  },
  {
    name: "Safe by default",
    commitment:
      "Mifune isolates each workspace from the host and from other workspaces. Each access path stays closed until the user opens it: SSH, the Docker socket, tunnels, and public ports. Mifune delivers secrets and never stores them in plain text in configuration.",
    rulesOut:
      "A public port by default. A shortcut that skips authentication. A claim of isolation that the code does not enforce.",
    test: "Does a fresh node expose no service without authentication?",
  },
  {
    name: "Bring your own intelligence",
    commitment:
      "Users bring their own model subscriptions and keys. Each user signs in to each harness CLI on the user's own node. Mifune charges for the machine and for its operation, at published rates. Mifune never holds a model credential and never marks up tokens.",
    rulesOut:
      "Token resale. A price that depends on the model. A Mifune-held model credential.",
    test:
      "Does a user's bill change when the user switches models? The answer must be no.",
  },
  {
    name: "Demand before machinery",
    commitment:
      "No platform work starts without a named user and a named pain. Mifune builds Mifune with Mifune, and that use is the first proof.",
    rulesOut:
      "Infrastructure that nobody asked for, such as a second provider or Kubernetes.",
    test:
      "Does this change name the user and the conversation that asked for it?",
  },
];
