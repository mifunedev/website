# Row B8 on the original site and on this branch

Operator decision of 2026-12-28: compare the late theme change of row B8 on both builds with one method.

| Build | Commit |
|---|---|
| Original (`origin/master`) | `ba4e6d18bc6fb4c24d16a01c047f773bdd82a66e` |
| Branch | `7c17295590ae84717c7c59955c024debb478575b` |

The sections Method and Definition come from a commit before the first load of the comparison.

## Method

`flash-compare.mjs`, sha256 `b27eb78fddee05bf746d878cdaa1506acad2cfcfc550d7e933dacec470a5ae40`, measures both builds.

- Pages `/` and `/docs`, sizes 1280x720 and 414x896, the four modes, 10 loads of each: 160 loads for each build.
- Hour 21, device light. The storage keys set the mode.
- The two builds alternate load by load in one browser session. The build that goes first changes at each load. Each page and size is one locked job.
- The pass rule is the rule of run 3, unchanged. A load passes if the last class change is not later than the first paint. A load also passes if the change is less than 4 ms after the first paint and no frame came before the change.
- A failed load does not end a row. The script writes each load to a file.
- The script does not read the menu on either build. Rows B1 to B13 read the menu on the branch.

## Definition of "similar rate and size"

A late load is a load that fails the pass rule. The delay is the time of the class change minus the first paint.

- **Original clean:** the original has no late load, and the branch has one or more.
- **Similar:** each of these conditions is true:
  1. The original has one or more late loads.
  2. The late count of the branch is not more than two times the late count of the original.
  3. Fisher's exact test, two-sided, on the late counts gives p of 0.05 or more.
  4. The largest delay of the branch is not more than two times the largest delay of the original.
- **Neither:** each other result, also a result with no late load on either build.

## Interruption

In the last job (`/docs`, 1280x720), the browser did not start for the mode Light. The job stopped with 130 of 160 loads for each build. At that time, the late counts were 5 (original) and 9 (branch).

The job runs again with the same script. This rule comes from a commit before that run: the 10 Automatic loads of the first attempt stay in the count. The second attempt gives the modes Light, Dark, and System. The tables also list its 10 repeated Automatic loads, but the count does not include them.
