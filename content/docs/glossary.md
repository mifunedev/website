---
title: "Glossary"
---

# Glossary

This page defines the terms that the AGRO pages and the Console pages use. Each entry links to the page that owns the term.

- **`agro` CLI** — The one command for the node lifecycle. `agro node` is the noun of each node verb, for example `agro node create` or `agro node destroy`. See [Lifecycle commands](/docs/agro/lifecycle-commands).

- **coding harness** — The agent interface that runs in the sandbox, for example Claude Code, Codex, or Pi. You choose the coding harness. Run `agro harness install <id>` to install one. See [Harnesses overview](/docs/agro/harnesses/overview).

- **app alias** — The alias in the app URL of a node. The app alias is the custom alias of the node, or the generated alias when the node has no custom alias. See [Edit alias](/docs/console/nodes#edit-alias).

- **app domain** — The domain of the app URLs: `mifune.app`. The Console, each tool hostname, and each SSH name stay on `mifune.dev`. See [Apps](/docs/console/apps).

- **app URL** — The web address of the app of a node: `https://<alias>.mifune.app`. The app URL is private until an `admin` publishes the app. Only the operators and the admins of the organization of the node can open a private app URL. See [Apps](/docs/console/apps).

- **base** — The profile for build and test runs. A docker base has no sshd, no `agro` CLI, and no host Docker socket. A console base is a hand without the `agro` CLI. It keeps sshd and Docker. Production Mifune Console v1.29.0 refuses `--profile base`, so a console base needs a later console release. See [Lifecycle commands](/docs/agro/lifecycle-commands#profiles).

- **brain** — The docker profile for a hand with a workspace, a harness, and the host Docker socket. The socket gives host root. Only the host creates a brain, with `agro node create --provider docker --name <brain> --profile brain`. See [Lifecycle commands](/docs/agro/lifecycle-commands#profiles).

- **control plane** — The `.agro/` directory. The control plane holds the `agro` CLI package, the lifecycle scripts, the skills, the hooks, and the task plans. See [`.agro/` directory layout](/docs/agro/agro-directory-layout).

- **cron** — A Markdown file in `crons/` that declares a schedule. The cron runtime sends the body of the file to the agent as a prompt. See [Introduction](/docs/agro/intro).

- **cron runtime** — The service that reads `crons/*.md` and fires each cron on its schedule. In the sandbox, systemd runs the cron runtime as `agro-cron.service`. See [Introduction](/docs/agro/intro).

- **custom domain** — A subdomain that you own, for example `app.example.com`, that serves the published app of a node. An `admin` attaches the custom domain and proves ownership with a TXT record. A CNAME record sends the traffic to `fallback.mifune.app`. See [Custom domains](/docs/console/custom-domains).

- **generated alias** — The alias that the Console gives each new node, for example `quiet-cedar-p4m8xk`. The generated alias keeps working after you claim a custom alias. See [Edit alias](/docs/console/nodes#edit-alias).

- **hand** — The default docker profile: the dev environment, with sshd and the `agro` CLI and no host Docker socket. See [Lifecycle commands](/docs/agro/lifecycle-commands#profiles).

- **held alias** — The alias of a destroyed node. The app URL of a held alias returns `404 unknown_host`, and no other organization can claim the alias. See [Destroy](/docs/console/nodes#destroy).

- **Herdr** — The interactive terminal workspace for agents in the sandbox. Run `agro tool install herdr`, then run `herdr`. See [Herdr](/docs/agro/integrations/herdr).

- **home volume** — The one mount at `/home/sandbox`. The home volume holds the agent logins, the installs, and the workspace at `/home/sandbox/harness`. `agro node pause` keeps the home volume. `agro node destroy` deletes the home volume unless you add `--keep-volume`. See [Installation](/docs/agro/installation).

- **hook** — A script in `.agro/hooks/` that runs before each tool call. A hook can deny a tool call, for example an environment dump. See [Security considerations](/docs/agro/security-considerations).

- **orchestrator** — The agent in the first Herdr pane at `/home/sandbox/harness`. The orchestrator manages git, the sandbox lifecycle, and the shared agent setup. See [Introduction](/docs/agro/intro).

- **platform admin** — A Mifune administrator of the Console platform. A platform admin acts across all organizations. A platform admin can take down an app. The `admin` role of an organization is a different role. See [Limits and abuse](/docs/console/apps#limits-and-abuse).

- **profile** — The role of a docker node: `base`, `hand`, or `brain`. The flag `--profile` of `agro node create --provider docker` sets the profile. The default profile is `hand`. See [Lifecycle commands](/docs/agro/lifecycle-commands#profiles).

- **promotion** — The Console action that moves the app of a node to a fork of the node. The app URL and each custom domain of the app then serve the fork. Each tool hostname and the SSH name stay on the source node. An `admin` promotes an app. See [Promote a fork](/docs/console/nodes#promote-a-fork).

- **publish** — The Console action that makes an app URL public. An `admin` publishes an app. Publish opens no port of the VM. See [Publish the app](/docs/console/apps#publish-the-app).

- **published app** — An app that each visitor can open without a Console sign-in. The **Apps** card shows the **Public** badge. An `operator` or an `admin` can unpublish the app. See [Publish the app](/docs/console/apps#publish-the-app).

- **registry entry** — The host directory `${AGRO_HOME:-~/.agro}/sandboxes/<name>/`. The registry entry holds the settings, the secrets, and the generated Compose files of one sandbox. See [`.agro/` directory layout](/docs/agro/agro-directory-layout).

- **retired alias** — An alias that a rename replaced. A retired alias stops working for good, and no one can claim it again. See [Edit alias](/docs/console/nodes#edit-alias).

- **sandbox** — The Docker container where the agent works. A sandbox is a node of any profile, and the CLI noun is `node`. The sandbox keeps the agent, its tools, and its logins off your host. See [Introduction](/docs/agro/intro).

- **skill** — A shared procedure in `.agro/skills/`. Each coding harness reads the same skills through provider links, for example `.claude/skills` and `.agents/skills`. See [`.agro/` directory layout](/docs/agro/agro-directory-layout).

- **taken-down app** — An app that a platform admin took down for abuse. A taken-down app is not public, and no one can publish it until a platform admin clears the takedown. See [Limits and abuse](/docs/console/apps#limits-and-abuse).

- **task plan** — The files of one task in `.agro/tasks/`. `prd.md` holds the plan, and `prd.json` holds the story state. See [`.agro/` directory layout](/docs/agro/agro-directory-layout).

- **tool hostname** — The hostname of a browser tool of a node on `mifune.dev`: `<alias>-terminal`, `<alias>-editor`, or `<alias>-t3`. A tool hostname always needs a Console sign-in. See [Connect to a node](/docs/console/connect).

- **worktree** — An isolated branch checkout in `.worktrees/`. See [`.agro/` directory layout](/docs/agro/agro-directory-layout).
