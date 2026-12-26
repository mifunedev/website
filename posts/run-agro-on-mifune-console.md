---
title: "Run AGRO on Mifune Console"
date: "2026-10-18"
excerpt: "Sign in to Mifune Console with GitHub, create a free n4 node, connect from the browser, install a coding agent, and manage nodes from the agro CLI."
categories: ["Mifune Console", "AGRO", "Developer Guide"]
coverImage: "/blog/run-agro-on-mifune-console/cover.png"
authors: ["ryan"]
---

Create an `n4` brain in Mifune Console and open its terminal in your browser. You can also manage nodes from the CLI. For a single machine you control, see the [Docker quickstart](/blog/agro-getting-started).

The browser examples show Console v1.26.0. The CLI examples use AGRO v0.54.0.

## 1. Sign in with GitHub

Open [Mifune Console](https://console.mifune.dev) and select **Continue with GitHub**. Your first GitHub sign-in creates your account. There is no separate sign-up form.

<img src="/blog/run-agro-on-mifune-console/console-sign-in.png" alt="The Mifune Console sign-in card with the Continue with GitHub button" width="560" height="330" />

Mifune Console is in a closed beta with operator review. Expect rough edges and frequent changes.

The free tier belongs to your personal context. If you also belong to an organization, use the context switcher in the sidebar to select your personal context before you create a free node. In an organization context, the create form shows "The free tier is not available for this account."

## 2. Check the free allowance

Check the remaining hours and available slots in the node form. Running nodes share the starter allowance. A paused free node keeps files for a limited time. Save your work before the retention period ends.

See [free-tier limits](/docs/console/free-tier) for eligibility and retention. For paid nodes, check [pricing](/pricing) and [billing](/docs/console/billing) before creation. Your AI provider bills model usage separately.

## 3. Create an `n4` node

On the **Nodes** page, select **Create node**. The form has these parts:

- **Billing.** The form selects **Free**. The option shows the starter hours left and how many of your two free nodes are in use. At two free nodes, the form disables the free option. **Paid hourly** allows each size.
- **Role.** **Brain** is your persistent workspace with `agro`, the editor, T3, and your credentials. **Hands** is an environment for heavy work, apart from the brain.
- **Tools.** **Agro** configures the node with `agro`. **Docker** gives containers to agents and starts on first use. **Desktop** adds a remote desktop with Chrome over your tailnet.
- **Lifetime.** This part shows only for **Hands**. A **Disposable** hand has no data volume and cannot pause or fork.
- **Node 1.** The name is optional. Without a name, the Console shows the node alias. On a free node, **SSH keys** is optional. A paid node needs at least one SSH key. A free node uses the `n2` size or the `n4` size. The `n2` size has 1 vCPU, 2 GB RAM, and a 20 GB disk. The `n4` size has 2 vCPU, 4 GB RAM, and a 25 GB disk.

<img src="/blog/run-agro-on-mifune-console/create-form.png" alt="The free node form with Free billing, the Brain role, the Agro and Docker tools, and the n4 size" width="712" height="1310" />

For this guide, select the **Brain** role, keep **Agro** and **Docker**, select the `n4` size, and name the node. Then select **Create free node**.

<video controls muted playsinline preload="metadata" poster="/blog/run-agro-on-mifune-console/create-free-node-poster.png" width="1032" height="720" aria-label="Filling the free node form: the Brain role, the node name, then Create free node">
  <source src="/blog/run-agro-on-mifune-console/create-free-node.mp4" type="video/mp4" />
  Your browser does not support HTML5 video. The recording walks through selecting Free billing, the Brain role, Agro and Docker tools, the n4 size, and selecting Create free node.
</video>

The node page opens at once and shows the status. The capture node for this guide went from **Bootstrapping** to **Running** in less than a minute. A cold build can take longer.

<img src="/blog/run-agro-on-mifune-console/node-running.png" alt="The node page of a running free n4 node with the Connect card, the Restart, Pause, and Destroy buttons, and the Billing panel. Redaction hides the IP address and owner" width="1024" height="720" />

A **Brain** node runs **no sandbox container**. The AGRO workspace lives directly on the VM, at `~/.agro/workspaces/harness`. You install agents on the VM host in step 5.

Two safety rules apply to every node:

- A port that a container publishes on a node is open to the internet. No default firewall closes it.
- The SSH user has sudo. Do not use a node for untrusted code.

## 4. Connect from the browser

The node page shows a **Connect** card with one tile for each way in. A brain shows these tiles:

- **Terminal**: the browser terminal (Ghostty). The terminal runs on a persistent zmx session, so a closed tab does not end your shell.
- **Editor**: the browser editor (code-server).
- **T3**: opens a menu with **Web** (T3 Code agent chat in your browser) and **Mobile** (T3 on your phone over your tailnet). Pair your phone first. The `v1.26.0` screenshot below shows the earlier tile layout with **Mobile** as a separate tile.
- **Desktop**: the remote desktop, after you set it up.
- **SSH**: a connection from your own terminal.

A hand shows the **Terminal**, **Editor**, **Desktop**, and **SSH** tiles (see [Connect to a node](/docs/console/connect)).

<img src="/blog/run-agro-on-mifune-console/connect-menu.png" alt="The Connect card of a brain with the Terminal, Editor, T3, Mobile, Desktop, and SSH tiles" width="1024" height="720" />

The browser terminal opens in a new tab. The node's hostname is its alias, so the prompt shows `sandbox@<alias>`. This screenshot shows an earlier release.

<img src="/blog/run-agro-on-mifune-console/terminal-harness-list.png" alt="The Ghostty browser terminal on the node runs agro --version, which prints 0.24.0. Then agro harness list shows claude-code, codex, pi, and other harnesses with no installs" width="1280" height="720" />

## 5. Install a coding agent

In the browser terminal, list the supported harnesses, then install one on the node host:

```bash
agro harness list
agro harness install claude --host
```

The install puts the CLI under `~/.local` and prints the command that starts the agent in the AGRO workspace:

<img src="/blog/run-agro-on-mifune-console/terminal-harness-install.png" alt="The browser terminal after a host install of Claude Code with an earlier AGRO release. The output shows Claude Code at /home/sandbox/.local and the command that starts Claude Code in the AGRO workspace" width="1280" height="720" />

Replace `claude` with any id from `agro harness list`, such as `codex` or `pi`. You can install two or more agents on one node. They work side by side in the same workspace. Start the agent and sign in to your AI provider with your own account.

[Harnesses overview](/docs/agro/harnesses/overview) describes each harness and the install flags.

## 6. Manage nodes from the `agro` CLI

Use the [AGRO CLI](/docs/agro/installation) on your own machine. If you already created the brain in step 3, skip the create command below and list your nodes.

### Sign in

```bash
agro auth login
agro auth status
```

`agro auth login` starts a device sign-in. It prints `Open <url> and enter the code <code>`. Open the URL, approve the code, and the command prints `logged in to <url> as <login>`. The CLI stores the token in `~/.config/agro/console.json` with mode `0600`. `agro auth status` shows your login and a token prefix. It never prints the full token.

The CLI uses `https://console.mifune.dev` by default. In CI, set `AGRO_CONSOLE_TOKEN` instead of signing in.

### Optional hand

This command creates a separate hand and can use more hours or credit.

```bash
agro node create --provider console --operator --profile hand --name demo --spec n4
```

The CLI defaults to `hand`. To create a brain, use `--profile brain` with operator authority. A brain token cannot create another brain.

- `--provider console` selects Mifune Console.
- `--operator` selects operator authority. The command reads the token and the URL from `agro auth login`, or from `AGRO_CONSOLE_TOKEN` and `AGRO_CONSOLE_URL`. If no token resolves, the command exits 2.
- `--name` sets the node name.
- `--spec` sets the node spec. If the free tier does not offer the spec, the command prints `spec <spec> is not in the free tier; creating n4` and creates `n4`.
- Without `--ssh-key`, the command reads `~/.ssh/id_ed25519.pub`. It reuses the matching Console SSH key, or registers the key as `agro-cli@<host>`. If the file does not exist, the command exits 1.
- The command waits up to 15 minutes for the status `running`. Then it prints the index, the alias, and the SSH host.

### List nodes

```bash
agro node list --provider console --operator
```

The command prints one table with the columns `NAME`, `PROVIDER`, `PROFILE`, `SIZE`, and `STATUS`. Add `--json` for machine-readable output. With no nodes, it prints `no hands`.

## 7. Delete the node

A node that you no longer need still uses free hours or money while it runs. Delete the node after you finish.

> **Warning:** Deleting a node destroys the VM and its workspace. Push your work before you delete a node.

From the CLI:

```bash
agro node destroy <hand> --provider console --operator
```

`<hand>` is the index, the alias, or the uuid of the node. The command asks for a confirmation. `--yes` skips it. Destroy needs the admin role in your Console organization. Without it, the command exits 1 and prints `destroy needs the admin role in agro-console`.

In the Console, select **Destroy** on the node page. The dialog warns that the destroy deletes the VM, stops billing, and has no undo. A node can keep its latest snapshot after a destroy, but on a free node, Destroy also deletes the snapshot. Select **Destroy node** to confirm.

To stop a node but keep its files, select **Pause** instead.

The destroyed node leaves the active list. Select **Show archived** to see it with the status **Destroyed**:

<img src="/blog/run-agro-on-mifune-console/nodes-after-delete.png" alt="The Nodes page after the delete: Total 0 and Running 0, with the archived list showing blog-capture as Destroyed" width="1024" height="660" />

From the CLI, run `agro node list --provider console --operator` again to confirm that the node is gone.

## Further reading

- [Daily work with AGRO](/blog/daily-work-with-agro): worktrees, Herdr panes, and `/council` → `/prd` → `/delegate`
- [Brain + Hands architecture](/blog/coding-agent-brain-and-hand): separate always-on agent sessions from forked or paused Hands
- [How I control coding agents by voice with Tailscale SSH](/blog/voice-control-coding-agents-tailscale-ssh): drive a Console Brain remotely
- [Console docs: Nodes](/docs/console/nodes), [Connect to a node](/docs/console/connect), and [Billing](/docs/console/billing)
- [AGRO lifecycle commands (`agro auth` and `agro node`)](/docs/agro/lifecycle-commands) and [Harnesses overview](/docs/agro/harnesses/overview)
