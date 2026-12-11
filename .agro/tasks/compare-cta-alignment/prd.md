# PRD: Compare page CTA alignment

Status: DRAFT

## User Stories

### US-001: Stack the Request Free Beta button under the verdict at every width

**Description:** As a compare page visitor on desktop, I want the Request Free Beta button next to the verdict it acts on. Then the button does not read as a separate column.

**Acceptance Criteria:**

- [ ] In `src/components/pricing/CompareTable.tsx`, the wrapper of the verdict and the button no longer uses `lg:flex-row`, `lg:items-start` or `lg:justify-between`. The button left edge equals the verdict left edge at 1280 px and at 390 px.
- [ ] At 1280 px the button right edge is at most the cost table right edge.
- [ ] The verdict text, the button label, the link target, the `checkout_start` tracking and the start-path line do not change.
- [ ] The worker adds no explanatory comment to tracked code.
- [ ] `npm test`, `npm run lint` and `npm run build` exit 0 on the hand.

### US-002: Manual review on the hand agro-sbx-dev-001

**Description:** As the operator, I want measured positions and screenshots from a production render on the hand, so that I approve the merge on evidence.

**Acceptance Criteria:**

- [ ] `evidence/manual-review.md` records the button, verdict and table left and right edges at 1280 and 390 px.
- [ ] Annotated screenshots of the verdict and button area exist at 1280 and 390 px, in light and dark, plus the live (before) shot at 1280 px.
- [ ] The server uses a free port other than 3005 and 8766.
- [ ] The hand server, the forward, the hand worktree and the bundle are removed after the capture.

## Summary

On `/pricing/compare` at the `lg` breakpoint, the verdict wrapper is a row with `justify-between`, and the verdict is capped at `max-w-2xl`. The button therefore sits at x 986 to 1191 at 1280 px, while the verdict starts at x 89 and the table ends at x 985. The fix removes the `lg` row so the desktop layout matches the mobile layout: verdict, button, start path, table, all on one left edge.

## Key Integration Points

| File | Symbol | Role |
|---|---|---|
| `src/components/pricing/CompareTable.tsx` | verdict and CTA wrapper `div` | Layout of the verdict and the button |

## Out of Scope

- Copy, tracking, table layout and other pages.
