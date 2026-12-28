# Red runs of the theme script test

Each break fails only the group that `prd.md` names. The other three groups stay green.

- Tested commit: `d9bc8940e1328e0f3b7abb31e1a05c53dd7323c1`
- Node: v24.22.2
- Test command for every run: `node --test src/lib/time-of-day-theme.test.ts`
- Restore command: `git restore src/lib/time-of-day-theme.ts`
- Restore check: `git diff --exit-code src/lib/time-of-day-theme.ts`

| Break | Failing group | Groups still green | Test exit | Restore check exit |
|---|---|---|---|---|
| None, before B1 | none | all four (33 pass, 0 fail) | 0 | n/a |
| B1 | `resolved theme` | `data-theme-auto attribute`, `storage writes`, `agreement with the resolvers` | 1 | 0 |
| B2 | `data-theme-auto attribute` | `resolved theme`, `storage writes`, `agreement with the resolvers` | 1 | 0 |
| B3 | `storage writes` | `resolved theme`, `data-theme-auto attribute`, `agreement with the resolvers` | 1 | 0 |
| B4 | `storage writes` | `resolved theme`, `data-theme-auto attribute`, `agreement with the resolvers` | 1 | 0 |
| B5 | `agreement with the resolvers` | `resolved theme`, `data-theme-auto attribute`, `storage writes` | 1 | 0 |
| None, after B5 | none | all four (33 pass, 0 fail) | 0 | n/a |

The sections below trim the diff context, the timings, and the stack traces.

## B1: the day starts at hour 8

```diff
@@ -1,4 +1,4 @@
-export const DAY_START_HOUR = 7;
+export const DAY_START_HOUR = 8;
```

`node --test src/lib/time-of-day-theme.test.ts` exits 1: 32 pass, 1 fail.

Failing test in `resolved theme`:

- S2 no stored key, OS light, day

```text
AssertionError [ERR_ASSERTION]: hour 7, OS light: class
+ actual - expected

  [
+   'dark'
-   'light'
  ]
```

## B2: the script does not set the attribute

```diff
@@ -49,7 +49,6 @@ export function buildTimeOfDayThemeScript(): string {
     "t=(d||h>=NIGHT||h<DAY)?'dark':'light';",
-    "e.setAttribute(ATTR,t);",
     "}",
```

`node --test src/lib/time-of-day-theme.test.ts` exits 1: 29 pass, 4 fail.

Failing tests in `data-theme-auto attribute`:

- S1 no stored key, OS light, night
- S2 no stored key, OS light, day
- S3 no stored key, OS dark, day
- S4 legacy automatic seed, OS light, day

First failure (S1):

```text
AssertionError [ERR_ASSERTION]: hour 3, OS light
+ actual - expected

+ undefined
- 'dark'
```

## B3: the automatic path writes with `setItem`

```diff
@@ -50,6 +50,7 @@ export function buildTimeOfDayThemeScript(): string {
     "e.setAttribute(ATTR,t);",
+    "if(s)s.setItem(C,t);",
     "}",
```

`node --test src/lib/time-of-day-theme.test.ts` exits 1: 28 pass, 5 fail.

Failing tests in `storage writes`:

- 48 rows with no stored key write nothing
- S1 no stored key, OS light, night
- S2 no stored key, OS light, day
- S3 no stored key, OS dark, day
- S4 legacy automatic seed, OS light, day

First failure (48 rows):

```text
AssertionError [ERR_ASSERTION]: hour 0, OS light
+ actual - expected

+ [
+   [
+     'setItem',
+     'theme-choice',
+     'dark'
+   ]
+ ]
- []
```

## B4: the automatic path writes by property assignment

```diff
@@ -50,6 +50,7 @@ export function buildTimeOfDayThemeScript(): string {
     "e.setAttribute(ATTR,t);",
+    "if(s)s[C]=t;",
     "}",
```

`node --test src/lib/time-of-day-theme.test.ts` exits 1: 28 pass, 5 fail.

Failing tests in `storage writes`:

- 48 rows with no stored key write nothing
- S1 no stored key, OS light, night
- S2 no stored key, OS light, day
- S3 no stored key, OS dark, day
- S4 legacy automatic seed, OS light, day

First failure (48 rows):

```text
AssertionError [ERR_ASSERTION]: hour 0, OS light
+ actual - expected

+ [
+   [
+     'set',
+     'theme-choice',
+     'dark'
+   ]
+ ]
- []
```

## B5: the script alone makes hour 12 dark

```diff
@@ -48,7 +48,7 @@ export function buildTimeOfDayThemeScript(): string {
     "var h=new Date().getHours();",
-    "t=(d||h>=NIGHT||h<DAY)?'dark':'light';",
+    "t=(d||h>=NIGHT||h<DAY||h===12)?'dark':'light';",
     "e.setAttribute(ATTR,t);",
```

`node --test src/lib/time-of-day-theme.test.ts` exits 1: 32 pass, 1 fail.

Failing test in `agreement with the resolvers`:

- 48 rows with no stored key match the resolvers

```text
AssertionError [ERR_ASSERTION]: hour 12, OS light

'dark' !== 'light'
```
