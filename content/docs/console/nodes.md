---
title: "Nodes"
---

# Nodes

A node is one AGRO workspace on its own virtual machine (VM). The [Mifune Console](/docs) creates, starts, stops, and deletes each node for you.

> **Warning:** A node is not a sandbox for untrusted code. Each node is a dedicated VM on an isolated private network with no public IPv4 address. East-west traffic between nodes stays blocked by default. **Publish** in the Console makes the [app URL](/docs/console/apps#publish-the-app) public through Mifune. Publish opens no port of the VM. The SSH user has `sudo`. Do not use a node to run untrusted code.

The **Nodes** page lists the nodes of your current context. Select a node name to open the node page.

![The Nodes page lists four nodes of Example Co with their statuses.](/docs/console/nodes-1.png)
Callouts: 1 is the **Create node** button. 2 is the **web-app** node name.

The node page shows the node actions.

![The node page of web-app shows the node actions.](/docs/console/nodes-2.png)
Callouts: 1 is the **Restart** button. 2 is the **Pause** button. 3 is the **Destroy** button.

## Roles for each action

Your role in the current context sets the actions that you can take. The roles are `viewer`, `operator`, and `admin`. A higher role can take each action of a lower role. The `admin` role is the highest role.

| Action | Minimum role |
|---|---|
| View the node list and the node page | `viewer` |
| Create | `operator` |
| Rename | `operator` |
| Edit alias | `operator` |
| Create the app and change its port | `operator` |
| Open a private app URL | `operator` |
| Unpublish the app | `operator` |
| Restart | `operator` |
| Pause | `operator` |
| Resume | `operator` |
| Fork | `operator` |
| Change the lifecycle settings | `operator` |
| Publish the app | `admin` |
| Change restricted access | `admin` |
| Change the port of a published or taken-down app | `admin` |
| Edit alias of a node with a published or taken-down app | `admin` |
| Remove the app | `admin` |
| Promote the app to a fork | `admin` |
| Switch to Always On | `admin` |
| Destroy | `admin` |

A `viewer` sees no action buttons. An `operator` sees **Destroy**, but the button stays disabled.

## Node specs

Each node has one spec. The spec sets the vCPU count, the RAM, the included disk size, and the rates.

| Spec | Label | vCPU | RAM | Included disk | Compute (USD/hr) | Running storage (USD per started hour) | All-in rate (USD/hr) |
|---|---|---|---|---|---|---|---|
| `n2` | 2 GB | 1 | 2 GB | 20 GB | $0.0241 | $0.0060 | $0.0301 |
| `n4` | 4 GB | 2 | 4 GB | 25 GB | $0.0380 | $0.0070 | $0.0450 |
| `n8` | 8 GB | 4 | 8 GB | 25 GB | $0.0684 | $0.0070 | $0.0754 |
| `n16` | 16 GB | 4 | 16 GB | 25 GB | $0.1888 | $0.0070 | $0.1958 |
| `n32` | 32 GB | 8 | 32 GB | 25 GB | $0.3706 | $0.0070 | $0.3776 |
| `n64` | 64 GB | 8 | 64 GB | 25 GB | $0.4613 | $0.0070 | $0.4683 |

The all-in rate is compute plus running storage. The all-in rate is an estimate for continuous use. A paid node can use each spec. A free node uses the `n2` or `n4` spec. For full pricing details, read [mifune.dev/pricing](https://mifune.dev/pricing).

A docker node uses the same `--spec` names and the same vCPU and RAM values. For a docker node, AGRO maps the `--spec` to the `--cpus` and `--memory` values in this table.

## Billing

While a paid node status is **Running**, the Console bills compute by the second, with a 60-second minimum per run. Running storage for the included disk bills for each started clock hour. For example, a 10-minute `n8` run inside one clock hour costs $0.0114 compute plus $0.0070 storage, $0.0184 in total.

A persistent `n8` node (4 vCPU, 8 GB) bills $0.0754/hr on pay-as-you-go (PAYG). PAYG running charges for the node stop at $56 per UTC month. The ceiling applies only to PAYG running charges and does not combine with Always On reservations. Running charges are compute plus the included 25 GB disk. Each node has its own ceiling, and the ceiling resets at 00:00 UTC on the first day of each month. Extra disk ($0.14 per GB-month) and paused storage ($0.14 per GB-month warm, $0.05 per GB-month cold) bill separately. A disposable hand and the other specs have no ceiling. For the full rules, read [Billing](/docs/console/billing#monthly-ceiling).

Always On reservations cover persistent `n4` ($25/mo) and `n8` ($39/mo) nodes in the `US-EAST-VA-1` pilot. Your settled PAYG wallet funds pay for each reservation. A disposable hand cannot use an Always On reservation. Always On disables idle auto-pause and adds no uptime SLA. For proration, renewal reminders, and expiry rules, read [Billing](/docs/console/billing#always-on-reservations).

Extra disk costs $0.14 per GB-month, and bills with running storage for each started hour. A disposable hand has no data volume. It pays a boot storage fee of $0.003 for each started hour instead of running storage.

A paused node incurs no compute charge. Each paid node gets 3 free paused days each UTC calendar month on pay-as-you-go (PAYG). After the free paused days, the whole disk bills at $0.14 per GB-month in warm storage. After the Console moves the disk to cold storage, the disk bills at $0.05 per GB-month. A destroyed node gets no charge. For the full billing rules and wallet packs, read [Billing](/docs/console/billing).

## Create

1. On the **Nodes** page, select **Create node**.
2. In **Billing**, select **Free**, **Pay-as-you-go**, or **Always On**. **Always On** covers persistent `n4` ($25/mo) and `n8` ($39/mo) nodes in `US-EAST-VA-1`. **Always On** needs the `admin` role and settled wallet funds.
3. In **Role**, select **Brain** or **Hands**. A brain is your persistent workspace. Hands are an environment for heavy work, apart from the brain. Both a **Brain** and persistent **Hands** can reserve **Always On**.
4. In **Tools**, select the tools for the node: **Agro**, **Docker**, or **Desktop**.
5. Optional: for **Hands**, select **Disposable** in **Lifetime**. A disposable hand has no data volume and cannot pause or fork. A disposable hand cannot reserve **Always On** and uses **Pay-as-you-go** or **Free**.
6. Optional: type a **Name**. If you leave the name blank, the Console shows the [generated alias](/docs/glossary). To set a short name later, read [Edit alias](#edit-alias).
7. In **SSH keys**, select one or more SSH keys, or enroll a key later at `/auth/ssh-key` when you run `ssh ssh.mifune.dev`. You can always connect in the browser without a key. For SSH details, read [Connect to a node](/docs/console/connect#ssh).
8. In **Size and hourly price**, select a spec. A free node shows **Size** and uses the `n2` or `n4` spec.
9. Optional: in **Disk size**, select a larger disk. Extra disk costs $0.14 per GB-month while the node runs. The disk can grow later, but it cannot shrink.
10. Optional: on a paid node, select **Add another node** to create more nodes with the same role and tools.
11. Select **Create free node**, or **Create 1 node** for paid nodes.

The node status goes from **Queued** to **Running**. The Console adds the selected SSH keys when it creates the node. A later change to the SSH keys of your context does not change the node.

## Switch to Always On

> **Warning:** Switching a node to Always On is irreversible without migration. The node never falls back to hourly billing on its own. Returning to hourly billing needs migration.

You can switch a persistent `n4` ($25/mo) or `n8` ($39/mo) PAYG node in `US-EAST-VA-1` to Always On in place. A disposable hand cannot switch to Always On.

Before you switch, check these conditions:

- You have the `admin` role.
- Your wallet holds settled PAYG funds for the reservation.

The switch has a $0 switch fee. The node keeps its VM, disk, SSH keys, and [app URL](/docs/console/apps) in place.

Always On disables idle auto-pause and adds no uptime SLA. For proration, renewal reminders, and expiry rules, read [Billing](/docs/console/billing#always-on-reservations).

## Brain and hands

A brain is a persistent n4 or larger node that runs your orchestrator agent. It creates hands for the heavy work, so the brain keeps its resources. A hand is disposable for one task, or persistent for your projects.

Agents on the brain and hands use your own subscription or API key with the [harness you choose](/docs/agro/harnesses/overview).

1. On the brain, run `agro node create --spec n4`, or `--spec n2` for a light task.
2. Give the hand one task with `agro node exec <hand> -- <command>` and check the result. A brain connects to a private hand through `ssh.mifune.dev` with a scoped Brain SSH key and an explicit per-hand grant. Read [Brain-to-Hand SSH](/docs/console/connect#brain-to-hand-ssh).
3. Run `agro node destroy <hand> --yes`.

Add `--profile base`, `--profile hand`, or `--profile brain` to `agro node create --name <name>` to set the profile of the node. The default profile is `hand`. A console `base` is a hand without the `agro` CLI. Production Mifune Console v1.29.0 refuses `--profile base`. A console base needs a later console release. AGRO v0.54.0 requires a console release after v1.29.0 for `agro node create --provider console --name <name> --profile base`.

A brain creates hands. A brain token cannot create `--profile brain`. Only operator authority creates a brain. To get operator authority, run `agro auth login`. Then run `agro node create --operator --name <brain> --profile brain`.

A hand holds many projects, each at `~/projects/<owner>/<repo>`. `agro node create --project <owner>/<repo>` puts a project there. `agro node exec <hand> --project <owner>/<repo> -- <command>` runs a command in it.

Run the brain on Mifune Console, and agents drive hands after you close your laptop. To control hands from your laptop, run `agro auth login`, then add `--operator` to each `agro node` command. Hands belong to your org, so your team shares them.

Run `agro node pause <hand>` to stop compute, `agro node resume <hand>` to start the hand again, or `agro node fork <hand>` to copy the hand. The Console fork copies a running node. A docker fork (`--provider docker`) needs a stopped source, so pause the hand first. A pause stops each process. A disposable hand cannot pause or fork. The brain token acts only on your hands.

### A typical journey

1. On the brain, create a persistent hand and build your MVP there.
2. Use that hand as your dev environment. Serve the MVP as an [app](/docs/console/apps) at its own app URL.
3. Run `agro node fork <hand> --name <name>` to make a prod hand. The fork copies the whole disk and a private copy of the app, and leaves the dev hand running.
4. Set up CI/CD for the MVP.
5. When the copy of the app on the prod hand is ready, [promote](#promote-a-fork) the app to the prod hand. The app URL then serves the prod hand.
6. [Publish](/docs/console/apps#publish-the-app) the app, then attach your [custom domain](/docs/console/custom-domains). Each visitor opens the MVP on your own domain.
7. After the app gets light traction, move parts of it to managed services.

One machine keeps an MVP simple. The limits of freemium hosted services get in the way during development.

### How the factory runs

The brain runs one main [Herdr](/docs/agro/integrations/herdr) workspace. A supervisor runs in one tab, and you talk only to the supervisor. The supervisor opens an `advisor-*` tab for each task and a `dev-*` tab for each development environment. Bounded monitors confirm that each advisor keeps working. When the context of an advisor fills, the supervisor waits for a clean seam. A clean seam has a committed story, green checks, no open edit, and no running worker. Then the supervisor directs a compaction and points the advisor back at the task files. To scale, one brain can act as the operator for the supervisor on another brain, so factories chain or nest. The directing brain takes your role, and a supervisor never supervises another supervisor. Over Tailscale, you can even steer the brain by voice from your phone with a voice assistant.

## Rename

1. Next to the node name, select the **Edit name** button.
2. In **Display name**, type the new name. The name has a limit of 120 characters.
3. Select **Save name**.

Rename changes only the display name. Rename does not change the app URL or a tool hostname. To change those addresses, edit the alias.

## Edit alias

The alias names the addresses of the node. Each node starts with its generated alias, for example `quiet-cedar-p4m8xk`. You can claim one custom alias for a node. The alias sets these addresses:

| Address | Shape |
|---|---|
| App URL | `https://<alias>.mifune.app` |
| Terminal | `<alias>-terminal.mifune.dev` |
| Editor | `<alias>-editor.mifune.dev` |
| T3 | `<alias>-t3.mifune.dev` |

You must have the `operator` role. If the app of the node has the **Public** or the **Taken down** badge, you must have the `admin` role.

1. Next to the node name, select the **Edit alias** button.
2. In **Alias**, type the new alias. The dialog shows the new addresses before you save.
3. Select **Save alias**.

An alias must obey these rules:

- The alias has 4 to 54 characters.
- The alias uses lowercase letters, digits, and single hyphens.
- The alias starts with a letter. The alias ends with a letter or a digit.
- The alias is not a reserved name, for example `console` or `billing`.
- The alias does not start with a legacy prefix: `term-`, `cs-`, `t3-`, or `ssh-`.
- The alias does not end with a tool suffix: `-terminal`, `-editor`, or `-t3`.
- The alias does not have the shape of a generated alias.

The Console changes uppercase letters to lowercase letters. If the Console refuses the alias, the dialog shows one of these messages:

| Code | Message |
|---|---|
| `ALIAS_LENGTH` | `Use 4 to 54 characters.` |
| `ALIAS_INVALID` | `Use lowercase letters, digits and single hyphens. Start with a letter and end with a letter or digit.` |
| `ALIAS_RESERVED` | `This name is reserved. Choose another alias.` |
| `ALIAS_TAKEN` | `Alias taken.` |
| `ALIAS_RATE_LIMITED` | `You changed this alias recently. Try again after <time>.` |

You can rename an alias one time in 7 days. An organization can claim at most 5 aliases in one day.

> **Warning:** A rename retires the old alias for good. The app URL and each tool hostname of the old alias stop working. No one can claim the old alias again.

The generated alias keeps working after you claim a custom alias.

## Restart

Restart reboots the VM of the node. The workspace stays on the disk. Each running process stops. The Restart loses the data in memory.

Restart needs the node status **Running**. To restart the node, select **Restart**, then select **Restart node**.

## Pause

Pause stops compute billing for a node. The node shuts down and keeps its disk. The disk holds your files, the installed packages, the Docker state, the services, the cron jobs, and the SSH host key. Running processes stop, and the node loses the data in memory. Terminal sessions that you registered with `agro-session` start again when the node resumes.

The [app URL](/docs/console/apps) stays the same. An `operator` or an `admin` who opens the app URL of a paused node goes to the wake page of the node. An anonymous visit to a paused [published app](/docs/console/apps#publish-the-app) gets `503 app_paused` with a `Retry-After` header. The visit does not resume the node.

Pause needs the node status **Running**. Pause is available on a free node and on a paid node. To pause the node, select **Pause**, then select **Pause node**. The dialog shows the paused storage price of the node. Your organization can keep only a limited number of paused nodes.

## Resume

Resume starts a paused node again with its disk. Connecting through `ssh ssh.mifune.dev` or `ssh <node-alias>@ssh.mifune.dev` also wakes a paused node automatically. Other processes that ran before the pause do not start again. You must start your services again.

An older node without a data volume resumes on a new VM. Resume restores `/home/sandbox` from the snapshot, and the node gets a new SSH host key. If no prepared VM is ready, Resume takes more time.

Resume needs the node status **Paused**. To resume the node, select **Resume**, then select **Resume node**.

After Resume, the [app URL](/docs/console/apps) returns `503 app_starting` until the app passes its check. Start your app on the node again. If the check fails, the **Apps** card shows the reason.

## Fork

The Console fork copies a running node to a new node. The whole disk carries over: files, installed packages, Docker images, and containers. Running processes do not carry over. The source node keeps running. The fork gets a new name, a new generated alias, and new SSH host keys. The fork gets its own private [app URL](/docs/console/apps). The app URL of the source node continues to serve the source node. A docker fork (`--provider docker`) needs a stopped source, so run `agro node pause <hand> --provider docker` first.

> **Warning:** The fork copies the credentials on the disk, for example git credentials, keys, and tokens.

Fork needs the node status **Running**. A disposable hand cannot fork. To fork the node, select **Fork**. In the dialog, type a **Name**, select a **Size**, and select the **SSH keys** for the fork. A size with less disk than the source node is not available. The source disk can be larger than the included disk of the size. Then the extra disk bills at $0.14 per GB-month while the fork runs. Select **Fork node**.

To move the app URL of the source node to the fork, read [Promote a fork](#promote-a-fork).

## Promote a fork

Promote moves the app of a node to a fork of the node. After the promotion, the [app URL](/docs/console/apps) and each [custom domain](/docs/console/custom-domains) of the app serve the fork. The app keeps its visibility. A published app stays published, and a private app stays private.

Promote changes only the app. The terminal, the editor, T3, and the SSH name stay on the source node.

Before you promote the app, check these conditions:

- You have the `admin` role.
- The target node is a [fork](#fork) of the source node in the same organization. A node that you create from a snapshot is not a fork.
- The fork has its own copy of the app. Fork makes this private copy. An app that you create on the fork is not a copy.
- The copy is private. Nobody ever published the copy. An unpublish does not make a published copy eligible again.
- The copy has no custom domain, and the fork has no custom alias.
- The app runs on the fork on the same port as the app of the source node.
- The app of the source node is not taken down. You cannot promote a [taken-down app](/docs/console/apps#limits-and-abuse).
- To promote the default app, the source node has no named apps. Promote or remove each named app first.

To promote the app:

1. Open the node page of the source node.
2. On the **Apps** card, select the actions button of the app.
3. Select **Promote…**. The item shows only when a fork of the node has a private app of the same name, and you did not destroy the fork.
4. In **Fork**, select the fork.
5. Select **Promote**.

The Console checks that the fork is ready to serve the app. The dialog shows the result of each check.

| Check | Passes when |
|---|---|
| The fork is running | The status of the fork is **Running**. |
| The fork has a live node key | Mifune can connect to the fork. |
| The fork's app uses the same port | The copy on the fork uses the port of the app of the source node. |
| The fork acknowledged the port | The fork confirmed the app port. |
| The fork's app answers its readiness check | The copy on the fork passed a check in the last 30 seconds. |

The Console runs the readiness check of the app only when the first four checks pass. If one of the first four checks fails, the readiness check shows **Not checked**.

If the copy on the fork has no recent check, the Console starts a new check. The dialog shows **Checking** and tries again every 2 seconds for up to 20 seconds. When each check passes, the Console promotes the app and closes the dialog.

If a check fails, the dialog shows **Failed** next to the check and this message:

```text
The target node is not ready to serve this app.
```

The Console changes nothing, and the app URL continues to serve the source node. Correct the problem on the fork, then select **Promote** again. If the readiness check shows **Checking** for 20 seconds, the dialog shows this message:

```text
The fork's app did not pass its readiness check within 20 seconds. Start the app on the fork, then try again.
```

If the copy on the fork fails a copy condition in the list above, the Console refuses the promotion with this message:

```text
The target node's app of this name was published, has a custom domain or a custom alias, or was not created by the fork.
```

If you promote the default app while the source node has named apps, the Console refuses the promotion with this message:

```text
Delete the named apps before the default app.
```

Promote or remove each named app of the source node, then promote the default app again.

After the promotion:

- The app URL and each custom domain of the app serve the fork within a few seconds. The app URL keeps its alias.
- The Console removes the copy of the app on the fork. The private access to the copy ends.
- For the default app, the app URL with the alias of the fork does not serve the app. The app serves only at the app URL of the source node.
- For a named app, the app URL of the copy returns `404 unknown_host`.
- An open stream to the source node, for example a WebSocket, closes within 6 seconds.
- The private access to the app ends. To use a private app, an `operator` or an `admin` opens the app URL again.
- Each tool hostname and the SSH name of the source node continue to open the source node.
- The source node no longer has the app. You cannot promote the app back to the source node.
- A destroy of the source node does not change the promoted app. The app URL and each custom domain of the app continue to serve the fork.
- If you destroy the fork, the Console deletes the app. Each custom domain of the app returns `404 unknown_host`. The source node keeps its alias. To serve the app URL again, create a new app with the same name on the source node.

## Destroy

> **Warning:** Destroy deletes the VM and the workspace on the VM permanently. You cannot undo a Destroy. On a free node, Destroy also deletes the snapshot of the node.

Destroy stops the billing of a node. On a paid node, the Console keeps the latest snapshot of the node, if the node has one. You can create a new node from that snapshot, or delete the snapshot later.

You must have the `admin` role. To destroy the node, select **Destroy**, then select **Destroy node**.

Destroy is the recovery action for a node with the status **Failed**.

After Destroy, the [app URL](/docs/console/apps) returns `404 unknown_host`. The alias of the node stays held. No other organization can claim the alias.

If you [promoted](#promote-a-fork) an app of the node to a fork, Destroy does not change the promoted app. The app URL and each custom domain of the app continue to serve the fork. Each tool hostname of the node stays held.

## Metrics

The **Metrics** card on the node page shows the latest resource report of the node. A running node sends a report every 30 seconds.

| Metric | Value |
|---|---|
| **CPU** | The CPU use in percent. |
| **Load (1m)** | The 1-minute load average. The bar compares the load with the vCPU count of the spec. |
| **Memory** | The used RAM and the total RAM, in GB. |
| **Disk** | The used disk and the total disk, in GB. |
| **Reported** | The age of the latest report, for example `30s ago`. |

Each metric except **Reported** has a bar that shows the percent of use. The Console counts 1 GB as 1,024³ bytes.

The card shows the **Stale** badge when the node status is not **Running**, or when the latest report is older than 2 minutes. The stale values show dimmed. If the node sent no report, the card shows `No metrics reported yet`.

The node page refreshes itself every 60 seconds. While a status is in progress, the node page refreshes every 2 seconds. The node page does not refresh while the browser tab is hidden. The node page refreshes when you open the tab again.

## Events

The **Events** card on the node page lists the events of the node, newest first. Each event shows its age, its type, and an optional summary. For example, the summary of a status change shows the old status and the new status. The summary of a failure shows the error message. To see more events, scroll the list.

## Lifecycle

The **Lifecycle** card on the node page sets when the Console pauses the node, moves its disk to cold storage, and deletes its workspace. Each setting shows its current value, the allowed range, and the default.

| Setting | Free node | Paid node |
|---|---|---|
| **Auto-pause when idle** | 2 to 60 minutes. Default 30 minutes. | 5 to 1,440 minutes, or off. Default 30 minutes. |
| **Cold storage after pause** | 1 to 168 hours. Default 24 hours. | 1 to 720 hours. Default 24 hours. |
| **Delete after pause** | 1 to 7 days. Default 7 days. | 1 to 365 days. Default off. |
| **Pause at node age** | 1 to 8,760 hours. Default off. | 1 to 8,760 hours. Default off. |
| **Wake on request** | Default off. | Default off. |

- **Auto-pause when idle** pauses the node after the node stays idle for the timeout. An idle node has no SSH session, no agent process, and a CPU use below the CPU threshold. A browser terminal counts as an SSH session. The agent processes are `claude`, `codex`, `pi`, `aider`, `gemini`, and `opencode`. Only a paid node can turn auto-pause off.
- **Cold storage after pause** sets the hours of warm storage before the Console moves the paused disk to cold storage. For the storage prices, read [Paused storage](/docs/console/billing#paused-storage).
- **Delete after pause** sets the days after a pause before the Console deletes the workspace of the paused node. For the limits of a free node, read [Limits of a free node](/docs/console/free-tier#limits-of-a-free-node).
- **Pause at node age** pauses the node one time when the node reaches this age in hours. The node pauses even if the node is active.
- **Wake on request** lets you wake a paused node from its terminal address. A signed-in visit to the terminal address of the paused node opens a page where an `operator` can wake the node. You cannot wake a node whose disk is in cold storage.

Auto-pause and **Pause at node age** do not apply to a disposable hand or to an Always On node. On these nodes, the two settings show **Off**.

While the node runs, the card shows the auto-pause status of the node:

| Status | Meaning |
|---|---|
| `Pauses in ~<minutes> min` | The node is idle. The Console pauses the node after the remaining minutes. |
| `Kept awake: <reasons>` | An SSH session, an agent process, or the CPU use keeps the node active. |
| `Not pausing: <reason>` | The Console does not pause the node, for example because auto-pause is off. |
| `Pausing now` | The node reached the idle timeout or the node age. The Console pauses the node. |

The card also shows the time of the last auto-pause.

To change the lifecycle settings, you must have the `operator` role:

1. On the node page, find the **Lifecycle** card.
2. Type a new value for each setting that you want to change. To use the default, clear the value.
3. Optional: on a paid node, select **Off** next to **Auto-pause when idle** to turn auto-pause off.
4. Select **Save lifecycle settings**.

If a value is outside the allowed range, the card shows this message:

```text
A lifecycle setting is outside the range for this node tier, or this node tier cannot turn auto-pause off
```

To change **Wake on request**, select the switch. The Console saves the change immediately.

## Node statuses

The node list and the node page show the status of each node.

| Status | Meaning |
|---|---|
| **Queued** | The Console accepted the node and waits to create the node. |
| **Creating VM** | The Console creates the VM. A Restart also shows this status. |
| **Waiting for IP** | The VM waits for its private network address. |
| **Waiting for boot** | The VM starts its operating system. |
| **Bootstrapping** | The VM runs the node setup. |
| **Starting container** | The VM starts the AGRO container. |
| **Starting** | The Console starts the node on a prepared VM. |
| **Running** | The node is ready. You can connect to the node. |
| **Pausing** | The Console shuts down the node and keeps its disk. |
| **Paused** | The node is off. The node keeps its disk. You cannot connect to the node. |
| **Resuming** | The Console starts the node again. |
| **Restoring snapshot** | The Console restores the node from a snapshot. |
| **Destroy requested** | The Console accepted the Destroy. |
| **Destroying** | The Console deletes the VM. |
| **Destroyed** | The Console deleted the VM. |
| **Failed** | An operation failed. Destroy the node to recover. |

While a status is in progress, the node page updates the status and the available actions.

![The node page of ci-runner shows the status Creating VM.](/docs/console/nodes-3.png)
Callouts: 1 is the **Creating VM** status.
