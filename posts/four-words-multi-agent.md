---
title: "Four words that made multi-agent click: Operator, Sandbox, Orchestrator, Harness."
date: "2026-05-19"
excerpt: "I called everything 'an agent' for two years. Here's the four-word vocabulary that fixed it — and the diagram I should have drawn on day one."
categories: ["AGRO", "Agents", "Mental Models", "Architecture"]
coverImage: "/blog/four-words-multi-agent/cover.png"
authors: ["ryan"]
---

> **Note**
>
> Updated on 2026-10-08. Open Harness is now AGRO. This post uses the current names and commands.

For two years, I called every part of my setup "an agent." The model that typed in my terminal was an agent. The shell script that ran the model was an agent harness. The container around both was also "the agent." I tried to describe my setup to a colleague. The word stopped working in the second sentence.

Then I drew the setup on a whiteboard. The boxes had different shapes. Four shapes did four jobs. My setup felt fragile for one reason. I used one word for four different parts, and I tripped over that word each time I reasoned about the setup.

Here are the four words — and how they map directly to the way **AGRO** separates responsibility:

| Role | Job | Can touch code directly? | Example in AGRO |
| --- | --- | --- | --- |
| **Operator** | Sets the goal, deadline, and taste | No | You at the keyboard |
| **Sandbox** | Isolates changes until explicitly promoted | No | Docker container, `.worktrees/` worktree, or cloud VM |
| **Orchestrator** | Splits goals, delegates tasks, and reviews results | No | Root agent in Herdr managing lifecycle and delegation |
| **Harness** | Executes one bounded task against reality | Yes | Bounded `/delegate` worker inside a coding harness |

## Operator

The operator is the human. You are the operator. You own the goal, the deadline, and the taste.

You do not write code or run commands directly; you *direct* the layer below. Only the operator has a will. Every layer underneath is a means.

## Sandbox

A sandbox is a property, not a component. It defines the isolation boundary around an agent layer: a container, a worktree, a VM, or a separate machine. Its job is singular: **a change inside the sandbox cannot affect the outside until a layer promotes the change explicitly.**

Sandboxes are orthogonal to the rest of the stack. Any layer can wear one, and different layers can use different isolation boundaries. A sandbox does not *do* work. A sandbox limits what the wrapped layer can break.

## Orchestrator

The orchestrator is the conductor acting on the operator's behalf. It reads the goal, splits it into tasks, delegates each task to a harness or sub-orchestrator, and collects the results.

Its defining property: **the orchestrator does not do the work itself.** It coordinates. If your orchestrator writes application code, you have collapsed a layer — and you pay for that collapse later as fragility nobody can explain.

## Harness

The harness is the leaf. A harness combines an *agent* — the LLM doing the thinking — with *environment engineering*: prompts, tools, context, memory, filesystem, and network access. This layer touches reality.

A harness has no children. If you want to give a harness sub-agents, use an orchestrator instead.

## The unlock: orchestrator and harness are the same shape

After I named the four parts, the recursion became clear.

An orchestrator delegates to harnesses. An orchestrator can also delegate to other orchestrators, which delegate to *their* harnesses. The recursion stops at the harness. The harness is the leaf, and the leaf does the real work.

Sandboxes wrap each level independently. The main orchestrator runs in one sandbox. A sub-orchestrator can run in its own sandbox. A harness can share the sandbox of its orchestrator. A harness gets its own sandbox when a sub-task needs full isolation.

```mermaid
---
config:
  flowchart:
    nodeSpacing: 90
---
flowchart LR
    Op([Operator])
    Op --> O1
    subgraph SBX1[Sandbox]
        O1[Orchestrator] --> H1[Harness]
        O1 --> O2
        subgraph SBX2[Sandbox]
            O2[Orchestrator] --> H2[Harness]
        end
    end
```

That diagram is the whole model. The model has four roles. Two roles, orchestrator and harness, are the same recursive shape at different depths. The sandbox is an isolation property that wraps each layer. The operator is you.

## How this model lives in AGRO

AGRO gives me the clearest worked example — see the [AGRO intro docs](/docs/agro/intro) and [AGRO glossary](/docs/glossary) for the full vocabulary:

- **Operator**: me at the keyboard, with the goal.
- **Sandbox**: locally, AGRO uses a Docker container plus isolated git worktrees under `.worktrees/` for parallel tasks. On [Mifune Console](https://console.mifune.dev), each **Brain** or **Hands** node runs as a dedicated cloud VM ([Console nodes docs](/docs/console/nodes)).
- **Orchestrator**: the agent in the first Herdr pane at `/home/sandbox/harness`. The root `AGENTS.md` tells the orchestrator *"do not write application code at the root."* It manages git, the sandbox lifecycle, and the shared agent setup.
- **Harness**: in this post, "harness" means the general leaf execution role. AGRO also uses the narrower term **coding harness** for the agent runtime installed inside the sandbox (Claude Code, Codex, Pi, or Hermes). In AGRO, each bounded `/delegate` worker runs inside your chosen coding harness with a constrained tool list and a focused assignment. This worker layer touches code.

The orchestrator is a harness for *me*. A worker is a harness for the orchestrator. Each layer has the same shape at a different depth, and a sandbox wraps each layer.

Names were the unlock. With the names, I stopped building setups with mysterious bugs. I can now point at the layer that holds the bug.

Do you call every part of your setup "an agent"? Try the four words for a week. Your next setups will be easier to draw. Your current setups will be easier to fix.

## Try it and where to go next

To self-host open-source AGRO locally, install the CLI and initialize the Docker sandbox:

```bash
curl -fsSL https://mifune.dev/install.sh | bash
agro hands create --provider docker --name <name> --docker-socket
```

Walk through the setup in the [AGRO intro docs](/docs/agro/intro) and keep the [AGRO glossary](/docs/glossary) handy as you draw your own stack.

Prefer managed cloud infrastructure instead of maintaining local containers? Run dedicated **Brain** and **Hands** nodes on [Mifune Console](https://console.mifune.dev). Personal accounts start with **12 free hours** on the free tier after access review (no credit card required). Scale with Pay-As-You-Go top-ups from **$10** on [Mifune Console pricing](/pricing).

### Related reading

- [The Brain and Hands model for coding agents](/blog/coding-agent-brain-and-hand)
- [Daily work with AGRO](/blog/daily-work-with-agro)
- [How AGRO embodies compound engineering](/blog/compound-engineering)
- [Containers, microVMs, and VMs: where should an AI agent run?](/blog/containers-microvms-vms)
