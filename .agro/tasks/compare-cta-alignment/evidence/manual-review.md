# Manual review: compare CTA alignment (#148)

Render: production build (`npm run build`, exit 0) of `bug/148-compare-cta-alignment`@0222547 on the hand agro-sbx-dev-001, `next start -p 3149 -H 127.0.0.1`. Browser: agent-browser on the hand. Theme set with `localStorage["theme-choice"]`. Date: 2026-12-11.

Checks on the hand: `npm test` 174/174 pass, `npm run lint` exit 0, `npm run build` exit 0.

Method: `getBoundingClientRect()` of the verdict (`main [aria-live=polite]`), the Request Free Beta link, the start-path line, and the visible cost table. Values are CSS px.

| View | Verdict left–right | Button left–right | Table left–right | Button left = verdict left | Button right ≤ table right |
|---|---|---|---|---|---|
| Live before, 1280 | 89–761 | 986–1191 | 89–985 (wrapper) | no | no |
| 1280 light | 89–761 | 89–294 | 89–985 | yes | yes |
| 1280 dark | 89–761 | 89–294 | 89–985 | yes | yes |
| 390 light | 16–374 | 16–221 | 16–374 | yes | yes |
| 390 dark | 16–374 | 16–221 | 16–374 | yes | yes |

Order after the fix at every width: verdict (top 458 at 1280), button (526), start-path line (582), table (673).

## Screenshots

Before (live mifune.dev, 1280, dark): `cta-before-live-1280-dark.png`
Callouts: 1 is the verdict. 2 is the Request Free Beta button.

After, 1280 light: `cta-1280-light.png` · 1280 dark: `cta-1280-dark.png` · 390 light: `cta-390-light.png` · 390 dark: `cta-390-dark.png`
Callouts: 1 is the verdict. 2 is the Request Free Beta button.
