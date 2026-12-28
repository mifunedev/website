# Baseline before US-001

Run on this VM at `746fd75`, which has no diff to `origin/master` (`6372153`) outside `.agro/`.

| Command | Exit | Result |
|---|---|---|
| Import check in `prd.md` | 0 | `next/package.json` and `@mifunedev/pricing` both `true` |
| `npm test` | 0 | 4618 tests, 4618 pass, 0 fail |
| `npm run lint` | 0 | 0 errors, 1 warning: `no-img-element` at `src/components/ui/MarkdownContent.tsx:198` |

No test fails at the baseline. The repository has no typecheck script. `npm run build` checks types in CI.
