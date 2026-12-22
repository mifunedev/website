# PRD: Videos item in the website navbar

## Summary

Add a "Videos" item with a YouTube icon after "Docs" and before "GitHub", in the desktop navbar and in the mobile menu.

## Design

- Change one file: `src/components/nav/TopNavBar.tsx`.
- Add one external entry to `menuItems`. Its `href` is `DEFAULT_DEMOS_PLAYLIST_URL` from `src/config/demos.ts`.
- Show the YouTube icon from `react-icons` in the same way as the GitHub icon.
- `DEMOS_PLAYLIST_URL` controls the homepage link only. It does not change or hide the navbar item.

## User Stories

### US-001: Add the Videos item

- `menuItems` has the order Docs, Videos, GitHub.
- The desktop bar and the mobile menu show the YouTube icon in the same way as the GitHub icon.
- The diff changes no other site file and adds no dependency.
- A simulation on the live page shows no wrap and no overflow at 1024, 1280, and 1440 pixels.
- CI is green on the head commit of the PR.

## Out of Scope

A prop, page edits, environment variable work, documentation changes, Vercel settings, merge, and deployment.

## Lessons

- The first design needed a local install, and the install failed with E401 for `@mifunedev/pricing`. Evidence: two runs of `npm ci`, with no token set. Outcome: dropped, because the operator chose a plain link and CI as the gate. No token was used, and no guard blocked a command in this task.
- The navbar item does not follow `DEMOS_PLAYLIST_URL`. Evidence: the item uses the default from `src/config/demos.ts`. Outcome: dropped, because the operator accepted this limit.
- The independent review of `1ac5586` had no findings. Outcome: dropped, because no repair is necessary.
