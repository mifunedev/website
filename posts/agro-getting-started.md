---
title: "Self-host AGRO: Your Coding-Agent Workspace in Docker"
date: "2026-10-18"
excerpt: "Install the agro CLI, create a Docker sandbox, open Herdr, install a coding harness, and tear the sandbox down again. A self-host guide for AGRO v0.24.0."
categories: ["AGRO", "Getting Started", "AI Infrastructure", "Developer Guide"]
coverImage: "/blog/agro-getting-started/cover.png"
authors: ["ryan"]
---

> **As of AGRO v0.24.0.** AGRO ships often. If a command here disagrees with the [quickstart](/docs/agro/quickstart), the quickstart wins.

AGRO gives AI coding agents a workspace you control. It packages a Docker sandbox and shared agent procedures. You choose the coding harness: Claude Code, Codex, Pi, or another. Your host stays clean, because the project toolchain and every agent CLI live inside the sandbox.

This guide is the self-host path: you run Docker on your own laptop or VM. If you want Mifune to run AGRO **Brain** and **Hands** VMs for you, use [Mifune Console](https://console.mifune.dev) instead. Every new account starts with **12 free hours** (no credit card required), with Pay-As-You-Go from `$10` afterward on the [pricing](/pricing) page. See [Run AGRO on Mifune Console](/blog/run-agro-on-mifune-console).

The guide walks the full lifecycle once, from a bare host to an agent in a sandbox, and back to nothing. It links to the [AGRO docs](/docs/agro/intro) for detail instead of copying it.

## Where you type each command

Each step says **on the host** or **inside the sandbox**. The host is the machine that runs Docker. The sandbox is the container that AGRO creates. `agro sandbox install` works only on the host. `agro shell` runs on the host and puts you inside the sandbox.

| Step | Command | Where it runs | Purpose |
| --- | --- | --- | --- |
| 3 | `agro sandbox install docker` | On the host | Create and start a Docker sandbox container and persistent home volume |
| 4 | `agro shell <name>` | On the host | Open a `zsh` shell inside the sandbox as the `sandbox` user |
| 5 | `agro tool install herdr && herdr` | Inside the sandbox | Install and start Herdr for persistent terminal panes |
| 6 | `agro harness install <id>` | Inside the sandbox | Install a coding agent CLI (for example `claude-code`) into `~/.local` |
| 8 | `agro ps <name>` | On the host | Check container status and health |
| 9 | `agro stop <name>` | On the host | Stop the sandbox container while keeping its volumes |
| 10 | `agro destroy <name>` | On the host | Delete the sandbox container, home volume, and registry entry |

## 1. Check the host prerequisites — on the host

The host needs three programs:

- [Docker](https://docs.docker.com/get-docker/) with the Compose plugin
- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 20 or newer

The host needs nothing else. pnpm, Python, and every agent CLI run inside the sandbox. See [Installation → Prerequisites](/docs/agro/installation#prerequisites).

## 2. Install the `agro` CLI — on the host

With Node 20 or newer, install the npm package:

```bash
npm install -g @mifune/agro
```

Without Node, use the release script. It installs `agro` to `~/.local/bin/agro` and offers to install Node:

```bash
curl -fsSL https://mifune.dev/install.sh | bash
```

To read the script before it runs, download it first, then run `bash install.sh`. [Installation](/docs/agro/installation) covers the review-first install, the PATH rules, and upgrades. Run `agro --version` to confirm the install.

## 3. Create the sandbox — on the host

Run the command from any directory. You do not need a checkout of AGRO:

```bash
agro sandbox install docker
```

The wizard asks for the sandbox name, the timezone, your git identity, SSH, the host Docker socket, and the host path for `/home/sandbox`. Press Enter to keep each default, or pass `--yes` to keep all of them. The default name is `agro-sbx-<n>`.

![The terminal runs agro sandbox install docker, accepts each default in the wizard, starts the agro-sbx-1 container, and prints the next command: agro shell agro-sbx-1.](/blog/agro-getting-started/quickstart-sandbox-install.png)

*The wizard with every default. Screenshots in this post come from the AGRO docs and show an earlier release (0.18.1). The commands are the same in v0.24.0.*

Without `--checkout <dir>`, the sandbox runs the published image and needs no project checkout. To bind your own checkout instead, see [Installation → Create the sandbox](/docs/agro/installation#create-the-sandbox).

## 4. Enter the sandbox — on the host

Open a shell inside the running sandbox container:

```bash
agro shell <name>
```

You get `zsh` inside the container, as the `sandbox` user, in `/home/sandbox/harness`. You can omit `<name>` when you have only one sandbox. `agro sandbox list` shows every sandbox you created.

![The agro shell banner for agro-sbx-1 lists the onboarding status of gh and each harness. The banner tells you to run herdr next and ends at a zsh prompt inside the sandbox.](/blog/agro-getting-started/quickstart-shell.png)

The banner lists each installed tool and its authentication status, and names the next step. To attach VS Code, or to connect from another machine, see [Connecting to the sandbox](/docs/agro/connecting).

## 5. Start Herdr — inside the sandbox

A fresh sandbox has no `herdr`. Install Herdr, then start Herdr:

```bash
agro tool install herdr
herdr
```

Herdr is the persistent terminal workspace for agents, tests, and development servers. Do every later step inside the sandbox in a Herdr pane. Detach with `Ctrl-b q` and run `herdr` again to reattach. The container keeps running after you detach, so a dropped SSH connection does not stop an agent.

![Herdr shows the harness workspace in the spaces list and two panes side by side: one runs agro --version, the other runs claude --version.](/blog/agro-getting-started/herdr-two-panes.png)

See [Herdr](/docs/agro/integrations/herdr) for panes, worktrees, and the optional provider integrations.

## 6. Install a coding harness — inside the sandbox

The image contains no agent CLI. Install the one you want, then sign in:

```bash
agro harness install claude-code
claude auth login
claude auth status
```

Run `agro harness list` to see every harness id. Each install goes into `~/.local` in the persistent home volume, so it survives a container restart.

<video controls muted playsinline preload="metadata" poster="/blog/agro-getting-started/agro-cli-poster.png" width="1200" height="440" aria-label="AGRO v0.24.0 CLI recording showing agro --version and agro harness list">
  <source src="/blog/agro-getting-started/agro-cli.mp4" type="video/mp4" />
  Your browser does not support HTML5 video. The recording runs <code>agro --version</code> (0.24.0) and <code>agro harness list</code> to show each harness and its install status.
</video>

*A real recording with the v0.24.0 CLI: `agro --version` prints `0.24.0`, and `agro harness list` shows each harness and its install status.*

![A Herdr pane runs agro harness install claude-code and reports a successful claude-code install, with a link to its authentication guide.](/blog/agro-getting-started/quickstart-harness-install.png)

On a remote or headless sandbox, use device login: start the agent, run `/login`, and choose device mode. Open the printed URL on any device. Each [harness guide](/docs/agro/harnesses/overview) gives its own login command.

The sandbox now works. The next step is optional.

## 7. Authenticate GitHub (optional) — inside the sandbox

Local work needs no GitHub account. A push, a new repository, or a pull request does. A provider login does not give repository access. From a Herdr pane:

```bash
gh auth login && gh auth setup-git
gh auth status
```

Confirm that `gh auth status` names the account you intend to use.

## 8. Check the container — on the host

From a host terminal outside the sandbox, inspect the container status:

```bash
agro ps <name>
```

![The terminal runs agro ps agro-sbx-1 and shows one container, agro-sbx-1, with status Up and healthy.](/blog/agro-getting-started/lifecycle-commands-ps.png)

`agro ps` shows the sandbox container and its health. [Lifecycle commands](/docs/agro/lifecycle-commands) lists every verb.

## 9. Stop the sandbox — on the host

`agro stop` stops the containers and keeps the volumes. Your logins and installs stay in the home volume:

```bash
agro stop <name>
agro sandbox install docker --name <name>   # start it again
```

## 10. Destroy the sandbox — on the host

> **Warning: data loss.** `agro destroy` deletes the sandbox home volume, with every agent login and every install in it. The command has no undo. Push any work you want to keep before you run the command.

```bash
agro destroy <name>
```

`agro destroy` names the volumes that the command will delete and asks you to type the sandbox name. Any other input aborts and removes nothing. After the delete, `agro destroy` removes the registry entry, so the name is free again.

## Where to go next

- [Daily work with AGRO](/blog/daily-work-with-agro): the next guide in the series for day-to-day workflows
- [Brain + Hands architecture](/blog/coding-agent-brain-and-hand): separate always-on agent sessions from disposable or persistent sandbox VMs
- [Run AGRO on Mifune Console](/blog/run-agro-on-mifune-console): the managed path, with no Docker host to run
- [Mifune Console pricing](/pricing): start with 12 free hours (no credit card required), then Pay-As-You-Go from `$10`
- [Quickstart](/docs/agro/quickstart): the canonical version of these steps
- [Connecting to the sandbox](/docs/agro/connecting): VS Code, SSH, and mobile access
- [Harnesses overview](/docs/agro/harnesses/overview): every supported agent and how to sign in
