# Target: public Mifune principles page

Issue: https://github.com/mifunedev/website/issues/87. Base: `origin/master` at `ba4e6d1`.
This file is the reference for the spec, the plan, and both rubrics. A draft never changes this file.

## Outcome

A visitor to mifune.dev reads the seven Mifune principles on one page. Each principle shows its commitment, its "rules out" line, and its test.

## Text boundary

- `source-text.md` in this folder holds the only source text that this task can publish. The page copies each field verbatim.
- Each other line of the source is private. No commit, page, PR body, or record shows, quotes, or summarizes it. The public issue names the **Today** lines as the excluded lines.
- Nobody opens the source to build, review, or grade. The advisor alone runs the two checks that read the source. Each check prints only a count or a pass/fail result.

## Definition of Done

| ID | Issue criterion | Item | Expected result |
|---|---|---|---|
| D1 | 1 | The production build renders one page with seven principles. Each principle has its name, commitment, "rules out" line, and test | 28 of 28 fields of `source-text.md` appear verbatim in the visible text of the page |
| D2 | 2 | The page states that `docs/principles.md` in mifunedev/agro-console is the source | The statement is in the visible text. No link leads a public visitor to a page that the visitor cannot open |
| D3 | 3 | The build passes | `npm run build` exits 0 |
| D4 | None: a repository gate | `npm test`, `npm run lint`, and the PR check `Test, lint, check, and build` pass | Exit 0 for each command. The PR check is green on the head commit |
| D5 | None: privacy | The branch diff, the commit messages, the spec page, and the PR body hold no private source text | The privacy check prints 0 matches for each |

## Decisions that the plan makes

The issue does not settle these questions. The advisor answers each one from an existing pattern of the site and records the reason. The change stays small.

1. The route.
2. The navigation entry.
3. The `sitemap.ts` entry and the `llm.txt` and `llms.txt` entries.
4. The page metadata.
5. The form of the source statement, because a public visitor cannot open the source repository.

## Non-goals

- A change to the source text, or a summary of it.
- A change to the source repository.
- An automatic sync from the source repository.
- A new dependency, test framework, or CI step.
- A redesign of the navigation bar or the footer.
