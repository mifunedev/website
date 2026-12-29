# PRD: Claude Code slash command best practices post

Status: BLOCKED

## User Stories

### US-001: Draft the post

**Description:** As a Claude Code user, I want current guidance on slash commands so that I write commands in the supported format.

**Acceptance Criteria:**

- [ ] D1: One new file exists in `posts/` with `title`, `date`, `excerpt`, `categories`, and `authors: ["ryan"]` in valid YAML frontmatter.
- [ ] D2: Each technical claim maps to a primary source URL that the run fetched.
- [ ] D3: The post contains no invented number, quote, experience, or test result.
- [ ] D4: The post applies the operator's answer to the open question.
- [ ] `node scripts/check-docs-drift.mjs` exits 0.
- [ ] `node scripts/check-ste.mjs` exits 0.

## Summary

Issue #26 has a title and one claude.ai share link. A plain HTTP fetch of the link returns HTTP 200 and an application shell without the conversation. This run did not read the conversation. The plan uses no content from the link.

The current documentation says that Claude Code merged custom commands into skills. Files in `.claude/commands/` keep working. The documentation tells the reader to prefer a skill for new work. The issue title uses the older term.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `posts/<post-slug>.md` | frontmatter and body | The new post |
| `src/lib/posts.ts` | `coverImage` | Reads the optional cover |
| `src/components/cards/BlogCard.tsx` | `imageSrc` | Shows the brand image when a post has no cover |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| `/blog` | Added | One post in the list |
| `/blog/<post-slug>` | Added | The post page |

## Storage

N/A. The post is a static Markdown file.

## Architectural Decisions

- `https://code.claude.com/docs/en/skills` is the source of truth for product behavior.
- The post has no cover, because this node runs no browser. The PR body discloses the missing cover.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `scripts/check-docs-drift.mjs` | all posts | No retired reference |
| `scripts/check-ste.mjs` | all posts | STE rules |
| `.github/workflows/ci.yml` | `check` job | Test, lint, and build in CI |

## Design Principles

- Match the voice and structure of the recent posts.
- Disclose each command that the run did not execute.

## Out of Scope

- The merge, the publication, and `gh pr ready`.
- A cover image.
- An evidence story. The change adds one Markdown file and no interface code. This node runs no browser, and CI runs the build.

## Open Questions

- Which angle does the post take? `prd.json` holds the options in `blocked`.

## Acceptance Criteria

- [ ] D5: The pull request is a draft on `task/26-claude-code-slash-commands`, uses `Refs #26`, and shows the output of each command under its D-ID.
- [ ] D6: Each CI check has finished, and the advisor reports each result.

## Lessons
