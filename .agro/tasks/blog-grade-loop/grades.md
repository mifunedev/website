# Blog Pages `/grade` Log

Rubric: [rubric.md](rubric.md) (v1, frozen at `45f09b0d828c5103d192379134b1cd5a4deec613`).
Stage 0 shared template upgrade committed at `1b73bf673fcdf220d900333a88c1a98dae3c1f2f`.

---

# Post 1: `voice-control-coding-agents-tailscale-ssh`

## Round 0 (rubric v1)

Artifact: `posts/voice-control-coding-agents-tailscale-ssh.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx` at `1b73bf673fcdf220d900333a88c1a98dae3c1f2f`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| voice-control-coding-agents-tailscale-ssh-R0-G1 | 1 | 0.758 |
| voice-control-coding-agents-tailscale-ssh-R0-G2 | 1 | 0.739 |
| voice-control-coding-agents-tailscale-ssh-R0-G3 | 1 | 0.773 |
| voice-control-coding-agents-tailscale-ssh-R0-G4 | 1 | 0.787 |
| voice-control-coding-agents-tailscale-ssh-R0-G5 | 1 | 0.776 |
| voice-control-coding-agents-tailscale-ssh-R0-G6 | 2 | 0.717 |
| voice-control-coding-agents-tailscale-ssh-R0-G7 | 2 | 0.749 |
| voice-control-coding-agents-tailscale-ssh-R0-G8 | 2 | 0.750 |
| voice-control-coding-agents-tailscale-ssh-R0-G9 | 2 | 0.766 |
| voice-control-coding-agents-tailscale-ssh-R0-G10 | 2 | 0.724 |

```text
n: 10
mean: 0.754
min: 0.717
max: 0.787
sd: 0.023
```

Arithmetic check: all 10 reports ok (`diff 0.000`), zero outliers (median `0.754`, max deviation `0.037 <= 0.050`).
Mean per criterion: C1 0.859 · C2 0.847 · C3 0.661 · C4 0.923 · C5 0.673 · C6 0.850 · C7 0.823 · C8 0.905 · C9 0.610 · C10 0.000
First-gap counts: C10 10/10
Top gaps: C10 (0.060), C3 (0.041), C5 (0.033), C9 (0.023), C2 (0.021), C6 (0.018), C7 (0.018), C1 (0.017), C4 (0.008), C8 (0.008)
Verified findings:
- P1 (C2/C9): `posts/voice-control-coding-agents-tailscale-ssh.md:41` says "select the running Brain node and open **Connect → Browser terminal**", whereas `content/docs/console/connect.md:7-11,35` documents the node page's **Connect** card as having a **Terminal** tile and the **Nodes** list page's **Connect** menu as having **Browser terminal (Ghostty)**.
- P1 (C3): `posts/voice-control-coding-agents-tailscale-ssh.md:37,114` lacks contextual in-body bridges to Mifune Console evaluation (`12 free hours`, no card, `/pricing`) and self-hosted AGRO docs (`/docs/agro/intro`).
- P1 (C5/C4/C7): `posts/voice-control-coding-agents-tailscale-ssh.md:14-66` has no self-contained Local vs. Mifune comparison table for AEO extraction, uses bold-prefixed paragraphs instead of `###` headings for the 4 setup steps, has `"Grokbot"` vs. `"Grok Bot"` inconsistency at line 55, and places an awkward mid-paragraph link at line 100.
- P2 (C6): `src/app/blog/[slug]/page.tsx` and `src/components/ui/MarkdownContent.tsx` lack heading anchor IDs and an in-page jump/TOC nav for multi-section tutorials.
- P1 (C10): No companion `flaw-register.md` exists yet at `1b73bf6`.
Rejected findings:
- `G7` noted omitting `agro tool install tailscale --host`: rejected as a defect because line 41 explicitly states "Start with Tailscale installed and `tailscaled` running in both environments" as a prerequisite; adding a brief link to `/docs/console/connect` covers installation cleanly without bloating the step.
Decision: continue (`mean 0.754 < 0.900` and P1 findings present)
