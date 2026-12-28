# Row B8 on the original site and on this branch

Supervisor decision of 2026-12-28, under the general approval of the operator: compare the late theme change of row B8 on both builds with one method.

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

## Result

**Similar.** The original site has the late theme change too. This branch does not cause it.

| Build | Late loads | Rate | Largest delay | Median delay of the late loads |
|---|---|---|---|---|
| Original | 5 of 160 | 3.1% | 154.4 ms | 8.7 ms |
| Branch | 9 of 160 | 5.6% | 244.5 ms | 15.7 ms |

| Condition | Value | Result |
|---|---|---|
| 1. The original has a late load | 5 | true |
| 2. Branch count is not more than two times the original count | 9, limit 10 | true |
| 3. Fisher's exact test, two-sided | p = 0.41 | true |
| 4. Largest branch delay is not more than two times the largest original delay | 244.5 ms, limit 308.8 ms | true |

With the 10 repeated Automatic loads, the counts are 6 of 170 and 9 of 170, p = 0.60. Each condition stays true.

**Limit of this result:** the branch has the higher count and the larger delays. The sample shows no significant difference. The sample is too small to exclude a small difference.

No load used the 4 ms exception. Each load has one class change, and the final theme is correct on each load.

## Control

The script ran two times with a deliberate break: 50 ms after the first paint, the init script flips the theme class. Both loads gave FAIL.

| Load | Class changes | Last change (ms) | First paint (ms) | Delay (ms) |
|---|---|---|---|---|
| 1 | 3 | 1637.4 | 300 | 1337.4 |
| 2 | 3 | 1424.6 | 988 | 436.6 |

## Each load

Each value is the time of the last class change minus the first paint, in ms. A negative value is a change before the first paint. **Bold** is a late load. `flash-loads.jsonl` has the raw values.

### Original

| Page | Size | Mode | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | 1280x720 | Automatic | -367 | -640.4 | -898.4 | -80.5 | -705.9 | -133.6 | -377.7 | -598.8 | -470.7 | -824.1 |
| `/` | 1280x720 | Light | -37.8 | -752.9 | -79 | -147.8 | -461.4 | -319.2 | -355.7 | -134.6 | -481.6 | -282.3 |
| `/` | 1280x720 | Dark | -249.5 | -95.6 | -76.5 | -3.8 | -71.7 | -0.5 | -768.6 | -9.3 | -713 | -188 |
| `/` | 1280x720 | System | -646.6 | -28.7 | -76.9 | -570.3 | -819.7 | -18.6 | -405 | -753.2 | -507.9 | -545.5 |
| `/` | 414x896 | Automatic | -485.6 | **8.7** | -185.8 | -163.7 | -342.2 | -266.2 | -30.1 | -358.2 | -333.4 | -293.6 |
| `/` | 414x896 | Light | -31.6 | -119.2 | -17.5 | -149.8 | -302.7 | -54.3 | -288.4 | -129.1 | -379.7 | -238.7 |
| `/` | 414x896 | Dark | -29.2 | -40.6 | **23.4** | -393.3 | -21.7 | -28.9 | -162.5 | -363.7 | -301.6 | -231.3 |
| `/` | 414x896 | System | -211.4 | -35.9 | -372.4 | -141.8 | **0.3** | -227 | -191.4 | -257.8 | -290.9 | -162.5 |
| `/docs` | 1280x720 | Automatic | -528.5 | **3.1** | -358.4 | -523.2 | -225 | -210.1 | -110.1 | -172.4 | -394.4 | -171.4 |
| `/docs` | 1280x720 | Light | -156.2 | -222.6 | -322.1 | -31.1 | -152.9 | -228.8 | -290.2 | -231.3 | -174.9 | -112.5 |
| `/docs` | 1280x720 | Dark | -188.6 | -298.3 | -149.4 | -3.1 | -292 | -243.6 | -40.6 | -46.7 | -170.3 | -281.9 |
| `/docs` | 1280x720 | System | -181.1 | -405.7 | -268.4 | -275.3 | -46.7 | -325.4 | -74 | -8.7 | -167.2 | -272.6 |
| `/docs` | 414x896 | Automatic | **154.4** | -205 | -314.6 | -51.4 | -261.4 | -115.9 | -180 | -359.8 | -201 | -236.2 |
| `/docs` | 414x896 | Light | -201.5 | -27.4 | -220.8 | -189 | -42.2 | -98.9 | -207.2 | -34.6 | -173.8 | -22.4 |
| `/docs` | 414x896 | Dark | -32.6 | -28.7 | -367.1 | -136.4 | -384.9 | -186.4 | -194.4 | -223.6 | -328.6 | -52.5 |
| `/docs` | 414x896 | System | -62.3 | -1.4 | -466.7 | -338.4 | -142.9 | -5.5 | -244.1 | -192.4 | -119.7 | -220 |
| `/docs` | 1280x720 | Automatic (repeat, not in the count) | -17 | -353.8 | -18.2 | -81.9 | -267.2 | -231.7 | -299.5 | -263.9 | -148.9 | **3.5** |

### Branch

| Page | Size | Mode | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | 1280x720 | Automatic | -35.3 | -18.2 | -629.7 | -584.3 | -230.9 | -514.6 | -490.9 | -31.6 | -774.7 | -534.9 |
| `/` | 1280x720 | Light | **85.4** | -73.3 | **0.8** | -441.4 | -727.1 | -605 | -547.6 | -13.6 | -35.2 | -1.1 |
| `/` | 1280x720 | Dark | -90.9 | -996 | -607 | -795.8 | -499.7 | -0.9 | -216.4 | -405.2 | -149 | -491 |
| `/` | 1280x720 | System | **90.4** | -1305 | -186.2 | -548.9 | -32.1 | -52.8 | -241.3 | -624.8 | -17.2 | -37.2 |
| `/` | 414x896 | Automatic | -157.7 | -7.7 | -174.6 | -211.6 | **3.4** | -231.8 | -163.1 | -167.6 | -11.8 | -185.5 |
| `/` | 414x896 | Light | -293.6 | -40.1 | -265.6 | **15.2** | -149.1 | -313.7 | -213.2 | -30.4 | -62.8 | -225.8 |
| `/` | 414x896 | Dark | -32 | -28.8 | -324.7 | -29.4 | -330.5 | -317.3 | -19 | -154.2 | -279.4 | -376.7 |
| `/` | 414x896 | System | **244.5** | -288.5 | **15.7** | -327.1 | -156.5 | -16.6 | -23.3 | -349.2 | -230.8 | -224.2 |
| `/docs` | 1280x720 | Automatic | -503.2 | -12.3 | -266.2 | -70.9 | -17.3 | -139.3 | -133 | -263.1 | **4.4** | -187.1 |
| `/docs` | 1280x720 | Light | -19.6 | -202 | -336.1 | -236.1 | -160.6 | -238.7 | -282.8 | -237.5 | -111.1 | -265.9 |
| `/docs` | 1280x720 | Dark | -185.4 | -345.5 | -34.1 | -245.2 | -415.3 | -237.7 | -23.3 | -280.7 | -33.9 | -254.8 |
| `/docs` | 1280x720 | System | -81.9 | -21.6 | -24.6 | -427.1 | -281.4 | -138.1 | -150.6 | -150.5 | -266.2 | -299.9 |
| `/docs` | 414x896 | Automatic | -44.7 | -27.8 | -281.6 | -177.2 | -316.2 | -100.9 | -152.6 | -333.3 | -133.1 | -359.9 |
| `/docs` | 414x896 | Light | -35.8 | -453.5 | -302.1 | -29.7 | -179.1 | -168.7 | -230.8 | -124.4 | -100.9 | -225.2 |
| `/docs` | 414x896 | Dark | -198.8 | -435.3 | -324.3 | -118.8 | -297.7 | -104.7 | -125.7 | -242.9 | -14.8 | -173.5 |
| `/docs` | 414x896 | System | -572.3 | -57.9 | -638.3 | **35** | -228.3 | -131.9 | -256.7 | -240.5 | -527.3 | -134.2 |
| `/docs` | 1280x720 | Automatic (repeat, not in the count) | -64.7 | -627.9 | -249.9 | -255.4 | -145.6 | -293.1 | -262.6 | -13.6 | -145.2 | -209 |
