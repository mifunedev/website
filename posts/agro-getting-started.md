---
title: "Self-host AGRO: Your Coding-Agent Workspace in Docker"
date: "2026-10-18"
excerpt: "Install the agro CLI, create a Docker sandbox, open Herdr, install a coding harness, and tear the sandbox down again. A self-host guide for AGRO v0.53.0."
categories: ["AGRO", "Getting Started", "AI Infrastructure", "Developer Guide"]
coverImage: "/blog/agro-getting-started/cover.png"
authors: ["ryan"]
---

> **As of AGRO v0.53.0.** AGRO ships often. If a command here disagrees with the [quickstart](/docs/agro/quickstart), the quickstart wins. The screenshots come from the AGRO docs and show an earlier release (0.18.1).

AGRO gives AI coding agents a workspace you control. It packages a Docker sandbox and shared agent procedures. You choose the coding harness: Claude Code, Codex, Pi, or another. Your host stays clean, because the project toolchain and every agent CLI live inside the sandbox.

This guide is the self-host path: you run Docker on your own laptop or VM. If you want Mifune to run AGRO **Brain** and **Hands** VMs for you, use [Mifune Console](https://console.mifune.dev) instead. Every new account starts with **12 free hours** (no credit card required), with Pay-As-You-Go from `$10` afterward on the [pricing](/pricing) page. See [Run AGRO on Mifune Console](/blog/run-agro-on-mifune-console).

The guide walks the full lifecycle once, from a bare host to an agent in a sandbox, and back to nothing. It links to the [AGRO docs](/docs/agro/intro) for detail instead of copying it.

## Where you type each command

Each step says **on the host** or **inside the sandbox**. The host is the machine that runs Docker. The sandbox is the container that AGRO creates. Run `agro node create` and `agro node destroy` on the host. `agro node shell` runs on the host and puts you inside the sandbox.

| Step | Command | Where it runs | Purpose |
| --- | --- | --- | --- |
| 3 | `agro node create --provider docker --name <name> --profile brain` | On the host | Create and start a brain: a Docker sandbox container and persistent home volume |
| 4 | `agro node shell <name>` | On the host | Open a `zsh` shell inside the sandbox as the `sandbox` user |
| 5 | `agro tool install herdr && herdr` | Inside the sandbox | Install and start Herdr for persistent terminal panes |
| 6 | `agro harness install <id>` | Inside the sandbox | Install a coding agent CLI (for example `claude`) into `~/.local` |
| 8 | `agro node list --provider docker` | On the host | Check container status and health |
| 9 | `agro node pause <name>` | On the host | Stop the sandbox container while keeping its volumes |
| 10 | `agro node destroy <name> --provider docker` | On the host | Delete the brain container and its home volume |

## 1. Check the host prerequisites — on the host

The host needs three programs:

- [Docker](https://docs.docker.com/get-docker/) with the Compose plugin
- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 22 or newer

The host needs nothing else. pnpm, Python, and every agent CLI run inside the sandbox. See [Installation → Prerequisites](/docs/agro/installation#prerequisites).

## 2. Install the `agro` CLI — on the host

With Node 22 or newer, install the npm package:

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
agro node create --provider docker --name <name> --profile brain
```

`--name` sets the sandbox name. `--profile brain` makes the sandbox a brain. A brain is a hand with a workspace and a harness. Only a brain gets the host Docker socket.

> **Warning:** Socket access is host root. An agent with the socket can start a privileged container that mounts the host filesystem. See [Security considerations](/docs/agro/security-considerations).

The default size `n4` needs about 5.4 GiB of host memory. On a smaller host, the command refuses and removes nothing:

```text
operator@host:~$ agro node create --provider docker --name agro-brain-e7 --profile brain
agro node create: refusing n4: hand memory caps would total 4.0 GiB, above the 75% limit of 2.8 GiB of host memory
```

To fit a smaller host, set a lower memory cap with `--memory`, for example `--memory 1280m`.

The sandbox runs the published image and needs no project checkout. See [Installation → Create the sandbox](/docs/agro/installation#create-the-sandbox).

## 4. Enter the sandbox — on the host

Open a shell inside the running sandbox container:

```bash
agro node shell <name>
```

You get `zsh` inside the container, as the `sandbox` user, with the home `/home/sandbox`. The brain workspace is `~/.agro/workspaces/harness`. `agro node list` shows every node.

![The agro node shell banner of a hand named w7-shot-q7k3. The banner shows four fields: the name w7-shot-q7k3, the profile hand, the volume, and the next step agro workspace create. The volume agro-hand-w7-shot-q7k3 holds /home/sandbox and persists across recreate. The banner ends at a shell prompt inside the hand.](/blog/agro-getting-started/quickstart-shell.png)

The banner has four lines: `name:`, `profile:`, `volume:`, and `next:`. The `volume:` line shows the volume that holds `/home/sandbox`. The `next:` line names the next step. The image shows the banner of a hand. The brain that you created in step 3 prints the same four fields, and its `profile:` line reads `brain`. To attach VS Code, or to connect from another machine, see [Connecting to the sandbox](/docs/agro/connecting).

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
agro harness install claude
claude auth login
claude auth status
```

Run `agro harness list` to see every harness id. Each install goes into `~/.local` in the persistent home volume, so it survives a container restart.

<video controls muted playsinline preload="metadata" poster="/blog/agro-getting-started/agro-cli-poster.png" width="1200" height="440" aria-label="AGRO v0.24.0 CLI recording showing agro --version and agro harness list">
  <source src="/blog/agro-getting-started/agro-cli.mp4" type="video/mp4" />
  Your browser does not support HTML5 video. The recording runs <code>agro --version</code> (0.24.0) and <code>agro harness list</code> to show each harness and its install status.
</video>

*A real recording with the v0.24.0 CLI: `agro --version` prints `0.24.0`, and `agro harness list` shows each harness and its install status.*

![A Herdr pane installs Claude Code with an earlier AGRO release and reports a successful install, with a link to its authentication guide.](/blog/agro-getting-started/quickstart-harness-install.png)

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
agro node list --provider docker
```

The command prints one table with the columns `NAME`, `PROVIDER`, `PROFILE`, `SIZE`, and `STATUS`. The example brain uses `--memory 1280m`:

```text
operator@host:~/agro-e7$ agro node list --provider docker
NAME           PROVIDER  PROFILE  SIZE      STATUS
agro-brain-e7  docker    brain    2c/1280m  running
```

[Lifecycle commands](/docs/agro/lifecycle-commands) lists every verb.

## 9. Stop the sandbox — on the host

`agro node pause` stops the sandbox and keeps its home volume. Your logins and installs stay in the home volume:

```bash
agro node pause <name>
agro node resume <name>   # start it again
```

## 10. Destroy the sandbox — on the host

> **Warning: data loss.** `agro node destroy` deletes the sandbox home volume, with every agent login and every install in it. The command has no undo. Push any work you want to keep before you run the command.

```bash
agro node destroy <name> --provider docker
```

`agro node destroy` names the brain container and the home volume that it removes. Then it asks you to type the brain name. Any other input aborts and removes nothing. After the confirmation, `agro node destroy` removes the brain container and its home volume:

```text
operator@host:~/agro-e7$ agro node destroy agro-brain-e7 --provider docker

agro node destroy — agro-brain-e7

`docker rm -f` removes the brain container agro-hand-agro-brain-e7, and `docker volume rm`
deletes its home volume with everything in it:

  agro-hand-agro-brain-e7

That is the provider authentication the volume holds — every agent CLI
login, the gh CLI token, and the SSH keys. Sign-in starts over.

  Type the brain name `agro-brain-e7` to destroy it: agro-brain-e7
destroyed the brain agro-brain-e7: removed the container agro-hand-agro-brain-e7 and the volume agro-hand-agro-brain-e7
```

## Where to go next

- [Daily work with AGRO](/blog/daily-work-with-agro): the next guide in the series for day-to-day workflows
- [Brain + Hands architecture](/blog/coding-agent-brain-and-hand): separate always-on agent sessions from disposable or persistent sandbox VMs
- [Run AGRO on Mifune Console](/blog/run-agro-on-mifune-console): the managed path, with no Docker host to run
- [Mifune Console pricing](/pricing): start with 12 free hours (no credit card required), then Pay-As-You-Go from `$10`
- [Quickstart](/docs/agro/quickstart): the canonical version of these steps
- [Connecting to the sandbox](/docs/agro/connecting): VS Code, SSH, and mobile access
- [Harnesses overview](/docs/agro/harnesses/overview): every supported agent and how to sign in
