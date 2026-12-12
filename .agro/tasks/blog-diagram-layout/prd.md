# PRD: Fit Brain + Hands diagrams on screen and keep blog labels clear of arrows

## User Stories

### US-001: Read the diagrams without guessing where arrows point

**Description:** As a reader, I want arrows to avoid headings so that I can follow each step.

**Acceptance Criteria:**

- [x] Check both Sandbox labels, Good tokenmaxxing, and Project Docker network for crossings.
- [x] Preserve the actions, connections, and ownership boundaries in each diagram.
- [x] Verify in browser using agent-browser skill.

### US-002: Check the layout across the blog

**Description:** As a maintainer, I want a repeatable browser check so that I can catch layout regressions.

**Acceptance Criteria:**

- [x] Verify all 12 diagrams across six posts at 1280px and 390px.
- [x] Confirm that labels stay at least 12px and wide diagrams scroll inside the article.
- [x] Verify in browser using agent-browser skill. Include before and after evidence.

### US-003: Read each Brain + Hands figure in one view

**Description:** As a reader, I want to see both paths at once so that I can compare the outcomes.

**Acceptance Criteria:**

- [x] Fit the three figures below the navigation without scrolling inside a diagram.
- [x] Keep text at least 14px and desktop figures at most 400px tall.
- [x] Verify in browser using agent-browser skill at 360×640, 390×844, 1280×720 and 1440×900.

## Summary

At 1440px, arrows crossed group titles in three posts on `mifune.dev`. All 12 charts rendered. Font size alone did not detect the problem.

## Key Integration Points

| File | Symbol | Role |
| --- | --- | --- |
| `posts/*.md` | Mermaid fences and HTML figures | Define the flows and group boundaries. |
| `src/app/blog/[slug]/code-highlight.css` | `.hand-flow` | Size the three responsive figures. |
| `src/components/ui/MarkdownContent.tsx` | `MarkdownContent` | Route Mermaid blocks outside code formatting. |
| `src/components/ui/MermaidDiagram.tsx` | `MermaidDiagram` | Render each SVG and contain horizontal scrolling. |
| `scripts/measure-diagrams.mjs` | `MEASURE_JS` | Inspect the actual browser layout. |

## Interface Integration Points

| Surface | Change type | Expected result |
| --- | --- | --- |
| `/blog/coding-agent-brain-and-hand` | Responsive layout | Show each flow as a whole, with parallel paths side by side. |
| `/blog/four-words-multi-agent` | Layout | Keep both Sandbox headings clear. |
| `/blog/tokenmaxxing-openharness` | Layout | Separate the incoming arrow from Good tokenmaxxing. |
| `/blog/voice-control-coding-agents-tailscale-ssh` | Layout | Keep the network title clear of the incoming arrow. |

## Storage

None. The browser renders the chart from Markdown.

## Architectural Decisions

Use HTML figures and CSS Grid for the three Brain + Hands diagrams. Preserve Mermaid and the existing mobile scroll region for the other nine diagrams.

## Test Plan (TDD)

| Check | Case | Pass condition |
| --- | --- | --- |
| Desktop reproduction | Inspect the headings from [#157](https://github.com/mifunedev/website/issues/157). | The original shows crossings. The new layout keeps the text clear. |
| Browser sweep | Check all six posts at desktop and phone widths. | All charts render with readable labels. |
| Website CI | Run `.github/workflows/ci.yml` on a draft against `master`. | The check passes on the final revision. |

## Design Principles

Fix the layout without masking text, shrinking labels, or hiding overflow.

## Out of Scope

No change to article prose, landing page graphics, or site navigation. No merge or deployment.

## Open Questions

None.

## Acceptance Criteria

- [x] Review the final diff and browser evidence against issue #157.
- External gate: Mark the PR ready only after website CI passes.

## Lessons

The old width check missed four arrow crossings per viewport. The browser check now compares connector paths with title bounds.

Delayed web fonts also clipped labels. The renderer now loads the chart font before Mermaid measures the labels.

See the [baseline](evidence/before.md) and [first revision](evidence/after.md) for the controlled font-delay test.

The first revision passed the label checks but left a 660px figure below a 64px header on a 720px screen. The revised check also measures figure height. The [live route](evidence/brain-dimensions.md) passed all 48 checks across six posts and four viewports.
