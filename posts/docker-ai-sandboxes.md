---
title: "Docker Sandboxes or AGRO: where should your coding agent run?"
date: "2026-12-29"
excerpt: "Docker Sandboxes gives an agent its own kernel. AGRO gives it a workspace that lasts. Compare the two, then run a first local sandbox on a private clone."
categories: ["AGRO", "Docker", "Security", "Developer Guide"]
authors: ["ryan"]
---

You want a coding agent to install packages and run commands without a prompt for each one. Where should that agent run? Docker Sandboxes and AGRO give different answers.

**AGRO has no Docker Sandboxes integration.** Docker containers are the only runtime that AGRO can provision, as the [runtimes overview](/docs/agro/runtimes/overview) states.

## What Docker Sandboxes is

[Docker Sandboxes](https://docs.docker.com/sandboxes/) runs a coding agent in a lightweight virtual machine, a microVM. You control it with the `sbx` CLI. Each local sandbox has [its own Linux kernel and its own Docker Engine](https://docs.docker.com/sandboxes/security/isolation/). The agent can build images there and has no path to the Docker daemon on your host.

A sandbox can also run [in the cloud](https://docs.docker.com/sandboxes/local-and-cloud/), on infrastructure that Docker manages. A cloud sandbox keeps working while your computer is offline, but it cannot mount a local directory. This post covers local sandboxes.

## AGRO and a local sandbox, side by side

AGRO splits the work between two kinds of Docker node. The **brain** holds the workspace and controls Docker. A **hand** runs commands and has no Docker socket. The [AGRO quickstart](/blog/agro-getting-started) shows both.

| | AGRO Docker node | Local Docker Sandbox |
|---|---|---|
| **Kernel** | Shares the host kernel | Own kernel in a microVM |
| **Docker access** | Brain: the host socket, which gives host root. Hand: no socket | Private Docker Engine in the VM |
| **Project files** | In the home volume of the node. `agro node fetch` brings commits from a hand to the brain | Your directory, mounted read-write. With `--clone`, a private clone |
| **Outbound network** | `access.egress` defaults to `open`. `allowlist` is available for a sandbox with a registry entry | TCP blocked unless a rule allows the destination |
| **Credentials** | Agent logins live in the home volume. `agro node create` copies no token or private key to a hand | A host proxy adds stored API keys to matching HTTPS requests |
| **After a stop** | The home volume stays | Files and installed tools stay |
| **After removal** | A hand loses the home volume that AGRO created for it. A brain loses its home volume unless you pass `--keep-volume` | The VM and its contents go. A mounted directory stays |
| **Host requirement** | Docker. A brain needs the socket at `/var/run/docker.sock` | A supported OS, with KVM on Linux or Windows Hypervisor Platform on Windows. No Docker Engine needed |

The AGRO column comes from [security considerations](/docs/agro/security-considerations), [configuration](/docs/agro/configuration), and [lifecycle commands](/docs/agro/lifecycle-commands). The sandbox column comes from Docker's pages on [isolation](https://docs.docker.com/sandboxes/security/isolation/), [defaults](https://docs.docker.com/sandboxes/security/defaults/), [lifecycle](https://docs.docker.com/sandboxes/lifecycle/), and [installation](https://docs.docker.com/sandboxes-cli/install/).

In allowlist mode, a brain [cannot run Docker hands](/docs/agro/lifecycle-commands).

For the kernel comparison, read [Containers, microVMs, and VMs](/blog/containers-microvms-vms), which studies Firecracker. For its own product, Docker documents a [filesystem passthrough](https://docs.docker.com/sandboxes/architecture/) for workspaces and support for [hosts with nested virtualization](https://docs.docker.com/sandboxes-cli/install/).

## Which one to use

These recommendations are our judgment, not measured results.

**Choose a local Docker Sandbox when the boundary matters most.** You want to try an unfamiliar agent or run code you do not trust. The agent can use Docker without your host daemon.

**Choose AGRO when the workspace matters most.** You run agents you trust, and you want their sessions, tools, and history in one lasting place. Treat the brain as trusted, because its socket gives host root.

**Use both for separate jobs.** Keep daily work in AGRO. Open a sandbox for the repository or agent you trust least.

We have not tested AGRO inside a Docker Sandbox, and the Docker and AGRO pages we read do not describe that setup.

## Run an agent in a local sandbox

> **Untested commands.** This post follows Docker's documentation as read on 2026-12-29. We did not run the `sbx` commands or the setup commands.

### 1. Check the host

[Docker lists these requirements](https://docs.docker.com/sandboxes-cli/install/) for local sandboxes:

- **macOS:** Sonoma 14 or later on Apple silicon.
- **Windows:** Windows 11 on a 64-bit Intel or AMD processor, with Windows Hypervisor Platform turned on.
- **Linux:** Ubuntu 24.04 or later, with KVM available and your user in the `kvm` group.

On Linux, check for KVM, then add your user to the group. Sign out and back in after the second command.

```bash
lsmod | grep kvm
sudo usermod -aG kvm $USER
```

If your Linux host is a VM, that VM must support nested virtualization.

### 2. Install the CLI and sign in

On macOS:

```bash
brew trust docker/tap
brew install docker/tap/sbx
```

On Windows:

```powershell
winget install -h Docker.sbx
```

On Ubuntu, without Docker Engine:

```bash
curl -fsSL https://get.docker.com | sudo REPO_ONLY=1 sh
sudo apt install docker-sbx
```

Then sign in to Docker. The command opens a browser.

```bash
sbx login
```

### 3. Store a credential

For Claude Code with an Anthropic API key, [save the key as a secret](https://docs.docker.com/sandboxes/get-started/) at the prompt:

```bash
sbx secret set anthropic
```

If you use a Claude subscription, skip this command and enter `/login` in Claude Code after it starts.

### 4. Start the agent on a private clone

By default, `sbx run` mounts your current directory with write access. For a first run, we prefer `--clone`. The agent then edits a private clone and gets read-only access to your repository.

[Clone mode has constraints](https://docs.docker.com/sandboxes-cli/usage/#clone-mode):

- The project must be a Git repository.
- Start from the main checkout. Clone mode rejects a linked Git worktree.
- The clone follows the ref you have checked out. `sbx` creates no branch for you.
- You cannot turn clone mode on or off after you create the sandbox.

From the repository root, create the sandbox and attach to it:

```bash
sbx create --clone --name my-sandbox claude .
sbx run --name my-sandbox
```

If the CLI asks for a network policy, Docker's guide suggests **Balanced**, which allows common development services.

Ask the agent to create a branch such as `feat/my-feature` before it edits, and to commit its work there.

### 5. Review and fetch the work

Keep the agent session open. The [Git remote for the sandbox](https://docs.docker.com/sandboxes-cli/workflows/git/) works only while the sandbox runs. By default, a local sandbox stops when its last session ends.

In a second terminal on your host, replace `<name>` with `my-sandbox`. If your base branch is not `main`, change that name too.

```bash
git fetch sandbox-<name>
git log sandbox-<name>/feat/my-feature
git diff main..sandbox-<name>/feat/my-feature
```

If you want the work, create a local branch from the fetched branch:

```bash
git checkout -b feat/my-feature sandbox-<name>/feat/my-feature
```

### 6. Stop or remove the sandbox

`sbx stop` keeps the files. When you want to return, run the second command.

```bash
sbx stop my-sandbox
sbx run --name my-sandbox
```

**Removal deletes the VM, the private clone, and every commit you did not fetch or push.** The command also removes the `sandbox-my-sandbox` remote from your repository. Before you continue, confirm that your local branch exists.

```bash
sbx rm my-sandbox
```

## What the sandbox does not protect

A separate kernel does not protect the files and services you share with the agent.

- **A mounted project.** Without `--clone`, the agent can change build scripts, CI files, and Git hooks that later run on your host. [Hook changes do not appear in `git diff`](https://docs.docker.com/sandboxes/security/isolation/#direct-mount). List the hooks with `ls -la .git/hooks/`.
- **Secrets in the repository.** Clone mode stops writes, not reads. The agent can still [read `.env` and other ignored files](https://docs.docker.com/sandboxes/security/isolation/#clone-mode). Keep secrets outside the project directory.
- **Your SSH agent.** [Forwarding is on by default](https://docs.docker.com/sandboxes/security/isolation/#credential-isolation). Private keys stay on the host, but any process in the sandbox can ask the SSH agent to authenticate or sign. The [`ssh.agentForwardingEnabled` setting](https://docs.docker.com/sandboxes-cli/workflows/git/#configure-ssh-agent-forwarding) turns forwarding off.
- **Local MCP servers.** A stdio server that you register locally [runs on the host with host permissions](https://docs.docker.com/sandboxes/security/), outside the VM.
- **Command approvals.** The default Claude Code command is [`claude --dangerously-skip-permissions`](https://docs.docker.com/sandboxes-cli/agents/claude-code/#default-startup-command). Claude Code then runs commands without asking you to approve each one.

AGRO also turns off permission prompts, and [its guards catch accidents, not deliberate evasion](/docs/agro/security-considerations). With either tool, decide which files and services the agent can reach before the first run. Then review the work as you would review a pull request from a stranger.
