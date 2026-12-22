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
