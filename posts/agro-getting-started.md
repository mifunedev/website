---
title: "AGRO quickstart — Run a brain and a hand on one Docker host"
date: "2026-10-18"
excerpt: "Create a persistent brain, run a task on an n2 hand over SSH, then remove the hand. Try the full workflow on one Docker host without a cloud account."
categories: ["AGRO", "Getting Started", "Docker", "Developer Guide"]
coverImage: "/blog/agro-getting-started/cover.png"
authors: ["ryan"]
---

Keep your coding session open while you replace its build environment. Try the workflow on one laptop or VM with **AGRO v0.54.0**. You need internet access for downloads. You can run the whole demo without a Mifune Console account, an AI subscription, or a GitHub login.

The **brain** keeps your workspace and controls Docker. The **hand** runs your commands in a separate container with its own home volume. Both share one Docker host.

```mermaid
flowchart TD
    subgraph Host["One Docker host"]
        B["agro-brain · n4"]
        D["Docker Engine"]
        H["agro-hand · n2"]
        B -->|Docker socket| D
        D -->|Creates and stops| H
        B -->|SSH on agro-hands| H
    end
```

| Node | CPU limit | Memory limit | What stays |
| --- | ---: | ---: | --- |
| `agro-brain` | 2 | 4 GiB | Workspace and agent sessions |
| `agro-hand` | 1 | 2 GiB | Task files until you destroy the hand |

A Docker **base** can run a build without SSH or the AGRO CLI. This demo uses a hand so you can see the SSH connection.

> **Host access.** The brain gets the Docker socket, which gives it root-level control of the Docker host. Only run trusted agents there. The hand has no Docker socket. Separate home volumes let you test file placement, but both containers share the host kernel.

## 1. Install AGRO on the host

Use **Node.js 24**, Git, OpenSSH and Docker with the Compose plugin. The brain needs the host socket at `/var/run/docker.sock`. Start with two unused names, `agro-brain` and `agro-hand`.

```bash
node --version
docker info --format '{{.MemTotal}}'
npm install -g @mifune/agro@0.54.0
agro --version
agro node list --provider docker
```

For this demo, Docker must report at least `8589934592` bytes (8 GiB) for this pair on an empty host. AGRO limits the sum of node memory caps to 75% of Docker's memory. Stopped nodes count too. If Docker reports less, raise its memory allocation before you start.

## 2. Create and enter the brain from the host

AGRO uses `~/.ssh/id_ed25519.pub` on the host to grant you access to the brain. If you already have the key pair, keep it. If neither file exists, generate one and accept the default path.

```bash
if [ ! -e ~/.ssh/id_ed25519 ] && [ ! -e ~/.ssh/id_ed25519.pub ]; then
  ssh-keygen -t ed25519
fi
```

If only one file exists, restore the missing file before you continue. Never overwrite an existing private key.

```bash
agro node create --provider docker --profile brain \
  --name agro-brain --spec n4
agro node shell agro-brain
```

Brain creation prepares the workspace and installs Claude Code by default. You can skip agent sign-in for this demo. Look for `profile: brain` in the shell banner.

**Stay inside the brain for every command below.**

## 3. Create the hand from the brain

The brain needs its own key pair for the second SSH connection. As on the host, use the default path. AGRO gives the hand only the public key. Keep your host private key on the host.

```bash
if [ ! -e ~/.ssh/id_ed25519 ] && [ ! -e ~/.ssh/id_ed25519.pub ]; then
  ssh-keygen -t ed25519
fi
```

Use `--provider docker` for each node command here to keep your default provider unchanged.

```bash
agro node create --provider docker --profile hand \
  --name agro-hand --spec n2
agro node list --provider docker
```

Look for `agro-hand` with profile `hand` and status `running`. If creation fails, check the key pair and the memory limit before you retry.

## 4. Prove the connection

The first command reads the brain's name. The second asks the hand to read its own name over SSH.

```bash
printenv SANDBOX_NAME
agro node exec agro-hand --provider docker -- printenv SANDBOX_NAME
```

Expect these names in order. SSH can also print a host key notice on the first connection.

```text
agro-brain
agro-hand
```

## 5. Run a task on the hand

Run a small calculation on the hand. Save the result in the hand’s home directory. Single quotes let the hand expand `$HOME`. The `set -C` guard protects an existing result file.

```bash
agro node exec agro-hand --provider docker -- sh -c '
  set -C
  node -p "6 * 7" > "$HOME/agro-demo.txt" &&
  cat "$HOME/agro-demo.txt"
'
test ! -e "$HOME/agro-demo.txt" && echo "No result file on the brain"
```

Look for `42` followed by `No result file on the brain`. To see both memory limits and current use, run `docker stats --no-stream` inside the brain.

## 6. Pause, resume and remove the hand

The brain stays online. While a command runs, the hand still reports `running`. Pause stops the container and keeps its files. Resume starts the container again.

```mermaid
stateDiagram-v2
    [*] --> Running: create
    Running --> Working: exec
    Working --> Running: command exits
    Running --> Stopped: pause
    Stopped --> Running: resume
    Running --> [*]: destroy
```

```bash
agro node pause agro-hand --provider docker
agro node list --provider docker
agro node resume agro-hand --provider docker
agro node exec agro-hand --provider docker -- cat /home/sandbox/agro-demo.txt
```

The hand should return `42` again. If you want to keep the hand for another task, stop here.

**Destroy deletes the demo hand and its home volume.** Check the name and profile before you confirm. Keep the brain.

```bash
agro node destroy agro-hand --provider docker
agro node list --provider docker
printenv SANDBOX_NAME
```

The hand disappears from the list. Your shell still prints `agro-brain`. Repeat step 3 when you need a fresh hand.

## Put the brain to work

- [Sign in to GitHub and your coding agent](/blog/first-sandbox-agent-auth) in the brain.
- [Run parallel tasks in Herdr](/blog/daily-work-with-agro) with a separate worktree for each change.
- [Compare node profiles and lifecycle commands](/docs/agro/lifecycle-commands) before you fork or reuse a workspace.

If you want the brain to keep running when you close your laptop, [run AGRO on Mifune Console](/blog/run-agro-on-mifune-console).
