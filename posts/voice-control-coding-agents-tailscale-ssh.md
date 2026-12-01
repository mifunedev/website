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

One Brain runs in a Docker container on my Legion laptop. The other runs on an exe.dev VM. Each has its own name on my tailnet, the private network that connects Grokbot to both SSH endpoints.

```mermaid
flowchart TD
    bot["Grokbot · voice by default"] --> net["Tailnet"]
    net -->|tailscale ssh legion-brain| legion["Legion Brain · Docker container"]
    net -->|tailscale ssh exe-brain| exe["exe.dev Brain · VM"]
    legion -->|mounted Docker socket| docker["Host Docker daemon"]
    exe -->|builds and tests| hand["Hand VM · separate capacity"]
```

**On the Legion**, the laptop has 32 GB of host RAM. The Tailscale daemon, `tailscaled`, runs inside the Brain container, so connecting to `legion-brain` lands Grokbot in the container running Herdr. I can keep work local and use the mounted socket at `/var/run/docker.sock` to manage containers through the host Docker daemon. That socket grants control over the daemon, so I treat access to this Brain as privileged. [Docker Engine security](https://docs.docker.com/engine/security/)

**On exe.dev**, the $15/month Personal plan provides a shared pool of 2 vCPUs and 4 GiB of memory. Herdr and the coding agent run on the Brain VM. I give builds and tests to a **Hand**, a VM with CPU and memory allocated outside that pool. A second VM drawn from the same pool would still share the 4 GiB budget. Separate capacity lets me ask the supervisor about a failing test while the build uses the Hand’s memory. [exe.dev Personal plan](https://exe.dev/docs/billing/personal) · [How AGRO Brains and Hands work](/blog/coding-agent-brain-and-hand)

The SSH labels are example tailnet names. To reproduce this layout, enable Tailscale SSH on each destination with `tailscale set --ssh` and allow the connection in your tailnet policy. On the Legion, the destination is the container. On exe.dev, it’s the Brain VM. [Tailscale SSH documentation](https://tailscale.com/docs/features/tailscale-ssh)

## How the Herdr supervisor drives advisor tabs

Herdr is the terminal session manager on each Brain. I keep a separate workspace for each harness I use, including `claude`, `antigravity`, `codex`, and `pi`. Every workspace has a `supervisor` tab. Asking for “the Codex supervisor on exe.dev” names the destination machine and the active workspace.

```mermaid
flowchart LR
    bot["Grokbot"] -->|via SSH| sup
    subgraph ws["Selected Herdr workspace"]
        sup["supervisor"] -->|creates and drives| adv["advisor-* tabs"]
    end
```

The supervisor creates tabs with the prefix `advisor-` in its own workspace and directs the work in those tabs. That naming convention matters when I come back by voice. I can ask the same supervisor for an update without remembering which advisor was investigating which part of the problem.

## A voice request for a failing build

For example, suppose a branch fails its build on the Hand. I could ask Grokbot the following.

> Ask the Codex supervisor on exe.dev to find the first failing test on this branch. Run the test on the Hand and bring back the test name and the assertion that failed.

Grokbot connects to `exe-brain` and sends the request to `supervisor` in the `codex` workspace. The supervisor can open a tab such as `advisor-test-failure` to drive the investigation. The test process runs against the checkout on the Hand. The advisor can quote the test name, the expected value, and the value the code returned.

The supervisor already has the branch name and test output. My next voice request can be short. “Which commit changed the expected value?”

To try this with your own project, start with one Brain, one Herdr workspace, and a tab named `supervisor`. Give it a request you can verify, such as reporting a failing test by name. Add a Hand when running that test starts competing with the agent session for memory. [Get started with AGRO](/blog/agro-getting-started)
