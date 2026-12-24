---
title: "Getting started"
---

# Getting started

This guide takes you from sign-in to a running free node. You need a GitHub account and access to the Console. For the two ways in, read [Get access](#get-access). For a free node, you do not need a credit card. When the 12 free hours run out, add a payment method and buy at least $10 of credit on the **Billing** page. Nodes run on an isolated private network with no public IPv4 address. You can open any node in your browser without an SSH key, or connect through `ssh ssh.mifune.dev` with browser key enrollment at `/auth/ssh-key`.

## Sign in with GitHub

1. Open [console.mifune.dev](https://console.mifune.dev) in your browser. The **Sign in** page opens.

   ![The Sign in page of the Console shows the Continue with GitHub button.](/docs/console/getting-started-1.png)
   Callouts: 1 is the **Continue with GitHub** button.

2. Select **Continue with GitHub**.
3. On GitHub, approve the sign-in. If your account has access, the Console opens the **Nodes** page. If your account is new, the Console opens the application page.

## Get access

The Console is in a closed beta. A new account has two ways in:

- **Access review**: on the application page, tell Mifune how you plan to use the Console. The review is free and needs no card. An approved account gets the 12 free hours of the [free tier](/docs/console/free-tier).
- **Prepaid credit**: on the application page, buy $25 or more of prepaid credit to skip the review. Access starts when Stripe confirms the payment. This way includes no free hours.

If Mifune declined your application or revoked your access, you cannot buy credit to skip the review. Send an email to support@mifune.dev.

After you have access, the smallest pack on the **Billing** page is $10. For the packs and the payment methods, read [Billing](/docs/console/billing#buy-a-payg-pack).

## Select a context

A context holds nodes, SSH keys, and billing. The Console gives you two kinds of context:

- **Personal**: your personal space. The Console creates this space for your account. Only you can use it. You cannot leave it, and you cannot add members to it.
- **Organizations**: a shared space. Each member of an organization has a role: Viewer, Operator, or Admin.

The context switcher in the navigation shows the name of the current context. To change the context, do these steps:

1. Select the context switcher. The menu shows the **Personal** group and the **Organizations** group.

   ![The open context switcher shows the demo-admin personal space in the Personal group and Example Co in the Organizations group.](/docs/console/getting-started-2.png)
   Callouts: 1 is the **Personal** group. 2 is the **Organizations** group.

2. Select a context. The Console shows the nodes of that context.

To create an organization, do these steps:

1. Select the context switcher.
2. Select **+ New organization**.
3. In **Organization name**, enter a name.
4. Select **Create organization**. You become the Admin of the new organization, and the Console switches to it.

## Create your first free node

A free node needs an approved access review. The free tier is available only in your personal space. A free node uses the `n2` or `n4` spec. You can have up to two free nodes at a time, live or paused. Manual pause allows at most one paused free node per user. The free nodes share a one-time 12-hour starter allowance with no calendar expiration. A paused free node keeps its workspace for 7 days. Manual snapshots are paid-only; a free node keeps only the snapshot that Pause saves. When the free hours run out, add a payment method and buy at least $10 of credit on the **Billing** page. If you add a payment method, free-hour use stops; if you remove the payment method, you return to the free hours that remain.

1. In the context switcher, select your personal space.
2. On the **Nodes** page, select **Create free node**. If the page does not show this button, select **Create node**. The **Create your free node** page opens.
3. Under **Billing**, select **Free**.

   ![The Create your free node page shows the Billing options with Free selected.](/docs/console/getting-started-3.png)
   Callouts: 1 is **Billing**. 2 is the **Free** option.

4. Optional: in **Name**, enter a name for the node. If you leave the name blank, the Console shows the [generated alias](/docs/glossary). To set a short name later, read [Edit alias](/docs/console/nodes#edit-alias).
5. Optional: open **SSH keys** and select an SSH key. A free node does not need an SSH key, because you connect in your browser. To connect by SSH later, run `ssh ssh.mifune.dev` and enroll your key at `/auth/ssh-key`. Read [Connect to a node](/docs/console/connect#ssh).
6. Select **Create free node**. The Console opens the page of the new node.

   ![The bottom of the Create your free node page shows the Create free node button.](/docs/console/getting-started-4.png)
   Callouts: 1 is the **Create free node** button.

7. Wait until the node status is **Running**. The status first shows the setup steps, for example **Creating VM** and **Bootstrapping**.

   ![The page of a free node shows the Running status next to the node name.](/docs/console/getting-started-5.png)
   Callouts: 1 is the **Running** status.


When the 12-hour starter allowance runs out, cutoff pause pauses each running free node. For all free-tier limits, read [Free tier](/docs/console/free-tier).

## After you connect

Do these steps one time, on each new node.

Run each command in a terminal on the node host. Use the terminal of the browser editor or an SSH session.

1. On the node page, find the **Connect** card. Select the **Editor** tile. The browser editor opens in a new tab.
2. Open a terminal in the browser editor. You can also select the **Terminal** tile.
3. Connect GitHub, so that your agent can clone and push. Run the command below. Follow the prompts that `gh` shows.

   ```bash
   gh auth login && gh auth setup-git
   ```

4. Install an agent on the host. For example, to install Claude Code, run the command below:

   ```bash
   agro harness install claude --host
   ```

   For a different agent, run `agro harness install <id> --host`. Replace `<id>` with the agent ID, for example `codex`. Docker and `gh` are already on the host.

5. Start the agent. For Claude Code, run the command below:

   ```bash
   claude
   ```

6. Complete the login of the agent. The login stays in your home directory after a restart.
7. Next time, select the **Editor** tile to open the browser editor on the AGRO workspace. The workspace folder is:

   ```text
   /home/sandbox/.agro/workspaces/harness
   ```

8. To start a project, tell your agent to clone a repository into a worktree. Then add the worktree folder to your editor.

AI usage is not included in the node price. Each agent uses your own account with your AI provider, and that provider bills you directly.

To add a payment method and buy credit after the free hours, read [Billing](/docs/console/billing).
