# PRD: Docker Sandboxes blog post

Status: APPROVED

## User Stories

### US-001: Draft the Docker Sandboxes post

**Description:** As a reader who runs coding agents, I want a sourced post about Docker Sandboxes so that I can choose where my agent runs.

**Acceptance Criteria:**

- [x] `posts/docker-ai-sandboxes.md` exists. Its frontmatter has `title`, `date`, `excerpt`, `categories`, and `authors`, in the format of `posts/coding-agent-brain-and-hand.md`. (D1)
- [x] Each technical claim maps to a primary source that this run fetched. (D2)
- [x] The post contains no invented number, quote, experience, or test result. (D3)
- [x] The post states that its author did not run the `sbx` commands. (D3)
- [x] The post follows the option that the operator chose. (D4)
- [x] The post states that Docker is the only provisionable AGRO runtime. (D2)
- [x] The STE checker exits 0 for the post. (D1)
- [x] `node scripts/check-docs-drift.mjs` exits 0. (D1)

## Summary

Issue #27 asks for a post about Docker AI Sandboxes and an integration with RUSKA.
The site now presents Mifune and AGRO. The post uses those names.

Verified facts, fetched on 2026-12-29:

- Docker now names the product Docker Sandboxes. The CLI is `sbx`.
- Each local sandbox is a microVM with its own Linux kernel and its own Docker Engine.
- A local sandbox on Linux needs KVM. Inside a VM, the environment must support nested virtualization.
- AGRO has no Docker Sandboxes provider. `docs/runtimes/overview.md` in the AGRO repository states that Docker is the only provisionable runtime.
- `posts/containers-microvms-vms.md` already compares containers, microVMs, and full VMs. The new post links to it and does not repeat the comparison.

The integration that the issue names does not exist. The operator chose Option A, a decision guide. The post states plainly that AGRO has no Docker Sandboxes integration.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `posts/docker-ai-sandboxes.md` | frontmatter and body | The new post |
| `src/lib/posts.ts` | `coverImage` | Reads the frontmatter. The field is optional |
| `scripts/check-ste.mjs` | `proseFiles` | Checks the prose of `posts/` in CI |
| `scripts/check-docs-drift.mjs` | `RETIRED` | Rejects retired commands in `posts/` |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `/blog/docker-ai-sandboxes` | New | The page of the post after a merge |

## Storage

N/A. The post is one Markdown file.

## Architectural Decisions

The Docker documentation is the source for each `sbx` claim. The AGRO documentation is the source for each AGRO claim.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `scripts/check-ste.mjs` | The new post | Prose rules |
| `scripts/check-docs-drift.mjs` | The new post | No retired reference |
| `.github/workflows/ci.yml` | The full job | Test, lint, and build in CI |

## Design Principles

- State what the sources state. Mark each command that nobody ran.
- Link to the neighbouring post. Do not repeat it.

## Out of Scope

- The "Published" criterion of the issue, the merge, and `gh pr ready`.
- A cover image, because its creation needs a browser. The PR body states the gap.
- Local install, build, and browser review. This machine has 3.8 GiB of memory and no swap. CI runs the build.
- An AGRO provider for Docker Sandboxes.
- An edit to `posts/containers-microvms-vms.md`.

## Open Questions

None. The operator chose Option A on 2026-12-29.

## Acceptance Criteria

- [ ] The pull request is a draft on `task/27-docker-ai-sandboxes` with `Refs #27`. (D5)
- [ ] The PR body lists each claim with its source URL. The PR body also lists each command that nobody ran. (D2, D3)
- [ ] Each CI check has finished, and the report quotes each result. (D6)

## Lessons

- Docker moved its page. `https://docs.docker.com/ai/sandboxes/` redirects to `https://docs.docker.com/sandboxes/`, and the product name is Docker Sandboxes. Outcome: fixed in this PR. The post uses the new name and links.
- `posts/containers-microvms-vms.md` says that a microVM needs bare metal and cannot use a bind mount. That post studies Firecracker. Docker documents a filesystem passthrough and nested virtualization for its own product. Outcome: fixed in this PR. The new post states what Docker documents and leaves the older post unchanged.
