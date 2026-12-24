---
title: "How AGRO embodies compound engineering"
date: "2026-06-04"
excerpt: "A name finally landed on a habit of the harness: each fix makes the next fix easier. Here is where that habit lives in the code, and how it can go wrong."
categories: ["AGRO", "Agents", "Compound Engineering", "AI Engineering"]
coverImage: "/blog/compound-engineering/cover.png"
authors: ["ryan"]
---

> **Note**
>
> Updated on 2026-10-08. Open Harness is now AGRO. This post uses the current names and commands.

A few weeks ago, I read [Every's compound-engineering guide](https://every.to/guides/compound-engineering). The guide gave a name to a practice that I had built without a name. That discovery deflated me a little. The guide states the core idea: **"each unit of engineering work should make subsequent units easier—not harder."** Most codebases drift the other way. Each feature adds complexity. The more you ship into a codebase, the worse the codebase gets.

I read the line and thought: compound engineering is the entire point of **AGRO**. Compound engineering is not a feature to tack onto the harness. That constraint already shapes every file in the harness.

This post skips abstract philosophy and walks through compound engineering inside AGRO. Four mechanisms make each session improve the next: dated memory, built-in safety nets, regression guardrails, and parallel orchestration. Two documented failure modes can derail the loop: codified wrong lessons and context bloat. I want to be useful, not breathless.

## A note on the name

Credit goes to Kieran Klaassen at Every for the term. The first essay appeared in August 2025 with the title "My AI Had Already Fixed the Code Before I Saw It." That essay spelled the term **"compounding engineering"**. The essay defined the term as "building self-improving development systems where each iteration makes the next one faster, safer, and better." Every's guide later made "compound engineering" the standard spelling. One line stayed with me: *"AI engineering makes you faster today. Compounding engineering makes you faster tomorrow, and each day after."*

The guide also puts a number on the discipline. About **half** of engineering time goes to features. The other **half** goes to improvements of the development process itself: review agents, documented patterns, and test generators. People skip that fifty-fifty split. The structure of the harness centers on that split.

## Where compound engineering lives in AGRO

AGRO gives a coding agent an isolated Docker sandbox, and an orchestrator manages that sandbox. The four mechanisms below turn "each unit of work improves the harness" into code and workflow rules. Direct repository pointers let you check each claim.

| Mechanism | What it enforces | Where it lives in AGRO |
| --- | --- | --- |
| **Dated memory** | Captures proven lessons and graduates each to one explicit outcome | [`.agro/memories/MEMORY.md`](https://github.com/mifunedev/agro/blob/v0.18.1/.agro/memories/MEMORY.md), [`.agro/memories/AGENTS.md`](https://github.com/mifunedev/agro/blob/v0.18.1/.agro/memories/AGENTS.md), and `prd.md` `## Lessons` |
| **Safety nets** | Splits advisor verification from bounded workers and gates destructive teardown | [`/delegate`](https://github.com/mifunedev/agro/blob/v0.18.1/.agro/skills/delegate/SKILL.md) and root [`AGENTS.md`](https://github.com/mifunedev/agro/blob/v0.18.1/AGENTS.md) (`agro destroy`) |
| **Regression guardrails** | Blocks critics from deleting load-bearing harness paths without an override | AGRO harness audit/skill checks and root [`AGENTS.md`](https://github.com/mifunedev/agro/blob/v0.18.1/AGENTS.md) rules |
| **Parallel orchestration** | Runs plan stories in dependency waves (max 5 workers per wave) with isolated worktrees | [`/delegate`](https://github.com/mifunedev/agro/blob/v0.18.1/.agro/skills/delegate/SKILL.md) and `/worktrees` |

### Dated memory

A session that finishes work worth remembering writes a dated entry to [`.agro/memories/MEMORY.md`](https://github.com/mifunedev/agro/blob/v0.18.1/.agro/memories/MEMORY.md). Each entry states an action and the evidence behind that action. A lesson graduates through the `## Lessons` section of the task plan at `.agro/tasks/<slug>/prd.md`. Each lesson receives one outcome: a PR fix, a proposed follow-up issue for the operator, or a drop with a reason. Agents never create follow-up issues autonomously.

Any lesson a command can prove becomes a test, and the [memory contract](https://github.com/mifunedev/agro/blob/v0.18.1/.agro/memories/AGENTS.md) enforces those rules. That turns Klaassen's advice into an operational checklist: teach the harness instead of repeating the work yourself. The session that produced *this* post left a lesson in memory about this post—the loop closed on itself.

### Safety nets instead of review processes

The [`/delegate`](https://github.com/mifunedev/agro/blob/v0.18.1/.agro/skills/delegate/SKILL.md) skill splits a task between one advisor and bounded workers. A worker never accepts its own result; the advisor runs every acceptance check before accepting the work.

The sandbox lifecycle follows the same shape. `agro node destroy` prompts before deleting the home volume, and the root [`AGENTS.md`](https://github.com/mifunedev/agro/blob/v0.18.1/AGENTS.md) permits `agro destroy` only for teardown that the operator explicitly authorizes. You cannot forget these gates, because the workflow runs straight into them.

### Regressions become permanent guardrails

One story captures the rule. A cleanup pass once judged six skills to be indefensible and deleted all six: `ralph`, `prd`, `harness-audit`, `skill-lint`, `delegate`, and `strategic-proposal`. The orchestrator depended on every one of them.

The fix was not "be more careful." The fix was a tracked list of load-bearing paths enforced by AGRO's harness audit checks and root [`AGENTS.md`](https://github.com/mifunedev/agro/blob/v0.18.1/AGENTS.md) rules. A critic may not propose deleting a listed path without an explicit override. The list grows over time, so the harness gets *more* stable over time, not less.

### Parallel and long-running orchestration

Every's guide recommends "long-running orchestration." In AGRO, that advice maps to the [`/delegate`](https://github.com/mifunedev/agro/blob/v0.18.1/.agro/skills/delegate/SKILL.md) skill. The skill runs the stories of a plan as bounded workers in dependency waves, with at most 5 workers per wave.

Parallel workers each receive an isolated git worktree so two workers never share one checkout, while single-story work may stay in the main checkout per `/worktrees`. For a walkthrough of how those waves run day to day, see [Daily work with AGRO](/blog/daily-work-with-agro).

All four mechanisms share one shape: each makes the harness better at its next task. None of the four is a feature for the end user. Together, they are the other half of the fifty-fifty split.

## Two failure modes the hype skips

Compound engineering has failure modes. They are well documented, and denying them would be dishonest.

### 1. A codified wrong lesson

A self-improving harness that learns the wrong lesson improves in the wrong direction, fast. A bad rule in memory does not stay idle—every future run inherits it.

AGRO puts two gates *between* observation and codification. A lesson must survive the graduation step before the lesson becomes a default. A worker result must survive the advisor's verification before that result ships.

### 2. Context bloat

Instruction sets grow until the instructions turn into noise, and every run drags more unpruned guidance. The lean-context principle from Every's guide addresses that exact risk. AGRO answers it with the principle stated in the root `AGENTS.md`: **"Prefer ambitious outcomes and simple systems. Do not preserve complexity because it already exists."**

The honest test came while I wrote this post. The natural move was to add a new `compound-engineering` rule file to the harness so the philosophy became a default. I did not add it.

The concept only *names* mechanisms the harness already enforces, so a rule file would duplicate them and add load-bearing text that earns nothing. Instead, the concept lives in an in-repo wiki note and in this post, not in another always-loaded instruction. Refusing to add that file is the principle at work: a harness that compounds must be able to refuse its own growth.

## Try it and where to go next

Do you want to see compound engineering as running code instead of a manifesto? AGRO is open source, and you can install the CLI and bootstrap a local Docker sandbox in two commands:

```bash
curl -fsSL https://mifune.dev/install.sh | bash
agro node create --provider docker --name <name> --profile brain
```

Walk through the [installation guide](/docs/agro/installation) or jump straight to the [quickstart](/docs/agro/quickstart). Read the root `AGENTS.md` and the files in `.agro/memories/`, then look at what the agent leaves behind after a session. That residue is the whole idea.

To run long-running, multi-wave `/delegate` sessions without tying up a laptop, use [Mifune Console](https://console.mifune.dev). Mifune Console hosts AGRO on managed **Brain** and **Hands** nodes; see the [Console nodes docs](/docs/console/nodes). Personal accounts start with **12 free hours** on the free tier after access review, with no credit card required. Scale with Pay-As-You-Go top-ups starting from **$10** on [Mifune Console pricing](/pricing).

### Related reading

- [Daily work with AGRO](/blog/daily-work-with-agro)
- [Tokenmaxxing is how you build the harness, not how you measure the work](/blog/tokenmaxxing-openharness)
- [The Brain and Hands model for coding agents](/blog/coding-agent-brain-and-hand)
- [Getting started with AGRO](/blog/agro-getting-started)

The code was never the point. The point is the harness that writes the next code.
