# Baseline before US-001

Run on the test machine at `ba4e6d1`, the base commit.

| Command | Exit | Result |
|---|---|---|
| `npm ci` | 0 | Installed from `package-lock.json` |
| `npm test` | 0 | 4658 tests, 4658 pass, 0 fail |
| `npm run lint` | 0 | 0 errors, 1 warning: `no-img-element` at `src/components/ui/MarkdownContent.tsx:199` |

No test fails at the baseline. The repository has no typecheck script. `npm run build` checks types.
