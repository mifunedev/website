# Brain + Hands: live preview measurements

Chromium measured the three figures on `/blog/coding-agent-brain-and-hand` at `2604cd5` and `7764d6a` on the same Next.js preview. Dimensions use CSS pixels in reading order.

| Viewport | Before | After | Minimum font after |
| --- | --- | --- | --- |
| 1280×720 | 992×660 / 992×408 / 992×512 | 640×336 / 640×208 / 640×201 | 16px |
| 1440×900 | 992×660 / 992×408 / 992×512 | 640×336 / 640×208 / 640×201 | 16px |
| 390×844 | 358×532 / 358×343 / 358×421 | 358×296 / 358×227 / 358×226 | 15px |
| 360×640 | 328×532 / 328×343 / 328×421 | 328×296 / 328×248 / 328×226 | 15px |

`node scripts/measure-diagrams.mjs --base http://localhost:3000 --session full158` checked 12 diagrams at each width. The three Brain + Hands figures fit below the header without clipping or internal scrolling. The earlier `brain-after-fixture-*` images show a layout test, not the live page.

## Desktop

[Before](brain-before-1280.jpg)

![Build isolation](brain-live-1280-0.jpg)
![Migration comparison](brain-live-1280-1.jpg)
![Workspace lifecycle](brain-live-1280-2.jpg)

## Mobile

[Before](brain-before-360.jpg)

![Build isolation](brain-live-360-0.jpg)
![Migration comparison](brain-live-360-1.jpg)
![Workspace lifecycle](brain-live-360-2.jpg)
