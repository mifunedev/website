---
title: "Connect to a node"
---

# Connect to a node

The node page has a **Connect** card. The card has one tile for each way to open the node.

| Tile | What it opens | Hostname | SSH key |
|---|---|---|---|
| **Terminal** | A Ghostty terminal in your browser | `<alias>-terminal.mifune.dev` | Not necessary |
| **Editor** | code-server in your browser | `<alias>-editor.mifune.dev` | Not necessary |
| **T3** | A menu with **Web** (T3 Code agent chat in your browser) and **Mobile** (T3 on your phone over your tailnet). Only a brain has this tile. | `<alias>-t3.mifune.dev` | Not necessary |
| **Desktop** | A Linux desktop over RDP through your tailnet | — | Not necessary |
| **SSH** | A shell from the terminal on your computer | `ssh.mifune.dev` | Necessary |
| **VS Code** | The node in VS Code on your computer | `ssh.mifune.dev` | Necessary |

`<alias>` is the alias of the node. To change the alias, read [Edit alias](/docs/console/nodes#edit-alias). Each [tool hostname](/docs/glossary) stays on `mifune.dev`. The [app URL](/docs/console/apps) of the node is on `mifune.app`. A tool hostname always needs a Console sign-in. Open a tool hostname from the **Connect** card. Saved links to the older `term-`, `cs-`, and `t3-` hostnames keep working.

A hand shows the **Terminal**, **Editor**, **Desktop**, **SSH**, and **VS Code** tiles.

The [introduction](/docs) tells you what the Console is. A new account needs [access](/docs/console/getting-started#get-access), and manual snapshots are paid-only; read [Free tier](/docs/console/free-tier) and [Snapshots](/docs/console/snapshots).

## Use the Connect card

1. Open the node page.
2. Confirm that the node is running. The browser tiles open only on a running node. On a paused node, the tiles show "resume to open".
3. Select a tile. **Terminal** and **Editor** open their tool hostname in a new browser tab, for example `<alias>-terminal.mifune.dev`. **T3** opens a menu with **Web** and **Mobile**. **Desktop**, **SSH**, and **VS Code** open a dialog with the steps. The **SSH** and **VS Code** dialogs show the steps only on a running node.
4. To read about a tile, select the ⓘ button on the tile. For **Terminal**, **Editor**, and **T3**, the details show the **Hostname**.

![The node page of web-app shows the Connect card with its tiles.](/docs/console/connect-1.png)
Callouts: 1 is the **Connect** card. 2 is the **Terminal** tile.

The second line of each tile shows its state. If a browser tile fails, the tile shows **Retry** and **Log**.

The **Nodes** page also has a **Connect** button for each node. Its **Access options** menu has **Browser terminal (Ghostty)**, **SSH**, and **VS Code**. **SSH** and **VS Code** open the same dialogs as the tiles. On a paused node, you cannot select **SSH** or **VS Code**.

## Browser editor

The **Editor** tile opens code-server in a new browser tab. You do not need an SSH key. On a brain, code-server starts with the brain and on each resume. On a hand, code-server starts when you open the **Editor** for the first time. On both, code-server stops when the node pauses.

If code-server does not run, install code-server from a shell on the node:

```bash
agro tool install code-server --host
```

## Browser terminal

The **Terminal** tile opens a Ghostty terminal in a new browser tab. You do not need an SSH key.

## T3

The **T3** tile opens a menu with **Web** and **Mobile**. The ⓘ button on the tile shows the T3 details.

**Web** opens T3 Code in a new browser tab. The Console pairs your browser when you open T3 for the first time.

**Mobile** shows the pairing state of your phone and the steps to use T3 on your phone. Your phone reaches the brain over your own tailnet, so the brain needs no public port. Install Tailscale on your phone, join the brain to your tailnet, then scan the pairing code with the T3 app. The pairing code is valid for 10 minutes.

## Remote desktop

The remote desktop runs over Tailscale. Port 3389 opens only over Tailscale. Nodes run on an isolated private network with no public IPv4 address.

A device can connect only if your tailnet policy grants the device TCP port 3389 on the node. The policy is the same in every access mode of the node. The desktop grant is separate from the SSH grant. The desktop has no public fallback. Port 3389 accepts connections only from the node itself and over Tailscale. Port 3389 resets every other connection. Publishing an app or attaching a domain never exposes the desktop.

If you select **Desktop** in **Tools** when you create the node, the desktop is in the image of the node. Otherwise, you install the desktop one time. The **Desktop** tile shows the steps for the node.

You need a Tailscale tailnet and an RDP client.

1. Open a shell on the node. Use the **Terminal** tile, or use SSH.
2. Add the node to your tailnet. On a node with the desktop in its image, run `tailscale up`. On another node, run these commands:

   ```bash
   agro tool install tailscale --host
   sudo tailscale up
   ```

3. If the desktop is not in the image of the node, install the desktop:

   ```bash
   agro tool install desktop --host
   ```

4. Set a password for the `sandbox` user:

   ```bash
   sudo passwd sandbox
   ```

5. In your tailnet policy, grant your device TCP port 3389 on the node. Grant port 3389 only to the devices you use for the desktop. The default policy of a new tailnet lets every device reach every port. To limit the desktop to your granted devices, replace the default rule. The grant has this shape:

   ```json
   "grants": [
     { "src": ["<your-device-ip>"], "dst": ["<tailscale-ip>"], "ip": ["tcp:3389"] }
   ]
   ```

6. In your RDP client, connect to the Tailscale IP of the node on port 3389. Sign in as `sandbox`. The dialog of the **Desktop** tile can also download an `.rdp` file.

   ```text
   <tailscale-ip>:3389
   ```

If the node is not on your tailnet, RDP does not connect. Open the **Terminal** tile and do step 2 again.

After a **Repair** in the dialog of the **Desktop** tile, a resume, or a fork, connect again to check the connection.

## SSH

Each node runs on an isolated private network with no public IPv4 address. East-west traffic between nodes stays blocked by default.

Connect to any node through the SSH gateway at `ssh.mifune.dev`. The gateway supports interactive node selection, direct alias access, and automatic wake-on-connect for paused nodes.

You can use the browser tiles without an SSH key. A node does not accept a password for SSH.

Do the steps in this order:

1. [Get a key](#get-a-key).
2. [Connect with SSH](#connect-with-ssh) one time to approve the key.
3. If you want an editor, [connect with VS Code](#connect-with-vs-code).

### Get a key

The key must be on the operating system where your terminal or editor runs. If you have an SSH key there, continue with [Connect with SSH](#connect-with-ssh).

WSL and Windows have separate keys. For VS Code on Windows, create the key in PowerShell, not in WSL.

Create an Ed25519 key. Press Enter at the file name prompt to accept the default name:

```bash
ssh-keygen -t ed25519
```

You can also add or generate keys in the Console. Open **Keys**, then select **Add SSH key**.

![The Add SSH key dialog shows the Use your own key tab.](/docs/console/connect-3.png)
Callouts: 1 is the **Use your own key** tab. 2 is the **Generate one for me** tab. 3 is the **Add key** button.

To add an existing public key in the Console, select **Use your own key**. Paste the public key line, type a **Name**, and select **Add key**.

To generate a key in your browser, select **Generate one for me**, type a **Name**, and select **Generate key**. Download the private key and move it to `~/.ssh/`. On macOS, Linux, or WSL, run `chmod 600` on the file. The Console keeps no copy of the private key. The downloaded key does not have a default name, so add the [SSH config block](#ssh-config-block).

### Connect with SSH

Connect from a terminal on macOS, Linux, or WSL, or from PowerShell on Windows. PowerShell needs the OpenSSH client of Windows.

1. Run the default SSH command in your terminal:

   ```bash
   ssh ssh.mifune.dev
   ```

2. If your SSH key is not enrolled, the gateway prints a link to `https://console.mifune.dev/auth/ssh-key`. The link is valid for 5 minutes.
3. Open the link in your browser and approve the key. The Console enrolls the key on your account.
4. Go back to your terminal. The interactive Node Picker opens in the same SSH session.
5. Select a node from the picker. When you select a paused node, the gateway wakes the node automatically before opening the shell.

To connect directly to one node by alias, run:

```bash
ssh <node-alias>@ssh.mifune.dev
```

Direct node SSH wakes a paused node automatically.

### Commands and file copies

When you have an approved key, you can also use the gateway for these tasks:

| Task | Example |
|---|---|
| Run one command | `ssh <node-alias>@ssh.mifune.dev uptime` |
| Copy a file | `scp notes.txt <node-alias>@ssh.mifune.dev:` |
| Copy a folder | `rsync -a site/ <node-alias>@ssh.mifune.dev:site/` |
| Open a port of the node on your computer | `ssh -L 3000:127.0.0.1:3000 <node-alias>@ssh.mifune.dev` |

A command returns its own exit status. `sftp` and `git push` also work. Port forwarding reaches only ports on the node itself.

If a command reports an outdated node, wait some minutes and try again. The Console updates a running node automatically. The Console does not update a disposable hand. Create a new hand instead.

### Connect with VS Code

Use VS Code with the Remote - SSH extension to open a node through `ssh.mifune.dev`.

1. Do [Get a key](#get-a-key) and [Connect with SSH](#connect-with-ssh) on the operating system where VS Code runs. On Windows, use PowerShell, also if you work in WSL. On the approval page, select **Personal key (all my nodes)** for your own computer.
2. Confirm that the node is running. The dialog of a paused node does not show **Open in VS Code**.
3. On the node page, select the **VS Code** tile.
4. Select **Open in VS Code**. On a brain, VS Code opens the same workspace as the browser editor, with the folders `workspace` and `projects`. If VS Code asks for permission to open the workspace file, confirm. On other nodes, it opens the home folder.

You do not need an SSH config block if your key has a default name. If the node pauses later, the gateway wakes the node automatically when the editor connects again.

If VS Code shows `Permission denied (publickey)`, do these three checks. First, run `ssh ssh.mifune.dev` on the operating system where VS Code runs. On Windows, use PowerShell. VS Code on Windows does not use a key in WSL. If SSH says that the key is not registered, approve the key. Second, if the key is a scoped key, give it access on the node page in **Brain & Scoped SSH Access**. Third, if the key does not have a default name, add the [SSH config block](#ssh-config-block).

### SSH config block

Add a block to `~/.ssh/config` only in one of these cases:

- Your key does not have a default name, such as `id_ed25519`.
- You want the short name `ssh <node-alias>`. Cursor and other editors use this name in **Remote-SSH: Connect to Host**.

```text
Host <node-alias>
  HostName ssh.mifune.dev
  User <node-alias>
Match host ssh.mifune.dev user <node-alias>
  IdentityFile ~/.ssh/<your-key-file>
  IdentitiesOnly yes
```

If your key has a default name, omit the last three lines. Add one block for each node. The block does not apply to `ssh ssh.mifune.dev`. To approve a key without a default name, run `ssh -i ~/.ssh/<your-key-file> ssh.mifune.dev`.

### Brain-to-Hand SSH

A brain connects to a private hand through `ssh.mifune.dev` with a scoped Brain SSH key. On the brain, `agro node` uses this path, for example for `agro node exec <hand> -- <command>`. The brain and the hand do not need a tailnet.

Brain-to-Hand SSH enforces least-privilege isolation with explicit per-hand grants. A hand that the brain creates, or that you add on the brain page, has the grant automatically. For each other hand, grant access before the brain connects.

Manage Brain access in one of these places:

- On the hand page, use **Brain & Scoped SSH Access**. To grant access, select the key, then select **Grant**. To remove access, select **Revoke**.
- On the brain page, use the **Hands** card. To grant access, select **Pair Existing Hand**. To remove access, select **Revoke**.
- On the approval page `https://console.mifune.dev/auth/ssh-key`, select **Scoped key / Brain key (selected nodes only)**, then select the hands. This page only grants access.

After you revoke a grant, the gateway refuses new connections. The gateway closes an open connection in approximately 30 seconds.
