---
title: "Claude Code slash commands: best practices for writing them as skills"
date: "2026-12-29"
excerpt: "Claude Code merged custom slash commands into skills. Build one /release-notes skill and learn how to set its name, invocation, arguments, live context, and permissions."
categories: ["Claude Code", "Developer Productivity", "How-To"]
authors: ["ryan"]
---

To write a good slash command in Claude Code today, write a skill. Claude Code [merged custom commands into skills](https://code.claude.com/docs/en/skills). Your old `.claude/commands/*.md` files still work, but the docs recommend a skill for new work. You still type `/name` to run the skill.

This post builds one command, `/release-notes`. The command reads the commits since a Git tag and drafts notes for users. Each section explains one part of the file.

## Start with the complete skill

Save the skill as `.claude/skills/release-notes/SKILL.md`:

```markdown
---
name: release-notes
description: Drafts user-facing release notes from Git commits since a tag. Use when the user asks for release notes, a changelog draft, or what shipped since a version.
argument-hint: "[since-tag]"
arguments: [since]
allowed-tools: Bash(git tag --sort=-creatordate) Bash(git log *)
---

## Context

Tags, newest first:

!`git tag --sort=-creatordate`

Requested starting tag: "$since"

## Task

1. Use the requested starting tag. If it is blank, use the newest tag above.
   If there are no tags, ask for a starting commit and stop.
2. Run `git log --oneline <starting-tag>..HEAD`.
3. Keep the changes that a user can notice. Drop refactors and test changes.
4. Write the notes in the format of [template.md](template.md).
5. Print the notes. Do not edit files, create tags, or publish.
```

Save the format beside it as `.claude/skills/release-notes/template.md`:

```markdown
## Added
- <new behavior, in one sentence>

## Fixed
- <problem that no longer occurs>

## Action required
- <step the user must take, or "None">
```

## Choose where the slash command lives

The location decides [which sessions load the skill](https://code.claude.com/docs/en/skills#where-skills-live):

| Scope | Path | Use it for |
|---|---|---|
| Project | `.claude/skills/release-notes/SKILL.md` | A workflow your team shares through the repository |
| Personal | `~/.claude/skills/release-notes/SKILL.md` | A workflow you want in all your projects on this machine |

The folder name gives you `/release-notes`. The optional `name` field [sets the command that the menu shows](https://code.claude.com/docs/en/skills#how-a-skill-gets-its-command-name). Keep the two identical so that a teammate can find the file from the command.

If a personal skill and a project skill share a name, [the personal skill runs](https://code.claude.com/docs/en/skills#resolve-skills-that-share-a-name). Pick a specific name for a team command.

## Decide who can run it

By default, you can type the command, and Claude can also load the skill when your request matches it. [Two fields change that](https://code.claude.com/docs/en/skills#control-who-invokes-a-skill):

| Frontmatter | You can invoke the skill | Claude can invoke the skill on its own | Good fit |
|---|---|---|---|
| Neither field | Yes | Yes | Drafts, summaries, reviews |
| `disable-model-invocation: true` | Yes | No | Deploys, commits, messages to other people |
| `user-invocable: false` | No | Yes | Background knowledge about a system |

Ask one question: what happens if Claude picks the wrong moment? `/release-notes` prints a draft, so the default fits. A `/deploy` command changes production, so add `disable-model-invocation: true`.

Timing is also a good reason to keep control. The public [`compact-handoff` skill](https://github.com/mifunedev/agro/blob/main/.agro/skills/compact-handoff/SKILL.md) in AGRO prints two prompts for a context compaction and executes neither. The skill still sets `disable-model-invocation: true`, so the user picks the moment.

## Write the description for the request

Claude uses the `description` to decide when to apply the skill. State what the skill does, then name the requests that call for it. The first description below is too vague. The second description names the job and the requests.

```yaml
description: Helps with releases
```

```yaml
description: Drafts user-facing release notes from Git commits since a tag. Use when the user asks for release notes, a changelog draft, or what shipped since a version.
```

Put the main use case first, because Claude Code [truncates long descriptions in the skill listing](https://code.claude.com/docs/en/skills#frontmatter-reference). With `disable-model-invocation: true`, the description stays out of Claude's context.

## Plan for missing arguments

`/release-notes v1.4.0` passes `v1.4.0` to the skill. You can read [arguments](https://code.claude.com/docs/en/skills#pass-arguments-to-skills) in three ways:

- `$ARGUMENTS` holds the full text after the command.
- `$0` holds the first argument, and `$1` holds the second. The count starts at zero.
- `$since` holds a named argument that you declare in `arguments`.

The forms differ when the user types no argument. `$0` stays in the text as a literal `$0`. A named argument becomes an empty string. The example uses `$since` for that reason, and step 1 tells Claude what to do with a blank value.

The `argument-hint` field shows the expected input during autocomplete. Quote a value that starts with a bracket, because YAML reads bare brackets as a list.

## Load live context before Claude starts

The line that starts with `!` is [dynamic context](https://code.claude.com/docs/en/skills#inject-dynamic-context). Claude Code runs the command first and replaces the line with its output. Claude receives the real tag list and does not need to guess.

Three rules prevent surprises:

- Put `!` at the start of a line or after whitespace. In ``KEY=!`cmd` ``, the command does not run.
- Expect [a failed command to stop the whole skill](https://code.claude.com/docs/en/skills#when-an-injected-command-fails). In Bash, a nonzero exit code counts as a failure. Search and comparison commands that exit with code 1 are an exception.
- Keep the output small. The rendered skill [stays in the conversation](https://code.claude.com/docs/en/skills#skill-content-lifecycle) after the run.

The example loads only the tag list this way. Claude runs `git log` later, after it knows the starting tag.

## Treat `allowed-tools` as pre-approval

`allowed-tools` lets Claude use the listed tools without a permission prompt. [The field does not restrict Claude to that list](https://code.claude.com/docs/en/skills#pre-approve-tools-for-a-skill). Claude can still call every other tool under your permission settings. To deny a tool for the rest of the turn, name it in `disallowed-tools`.

The field also matters for `!` commands. These commands [never prompt](https://code.claude.com/docs/en/skills#permission-checks-on-injected-commands). Outside auto mode, a command without permission stops the skill.

Keep each rule narrow. [A rule with no `*` matches one exact command](https://code.claude.com/docs/en/permissions#wildcard-patterns). The example pre-approves one exact `git tag` command, because `Bash(git tag *)` also covers `git tag -d`, which deletes a tag. The `git log` rule needs a `*` because the starting tag varies, so it also covers `git log --output=<file>`, which writes a file. If you do not accept that wider rule, remove `Bash(git log *)` and answer any `git log` permission prompt yourself.

Before you run Claude Code in a repository, read the `allowed-tools` line of each skill in it. A skill can grant itself broad access.

## Keep the body short

After a skill loads, each line of `SKILL.md` costs tokens on later turns. Write the steps, the limits, and the output format. Remove background with no effect on what Claude does.

Move detail into [supporting files](https://code.claude.com/docs/en/skills#add-supporting-files) and link each one from `SKILL.md`. Say when Claude needs the file. In the example, step 4 points to `template.md`. The docs suggest a limit of 500 lines for `SKILL.md`.

## Move an existing command file

You do not have to migrate a command that works. Command files accept the same frontmatter as skills, except `name` and `paths`. Move a command when you want supporting files:

```bash
mkdir -p .claude/skills/release-notes
git mv .claude/commands/release-notes.md .claude/skills/release-notes/SKILL.md
```

You still type `/release-notes`. If both files exist, the skill runs, so do not leave an old copy behind.

## Test the command in two ways

First, type the command in a repository with tags:

```text
/release-notes v1.4.0
```

Replace `v1.4.0` with one of your tags. Compare the draft with `git log`. Then run `/release-notes` with no argument to check the blank case.

Next, open a new session and ask in plain words:

```text
What shipped since v1.4.0?
```

This request checks the description. If Claude does not use the skill, [add the words that users say](https://code.claude.com/docs/en/skills#skill-not-triggering). If Claude uses the skill too often, make the description more specific. For a skill with `disable-model-invocation: true`, the plain request must not run the skill.

A skill that loads can still produce a poor result. The docs recommend [a baseline comparison](https://code.claude.com/docs/en/skills#evaluate-and-iterate-on-a-skill): run the same prompts in fresh sessions with the skill on and off.

Start with a prompt you paste often. Save the prompt as a `SKILL.md`, decide who can run the skill, and test the command both ways.
