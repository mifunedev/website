# PRD: UTM tags on each link into the Console

Status: DRAFT

## User Stories

### US-001: Tag each Console link with the campaign of its page

**Description:** As the operator, I want each Console link to name its page so that the Console can attribute a visit to the website.

**Acceptance Criteria:**

- [ ] The new cases in `src/lib/analytics-events.test.ts` fail before the change. After the change, `node --test src/lib/analytics-events.test.ts` exits 0 (D1).
- [ ] The cases cover the three tags, `home` for `/`, and `pricing-compare` for `/pricing/compare`. The cases also cover a kept query, a kept fragment, and an unchanged non-Console URL (D1).
- [ ] One case fails when a `.tsx` file under `src` puts a Console entry of `OFFERING_URLS` in the `href` of a raw `<a>` element. At `6372153` the case reports 8 places in 7 files.
- [ ] `git diff --stat origin/master...HEAD -- content posts public scripts src/config src/lib/schema.ts package.json package-lock.json` prints nothing (D6).
- [ ] `npm test` and `npm run lint` each exit 0 (D8).
- [ ] `npm run build` exits 0 (D7).

### US-002: Record the proof on the local production build

**Description:** As the reviewer, I want one short record of the tagged links so that I can accept the change without opening each page.

**Acceptance Criteria:**

- [ ] On the output of `npm run build`, the D2 command of `target.md` prints `0` untagged links, and the D3 command prints `0 mismatches`.
- [ ] Verify in browser using agent-browser skill. The session opens each FAQ answer, the mobile menu, the consent banner, and the docs mobile sidebar. The session reports 0 untagged Console links (D4).
- [ ] In the same session, the D5 checks pass for the compare link, the free-tier terms link, and the `checkout_start` event.
- [ ] `.agro/tasks/console-utm-links/evidence/manual-review.md` holds each command and its output under its D-ID, and annotated screenshots of the docs sidebar before and after the change.
