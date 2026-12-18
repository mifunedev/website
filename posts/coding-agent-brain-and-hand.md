---
title: "Brain + Hands starts with two machines"
date: "2026-11-25"
excerpt: "Keep coding agents on an always-on brain VM. Fork a sandbox hand to try a change, dispose of the experiment, and pause the workspace you’ll use again."
categories: ["AGRO", "AI Infrastructure", "Workflow"]
coverImage: "/blog/coding-agent-brain-and-hand/cover.png"
authors: ["ryan"]
---

A coding session should outlive its sandbox. In **AGRO** on **Mifune Console**, the **Brain** is the always-on VM that runs your coding agents and keeps the project history. **Hands** are sandbox VMs that hold the working checkout and dependencies. Agents on the Brain send commands over SSH to build, test, and run the app on a Hand.

Each machine has its own memory and lifecycle. If a build exhausts a Hand’s RAM, the agent on the Brain can still investigate. A **persistent** Hand keeps a data volume, so you can fork the Hand to try a change or pause the Hand for reuse. A **disposable** Hand has no data volume. A disposable Hand runs one task, and you destroy the Hand without pausing or forking. The same agent session can work with the next Hand. You can rehearse a risky database migration on a forked copy. Then you can verify live data side by side before touching your working workspace.

<figure class="not-prose hand-flow" aria-label="Build failure isolation">
  <div><strong>Brain VM · always on</strong>Coding agent and project history</div>
  <span>Run over SSH</span>
  <div><strong>Hand VM · separate memory</strong>Build in the working checkout<span>Build exhausts hand RAM</span></div>
  <span>Failure stays on the hand</span>
  <div><strong>Agent can investigate on the brain</strong></div>
</figure>

The names come from Anthropic’s research on [Scaling Managed Agents: Decoupling the brain from the hands](https://www.anthropic.com/research/managed-agents). In that model, the brain is Claude and its harness. The hands are the tools and sandboxes Claude uses.

| Layer | Role in AGRO + Mifune Console | What it isolates | Lifecycle |
|---|---|---|---|
| **Brain** | Always-on VM running coding agents, Herdr, and project history | Agent sessions and orchestration from build crashes | Stays online; controls Hands over SSH |
| **Persistent Hand** | Sandbox VM with a data volume for checkouts, builds, and local services | Heavy compute, RAM, and disk state from the Brain | Create, fork, pause, resume, destroy |
| **Disposable Hand** | Ephemeral sandbox VM with no data volume | One-off builds or test runs | Create, run, destroy (cannot pause or fork) |
| **Git worktree** | Extra working checkout on an existing Hand | Source files and branches only (shared database and services) | Create and remove inside a Hand |
| **Hand fork** | Full disk copy of a running persistent Hand | Files, dependencies, and local database state side by side | Fork, test, then destroy or promote |

## Rehearse a database migration on a fork

A migration can finish successfully and still mark a paid invoice as unpaid. Suppose you’re changing how your app stores payment status:

1. **Record a baseline.** Pick a paid invoice in the Hand’s seeded development database. Open the invoice in the app. Record its ID, line items, and $120 total so you have an exact check after the migration.
2. **Quiesce and fork the persistent Hand.** Stop writes and shut down the Hand’s local database cleanly. With your approval, the Brain forks the Hand with `agro hands fork <hand> --name migration-test`, copying its disk—including the database files and any credentials stored there.
3. **Migrate the fork alone.** Start each Hand’s database and point each app at its own local copy. Apply the migration and run the new app revision on `migration-test` while leaving the original Hand untouched.

AGRO manages Hands on Mifune Console or exe.dev; see the [AGRO lifecycle commands](/docs/agro/lifecycle-commands) and [Brain and hands docs](/docs/console/nodes#brain-and-hands) for the full command reference.

<figure class="not-prose hand-flow" aria-label="Compare the original and migrated invoice">
  <strong>Hand with seeded invoice data</strong>
  <div class="hand-path"><span>Keep original disk</span>Current app and schema</div>
  <div class="hand-path"><span>Fork disk</span>New app and migrated schema</div>
  <div><span>Open the same invoice in both apps</span>Compare the line items, $120 total and Paid status.</div>
</figure>

Open the recorded invoice ID on both hands. Do the line items still match? Does the migrated app still show $120 and **Paid**? If the total matches but the status reads **Unpaid**, you’ve found a regression that a row-count check would miss.

## Git worktrees vs. hand forks for parallel work

A Git worktree gives a worker a separate checkout. It doesn’t copy the database that checkout connects to. I’d use worktrees to write the migration and its tests, then fork the hand when I need both database states side by side.

AGRO’s current guide assigns separate hands to parallel agents on the same project. One workflow I’d try has an advisor in Herdr delegate edits to workers on the brain. Each worker uses its own worktree on a shared hand. Workers can build and test in those worktrees. The advisor queues final verification in the repo’s primary checkout and checks each integrated commit in turn. On a small hand, running one heavy job at a time leaves room for workers to keep editing. For more on sizing and orchestrating Hands, see the [Brain and hands docs](/docs/console/nodes#brain-and-hands).

## Dispose of the rehearsal. Pause the workspace you’ll reuse.

If you reject the migration, record the tested revision, the invoice ID, and the expected and observed values in the issue. Then dispose of the fork. If you pursue a fix, use the original as your baseline for another rehearsal.

At the end of the day, pause the original development hand. When you need the seeded database again, resume that hand from the always-on brain.

```bash
agro hands fork <hand> --name migration-test
agro hands pause <hand>
agro hands resume <hand>
agro hands destroy migration-test --yes
```

<figure class="not-prose hand-flow" aria-label="Reuse the original hand and dispose of the rejected fork">
  <strong>Brain stays online</strong>
  <div class="hand-path"><strong>Original hand</strong><span>Pause when idle</span>Seeded database preserved<span>Resume</span>Original workspace ready</div>
  <div class="hand-path"><strong>Migration fork</strong><span>Reject migration</span>Record the invoice discrepancy<span>Dispose of the fork</span></div>
</figure>

## Start with Brain + Hands

To try Brain + Hands on hosted VMs, evaluate **Mifune Console** with **12 free hours**—no credit card required, and Pay-As-You-Go from `$10` afterward. See [Mifune Console pricing](/pricing), walk through [Run AGRO on Mifune Console](/blog/run-agro-on-mifune-console), or check the [Brain and hands docs](/docs/console/nodes#brain-and-hands).

To self-host AGRO locally on your own machine, install AGRO directly:

```bash
curl -fsSL https://mifune.dev/install.sh | bash
```

Then read the [AGRO docs](/docs/agro/intro) or follow [Get started with AGRO](/blog/agro-getting-started).
