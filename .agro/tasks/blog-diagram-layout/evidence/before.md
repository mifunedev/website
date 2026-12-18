# Blog diagram layout: before

Chromium rendered the 12 Mermaid fences from six posts at 390 × 844 and 1280 × 800.
The local fixture used `MermaidDiagram`, Mermaid 11.17.2, the compiled blog styles and Montserrat.
The full site could not load `@mifunedev/pricing@1.28.0-rc.25` from the offline cache.

The table records a dark-mode run with an 850 ms font delay and no font cache.
The screenshots use preloaded fonts to isolate connector placement. The mobile capture scrolls the diagram to the title.

Baseline: `ff8e05a`. The check detected four crossed titles at each width.

Source: http://127.0.0.1:3158

| post | # | viewport | viewBox w | rendered w | container w | label font px | effective px | scrolls | crossed titles | clipped labels | outside viewport |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| coding-agent-brain-and-hand | 1 | 390 | 696 | 522 | 356 | 16 | 12 | yes | — | — | no |
| coding-agent-brain-and-hand | 2 | 390 | 584 | 439 | 356 | 16 | 12 | yes | — | Current app and schema | no |
| coding-agent-brain-and-hand | 3 | 390 | 586 | 440 | 356 | 16 | 12 | yes | — | Pause when idle, Resume, Reject migration, Original hand | no |
| containers-microvms-vms | 1 | 390 | 744 | 559 | 356 | 16 | 12 | yes | — | microVM, Full VM, KVM, Agent, Own guestkernel, Agent, Own minimalkernel, Agent | no |
| containers-microvms-vms | 2 | 390 | 832 | 625 | 356 | 16 | 12 | yes | — | Trust the codeAND the machineis only yours? | no |
| four-words-multi-agent | 1 | 390 | 471 | 354 | 356 | 16 | 12 | yes | Sandbox, Sandbox | — | no |
| swe-toolkit-2026 | 1 | 390 | 896 | 672 | 356 | 16 | 12 | yes | — | — | no |
| tokenmaxxing-openharness | 1 | 390 | 563 | 423 | 356 | 16 | 12 | yes | Good tokenmaxxing | Good tokenmaxxing, Bad tokenmaxxing, measures consumption, Token burn, More prompts, Frontier reasoning, Audit and memory | no |
| tokenmaxxing-openharness | 2 | 390 | 546 | 410 | 356 | 16 | 12 | yes | — | Shape the problem, Implementation, Memory workflow, Bounded cleanup, New work, What kind of work?, Compare and critique, Route the work, Pi, Hermes, Small model, Durable memory | no |
| voice-control-coding-agents-tailscale-ssh | 1 | 390 | 732 | 550 | 356 | 16 | 12 | yes | Project Docker network | Project Docker network, Tailnet | no |
| voice-control-coding-agents-tailscale-ssh | 2 | 390 | 839 | 630 | 356 | 16 | 12 | yes | — | — | no |
| voice-control-coding-agents-tailscale-ssh | 3 | 390 | 586 | 440 | 356 | 16 | 12 | yes | — | UI changes | no |
| coding-agent-brain-and-hand | 1 | 1280 | 696 | 696 | 990 | 16 | 16 | no | — | — | no |
| coding-agent-brain-and-hand | 2 | 1280 | 584 | 584 | 990 | 16 | 16 | no | — | Current app and schema | no |
| coding-agent-brain-and-hand | 3 | 1280 | 586 | 586 | 990 | 16 | 16 | no | — | Pause when idle, Resume, Reject migration, Original hand | no |
| containers-microvms-vms | 1 | 1280 | 744 | 744 | 990 | 16 | 16 | no | — | microVM, Full VM, KVM, Agent, Own guestkernel, Agent, Own minimalkernel, Agent, Hardware | no |
| containers-microvms-vms | 2 | 1280 | 832 | 832 | 990 | 16 | 16 | no | — | Trust the codeAND the machineis only yours? | no |
| four-words-multi-agent | 1 | 1280 | 471 | 471 | 990 | 16 | 16 | no | Sandbox, Sandbox | — | no |
| swe-toolkit-2026 | 1 | 1280 | 896 | 896 | 990 | 16 | 16 | no | — | — | no |
| tokenmaxxing-openharness | 1 | 1280 | 563 | 563 | 990 | 16 | 16 | no | Good tokenmaxxing | Good tokenmaxxing, Bad tokenmaxxing, measures consumption, Token burn, More prompts, Frontier reasoning, Audit and memory | no |
| tokenmaxxing-openharness | 2 | 1280 | 546 | 546 | 990 | 16 | 16 | no | — | Shape the problem, Implementation, Memory workflow, Bounded cleanup, New work, What kind of work?, Compare and critique, Route the work, Pi, Hermes, Small model, Durable memory | no |
| voice-control-coding-agents-tailscale-ssh | 1 | 1280 | 732 | 732 | 990 | 16 | 16 | no | Project Docker network | Project Docker network, SSH to brain-mifune, Tailnet | no |
| voice-control-coding-agents-tailscale-ssh | 2 | 1280 | 839 | 839 | 990 | 16 | 16 | no | — | — | no |
| voice-control-coding-agents-tailscale-ssh | 3 | 1280 | 586 | 586 | 990 | 16 | 16 | no | — | UI changes, other changes | no |

![1: Sandbox, 2: Sandbox](four-1280-before.jpg)

Callouts: 1: Sandbox, 2: Sandbox

![1: Good tokenmaxxing](tokenmaxxing-390-before.jpg)

Callouts: 1: Good tokenmaxxing

![1: Project Docker network](voice-1280-before.jpg)

Callouts: 1: Project Docker network
