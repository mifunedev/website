---
title: "Connect to a node"
---

# Connect to a node

The node page has a **Connect** card. The card has one tile for each way to open the node.

| Tile | What it opens | Hostname | SSH key |
|---|---|---|---|
| **Terminal** | A Ghostty terminal in your browser | `<alias>-terminal.mifune.dev` | Not necessary |
| **Editor** | code-server in your browser. Only a brain has this tile. | `<alias>-editor.mifune.dev` | Not necessary |
| **T3** | T3 Code agent chat in your browser. Only a brain has this tile. | `<alias>-t3.mifune.dev` | Not necessary |
| **Mobile** | T3 on your phone over your tailnet. Only a brain has this tile. | — | Not necessary |
| **Desktop** | A Linux desktop over RDP through your tailnet | — | Not necessary |
| **SSH** | A shell from the terminal on your computer | — | Necessary |

> **Preview:** Alias tool hostnames are not yet available in production Console.

`<alias>` is the alias of the node. To change the alias, read [Edit alias](/docs/console/nodes#edit-alias). Each [tool hostname](/docs/glossary) stays on `mifune.dev`. The [app URL](/docs/console/apps) of the node is on `mifune.app`. A tool hostname always needs a Console sign-in. Open a tool hostname from the **Connect** card. Saved links to the older `term-`, `cs-`, and `t3-` hostnames keep working.

A hand shows only the **Terminal**, **Desktop**, and **SSH** tiles.

The [introduction](/docs) tells you what the Console is. The free tier is a reviewed closed beta, and manual snapshots are paid-only; read [Free tier](/docs/console/free-tier) and [Snapshots](/docs/console/snapshots).

## Use the Connect card

1. Open the node page.
2. Confirm that the node is running. The browser tiles open only on a running node. On a paused node, the tiles show "resume to open".
3. Select a tile. **Terminal**, **Editor**, and **T3** open their tool hostname in a new browser tab, for example `<alias>-terminal.mifune.dev`. **Mobile**, **Desktop**, and **SSH** open a dialog with the steps.
4. To read about a tile, select the ⓘ button on the tile. For **Terminal**, **Editor**, and **T3**, the details show the **Hostname**.

![The node page of web-app shows the Connect card with its tiles.](/docs/console/connect-1.png)
Callouts: 1 is the **Connect** card. 2 is the **Terminal** tile.

The second line of each tile shows its state. If a browser tile fails, the tile shows **Retry** and **Log**.

The **Nodes** page also has a **Connect** button for each node. Its **Access options** menu has **Browser terminal (Ghostty)** and **SSH**.

## Browser editor

The **Editor** tile opens code-server in a new browser tab. You do not need an SSH key. code-server starts with the brain and on each resume, and it stops when the node pauses.

If code-server does not run, install code-server from a shell on the node:

```bash
agro tool install code-server --host
```

## Browser terminal

The **Terminal** tile opens a Ghostty terminal in a new browser tab. You do not need an SSH key.

## T3 and Mobile

The **T3** tile opens T3 Code in a new browser tab. The Console pairs your browser when you open T3 for the first time.

The **Mobile** tile shows the steps to use T3 on your phone. Your phone reaches the brain over your own tailnet, so the brain needs no public port. Install Tailscale on your phone, join the brain to your tailnet, then scan the pairing code with the T3 app. The pairing code is valid for 10 minutes.

## Remote desktop

The remote desktop runs over Tailscale. Port 3389 opens only over Tailscale. The public address of the node does not expose port 3389.

> **Preview:** The tailnet policy rule for port 3389 is not yet available in production Console.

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

A paid node needs at least one SSH key when you create it. A free node does not need an SSH key. You can always use the browser tiles without a key. Direct SSH to the public address of the node needs an SSH key. `agro hands` can also reach a hand over Tailscale SSH with no key. Read [Connect over Tailscale](#connect-over-tailscale).

A node with no SSH key accepts no SSH connection on its public address. The node does not accept a password for SSH.

The Console adds your SSH keys to a node only when you create the node. A key that you add later does not change an existing node. To use SSH on a node, add the key before you create the node.

### Get a key

Open **Keys** in the Console, then click **Add SSH key**. The dialog has two tabs.

![The Add SSH key dialog shows the Use your own key tab.](/docs/console/connect-3.png)
Callouts: 1 is the **Use your own key** tab. 2 is the **Generate one for me** tab. 3 is the **Add key** button.

To use your own key, select **Use your own key**:

1. On your computer, create a key. Press Enter at each prompt:

   ```bash
   ssh-keygen -t ed25519 -f ~/.ssh/YOUR_KEY_NAME -C you@host
   ```

2. Print the public key:

   ```bash
   cat ~/.ssh/YOUR_KEY_NAME.pub
   ```

3. Copy the full line. The line starts with `ssh-ed25519` or `ssh-rsa`.
4. In **Name**, type a name for the key.
5. In **Public key**, paste the line.
6. Click **Add key**.

To let the Console create a key, select **Generate one for me**:

1. In **Name**, type a name for the key.
2. Click **Generate key**. Your browser creates an Ed25519 key. The Console receives only the public key.
3. Click **Download private key**. The Console keeps no copy of the private key. The Console does not show the key again.
4. Move the file into your SSH folder:

   ```bash
   mv ~/Downloads/agro-<key-name>.key ~/.ssh/
   ```

5. Set the permissions of the file:

   ```bash
   chmod 600 ~/.ssh/agro-<key-name>.key
   ```

6. Click **Done**.

On Windows, keep the key file in a private folder and skip the `chmod` command. Use the same `ssh` command in PowerShell.

### Add the key to a node

When you create a node, select your key in **SSH keys**. On a free node, open **SSH keys** first. The node page shows the keys of a node in **Keys on this node**.

### Connect with SSH

1. Open the node page.
2. On the **Connect** card, select the **SSH** tile. The **SSH** dialog opens.
3. Copy the **SSH command**. The command has this shape:

   ```bash
   ssh -i ~/.ssh/<your-key-file> <user>@<node-ip>
   ```

   ![The SSH dialog shows the SSH command and the Verify host key section for web-app.](/docs/console/connect-2.png)
   Callouts: 1 is the SSH command. 2 is the **Verify host key** section.

4. Replace `<your-key-file>` with your private key file. Confirm that the file has the permissions `600`.
5. Optional: open **Verify host key**. Run the **known_hosts setup** command, then connect with the **Pinned SSH command**.
6. Run the command in the terminal on your computer.
7. Compare the host fingerprint with the fingerprint under **Verify host key**. If the two fingerprints are different, stop and do not connect.

If the node has no IP address yet, the dialog shows no command. When the node gets an address, the dialog shows the command.

To use a short host name, open **Add to ~/.ssh/config** in the dialog. Copy the entry into your `~/.ssh/config` file. This entry is the direct option. Its `HostName` is the SSH name `ssh-<node-name>.mifune.dev`, a DNS record that points to the address of the node. The entry has this shape:

```text
Host <node-name>
  HostName ssh-<node-name>.mifune.dev
  User <user>
  IdentityFile ~/.ssh/<your-key-file>
```

When Console shows the managed entry, the dialog does not show **Add to ~/.ssh/config**. Console shows the managed entry in its place. Read [Connect by node name](#connect-by-node-name). With the managed option on, direct DNS is opt-in. A new node gets an SSH name only if you request direct DNS. A saved entry with an existing `ssh-<node-name>.mifune.dev` name keeps working.

### Connect by node name

> **Preview:** Connecting by node name is not yet available in production Console.

The managed entry lets you connect with `ssh <node-name>`. `<node-name>` is the alias of the node. The node needs no DNS record. Console finds the current address of the node each time you connect. The pinned host key still protects the connection.

1. Create a personal API token. Read [API tokens](/docs/console/api-tokens). Export the token as `MIFUNE_TOKEN` in your shell:

   ```bash
   export MIFUNE_TOKEN=<your token>
   ```

2. Open the **SSH** dialog of the node. Run the **Managed known_hosts setup** command first. The command pins the host key under the node name. If you ran the known_hosts setup before this option appeared, run the command again. An older file does not pin the node name.
3. Copy the **Managed SSH config entry** into your `~/.ssh/config` file. Replace `<your-key-file>` with your private key file. The entry has this shape:

   ```text
   Host <node-name>
     User <user>
     IdentityFile ~/.ssh/<your-key-file>
     IdentitiesOnly yes
     StrictHostKeyChecking yes
     UserKnownHostsFile ~/.ssh/agro/<node-id>.known_hosts
     GlobalKnownHostsFile /dev/null
     KnownHostsCommand none
     VerifyHostKeyDNS no
     UpdateHostKeys no
     HostKeyAlgorithms ssh-ed25519
     HostKeyAlias <node-name>
     ProxyCommand sh -c 'a=$(printf "Authorization: Bearer %s\n" "$MIFUNE_TOKEN" | curl -fsS -H @- https://console.mifune.io/api/nodes/resolve/<node-name>) || exit 1; exec nc $a'
   ```

4. Run the **Managed client command**:

   ```bash
   ssh <node-name>
   ```

The managed entry has these limits:

- The entry needs `sh`, `curl`, and `nc` on your computer. The entry does not work in native Windows.
- The token carries the role of its owner. A request with the token can do all that your role can do.
- Keep the token in your environment. Never paste the token into your `~/.ssh/config` file.

### Connect over Tailscale

A brain can connect to its console hands over Tailscale SSH. The brain must be in the same tailnet as the hand.

- From the brain, `agro hands` connects to a console hand at `sandbox@<alias>` over Tailscale SSH.
- The alias is the tailnet name of the hand.
- This path needs no SSH key in the Console.
- The first connection can ask for a one-time Tailscale SSH check in a browser. SSH waits in the terminal until the check completes.
