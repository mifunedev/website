# Operator positioning: software factory

The operator gave this positioning on 2026-12-12, after the spec was approved, with a correction the same day (fork added). It is the source for each claim that has no AGRO or agro-console source.

- A hand can hold as many projects as it likes, laid out as ~/projects/<owner>/<repo> on the hand.
- Why hands exist: keep the brain from being starved of resources by the work the hands do.
- The pitch: a lights-out software factory in the cloud.
- Control hands from local envs, share them across teams, or move the brain to the cloud to control always-on hands.
- Pause, restart and/or fork hands as needed (ties to the budget-control story).
Use these in the software-factory message. Back each with an AGRO or agro-console source where one exists; where none exists, cite the operator statement and say so in the PR body. Never present an unshipped capability as shipped: if a source shows a capability is planned or flagged, word it as planned.
- Preferred operating model (operator, 2026-12-12): a brain node runs one main Herdr workspace. A supervisor tab there creates "advisor-*" tabs for work and "dev-*" tabs for dev environments. The operator talks only to the supervisor. The supervisor runs 10-minute monitors to check that advisor work keeps going, watches each advisor's context window, and at 50% or more waits for the next clean seam, has the advisor write a brief to re-ground from, runs /compact in that advisor's session, then re-anchors it from the brief. This is how long unattended work stays on track. Show this as how the software factory runs day to day (AGRO harness: .agro/skills/supervisor/SKILL.md is the source; cite it and the AGRO docs).
- Voice control (operator, 2026-12-12): this architecture lets a voice assistant (the operator uses grokbot over a Tailscale connection) control a brain in voice mode. Not a daily driver, but useful and fun for steering the software factory by voice. Treat it as a secondary "you can even" detail, not a headline. Cite the operator statement unless an AGRO source exists, and do not imply an official integration with a third-party product.
