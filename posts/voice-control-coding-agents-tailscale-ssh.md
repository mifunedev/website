---
title: "How I control coding agents by voice with Tailscale SSH"
date: "2026-12-01"
excerpt: "See how Grokbot sends voice requests to a Herdr supervisor over Tailscale SSH, and why I run builds on a separate VM when the coding agent has limited RAM."
categories: ["AGRO", "Coding Agents", "Workflow"]
coverImage: "/blog/voice-control-coding-agents-tailscale-ssh/cover.png"
authors: ["ryan"]
---

Voice is my default way to talk to coding agents. I use Grokbot to reach two machines. Both run an **AGRO Brain**, the environment that holds my agent sessions. Grokbot connects to the Brain I want over Tailscale SSH and talks to a Herdr tab named `supervisor`. That tab gives me a predictable place to send the next instruction, even as the supervisor opens other tabs to do the work.

Two choices shape the setup. The **workspace** determines which coding harness gets my request. The **machine** determines where a build can spend CPU and RAM. Here’s what each choice looks like.

## How Grokbot reaches each Brain over Tailscale SSH

On my tailnet, `brain-console` is the VM I provision in Mifune Console and `brain-legion` is the Docker container on my Legion laptop. The `brain-` prefix groups both SSH destinations together when I sort the device list by name.

```mermaid
flowchart TD
    bot["🎙️ Grokbot · voice by default"] --> net["Tailnet"]
    net -->|SSH to brain-console| consoleBrain["🧠 Mifune Console Brain · VM"]
    net -->|SSH to brain-legion| legion["🧠 Legion Brain · Docker container"]
    consoleBrain -->|builds and tests| hand["🖐️ Hand VM · separate capacity"]
    subgraph projectNet["Project Docker network"]
        localHand["`🖐️ mifunetu · default sandbox
Herdr manages the dev environment`"]
        localHand --> postgres["postgres"]
        localHand --> redis["redis"]
    end
    legion -->|host Docker socket| localHand
```

**On Mifune Console**, the Brain and Hand each run on their own node. For a small Brain, the `n4` spec provides 2 vCPUs and 4 GB of RAM for Herdr and the coding agent. I run builds and tests on the Hand node so a test suite can use its memory while the Brain stays available for voice requests. [Mifune Console node specs](/docs/console/nodes#node-specs) · [How AGRO Brains and Hands work](/blog/coding-agent-brain-and-hand)

**On the Legion**, `mifunetu` is my default Hand. It gives the project its own container for development. Grokbot talks to the supervisor in `brain-legion`, and the Brain uses its Docker socket to drive the Hand. Both containers share the laptop’s CPU and 32 GB of host RAM.

For most projects, I run Herdr **inside `mifunetu`** to manage the Hand’s development environment. For example, a Herdr tab can keep the dev server running while I use another tab to run tests. In this example, `mifunetu`, `postgres`, and `redis` share a user-defined Docker bridge network on the Legion. Applications in the Hand connect to `postgres` and `redis` by name over that network. From the Hand, I use `/var/run/docker.sock` to manage the containers through the host Docker daemon. The socket grants control over the host daemon, so I reserve this sandbox for trusted work. [Docker bridge networks](https://docs.docker.com/engine/network/drivers/bridge/) · [Docker Engine security](https://docs.docker.com/engine/security/)

## Connect Grokbot to the Brains with Tailscale SSH

**1. Enable incoming SSH on each Brain.** On a running Console node, open **Connect → Browser terminal** to get a shell. Start with Tailscale installed and `tailscaled` running in both environments. Run these commands with administrator privileges. In the Legion command, replace the container name after `-u 0` with your actual container name. Keep `--hostname=brain-legion` for the tailnet name.

```bash
# In a shell on the Mifune Console Brain VM.
sudo tailscale up --ssh --hostname=brain-console
```

```bash
# On the Legion, run Tailscale inside the Brain container.
docker exec -u 0 brain-legion tailscale up --ssh --hostname=brain-legion
```

Follow each sign-in link and choose the same tailnet for both Brains. If a Brain already belongs to that tailnet and has the name you want, use `tailscale set --ssh` to enable SSH with its existing settings. [Tailscale SSH setup](https://tailscale.com/docs/features/tailscale-ssh)

**2. Connect Grokbot to that tailnet.** In Grok Bot, open **Connect apps**, select **Tailscale**, and choose **Authenticate** for your personal tailnet. Complete the Tailscale consent screen as a tailnet owner or admin. For a company tailnet, ask the team admin to enable **Bot computers can reach** before you connect. [Grok Bot private network setup](https://docs.grok.com/grok-bot/private-networks)

**3. Allow the Herdr login.** In your tailnet policy, allow Grokbot’s identity to reach TCP port 22 on the two Brains. This example uses a local Linux account named `mifune` on each Brain. Create that account if needed and run Herdr under it. Add or verify an SSH rule that lets Grokbot sign in as `mifune`. Copy each Brain’s full MagicDNS name from the Tailscale **Machines** page. [Tailscale SSH access rules](https://tailscale.com/docs/features/tailscale-ssh#ensure-tailscale-ssh-is-permitted-in-access-control-policies)

**4. Check the connection from Grokbot.** Ask Grokbot to run the following on its computer. Replace the example hostnames with the full names you copied. Grokbot’s built-in Tailscale connection supports a standard SSH client and requires the full hostname.

```bash
ssh mifune@brain-console.tail1234.ts.net whoami
ssh mifune@brain-legion.tail1234.ts.net whoami
```

Both commands should print `mifune`. For a first voice request, try this:

> Ask the Antigravity workspace in the supervisor tab on brain-console for a status update.

## How the Herdr supervisor drives advisor tabs

Herdr is the terminal session manager on each Brain. I keep a separate workspace for each harness I use, including `claude`, `antigravity`, `codex`, and `pi`. Every workspace has a `supervisor` tab. For the voice request above, Grokbot connects to `brain-console`, selects the `antigravity` workspace in Herdr, and addresses its `supervisor` tab.

```mermaid
flowchart LR
    bot["🎙️ Grokbot"] -->|via SSH| sup
    subgraph ws["Antigravity workspace"]
        sup["supervisor"] -->|creates and drives| adv["advisor-* tabs"]
    end
```

The supervisor creates tabs with the prefix `advisor-` in its own workspace and directs the work in those tabs. That naming convention matters when I come back by voice. I can ask the same supervisor for an update without remembering which advisor was investigating which part of the problem.

## Parallel Git worktrees, one verification queue per Hand

On a Hand, I give each change its own Git worktree. One worker can fix a database query while another edits the cache code in a second worktree. Both can keep editing while a verification run is in progress. When a change is ready, the worker queues its commit SHA so the verifier can test that exact revision even if editing continues.

```mermaid
flowchart TD
    a["Worktree A · edit and commit"] --> queue["Queue ready commits"]
    b["Worktree B · edit and commit"] --> queue
    queue -->|one at a time| main["🖐️ Main checkout · build and test"]
    main -->|pass| accept["Accept verified revision"]
    main -->|fail| fix["Return result to the originating worktree"]
    fix -->|queue the corrected commit| queue
```

The verifier takes one entry at a time. In the Hand’s main checkout, it applies the candidate to the latest accepted revision and runs the build and tests. A passing run advances the accepted revision. On failure, the worker gets the failing output, fixes the change in its own worktree, and queues a new SHA. Before taking the next entry, the verifier returns the checkout to the accepted revision and restores the test data to its baseline.

On the Legion, each run reuses the development environment inside `mifunetu`, including the same `postgres` and `redis` services. Serial verification keeps two builds from competing for the Hand’s CPU and RAM or writing to the same test database at once. The tradeoff is queue time for a ready change. Other worktrees can keep moving while it waits.

## A voice request for a failing build

For example, suppose a branch fails its build on the Hand. I could ask Grokbot the following.

> Ask the Antigravity workspace in the supervisor tab on brain-console to find the first failing test on this branch. Run the test on the Hand and bring back the test name and the assertion that failed.

Grokbot connects to `brain-console` and sends the request to `supervisor` in the `antigravity` workspace. The supervisor can open a tab such as `advisor-test-failure` to drive the investigation. The advisor queues the revision for verification in the Hand’s main checkout. The advisor can quote the test name, the expected value, and the value the code returned.

The supervisor already has the branch name and test output. My next voice request can be short. “Which commit changed the expected value?”

To try this with your own project, start with one Brain, one Herdr workspace, and a tab named `supervisor`. Give it a request you can verify, such as reporting a failing test by name. Choose a Hand on a separate VM when the build needs its own memory budget. [Get started with AGRO](/blog/agro-getting-started)
