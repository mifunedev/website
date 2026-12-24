# Baseline before US-001

Revision: the site source at `b1cfc0427c4d279e156cd3fc3952a1185ea97b95`. Node 24.22.1 on the host.

| Command | Exit status | Result |
| --- | --- | --- |
| `npm ci` | 137, 137, then 0 | The kernel stopped the first two runs for memory. The third run used a 640 MB heap cap and one socket. |
| `npm test` | 0 | 233 of 233 tests pass |
| `npm run lint` | 0 | 0 errors and 1 warning (`src/components/ui/MarkdownContent.tsx:198`) |
| `npx tsc --noEmit` | 2 | Two errors for the collections that `npm run build` generates (`src/lib/source.ts:1`, `src/app/docs/[[...slug]]/page.tsx:31`). CI does not run this command. |

No test fails at the baseline.
