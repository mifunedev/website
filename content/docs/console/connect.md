---
title: "Connect to a node"
---

# Connect to a node

The node page has a **Connect** card. The card has one tile for each way to open the node.

| Tile | What it opens | Hostname | SSH key |
|---|---|---|---|
| **Terminal** | A Ghostty terminal in your browser | `<alias>-terminal.mifune.dev` | Not necessary |
| **Editor** | code-server in your browser. Only a brain has this tile. | `<alias>-editor.mifune.dev` | Not necessary |
| **T3** | A menu with **Web** (T3 Code agent chat in your browser) and **Mobile** (T3 on your phone over your tailnet). Only a brain has this tile. | `<alias>-t3.mifune.dev` | Not necessary |
| **Desktop** | A Linux desktop over RDP through your tailnet | — | Not necessary |
| **SSH** | A shell from the terminal on your computer, and VS Code on your computer | `ssh.mifune.dev` | Necessary |

`<alias>` is the alias of the node. To change the alias, read [Edit alias](/docs/console/nodes#edit-alias). Each [tool hostname](/docs/glossary) stays on `mifune.dev`. The [app URL](/docs/console/apps) of the node is on `mifune.app`. A tool hostname always needs a Console sign-in. Open a tool hostname from the **Connect** card. Saved links to the older `term-`, `cs-`, and `t3-` hostnames keep working.

A hand shows the **Terminal**, **Editor**, **Desktop**, and **SSH** tiles.

The [introduction](/docs) tells you what the Console is. A new account needs [access](/docs/console/getting-started#get-access), and manual snapshots are paid-only; read [Free tier](/docs/console/free-tier) and [Snapshots](/docs/console/snapshots).

## Use the Connect card

1. Open the node page.
2. Confirm that the node is running. The browser tiles open only on a running node. On a paused node, the tiles show "resume to open".
3. Select a tile. **Terminal** and **Editor** open their tool hostname in a new browser tab, for example `<alias>-terminal.mifune.dev`. **T3** opens a menu with **Web** and **Mobile**. **Desktop** and **SSH** open a dialog with the steps.
4. To read about a tile, select the ⓘ button on the tile. For **Terminal**, **Editor**, and **T3**, the details show the **Hostname**.

![The node page of web-app shows the Connect card with its tiles.](/docs/console/connect-1.png)
Callouts: 1 is the **Connect** card. 2 is the **Terminal** tile.

The second line of each tile shows its state. If a browser tile fails, the tile shows **Retry** and **Log**.

The **Nodes** page also has a **Connect** button for each node. Its **Access options** menu has **Browser terminal (Ghostty)** and **SSH**. **SSH** opens the same dialog as the **SSH** tile.

## Browser editor

The **Editor** tile opens code-server in a new browser tab. You do not need an SSH key. code-server starts with the brain and on each resume, and it stops when the node pauses.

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

### Connect with SSH

Connect from a terminal on macOS, Linux, or WSL on Windows. Native Windows is not supported.

1. Run the default SSH command in your terminal:

   ```bash
   ssh ssh.mifune.dev
   ```

2. If your SSH key is not enrolled, the gateway prints a clickable browser link at `https://console.mifune.dev/auth/ssh-key`.
3. Open the link in your browser and approve the key. The Console enrolls the key on your account.
4. Run `ssh ssh.mifune.dev` again. The interactive Node Picker opens in your terminal.
5. Select a node from the picker. When you select a paused node, the gateway wakes the node automatically before opening the shell.

To connect directly to one node by alias, run:

```bash
ssh <node-alias>@ssh.mifune.dev
```

Direct node SSH wakes a paused node automatically.

### Get a key

If you have no SSH key on your computer, create one before you connect to `ssh.mifune.dev`:

1. On your computer, create an Ed25519 key. Press Enter at each prompt:

   ```bash
   ssh-keygen -t ed25519 -f ~/.ssh/id_ed25519 -C you@host
   ```

2. Run `ssh ssh.mifune.dev` and approve the key at `https://console.mifune.dev/auth/ssh-key`.

You can also add or generate keys in the Console. Open **Keys**, then select **Add SSH key**.

![The Add SSH key dialog shows the Use your own key tab.](/docs/console/connect-3.png)
Callouts: 1 is the **Use your own key** tab. 2 is the **Generate one for me** tab. 3 is the **Add key** button.

To add an existing public key in the Console, select **Use your own key**. Paste the public key line, type a **Name**, and select **Add key**.

To generate a key in your browser, select **Generate one for me**, type a **Name**, and select **Generate key**. Download the private key, move it to `~/.ssh/`, and run `chmod 600` on the file. The Console keeps no copy of the private key.

### Connect with VS Code

Use VS Code with the Remote - SSH extension, or Cursor, to open a node through `ssh.mifune.dev`.

1. Enroll your SSH key by running `ssh ssh.mifune.dev` once and approving the key at `https://console.mifune.dev/auth/ssh-key`.
2. Add a host entry to `~/.ssh/config` on your computer:

   ```text
   Host <node-alias>
     HostName ssh.mifune.dev
     User <node-alias>
   ```

3. In VS Code or Cursor, run **Remote-SSH: Connect to Host** and select `<node-alias>`.

When the editor connects to a paused node, the gateway wakes the node automatically.

### Brain-to-Hand SSH

A brain connects to a private hand through `ssh.mifune.dev` with a scoped Brain SSH key.

Brain-to-Hand SSH enforces least-privilege isolation with explicit per-hand grants. A brain cannot connect to a hand until you grant access to that hand.

Grant or revoke Brain access in two ways:

- On the private hand detail page in the Console, use the 1-click grant or revoke control.
- During device-auth key enrollment on `https://console.mifune.dev/auth/ssh-key`, approve a scoped grant for specific hands.

Revoking a grant takes effect immediately, even for a paused hand.

### Connect over Tailscale

A brain can also connect to its console hands over Tailscale SSH. The brain must be in the same tailnet as the hand.

- From the brain, `agro hands` connects to a console hand at `sandbox@<alias>` over Tailscale SSH.
- The alias is the tailnet name of the hand.
- This path needs no SSH key in the Console.
- The first connection can ask for a one-time Tailscale SSH check in a browser. SSH waits in the terminal until the check completes.
