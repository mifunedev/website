---
title: "Run AGRO on Mifune Console"
date: "2026-10-18"
excerpt: "Sign in to Mifune Console with GitHub, create a free n4 node, connect from the browser, install a coding agent, and manage nodes from the agro CLI."
categories: ["Mifune Console", "AGRO", "Developer Guide"]
coverImage: "/blog/run-agro-on-mifune-console/cover.png"
authors: ["ryan"]
---

> **As of Mifune Console v1.26.0 and AGRO v0.24.0.** Both products release often. Check the linked docs when a step does not match what you see.

Mifune Console gives you a dedicated cloud VM for persistent coding-agent workspaces without host Docker or VM setup. You pick a node spec, and the Console creates the VM. The node installs the `agro` CLI, builds an AGRO workspace, and adds the browser apps and tools that you select. An account that passes the access review starts with **12 free hours** and no credit card required, with Pay-As-You-Go from `$10` afterward ([Mifune Console pricing](/pricing)).

This guide takes you from sign-in to a running node, then shows the same work from the `agro` CLI. To self-host AGRO on your own machine or VM instead, run `curl -fsSL https://mifune.dev/install.sh | bash`, or read [Self-host AGRO](/blog/agro-getting-started) and the [AGRO docs](/docs/agro/intro).

## 1. Sign in with GitHub

Open [Mifune Console](https://console.mifune.dev) and select **Continue with GitHub**. Your first GitHub sign-in creates your account. There is no separate sign-up form.

<img src="/blog/run-agro-on-mifune-console/console-sign-in.png" alt="The Mifune Console sign-in card with the Continue with GitHub button" width="560" height="330" />

Mifune Console is in a closed beta with operator review. Expect rough edges and frequent changes.

The free tier belongs to your personal context. If you also belong to an organization, use the context switcher in the sidebar to select your personal context before you create a free node. In an organization context, the create form shows "The free tier is not available for this account."

## 2. Free-tier terms and Pay-As-You-Go pricing

### Free-tier limits (12 starter hours)

The free tier lets you try a node without a card during the closed beta. The terms are:

- You can hold **two free nodes** at the same time. Each free node uses the `n2` spec or the `n4` spec. Both specs have the same free limits.
- A free node needs no card. An SSH key is optional for browser free nodes, and required for direct SSH or the `agro` CLI.
- All your free nodes share a one-time **12-hour starter allowance** with no calendar expiration. Two running free nodes use the allowance twice as fast.
- The starter allowance does not reset each month. To keep running after it ends, continue the node on paid usage.
- Only running time counts. Queued time and build time are free.
- Manual pause allows at most one paused free node at a time. Idle auto-pause pauses an idle free node after 2 to 60 minutes.
- When the 12-hour starter allowance runs out, cutoff pause pauses each running free node. A pause keeps the node's files. No process state and no memory state survive a pause.
- A paused free node keeps its workspace for **7 days** at $0 paused storage. After 7 days without a resume, the Console deletes the files.
- A paused free node still counts toward the limit of two. Destroy a free node to free its place. Manual snapshots are paid-only.

### Pay-As-You-Go wallets and node specs

Paid nodes run from a prepaid pay-as-you-go (PAYG) wallet. **Pay-As-You-Go** packs (**$10, $25, $50, $75, $100, $250, or $500**) serve solo developers, small teams, agencies, and orgs, with no monthly commitment. An org scales across multiple brains and invited members with one shared wallet. PAYG uses a non-expiring wallet with manual snapshots. Each paid node gets 3 free paused days each UTC calendar month.

While a paid node runs, the Console bills compute by the second, with a 60-second minimum per run. Running storage for the included disk bills for each started clock hour. The all-in rate in the table is compute plus running storage, an estimate for continuous use. For example, a 10-minute `n8` run inside one clock hour bills 600 s ÷ 3,600 s × $0.0684/hr = $0.0114 compute. Storage for the started hour adds $0.0070, so the run costs $0.0184 in total. Destroying a node stops the charge.

After the free paused days, the whole paused disk costs $0.14 per GB-month in warm storage. That works out to $2.80 a month for `n2` and $3.50 a month for `n4` to `n64`. After the Console moves the disk to cold storage, it costs $0.05 per GB-month until you resume or destroy the node. See [Pricing](/pricing) for the low-balance warning and the 24-hour grace window.

| Spec | vCPU | RAM | Included disk | Compute (USD/hr, per second) | Running storage (USD per started hour) | All-in rate (USD/hr) |
| --- | --- | --- | --- | --- | --- | --- |
| `n2` | 1 | 2 GB | 20 GB SSD | $0.0241 | $0.0060 | $0.0301 |
| `n4` (default) | 2 | 4 GB | 25 GB SSD | $0.0380 | $0.0070 | $0.0450 |
| `n8` | 4 | 8 GB | 25 GB SSD | $0.0684 | $0.0070 | $0.0754 |
| `n16` | 4 | 16 GB | 25 GB SSD | $0.1888 | $0.0070 | $0.1958 |
| `n32` | 8 | 32 GB | 25 GB SSD | $0.3706 | $0.0070 | $0.3776 |
| `n64` | 8 | 64 GB | 25 GB SSD | $0.4613 | $0.0070 | $0.4683 |

### Monthly ceiling and extra disk

An `n8` node that runs without a stop costs $55.04 for 730 hours. A 31-day month has 744 hours. For a 31-day month, the `n8` node costs $56.00 because of the monthly ceiling.

A persistent `n8` node (4 vCPU, 8 GB) bills $0.0754/hr. Running charges for the node stop at $56 per UTC month. Running charges are compute plus the included 25 GB disk. Each node has its own ceiling, and the ceiling resets at 00:00 UTC on the first day of each month. Extra disk ($0.14 per GB-month) and paused storage ($0.14 per GB-month warm, $0.05 per GB-month cold) bill separately. A disposable hand and the other specs have no ceiling.

You can choose a larger disk in steps of 10 GB above the included size, up to 500 GB. Extra disk costs $0.14 per GB-month, billed for each started hour while the node runs. This rule applies to every node with a data volume, free nodes included. On a free node, the included disk stays free, and extra disk bills from prepaid credit.

The node price covers the machine and the workspace. The price does not include AI usage. You sign in to your AI provider with your own account, and the provider bills you directly. See [Pricing](/pricing) for current prices.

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

The browser terminal opens in a new tab. The node's hostname is its alias, so the prompt shows `sandbox@<alias>`. The node ships with AGRO v0.24.0:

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

`agro node --provider console --operator` creates, lists, and deletes Console nodes from any terminal. `agro auth` signs the CLI in to the Console. Run both on the same machine. The commands in this section are as of AGRO v0.53.0.

### Sign in

```bash
agro auth login
agro auth status
```

`agro auth login` starts a device sign-in. It prints `Open <url> and enter the code <code>`. Open the URL, approve the code, and the command prints `logged in to <url> as <login>`. The CLI stores the token in `~/.config/agro/console.json` with mode `0600`. `agro auth status` shows your login and a token prefix. It never prints the full token.

The CLI uses `https://console.mifune.dev` by default. In CI, set `AGRO_CONSOLE_TOKEN` instead of signing in.

### Create a node

```bash
agro node create --provider console --operator --name demo --spec n4
```

`agro node create` requests a node with the profile **`sandbox`**. In the Console, the profile is the **Hands** role, and the node list shows the node as a hand. A hand is not the **Brain** node from step 3, which runs no sandbox container.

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
- [Self-host AGRO](/blog/agro-getting-started) and [Mifune Console pricing](/pricing)
