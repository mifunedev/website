---
title: "Sign in to GitHub, Claude Code, Pi and Hermes on an AGRO brain"
date: "2026-07-06"
excerpt: "Choose an agent, verify your login and learn which credentials stay with the brain when you replace a hand."
categories: ["AGRO", "Auth", "Developer Guide"]
coverImage: "/blog/first-sandbox-agent-auth/cover.png"
authors: ["ryan"]
---

Your agent login and your GitHub login serve different purposes. The first lets your agent use a model. The second lets you work with private repositories and pull requests.

Start in your **brain**. If you need one, follow the [Docker quickstart](/blog/agro-getting-started). For a hosted VM, use the [Console guide](/blog/run-agro-on-mifune-console) for installation.

Run the examples below inside the Docker brain. Choose only the services you need. The local demo works without any of these logins.

## GitHub CLI (`gh`)

For repository work, sign in with the account you plan to use. Choose HTTPS and browser login at the prompts if you want Git to use your GitHub CLI credentials.

```bash
gh auth login
gh auth setup-git
gh auth status
```

Check the account and host in the output before you push. If you use SSH for Git, follow the [GitHub integration guide](/docs/agro/integrations/github). The SSH key that connects your brain to a hand serves a separate purpose.

## Claude Code

The Docker quickstart installs Claude Code during brain creation. If you chose another harness, run `agro harness install claude` first.

```bash
claude auth login
claude auth status
```

Complete the browser login and confirm the account in the status output.

## Pi

```bash
agro harness install pi
pi
```

Inside Pi, enter `/login` and select your provider. If the browser needs a callback on `localhost:1455`, forward that port from the container. See [Pi authentication](/docs/agro/harnesses/pi#authentication) for the connection options.

## Hermes

Install Hermes from your workspace. Use the same Hermes home for setup and later sessions. For the default brain workspace from the Docker quickstart, run these commands.

```bash
cd ~/.agro/workspaces/harness
export HERMES_HOME="$PWD/.hermes"
agro harness install hermes
hermes setup
hermes doctor
```

Select the provider in `hermes setup`. For Nous Portal OAuth, use `hermes setup --portal`. In a new shell, set `HERMES_HOME` to the same directory before you start Hermes. See the [Hermes guide](/docs/agro/harnesses/hermes) if you already have a different Hermes home.

## Which logins survive?

The Docker brain keeps its home in a volume at `/home/sandbox`. Treat that volume as sensitive. The volume can contain private keys, tokens, agent history and project files.

| Action | What happens to your credentials |
| --- | --- |
| Pause and resume the brain | The same home volume holds your logins. |
| Recreate the brain with the same home | The credentials stay in that volume. A provider can still expire a token. |
| Create a fresh hand | The hand gets the brain's public SSH key. The agent logins stay on the brain. |
| Delete the hand | The brain keeps its home. You lose credentials you stored only on the hand. |
| Delete the brain and its volume | You lose the local copies. Revoke tokens separately with each provider if needed. |

When a login fails after a restart, check the node name with `printenv SANDBOX_NAME`. Then check the account from the brain. Avoid copying a private key or token to a hand to fix a login.

Once your agent can reach the repository, [start a project in Herdr](/blog/daily-work-with-agro).
