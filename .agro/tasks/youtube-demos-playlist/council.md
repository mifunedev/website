# Council Brief: YouTube demos playlist placement

## Outcome and question

**Outcome:** `COMPLETE`. This brief gives advice only. The brief does not authorize implementation.

**Question:** What is the best place, design, and release configuration on `mifunedev/website` to link visitors to a "Mifune Demos" playlist on `https://www.youtube.com/@ryaneggz`?

**Operator context:** The operator states that no demo video and no playlist exist yet, so the channel has no Mifune demo. The operator wants the best configuration for the change to land.

**Criteria:**

- developer activation, with no clutter and no competition with the Console call to action
- no empty destination
- one source for the URL
- accessibility and voice
- the smallest change, with green gates

**Exclusions:** an embedded player, video hosting, a new analytics platform, and a CMS.

**Sources:** `mifunedev/website` at `b1cfc0427c4d279e156cd3fc3952a1185ea97b95`, and three public YouTube Help pages. Each code citation below refers to that commit. No issue in the repository has an `ADR:` or `RFC:` title.

- Create a playlist, add a video, and private visibility: https://support.google.com/youtube/answer/57792
- Public and unlisted visibility: https://support.google.com/youtube/answer/3127309
- Edit, description, and order: https://support.google.com/youtube/answer/6083634

**Budget:** three members, about 25 tool calls and 500 words for each member.

## Coverage

| Lens | Accepted contribution |
| --- | --- |
| Conversion and developer UX | Call-to-action hierarchy, homepage slot, rejection of the hero, navigation, and final call-to-action slots |
| Brand, trust, and social proof | Label, external-link treatment, attribution, playlist setup, minimum content |
| Minimalist systems | Config module, URL guard, test design, gate limits |

- **Contamination:** The first search of each member covered the working tree and not the pinned commit. The conversion and brand members saw lines from `.agro/tasks`, and the brand member saw lines of this task's brief and handoff. The systems member saw only a git status and `package.json`. Each member reports no use of those lines. Those files hold the question and the leads. Those files do not hold an advisor answer or a peer report.
- **Enforcement limit:** The members had no Edit or Write tool. The read-only rule for their shell was a prompt instruction, not a runtime control.
- **Verification:** The advisor read the cited lines for each decisive claim at the pinned commit. A separate reader checked three YouTube Help pages.
- **Critic:** Omitted. The members agree on the release option. The placement dissent is a judgment about visibility, not a conflict of evidence. The change is small and one line reverses it.
- **Not measured:** click-through, sign-up effect, rendered mobile layout, and gate status. No member ran a gate.

## Options

### Release configuration

| Option | Visitor before launch | Launch edit | Assessment |
| --- | --- | --- | --- |
| **A. Gated link** | Sees no demo link | One line | **Selected.** The site makes no false promise. |
| **B. Channel link now** | Sees a demo link that opens a channel with no Mifune demo | One line | Rejected. The label is false until launch. The footer already links the channel (`src/config/app.ts:10-15`, `src/sections/FooterSection.tsx:142-157`), so B adds no new destination. |
| **C. Text that promises later demos** | Sees a promise with no date | One line and a copy change | The advisor rejects this option. The text adds clutter and gives no value. |
| **D. No change** | Sees no demo link | A full code change | Not selected. The benefit is no unused code and no work before a video exists. The cost is that the code, the review, and the evidence move to launch day. Option A fits the operator goal better, because the change can land before the videos exist and the launch is a one-line edit. |

### Placement

| Slot | Evidence | Assessment |
| --- | --- | --- |
| **Homepage factory row** | The row has one solid Console button and text links (`src/sections/ConsoleFactorySection.tsx:111-119`). The row follows the brain-and-hands graphic and the three roles (`:48-109`). | **Selected.** The visitor has just read the concept, and proof answers the next question. |
| Footer list | The AGRO column has an external-link pattern (`src/sections/FooterSection.tsx:73-84`). | Not selected. The change is simple, but visibility is low. |
| Hero | The hero has a solid Console button and a "See pricing" link (`src/sections/HeroSection.tsx:362-371`). | Rejected. A third action competes with the Console button. |
| Navigation | The bar has five links and a solid Console button (`src/components/nav/TopNavBar.tsx:18-37`; the button is at `:126-135` on desktop and `:213-222` on mobile). | Rejected. The bar is full, and a demo link sends visitors away from each page. |
| Final call to action | The section has a Console button, a pricing link, an email link, and a support link (`src/sections/CTASection.tsx:99-148`), and a form (`:185-298`). The pricing link is conditional (`:90`, `:103`), and it renders here because the homepage passes `freeHoursFirst` (`src/app/page.tsx:60`) and `freeHoursLink` has a default (`:28`). | Rejected. The section has no room for one more action. |
| Docs introduction | The docs page component has a page-specific branch (`src/app/docs/[[...slug]]/page.tsx:48-59`). | Deferred. The conversion member named it as the first placement to drop. |
| Embedded player | `src/sections/WatchSection.tsx` has no importer. `git grep -nE "import.*WatchSection" b1cfc04 -- src` prints nothing. | Rejected. No member found a justification. |

## Recommendation and tradeoffs

1. **Release:** Use Option A. Ship the code now with an empty value. The link appears only after the operator sets the playlist URL.
2. **Config:** Add `src/config/demos.ts` with no imports. Export `DEMOS_PLAYLIST_URL`, with the initial value `""`, and `demosPlaylistUrl()`. The function returns `null` for `""`, returns an exact playlist URL unchanged, and throws for each other value.
3. **Placement:** Add one link at the end of the homepage factory row.
4. **Label:** `Watch demos on YouTube`. Use the text-link style of the row, an `ExternalLink` icon, and the `(opens in a new tab)` screen-reader text. The site uses that pattern in `src/components/ConsoleStartButton.tsx:21-30`. Do not use a red button, a YouTube logo, or a badge.
5. **Attribution:** The label names YouTube. The playlist description names Mifune and the founder, because the channel handle is personal.
6. **Launch:** Require three public videos and a signed-out check before the one-line edit.

**Tradeoffs:**

- The link sits below the hero, so visitors who leave at the hero do not see it.
- The guard checks the shape of the URL. It cannot detect a private, deleted, or empty playlist. The launch checklist covers that risk.
- `llms.txt` does not get the link. Its test compares two committed files with the generator output (`scripts/generate-llm-txt.test.mjs:28-40`), so a link there would add two files to the launch edit.

**Constraints for the implementation:** `prd.md` holds the constraints and their evidence in Architectural Decisions. The launch must stay a one-line edit, so no test asserts that the shipped value is empty.

## Dissent and disposition

| Dissent | Disposition |
| --- | --- |
| The systems member selected the footer as the only placement, because it reuses an external-link pattern. | Not adopted. The conversion and brand members independently selected the factory row. The factory row needs one conditional element, and the footer needs the same. The footer remains the fallback. |
| The conversion member put the constant in `src/lib/youtube.ts`. | Not adopted. That module also holds feed code for a section with no importer. A separate module has one purpose, and `node --test` can import it. |
| The conversion member proposed `Watch real demos`. | Not adopted. `Watch demos on YouTube` names the destination. |
| The conversion member proposed a second link in the docs. | Deferred as an operator decision. |

## Unknowns and falsifier

**Unknowns:**

- The three YouTube Help pages do not state what a visitor sees on an empty playlist. The pages also do not state how a playlist shows private or deleted videos.
- The site has no analytics event for homepage clicks. The three events cover comparison and checkout (`src/lib/analytics-events.ts:10-14`). The effect on Console clicks stays unmeasured.
- The operator has not stated a plan for a Mifune-branded channel.

**Falsifiers:**

- If the channel already has public Mifune demos, Option B becomes viable.
- If a launch edit needs a change in a second file, the config design is wrong.
- After launch, ask five developers who do not know the site to find a product demo from the homepage. If fewer than four find the link in 60 seconds, the placement is wrong and the footer is the fallback. These numbers are a judgment, and this test is not a launch gate.

## Next authorized step

Write `prd.md` and `prd.json` in this folder, and grade the three files. Implementation needs operator approval.
