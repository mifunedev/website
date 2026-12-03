---
title: "Glossary"
---

# Glossary

This page defines the terms that the AGRO pages use. Each entry links to the page that owns the term.

- **`agro` CLI** — The one command for the sandbox lifecycle. `agro` creates, starts, stops, and removes each sandbox. See [Lifecycle commands](/docs/agro/lifecycle-commands).

- **`agro sandbox create`** — The verb that creates a brain. Run `agro sandbox create [name]`. `agro sandbox install docker` stays an alias for one release. Add `--docker-socket` to give the brain the Docker socket. See [Lifecycle commands](/docs/agro/lifecycle-commands).

- **`agro shell`** — The one shell verb for brains and hands. `agro shell [name] [--provider console|exedev|docker]` opens a login shell as `sandbox`. In a brain, the shell starts in the harness folder. In a hand, the shell starts in `~`. See [Lifecycle commands](/docs/agro/lifecycle-commands).

- **brain** — The node that holds your projects and history and creates hands. Each brain owns its home volume and the network `agro-net-<id>`. When the brain has hands, `agro destroy` refuses. `agro destroy --with-hands` destroys the brain and its hands. See [Lifecycle commands](/docs/agro/lifecycle-commands).

- **coding harness** — The agent interface that runs in the sandbox, for example Claude Code, Codex, or Pi. You choose the coding harness. Run `agro harness install <id>` to install one. See [Harnesses overview](/docs/agro/harnesses/overview).

- **control plane** — The `.agro/` directory. The control plane holds the `agro` CLI package, the lifecycle scripts, the skills, the hooks, and the task plans. See [`.agro/` directory layout](/docs/agro/agro-directory-layout).

- **cron** — A Markdown file in `crons/` that declares a schedule. The cron runtime sends the body of the file to the agent as a prompt. See [Introduction](/docs/agro/intro).

- **cron runtime** — The service that reads `crons/*.md` and fires each cron on its schedule. In the sandbox, systemd runs the cron runtime as `agro-cron.service`. See [Introduction](/docs/agro/intro).

- **hand** — A node that a brain creates and manages through `agro hands`. A hand joins only the network of its brain. The hand profile is `sandbox`, the default, or `agro`. The `sandbox` profile is bare. The `agro` profile has AGRO installed. See [Lifecycle commands](/docs/agro/lifecycle-commands).

- **harness folder** — The AGRO checkout at `~/.agro/workspaces/harness`. See [Lifecycle commands](/docs/agro/lifecycle-commands).

- **Herdr** — The interactive terminal workspace for agents in the sandbox. Run `agro tool install herdr`, then run `herdr`. See [Herdr](/docs/agro/integrations/herdr).

- **home volume** — The one mount at `/home/sandbox`. The home volume holds the agent logins, the installs, and the harness folder at `~/.agro/workspaces/harness`. `agro stop` keeps the home volume. `agro destroy` deletes the home volume. See [Installation](/docs/agro/installation).

- **hook** — A script in `.agro/hooks/` that runs before each tool call. A hook can deny a tool call, for example an environment dump. See [Security considerations](/docs/agro/security-considerations).

- **node** — A machine where AGRO runs. Each node has an `id`, a `name`, a `provider`, and a `role`. The `id` is stable. The `provider` is `docker`, `console`, or `exedev`. The `role` is `brain` or `hand`. See [Lifecycle commands](/docs/agro/lifecycle-commands).

- **orchestrator** — The agent in the first Herdr pane at `~/.agro/workspaces/harness`. The orchestrator manages git, the sandbox lifecycle, and the shared agent setup. See [Introduction](/docs/agro/intro).

- **registry entry** — The host directory `${AGRO_HOME:-~/.agro}/sandboxes/<name>/`. The registry entry holds the settings, the secrets, and the generated Compose files of one sandbox. See [`.agro/` directory layout](/docs/agro/agro-directory-layout).

- **sandbox** — The Docker container where the agent works. The sandbox keeps the agent, its tools, and its logins off your host. See [Introduction](/docs/agro/intro).

- **skill** — A shared procedure in `.agro/skills/`. Each coding harness reads the same skills through provider links, for example `.claude/skills` and `.agents/skills`. See [`.agro/` directory layout](/docs/agro/agro-directory-layout).

- **task plan** — The files of one task in `.agro/tasks/`. `prd.md` holds the plan, and `prd.json` holds the story state. See [`.agro/` directory layout](/docs/agro/agro-directory-layout).

- **worktree** — An isolated branch checkout in `.worktrees/`. See [`.agro/` directory layout](/docs/agro/agro-directory-layout).
