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

On my tailnet, `brain-exe` is the exe.dev VM and `brain-legion` is the Docker container on my Legion laptop. The `brain-` prefix groups both SSH destinations together when I sort the device list by name.

```mermaid
flowchart TD
    bot["🎙️ Grokbot · voice by default"] --> net["Tailnet"]
    net -->|SSH to brain-exe| exe["🧠 exe.dev Brain · VM"]
    net -->|SSH to brain-legion| legion["🧠 Legion Brain · Docker container"]
    exe -->|builds and tests| hand["🖐️ Hand VM · separate capacity"]
    legion -->|mounted Docker socket| docker["Host Docker daemon"]
```

**On exe.dev**, the $15/month Personal plan provides a shared pool of 2 vCPUs and 4 GiB of memory. Herdr and the coding agent run on the Brain VM. I give builds and tests to a **Hand**, a VM with CPU and memory allocated outside that pool. A second VM drawn from the same pool would still share the 4 GiB budget. Separate capacity lets me ask the supervisor about a failing test while the build uses the Hand’s memory. [exe.dev Personal plan](https://exe.dev/docs/billing/personal) · [How AGRO Brains and Hands work](/blog/coding-agent-brain-and-hand)

**On the Legion**, the laptop has 32 GB of host RAM. The Tailscale daemon, `tailscaled`, runs inside the Brain container, so connecting to `brain-legion` lands Grokbot in the container running Herdr. I can keep work local and use the mounted socket at `/var/run/docker.sock` to manage containers through the host Docker daemon. That socket grants control over the daemon, so I treat access to this Brain as privileged. [Docker Engine security](https://docs.docker.com/engine/security/)

## Connect Grokbot to the Brains with Tailscale SSH

**1. Enable incoming SSH on each Brain.** Start with Tailscale installed and `tailscaled` running in both environments. Run these commands with administrator privileges. In the Legion command, replace the container name after `-u 0` with your actual container name. Keep `--hostname=brain-legion` for the tailnet name.

```bash
# In a shell on the exe.dev Brain VM.
sudo tailscale up --ssh --hostname=brain-exe
```

```bash
# On the Legion, run Tailscale inside the Brain container.
docker exec -u 0 brain-legion tailscale up --ssh --hostname=brain-legion
```

Follow each sign-in link and choose the same tailnet for both Brains. If a Brain already belongs to that tailnet and has the name you want, use `tailscale set --ssh` to enable SSH with its existing settings. [Tailscale SSH setup](https://tailscale.com/docs/features/tailscale-ssh)

**2. Connect Grokbot to that tailnet.** In Grok Bot, open **Connect apps**, select **Tailscale**, and choose **Authenticate** for your personal tailnet. Complete the Tailscale consent screen as a tailnet owner or admin. For a company tailnet, ask the team admin to enable **Bot computers can reach** before you connect. [Grok Bot private network setup](https://docs.grok.com/grok-bot/private-networks)

**3. Allow the Herdr login.** In your tailnet policy, allow Grokbot’s identity to reach TCP port 22 on the two Brains. Add or verify an SSH rule that permits that identity to sign in as the Linux user who owns the Herdr sessions. Copy each Brain’s full MagicDNS name from the Tailscale **Machines** page. [Tailscale SSH access rules](https://tailscale.com/docs/features/tailscale-ssh#ensure-tailscale-ssh-is-permitted-in-access-control-policies)

**4. Check the connection from Grokbot.** Ask Grokbot to run the following on its computer. Replace the example hostnames with the full names you copied, and replace `ryan` with the Herdr user on each Brain. Grokbot’s built-in Tailscale connection supports a standard SSH client and requires the full hostname.

```bash
ssh ryan@brain-exe.tail1234.ts.net whoami
ssh ryan@brain-legion.tail1234.ts.net whoami
```

Each command should print the account that owns the sessions. For a first voice request, try “On the exe.dev Brain, open the Codex workspace in Herdr and ask the supervisor for a status update.”

## How the Herdr supervisor drives advisor tabs

Herdr is the terminal session manager on each Brain. I keep a separate workspace for each harness I use, including `claude`, `antigravity`, `codex`, and `pi`. Every workspace has a `supervisor` tab. Asking for “the Codex supervisor on exe.dev” names the destination machine and the active workspace.

```mermaid
flowchart LR
    bot["🎙️ Grokbot"] -->|via SSH| sup
    subgraph ws["Selected Herdr workspace"]
        sup["supervisor"] -->|creates and drives| adv["advisor-* tabs"]
    end
```

The supervisor creates tabs with the prefix `advisor-` in its own workspace and directs the work in those tabs. That naming convention matters when I come back by voice. I can ask the same supervisor for an update without remembering which advisor was investigating which part of the problem.

## A voice request for a failing build

For example, suppose a branch fails its build on the Hand. I could ask Grokbot the following.

> Ask the Codex supervisor on exe.dev to find the first failing test on this branch. Run the test on the Hand and bring back the test name and the assertion that failed.

Grokbot connects to `brain-exe` and sends the request to `supervisor` in the `codex` workspace. The supervisor can open a tab such as `advisor-test-failure` to drive the investigation. The test process runs against the checkout on the Hand. The advisor can quote the test name, the expected value, and the value the code returned.

The supervisor already has the branch name and test output. My next voice request can be short. “Which commit changed the expected value?”

To try this with your own project, start with one Brain, one Herdr workspace, and a tab named `supervisor`. Give it a request you can verify, such as reporting a failing test by name. Add a Hand when running that test starts competing with the agent session for memory. [Get started with AGRO](/blog/agro-getting-started)
