# Blog diagram layout: after

Chromium rendered the 12 Mermaid fences from six posts at 390 × 844 and 1280 × 800.
The local fixture used `MermaidDiagram`, Mermaid 11.17.2, the compiled blog styles and Montserrat.
The full site could not load `@mifunedev/pricing@1.28.0-rc.25` from the offline cache.

The table records a dark-mode run with an 850 ms font delay and no font cache.
The screenshots use preloaded fonts to isolate connector placement. The mobile capture scrolls the diagram to the title.

The light-mode run with preloaded fonts also passed all 24 checks.
A separate `MarkdownContent` run verified horizontal scrolling to the last pixel on mobile and no page overflow at either width.

Source: http://127.0.0.1:3158

| post | # | viewport | viewBox w | rendered w | container w | label font px | effective px | scrolls | crossed titles | clipped labels | outside viewport |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| coding-agent-brain-and-hand | 1 | 390 | 696 | 522 | 356 | 16 | 12 | yes | — | — | no |
| coding-agent-brain-and-hand | 2 | 390 | 586 | 440 | 356 | 16 | 12 | yes | — | — | no |
| coding-agent-brain-and-hand | 3 | 390 | 586 | 440 | 356 | 16 | 12 | yes | — | — | no |
| containers-microvms-vms | 1 | 390 | 746 | 560 | 356 | 16 | 12 | yes | — | — | no |
| containers-microvms-vms | 2 | 390 | 831 | 624 | 356 | 16 | 12 | yes | — | — | no |
| four-words-multi-agent | 1 | 390 | 810 | 608 | 356 | 16 | 12 | yes | — | — | no |
| swe-toolkit-2026 | 1 | 390 | 896 | 672 | 356 | 16 | 12 | yes | — | — | no |
| tokenmaxxing-openharness | 1 | 390 | 704 | 528 | 356 | 16 | 12 | yes | — | — | no |
| tokenmaxxing-openharness | 2 | 390 | 553 | 415 | 356 | 16 | 12 | yes | — | — | no |
| voice-control-coding-agents-tailscale-ssh | 1 | 390 | 1245 | 934 | 356 | 16 | 12 | yes | — | — | no |
| voice-control-coding-agents-tailscale-ssh | 2 | 390 | 831 | 623 | 356 | 16 | 12 | yes | — | — | no |
| voice-control-coding-agents-tailscale-ssh | 3 | 390 | 586 | 440 | 356 | 16 | 12 | yes | — | — | no |
| coding-agent-brain-and-hand | 1 | 1280 | 696 | 696 | 990 | 16 | 16 | no | — | — | no |
| coding-agent-brain-and-hand | 2 | 1280 | 586 | 586 | 990 | 16 | 16 | no | — | — | no |
| coding-agent-brain-and-hand | 3 | 1280 | 586 | 586 | 990 | 16 | 16 | no | — | — | no |
| containers-microvms-vms | 1 | 1280 | 746 | 746 | 990 | 16 | 16 | no | — | — | no |
| containers-microvms-vms | 2 | 1280 | 831 | 831 | 990 | 16 | 16 | no | — | — | no |
| four-words-multi-agent | 1 | 1280 | 810 | 810 | 990 | 16 | 16 | no | — | — | no |
| swe-toolkit-2026 | 1 | 1280 | 896 | 896 | 990 | 16 | 16 | no | — | — | no |
| tokenmaxxing-openharness | 1 | 1280 | 704 | 704 | 990 | 16 | 16 | no | — | — | no |
| tokenmaxxing-openharness | 2 | 1280 | 553 | 553 | 990 | 16 | 16 | no | — | — | no |
| voice-control-coding-agents-tailscale-ssh | 1 | 1280 | 1245 | 958 | 990 | 16 | 12.3 | no | — | — | no |
| voice-control-coding-agents-tailscale-ssh | 2 | 1280 | 831 | 831 | 990 | 16 | 16 | no | — | — | no |
| voice-control-coding-agents-tailscale-ssh | 3 | 1280 | 586 | 586 | 990 | 16 | 16 | no | — | — | no |

![1: Sandbox, 2: Sandbox](four-1280-after.jpg)

Callouts: 1: Sandbox, 2: Sandbox

![1: Good tokenmaxxing](tokenmaxxing-390-after.jpg)

Callouts: 1: Good tokenmaxxing

![1: Project Docker network](voice-1280-after.jpg)

Callouts: 1: Project Docker network
