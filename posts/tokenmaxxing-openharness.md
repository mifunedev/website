---
title: "Tokenmaxxing is how you build the harness, not how you measure the work"
date: "2026-06-16"
excerpt: "Tokenmaxxing is a bad leaderboard metric, but a strong harness pattern: spend frontier tokens on specs and critique, then route execution to Pi or Hermes."
categories: ["AGRO", "Agents", "AI Engineering", "Tokenmaxxing", "Model Routing"]
coverImage: "/blog/tokenmaxxing-openharness/cover.png"
authors: ["ryan"]
---

> **Note**
>
> Updated on 2026-10-08. Open Harness is now AGRO. This post uses the current names and commands.

Tokenmaxxing now gets the hangover treatment. A few months ago, the same behavior looked like aggressive AI adoption. Now the press writes the behavior up as runaway cost. [Pylon's bill jumped into enterprise pricing](https://www.businessinsider.com/pylon-ceo-tokenmaxxing-era-coming-to-end-ai-spend-limits-2026-6). [Fortune called tokenmaxxing a bad ROI metric](https://fortune.com/2026/05/28/tokenmaxxing-is-dead-companies-didnt-get-the-roi-from-ai-they-wanted-to-see/). [WSJ covered the companies that treated tokenmaxxing as survival](https://www.wsj.com/cio-journal/why-some-companies-say-ai-tokenmaxxing-is-key-to-survival-e699a128). [Satya Nadella admitted that the habit is addictive](https://www.windowscentral.com/artificial-intelligence/microsoft-ceo-satya-nadella-says-ai-tokenmaxxing-is-costly-im-a-tokenmaxxer-too-its-addictive).

The obvious lesson: tokens are not output. A leaderboard that rewards the person with the most burned model context is a speedometer on the wrong machine. It tells you that activity happened, not whether the spec improved, whether the code survived review, or whether the next run got easier.

But the opposite lesson is also wrong. "Tokenmaxxing is dead" becomes nonsense if the phrase means "stop spending frontier tokens." The useful version is narrower. Spend the expensive tokens where the tokens improve the harness, not where the tokens become the scoreboard.

For engineers building agent workflows, **AGRO** puts that rule into a five-part routing split. Use Codex `xhigh` for comparison, Pi for implementation, and Hermes for memory-heavy workflows. Use Claude for audit and durable memory, and Haiku-class models for bounded cleanup.

Self-host open-source AGRO via the [AGRO intro docs](/docs/agro/intro) (`curl -fsSL https://mifune.dev/install.sh | bash`). You can also run persistent **Brain** and **Hands** nodes on [Mifune Console](https://console.mifune.dev). Personal accounts get 12 free hours on the free tier (no credit card required). Pay-As-You-Go top-ups start from $10 on [Mifune Console pricing](/pricing).

## Bad tokenmaxxing

Bad tokenmaxxing is easy to recognize, because the unit of celebration is consumption.

How many tokens did the team burn? How many prompts did each engineer send? How many seats are active? How many generated lines landed? These operational counters have a use, but the counters are terrible success metrics. The counters invite a familiar mistake: a build system judged by CPU minutes instead of shipped, tested behavior.

For agentic engineering, raw token burn misleads even more. A bad agent can spend a fortune on a walk through the repo. The bad agent rewrites the same file and asks a bigger model to summarize its own confusion. A good harness spends a small amount of frontier context to reject a weak plan before any code exists. Then the good harness gives the repetitive work to a cheaper or more project-specific executor.

The difference is not thrift. The difference is the place where the intelligence compounds.

```mermaid
---
config:
  flowchart:
    nodeSpacing: 160
---
flowchart TB
  subgraph Bad["Bad tokenmaxxing"]
    B1["Token burn"] --> B2["Activity dashboard"]
    B2 --> B3["More prompts"]
    B3 --> B4["Same weak loop"]
    B4 --> B1
  end

  subgraph Good["Good tokenmaxxing"]
    G1["Frontier reasoning"] --> G2["Better spec"]
    G2 --> G3["Cheaper execution"]
    G3 --> G4["Audit and memory"]
    G4 --> G5["Sharper harness"]
    G5 --> G2
  end

  B2 -. "measures consumption" .-> G2
  B4 -. "break the loop" .-> G1
```

## Good tokenmaxxing

Good tokenmaxxing is frontier comparison that improves a custom harness.

Use the strongest model while the shape of the work is still plastic. In that phase, the model names the problem, compares plans, and finds hidden assumptions. The model writes the acceptance criteria. Adversarial critics attack the spec before the repo must carry the spec. Those tokens do not buy output volume. Those tokens buy fewer bad branches.

AGRO treats Codex `xhigh` this way. I want Codex `xhigh` in the comparison path: ideation, brainstorming, plan comparison, plan shaping with the `/prd` skill, and spec critique. Codex `xhigh` is good at holding multiple possible plans in tension. Codex `xhigh` can also say which plan is simpler. That expensive step belongs upstream of the work.

After that step, more and more implementation should flow through the harness that I build. Implementation should not flow through an endless manual conversation with the frontier model.

## The AGRO split

AGRO is not an enterprise token-governance product, and this post is not a vendor ranking. AGRO is a per-repo developer harness that runs locally or on [Mifune Console](https://console.mifune.dev) Brain and Hands nodes—one isolated project workspace at a time. The useful question is not "which model wins?" The useful question is "which part of the workflow should carry the most expensive reasoning?"

For this repo, the split has five parts (see the [model selection guide](/docs/model-selection) for full routing criteria):

| Stage | Model or harness | Job | Install or boundary |
| --- | --- | --- | --- |
| Comparison and spec | Codex `xhigh` | Ideation, plan comparison, `/prd` shaping, spec critique | Upstream before code commitment |
| Implementation | Pi | Project-specific coding loop, task tracking, background monitors | Opt-in harness (none installed at boot) |
| Memory workflows | Hermes | Persistent memory, self-improving skills, scheduled and chat ops | Opt-in via `agro harness install hermes` |
| Audit and memory | Claude | High-confidence review, context compression, durable memory | Fresh-context audit before PR leaves draft |
| Bounded cleanup | Haiku-class models | Summaries, formatting, changelog drafts, mechanical copy | Narrow input and output with cheap verification |

### Codex xhigh for comparison

Codex `xhigh` belongs before commitment, while a change of mind still costs little. Use it to generate alternative plans, critique the plan you like, tighten the spec, and decide whether the task belongs in the harness at all.

### Pi for implementation

Pi is the main coding harness when implementation behavior matters. It holds the project-specific loop: planning mode, task tracking, background monitors, statusline context, Codex usage visibility, and fallback model paths. When you want to teach the project how it likes work done, Pi is the place to accumulate that behavior.

### Hermes for memory-heavy workflows

Hermes is optional, and Hermes is the right primary harness for memory-heavy operator workflows. AGRO installs no coding harness at boot, and Hermes is no exception. See the [AGRO harnesses overview](/docs/agro/harnesses/overview) and [AGRO lifecycle commands](/docs/agro/lifecycle-commands) for harness setup, or [first sandbox and agent auth](/blog/first-sandbox-agent-auth) for initial container auth. Install Hermes explicitly with:

```bash
agro harness install hermes
```

Some workflows want persistent memory, self-improving skills, scheduled automation, or Slack and chat operator surfaces. Hermes has a native shape for those workflows. Hermes is not "better than Pi"; Hermes has a different center of gravity.

### Claude for audit and memory

In this harness, I still trust Claude for audit, compound, compress, eval, and high-confidence review passes:

- Turns session evidence into durable memory.
- Checks whether a change made the harness better.
- Compresses context and keeps the load-bearing parts.
- Runs the high-confidence audit loop before a PR leaves draft.

### Haiku-class models for cleanup

Cleanup means summaries, formatting, low-risk polish, changelog drafts, small transformations, and mechanical copy passes. Some tasks have a narrow input, a narrow output, and a cheap verification step. Those tasks should not rent the biggest brain in the building.

That split can change. That split should change. A harness that cannot route work differently as the tools improve is not a harness. That harness is a habit.

```mermaid
flowchart TD
  T["New work"] --> Q{"What kind of work?"}

  Q -->|"Shape the problem"| C["Codex xhigh"]
  C --> S["Compare and critique"]
  S --> R["Critic-gated spec"]

  R --> P{"Route the work"}

  P -->|"Implementation"| PI["Pi"]
  P -->|"Memory workflow"| HE["Hermes"]
  P -->|"Bounded cleanup"| SM["Small model"]

  PI --> A["Claude audit"]
  HE --> A
  SM --> A

  A --> E["Eval and review"]
  E --> M["Durable memory"]
  M --> Q
```

## Where the tokens should go

The expensive model should make the next cheaper run better.

I care about this rule most. Spend frontier tokens on the spec, the critique, the comparison, and the harness behavior that survives the session. Do not spend frontier tokens to inflate a dashboard. Do not spend frontier tokens to make a leaderboard feel alive. An internal graph can reward "AI usage" without proof that the work got safer, clearer, or easier to repeat. Do not spend frontier tokens for that graph.

The practical loop has five steps:

1. Use frontier context to compare approaches.
2. Turn the selected approach into a critic-gated spec.
3. Route implementation through the project harness.
4. Audit the result with a fresh context.
5. Promote the durable lesson back into the harness.

That loop is the tokenmaxxing worth keeping. The tokens disappear, but the harness stays sharper than before.

## Where this leaves AGRO

The right endpoint is not a team that burns more tokens each week. The right endpoint is a harness with less need for heroic frontier sessions, because the harness absorbed the last sessions.

Codex `xhigh` should raise the quality of the comparison and the spec. Pi or Hermes should absorb the project-specific implementation loop. Claude should keep the audit and memory process honest. Smaller models should take the cheap, bounded work.

I want this version of tokenmaxxing. The goal is not maximum token burn as a metric. The goal is to spend the best tokens where those tokens make the harness better at spending the next tokens.

## Where to go next

To run the AGRO routing split on your own machine, self-host open-source AGRO with a single command. Follow the [AGRO intro docs](/docs/agro/intro) for setup:

```bash
curl -fsSL https://mifune.dev/install.sh | bash
```

If you want persistent cloud sandboxes without managing host infrastructure, start on [Mifune Console](https://console.mifune.dev). Mifune Console gives you persistent **Brain** nodes (your projects, history, and orchestration) and **Hands** nodes (isolated worker sandboxes for builds and agent runs). Personal accounts start with **12 free hours** on the free tier after access review (no credit card required). Scale with Pay-As-You-Go top-ups from **$10** on [Mifune Console pricing](/pricing).

Continue reading:

- [Getting started with AGRO](/blog/agro-getting-started)
- [Daily work with AGRO](/blog/daily-work-with-agro)
- [Compound engineering](/blog/compound-engineering)
- [Your first AGRO sandbox and agent auth](/blog/first-sandbox-agent-auth)
- [AGRO model selection guide](/docs/model-selection)
- [AGRO harnesses overview](/docs/agro/harnesses/overview)
