---
title: "When to fork a hand on Mifune Console"
date: "2026-11-25"
excerpt: "Rehearse a database migration on a separate VM. Compare a hand fork with a Git worktree and decide which state to keep."
categories: ["AGRO", "AI Infrastructure", "Workflow"]
coverImage: "/blog/coding-agent-brain-and-hand/cover.png"
authors: ["ryan"]
---

Would you trust a migration test if two branches wrote to the same database? A Git worktree separates files. A hand fork also copies the development database on the hand’s disk.

In this example, the **brain** runs the coding agent and keeps the project history. The **hand** runs the app and its database. The brain sends commands over SSH.

The [Docker quickstart](/blog/agro-getting-started) runs both roles on one host. Here we use separate [Mifune Console VMs](/blog/run-agro-on-mifune-console) so a build can exhaust the hand’s RAM while the brain stays available.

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
2. **Quiesce and fork the persistent Hand.** Stop writes and shut down the Hand’s local database cleanly. With your approval, the Brain forks the Hand with `agro node fork <hand> --name migration-test`, copying its disk—including the database files and any credentials stored there.
3. **Migrate the fork alone.** Start each Hand’s database and point each app at its own local copy. Apply the migration and run the new app revision on `migration-test` while leaving the original Hand untouched.

<figure class="not-prose hand-flow" aria-label="Compare the original and migrated invoice">
  <strong>Hand with seeded invoice data</strong>
  <div class="hand-path"><span>Keep original disk</span>Current app and schema</div>
  <div class="hand-path"><span>Fork disk</span>New app and migrated schema</div>
  <div><span>Open the same invoice in both apps</span>Compare the line items, $120 total and Paid status.</div>
</figure>

Open the recorded invoice ID on both hands. Do the line items still match? Does the migrated app still show $120 and **Paid**? If the total matches but the status reads **Unpaid**, you’ve found a regression that a row-count check would miss.

## Git worktrees vs. hand forks for parallel work

A Git worktree gives a worker a separate checkout. It doesn’t copy the database that checkout connects to. I’d use worktrees to write the migration and its tests, then fork the hand when I need both database states side by side.

Give each agent its own hand when tests need independent databases. If the agents can share services, see [the worktree guide](/blog/daily-work-with-agro).

## Dispose of the rehearsal. Pause the workspace you’ll reuse.

If you reject the migration, record the tested revision, the invoice ID, and the expected and observed values in the issue. Then dispose of the fork. If you pursue a fix, use the original as your baseline for another rehearsal.

At the end of the day, pause the original development hand. When you need the seeded database again, resume that hand from the always-on brain.

Use the [node lifecycle commands](/docs/agro/lifecycle-commands) to check the fork’s alias or index before you destroy it.

<figure class="not-prose hand-flow" aria-label="Reuse the original hand and dispose of the rejected fork">
  <strong>Brain stays online</strong>
  <div class="hand-path"><strong>Original hand</strong><span>Pause when idle</span>Seeded database preserved<span>Resume</span>Original workspace ready</div>
  <div class="hand-path"><strong>Migration fork</strong><span>Reject migration</span>Record the invoice discrepancy<span>Dispose of the fork</span></div>
</figure>
