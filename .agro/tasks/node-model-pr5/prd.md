# PRD: Node model in the mifune.dev docs and drift rules (PR 5)

Status: DRAFT

Contract: ADR mifunedev/agro#1710 (accepted), sections Recommendation, D4, D5, D6, and Retirement. Route: story S6.4 and stage P5a of the agro local Docker lifecycle plan.

## User Stories

### US-001: Add drift rules for the retired node-model usage

**Description:** As the operator, I want `check-docs-drift.mjs` to reject the usage that ADR #1710 retires. Then no docs page outside `content/docs/agro` names a retired verb, flag, name, network, or path again.

**Acceptance Criteria:**

- [ ] `RETIRED` in `scripts/check-docs-drift.mjs` has one entry for each of these six forms: `agro workspace`; an `agro tool install`, `agro tool uninstall`, `agro harness install`, or `agro harness uninstall` line with `--host`; `sandbox install docker` on a line that does not contain the word `alias`; an `agro-hand-` name; the `agro-hands` network; and `/home/sandbox/harness`.
- [ ] Each new entry has `scope: ["content/docs", "src"]`, so that no file under `posts/` is flagged.
- [ ] The `instead` text of each new entry names the replacement from the ADR: `agro shell <name>` and `~/.agro/workspaces/harness`; an install in the node, or a host-only tool (`docker-engine`, `desktop`, `microsandbox`) on the host after a confirmation or `--yes`; `agro sandbox create [name]`; the hand name as container name and hostname; the per-brain network `agro-net-<id>`; and `~/.agro/workspaces/harness`.
- [ ] Each existing `instead` text that tells the reader to use `/home/sandbox/harness` or `agro sandbox install docker` names `~/.agro/workspaces/harness` or `agro sandbox create` instead.
- [ ] `scripts/check-docs-drift.test.mjs` has, for each new entry, a test that the pattern matches a planted line, a test that it does not match the current form (for example `/home/sandbox/.agro/workspaces/harness`, `agro hands create`, a `sandbox install docker` line that names the alias), and a test that `findDrift` returns no violation for the planted line under a `posts/` path.
- [ ] `npm test` exits 0.

### US-002: Use the node model in the glossary, index, and console pages

**Description:** As the operator, I want `content/docs/glossary.md`, `content/docs/index.md`, and `content/docs/console/*.md` to use the node model so that the console and glossary pages agree with agro.

**Acceptance Criteria:**

- [ ] `content/docs/glossary.md` defines **node** (`id`, `name`, `provider` `docker`, `console`, or `exedev`, `role` `brain` or `hand`), **brain**, **hand** (profile `sandbox`, the default, or `agro`), **harness folder** (`~/.agro/workspaces/harness`), **`agro shell`** (one shell verb for brains and hands, with `--provider`), and **`agro sandbox create`** (alias `agro sandbox install docker` for one release, `--docker-socket`).
- [ ] The glossary entries **home volume** and **orchestrator** name `~/.agro/workspaces/harness`, not `/home/sandbox/harness`.
- [ ] `content/docs/index.md` defines a node with the same words as the glossary and states that a Console node has the provider `console`.
- [ ] `content/docs/console/connect.md` installs code-server with `agro tool install code-server`, and installs the remote desktop with `agro tool install desktop --yes` and `agro tool install tailscale --yes`, run on the node.
- [ ] `content/docs/console/getting-started.md` installs an agent with `agro harness install claude` and `agro harness install <id>` on the node, with no `--host`, and gives `git clone https://github.com/mifunedev/agro.git ~/.agro/workspaces/harness` for a node without the harness folder.
- [ ] `git grep -nE 'agro workspace|--host|agro-hand-|agro-hands|/home/sandbox/harness' -- content/docs/glossary.md content/docs/index.md content/docs/console` prints nothing.
- [ ] No file under `posts/` or `content/docs/agro/` changes.
- [ ] `npm run check:docs-drift` and `npm run check:ste` exit 0.

## Summary

ADR #1710 replaces the sandbox vocabulary with a node model. A node is `{ id, name = hostname = container name, provider docker|console|exedev, role brain|hand }`. agro PRs #1713, #1711, and #1712 ship that model. The model has `agro sandbox create [name]` with `--docker-socket` (alias `sandbox install docker` for one release) and `agro sandbox rename`. It also has one `agro shell [name] [--provider p]`, hand profiles `sandbox` and `agro`, the per-brain network `agro-net-<id>`, and the brain destroy guard with `--with-hands`. The same PRs retire `agro workspace`, host harness installs, and `agro tool install --host`.

The website syncs `content/docs/agro` from the agro repository at build time (`scripts/sync-agro-docs`). The drift and STE checks skip that folder, and this PR does not edit it. The other docs pages still use retired forms: `content/docs/console/connect.md:39,56` and `content/docs/console/getting-started.md:85,88` use `--host`, and `content/docs/glossary.md:21,25` name `/home/sandbox/harness`. Dated posts under `posts/` use `sandbox install docker`, `/home/sandbox/harness`, and `--host`. The posts stay unchanged, so the new rules exclude `posts/` by scope.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `scripts/check-docs-drift.mjs` | `RETIRED`, `findDrift`, rule `scope` | Retired-token list and per-rule directory scope |
| `scripts/check-docs-drift.test.mjs` | `entry`, `matches`, `findDrift` | Unit tests for each rule |
| `content/docs/glossary.md` | term list | Owns the shared vocabulary of the site |
| `content/docs/index.md` | node definition | Console introduction |
| `content/docs/console/connect.md` | Browser editor, Remote desktop | Install commands on a Console node |
| `content/docs/console/getting-started.md` | After you connect | Agent install and harness folder |
| `content/docs/console/nodes.md` | node definition | Node lifecycle page |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `npm run check:docs-drift` | New rules | Six new retired forms fail CI under `content/docs` and `src` |
| mifune.dev/docs pages | Copy | Glossary, index, and console pages use the node model |

## Storage

N/A: the change edits static pages and a check script. It stores no state.

## Architectural Decisions

- ADR #1710 is the source of truth for each term. The glossary owns the site vocabulary, and the other pages use the glossary words.
- A rule `scope` of `["content/docs", "src"]` keeps the dated posts unflagged. `SKIPPED` already excludes `content/docs/agro`.
- The alias note test is per line: a `sandbox install docker` line passes only when the same line contains the word `alias`.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `scripts/check-docs-drift.test.mjs` | Planted line per new rule matches | Each rule rejects its retired form |
| `scripts/check-docs-drift.test.mjs` | Current forms do not match | No false positive on `agro hands`, `~/.agro/workspaces/harness`, an alias line |
| `scripts/check-docs-drift.test.mjs` | `findDrift("posts/x.md", line)` is empty | Dated posts stay unflagged |
| Advisor plant | One planted file under `content/docs` with six lines, then `npm run check:docs-drift` | Each new rule fails on a planted line before it counts |

## Design Principles

- Keep one source of truth per term. Do not add explanatory comments to tracked code.
- Change only the pages that the contract names. Leave `posts/` and `content/docs/agro/` unchanged.
- Write each page in Simplified Technical English.

## Out of Scope

- `content/docs/agro/`: the build syncs it from agro `docs/`.
- Dated posts under `posts/`.
- The agro-console alignment of node names and profiles.
- An agent-browser evidence story: the change edits Markdown copy and a check script, with no layout or component change. `npm run build` in Close proves that the pages render.
- Any GitHub issue. The PR references mifunedev/agro#1710.

## Open Questions

None.

## Acceptance Criteria

- [ ] US-001 and US-002 pass with evidence in `prd.json`.
- [ ] Each new drift rule fails on a planted line before it counts.
- [ ] `npm test`, `npm run lint`, `npm run check:docs-drift`, `npm run check:ste`, and `npm run build` exit 0.
- [ ] No file under `posts/` or `content/docs/agro/` changes.
- [ ] Each review finding is repaired, and `prd.json` records `reviewed=<sha>`.
- [ ] `## Lessons` is not empty.

## Lessons
