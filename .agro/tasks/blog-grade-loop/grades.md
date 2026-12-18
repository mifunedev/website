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

## Round 1 (rubric v1)

Artifact: `posts/voice-control-coding-agents-tailscale-ssh.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `ce68280c34eb151b774c17e0b0fc382b9cdd5223`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: Fixed Console `Terminal` tile / `Browser terminal (Ghostty)` UI path (line 50) + `/docs/console/connect` link, normalized `Grokbot` casing (line 66), added inline onboarding bridges to Mifune Console (`12 free hours`, `/pricing`, Pay-As-You-Go from `$10`) and self-host AGRO (`curl` + `/docs/agro/intro`), added 4-row Local vs. Mifune Console comparison table, promoted setup steps 1–4 to `###` headings, tightened opening and QA prose, added shared-template "On this page" TOC + heading anchors + `/services` link, and created `flaw-register.md`.

| Grader | Batch | Total |
| --- | --- | ---: |
| voice-control-coding-agents-tailscale-ssh-R1-G1 | 1 | 0.945 |
| voice-control-coding-agents-tailscale-ssh-R1-G2 | 1 | 0.934 |
| voice-control-coding-agents-tailscale-ssh-R1-G3 | 1 | 0.942 |
| voice-control-coding-agents-tailscale-ssh-R1-G4 | 1 | 0.924 |
| voice-control-coding-agents-tailscale-ssh-R1-G5 | 1 | 0.933 |
| voice-control-coding-agents-tailscale-ssh-R1-G6 | 2 | 0.941 |
| voice-control-coding-agents-tailscale-ssh-R1-G7 | 2 | 0.934 |
| voice-control-coding-agents-tailscale-ssh-R1-G8 | 2 | 0.948 |
| voice-control-coding-agents-tailscale-ssh-R1-G9 | 2 | 0.929 |
| voice-control-coding-agents-tailscale-ssh-R1-G10 | 2 | 0.923 |

```text
n: 10
mean: 0.935
min: 0.923
max: 0.948
sd: 0.009
mean_prev: 0.754
sd_prev: 0.023
spread: 0.023
delta: 0.181
decision: continue
```

Arithmetic check: all 10 reports ok (`diff 0.000`), zero outliers (median `0.934`, max deviation `0.014 <= 0.050`).
Mean per criterion: C1 0.938 · C2 0.962 · C3 0.943 · C4 0.967 · C5 0.906 · C6 0.913 · C7 0.897 · C8 0.967 · C9 0.923 · C10 0.927
First-gap counts: C6 4/10, C7 3/10, C5 3/10
Top gaps: C6 (0.010), C7 (0.010), C5 (0.009), C1 (0.007), C3 (0.007), C2 (0.005), C9 (0.005), C10 (0.004), C4 (0.003), C8 (0.003)
Verified findings: none (only minor P2 polish: dark-only Mermaid container in light mode already logged as T-3, minor link density on line 37).
Rejected findings: none
Decision: stop: PASS-THRESHOLD (`mean 0.935 >= 0.900`, min criterion `C7 0.897 >= 0.800`, zero P0/P1 flaws; advancing to Post 2 per advisor brief § 3.3).

---

# Post 2: `coding-agent-brain-and-hand`

## Round 0 (rubric v1)

Artifact: `posts/coding-agent-brain-and-hand.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx` at `35338f26d652c0a71b5b38ce861804e1e936f1d5`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| coding-agent-brain-and-hand-R0-G1 | 1 | 0.668 |
| coding-agent-brain-and-hand-R0-G2 | 1 | 0.660 |
| coding-agent-brain-and-hand-R0-G3 | 1 | 0.679 |
| coding-agent-brain-and-hand-R0-G4 | 1 | 0.676 |
| coding-agent-brain-and-hand-R0-G5 | 1 | 0.646 |
| coding-agent-brain-and-hand-R0-G6 | 2 | 0.647 |
| coding-agent-brain-and-hand-R0-G7 | 2 | 0.646 |
| coding-agent-brain-and-hand-R0-G8 | 2 | 0.667 |
| coding-agent-brain-and-hand-R0-G9 | 2 | 0.690 |
| coding-agent-brain-and-hand-R0-G10 | 2 | 0.706 |

```text
n: 10
mean: 0.669
min: 0.646
max: 0.706
sd: 0.020
```

Arithmetic check: all 10 reports ok (`diff 0.000`), zero outliers (median `0.668`, max deviation `0.038 <= 0.050`).
Mean per criterion: C1 0.890 · C2 0.648 · C3 0.535 · C4 0.788 · C5 0.572 · C6 0.883 · C7 0.707 · C8 0.815 · C9 0.335 · C10 0.145
First-gap counts: C3 6/10, C2 2/10, C10 2/10
Top gaps: C3 (0.056), C10 (0.051), C2 (0.049), C5 (0.043), C9 (0.040), C7 (0.029), C4 (0.021), C8 (0.015), C6 (0.014), C1 (0.013)
Verified findings:
- P1 (C2/C9): `posts/coding-agent-brain-and-hand.md:53` links to a stale GitHub `development`-branch path (`.agro/skills/sandbox/references/hands.md#choose-when`; hands skill lives at `.agro/skills/hands/references/hands.md#choose-when`), and line 38 links to mutable `development` branch `docs/lifecycle-commands.md` instead of on-site `/docs/agro/lifecycle-commands`.
- P1 (C2): `posts/coding-agent-brain-and-hand.md:15` omits that only persistent hands can pause and fork (disposable hands cannot pause or fork per `content/docs/console/nodes.md`), and omits concrete `agro hands` CLI verbs (`fork`, `pause`, `resume`, `destroy`).
- P1 (C3/C8): `posts/coding-agent-brain-and-hand.md:72` ends with a bare link `[Run AGRO on Mifune Console](/blog/run-agro-on-mifune-console)` with no contextual onboarding bridges to Mifune Console (`12 free hours`, no card, Pay-As-You-Go from `$10`, `/pricing`, `/docs/console/nodes`) or self-hosting AGRO (`curl` / `/docs/agro/intro`).
- P1 (C5/C7): Only two `##` headings (suppressing the "On this page" TOC), no Brain-vs-Hand / Worktree-vs-Hand-Fork comparison table, no numbered migration rehearsal checklist, bare trailing links on lines 32, 38, 53, and 72, and line 53 pivots to a parallel Herdr workflow without a subheading.
- P2 (C4): Legacy inline `author:` frontmatter (lines 7–10) omits `author.url` in JSON-LD/byline compared to canonical `authors: ["ryan"]`.
- P1 (C10): No `coding-agent-brain-and-hand` section exists in `flaw-register.md` yet.
Rejected findings: none
Decision: continue (`mean 0.669 < 0.900` and P1 findings present)

## Round 1 (rubric v1)

Artifact: `posts/coding-agent-brain-and-hand.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `src/components/ui/MermaidDiagram.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `4782d4ae6f3f6f2651a24eacfaa24ae4d91aa314`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: Fixed shared `MermaidDiagram.tsx` and `MarkdownContent.tsx` (serialized renders, light/dark `useTheme()` palettes, `DOMParser` `viewBox`/`preserveAspectRatio`/`aspect-ratio`/`max-height` responsive sizing, `extractText` for Mermaid blocks, scratch-DOM cleanup); replaced both stale/mutable GitHub `development` links with `/docs/agro/lifecycle-commands` and `/docs/console/nodes#brain-and-hands`; clarified persistent vs. disposable Hand rules and added copyable `agro hands fork/pause/resume/destroy` commands; added 5-row comparison table, 3-step rehearsal list, `## Git worktrees vs. hand forks for parallel work`, and `## Start with Brain + Hands` onboarding section; normalized `authors: ["ryan"]`; updated `flaw-register.md`.

| Grader | Batch | Total |
| --- | --- | ---: |
| coding-agent-brain-and-hand-R1-G1 | 1 | 0.944 |
| coding-agent-brain-and-hand-R1-G2 | 1 | 0.935 |
| coding-agent-brain-and-hand-R1-G3 | 1 | 0.943 |
| coding-agent-brain-and-hand-R1-G4 | 1 | 0.939 |
| coding-agent-brain-and-hand-R1-G5 | 1 | 0.944 |
| coding-agent-brain-and-hand-R1-G6 | 2 | 0.950 |
| coding-agent-brain-and-hand-R1-G7 | 2 | 0.948 |
| coding-agent-brain-and-hand-R1-G8 | 2 | 0.939 |
| coding-agent-brain-and-hand-R1-G9 | 2 | 0.951 |
| coding-agent-brain-and-hand-R1-G10 | 2 | 0.942 |

```text
n: 10
mean: 0.944
min: 0.935
max: 0.951
sd: 0.005
mean_prev: 0.669
sd_prev: 0.020
spread: 0.020
delta: 0.275
decision: continue
```

Arithmetic check: all 10 reports ok (`diff 0.000`), zero outliers (median `0.944`, max deviation `0.009 <= 0.050`).
Mean per criterion: C1 0.948 · C2 0.958 · C3 0.941 · C4 0.972 · C5 0.910 · C6 0.949 · C7 0.902 · C8 0.972 · C9 0.948 · C10 0.932
First-gap counts: C7 5/10, C5 5/10
Top gaps: C7 (0.010), C5 (0.009), C3 (0.007), C1 (0.006), C6 (0.006), C2 (0.006), C10 (0.004), C9 (0.003), C4 (0.003), C8 (0.002)
Verified findings: none (only minor P2 polish: `Brain`/`Hand` casing consistency in lines 58–70 and paragraph density on line 64).
Rejected findings: none
Decision: stop: PASS-THRESHOLD (`mean 0.944 >= 0.900`, min criterion `C7 0.902 >= 0.800`, zero P0/P1 flaws; advancing to Post 3 per advisor brief § 3.3).

---

# Post 3: `agro-getting-started`

## Round 0 (rubric v1)

Artifact: `posts/agro-getting-started.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `609a0862a2a3aabe74e1cc4fa27e8ab63b929075`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| agro-getting-started-R0-G1 | 1 | 0.815 |
| agro-getting-started-R0-G2 | 1 | 0.758 |
| agro-getting-started-R0-G3 | 1 | 0.752 |
| agro-getting-started-R0-G4 | 1 | 0.769 |
| agro-getting-started-R0-G5 | 1 | 0.778 |
| agro-getting-started-R0-G6 | 2 | 0.734 |
| agro-getting-started-R0-G7 | 2 | 0.715 |
| agro-getting-started-R0-G8 | 2 | 0.759 |
| agro-getting-started-R0-G9 | 2 | 0.774 |
| agro-getting-started-R0-G10 | 2 | 0.778 |

```text
n: 10
mean: 0.763
min: 0.715
max: 0.815
sd: 0.027
```

Arithmetic check: all 10 reports ok (`diff 0.000`). Outlier check: `G1` (`0.815`) is `+0.051` from median `0.764`; reviewed per-criterion reasons — all adhere to rubric anchors without breaking the rubric, so `G1` stands.
Mean per criterion: C1 0.897 · C2 0.889 · C3 0.701 · C4 0.842 · C5 0.763 · C6 0.786 · C7 0.923 · C8 0.871 · C9 0.400 · C10 0.105
First-gap counts: C10 10/10
Top gaps: C10 (0.054), C9 (0.036), C3 (0.036), C6 (0.026), C5 (0.024), C4 (0.016), C2 (0.016), C1 (0.012), C8 (0.010), C7 (0.008)
Verified findings:
- P1 (C6): `posts/agro-getting-started.md:106-108` embeds `<video autoplay muted loop playsinline preload="none">` without `controls` or `prefers-reduced-motion` safety, and `src/components/ui/MarkdownContent.tsx` lacks a responsive/reduced-motion `video` component override.
- P1 (C3/C8): `posts/agro-getting-started.md:17,158-163` mentions Mifune Console without stating `12 free hours` (no card), Pay-As-You-Go from `$10`, or linking `/pricing` / `https://console.mifune.dev`, and `## Where to go next` omits the sequel `/blog/daily-work-with-agro`.
- P1 (C4): `posts/agro-getting-started.md:7-10` uses legacy inline `author:` frontmatter instead of `authors: ["ryan"]`, dropping `author.url` in `BlogPosting` JSON-LD and rendering an unlinked byline.
- P1 (C5): Missing a compact structured quick-reference table (host vs. sandbox lifecycle commands and/or self-host AGRO vs. Mifune Console) for standalone AEO quoting; Steps 4 and 8 open with bare code blocks without a 1-sentence lead-in.
- P2 (C6): `src/app/blog/[slug]/page.tsx` renders `<ol>` around TOC links, which double-numbers headings that already start with `1.`–`10.` (off-by-one because `Where you type each command` is item 1).
- P1 (C10/C9): No `agro-getting-started` section exists in `flaw-register.md` yet.
Rejected findings:
- `G3`, `G5`, `G7` flagged `--checkout <dir>` (line 65) vs. `--repo <dir>` in `scripts/check-docs-drift.mjs:71,113`: rejected after verifying `agro sandbox install --help`, which explicitly documents `--checkout <dir>` as the current canonical flag and `--repo <dir>` as a deprecated alias.
Decision: continue (`mean 0.763 < 0.900` and P1 findings present)

## Round 1 (rubric v1)

Artifact: `posts/agro-getting-started.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `3012367f19ed8d4030c1c99c6d47f48290171c0b`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: Normalized `authors: ["ryan"]`; removed `autoplay`/`loop` from Step 6 `<video>`, added `controls`, `preload="metadata"`, `aria-label`, and fallback text, plus a responsive `video` renderer in `MarkdownContent.tsx`; switched the shared "On this page" TOC to `<ul>` to eliminate off-by-one double-numbering; added Mifune Console (`12 free hours`, no card, Pay-As-You-Go from `$10`, `/pricing`, `console.mifune.dev`) bridges in intro and `## Where to go next` along with `/blog/daily-work-with-agro` and `/blog/coding-agent-brain-and-hand`; added a 7-row Host vs. Sandbox quick-reference lifecycle table and Step 4/8 lead-in sentences; updated `flaw-register.md`.

| Grader | Batch | Total |
| --- | --- | ---: |
| agro-getting-started-R1-G1 | 1 | 0.936 |
| agro-getting-started-R1-G2 | 1 | 0.960 |
| agro-getting-started-R1-G3 | 1 | 0.952 |
| agro-getting-started-R1-G4 | 1 | 0.944 |
| agro-getting-started-R1-G5 | 1 | 0.945 |
| agro-getting-started-R1-G6 | 2 | 0.947 |
| agro-getting-started-R1-G7 | 2 | 0.955 |
| agro-getting-started-R1-G8 | 2 | 0.967 |
| agro-getting-started-R1-G9 | 2 | 0.941 |
| agro-getting-started-R1-G10 | 2 | 0.958 |

```text
n: 10
mean: 0.951
min: 0.936
max: 0.967
sd: 0.010
mean_prev: 0.763
sd_prev: 0.027
spread: 0.027
delta: 0.188
decision: continue
```

Arithmetic check: all 10 reports ok (`diff 0.000`), zero outliers (median `0.950`, max deviation `0.017 <= 0.050`).
Mean per criterion: C1 0.954 · C2 0.947 · C3 0.964 · C4 0.973 · C5 0.925 · C6 0.939 · C7 0.958 · C8 0.975 · C9 0.935 · C10 0.926
First-gap counts: C6 4/10, C2 3/10, C5 3/10
Top gaps: C5 (0.008), C2 (0.007), C6 (0.007), C1 (0.006), C10 (0.004), C3 (0.004), C7 (0.004), C9 (0.004), C4 (0.003), C8 (0.002)
Verified findings: none (only minor P2 polish: 12-item TOC mobile height, lifecycle table omitting Step 2/7, and `ED-4` 0.18.1 screenshots tracked for operator decision).
Rejected findings: none
Decision: stop: PASS-THRESHOLD (`mean 0.951 >= 0.900`, min criterion `C5 0.925 >= 0.800`, zero P0/P1 flaws; advancing to Post 4 per advisor brief § 3.3).

---

# Post 4: `daily-work-with-agro`

## Round 0 (rubric v1, n=3 per operator override)

Artifact: `posts/daily-work-with-agro.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `89b234813e1dacbd6e548e0822ccb9f8397d1632`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| daily-work-with-agro-R0-G1 | 1 | 0.730 |
| daily-work-with-agro-R0-G2 | 1 | 0.721 |
| daily-work-with-agro-R0-G3 | 1 | 0.704 |

```text
n: 3
mean: 0.718
min: 0.704
max: 0.730
sd: 0.013
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.721`, max deviation `0.017 <= 0.050`).
Mean per criterion: C1 0.860 · C2 0.927 · C3 0.550 · C4 0.677 · C5 0.760 · C6 0.733 · C7 0.850 · C8 0.820 · C9 0.417 · C10 0.200
First-gap counts: C3 3/3
Top gaps: C3 (0.054), C10 (0.048), C9 (0.035), C4 (0.032), C6 (0.032), C5 (0.024), C1 (0.017), C7 (0.015), C8 (0.014), C2 (0.010)
Verified findings:
- P1 (C6): `posts/daily-work-with-agro.md:78` embeds `<video ... autoplay muted loop playsinline preload="none">` without `controls`, `aria-label`, fallback text, or reduced-motion safety, and immediately duplicates its poster (`herdr-two-panes.png`) on line 80.
- P1 (C4): `posts/daily-work-with-agro.md:4` excerpt is 189 chars (over 120–160 target), and lines 7–10 use legacy inline `author:` frontmatter instead of `authors: ["ryan"]` (dropping `author.url` in `BlogPosting` JSON-LD and header byline).
- P1 (C3/C8): `posts/daily-work-with-agro.md:15,167-173` lacks contextual onboarding bridges to Mifune Console (`12 free hours`, no card, Pay-As-You-Go from `$10`, `/pricing`, `https://console.mifune.dev`) and self-hosted AGRO (`curl` / `/docs/agro/intro`), and `## Read more` omits `/blog/coding-agent-brain-and-hand` and on-site `/docs/agro/*` links.
- P2 (C1/C2/C5/C7): Opening leaves parallel-checkout collision / self-approval pain slightly implicit; lines 64–65 use `$WORKTREES_ROOT` and `$BASE` without 1-line inline gloss; line 82 repeats "The skill ..." three times; missing `Brain`/`Hands` canonical framing where Mifune Console is referenced.
- P1 (C10/C9): No `daily-work-with-agro` section exists in `flaw-register.md` yet.
Rejected findings: none
Decision: continue (`mean 0.718 < 0.900` and P1 findings present)

## Round 1 (rubric v1, n=3 per operator override)

Artifact: `posts/daily-work-with-agro.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `3ecde54cf1f47b200858c9b0fbdf6b32c19ab696`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: Tightened excerpt from 189 to 141 chars; normalized `authors: ["ryan"]`; replaced autoplay `<video>` with accessible `controls muted playsinline preload="metadata"` + `aria-label` + fallback text and removed duplicate `herdr-two-panes.png` image; added intro and closing self-host (`curl`/docs) + Mifune Console (`12 free hours`, no card, Pay-As-You-Go from `$10`, `/pricing`) bridges; made parallel-checkout collision / self-approval pain explicit; defined `$WORKTREES_ROOT` and `$BASE`; switched Herdr and directory-layout links to on-site `/docs/agro/*`; tightened `/herdr` prose; updated `flaw-register.md`.

| Grader | Batch | Total |
| --- | --- | ---: |
| daily-work-with-agro-R1-G1 | 1 | 0.934 |
| daily-work-with-agro-R1-G2 | 1 | 0.954 |
| daily-work-with-agro-R1-G3 | 1 | 0.945 |

```text
n: 3
mean: 0.944
min: 0.934
max: 0.954
sd: 0.010
mean_prev: 0.718
sd_prev: 0.013
spread: 0.013
delta: 0.226
decision: continue
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.945`, max deviation `0.011 <= 0.050`).
Mean per criterion: C1 0.940 · C2 0.963 · C3 0.923 · C4 0.963 · C5 0.913 · C6 0.960 · C7 0.920 · C8 0.967 · C9 0.953 · C10 0.940
First-gap counts: C3 3/3
Top gaps: C3 (0.009), C5 (0.009), C7 (0.008), C1 (0.007), C2 (0.005), C6 (0.005), C4 (0.004), C10 (0.004), C9 (0.003), C8 (0.003)
Verified findings: none (only minor P2 polish: optional mid-article scaling bridge in Step 6 and naming skills explicitly over "The skill").
Rejected findings: none
Decision: stop: PASS-THRESHOLD (`mean 0.944 >= 0.900`, min criterion `C5 0.913 >= 0.800`, zero P0/P1 flaws; advancing to Post 5 per advisor brief § 3.3).

---

# Post 5: `run-agro-on-mifune-console`

## Round 0 (rubric v1, n=3 per operator override)

Artifact: `posts/run-agro-on-mifune-console.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `aba8104edda624713705ce36243f02f9110c813f`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| run-agro-on-mifune-console-R0-G1 | 1 | 0.715 |
| run-agro-on-mifune-console-R0-G2 | 1 | 0.721 |
| run-agro-on-mifune-console-R0-G3 | 1 | 0.734 |

```text
n: 3
mean: 0.723
min: 0.715
max: 0.734
sd: 0.010
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.721`, max deviation `0.013 <= 0.050`).
Mean per criterion: C1 0.817 · C2 0.860 · C3 0.800 · C4 0.740 · C5 0.787 · C6 0.723 · C7 0.793 · C8 0.777 · C9 0.367 · C10 0.100
First-gap counts: C10 3/3
Top gaps: C10 (0.054), C9 (0.038), C6 (0.033), C4 (0.026), C3 (0.024), C1 (0.022), C5 (0.021), C7 (0.021), C2 (0.020), C8 (0.018)
Verified findings:
- P1 (C2/C9): `posts/run-agro-on-mifune-console.md:99-104` lists **Mobile** as a separate tile instead of inside **T3** (**Web** and **Mobile**), and says a hand shows only **Terminal**, **Desktop**, and **SSH** (omitting **Editor**), drifting from `content/docs/console/connect.md:13,19`.
- P1 (C6): `posts/run-agro-on-mifune-console.md:80` embeds `<video ... autoplay muted loop playsinline preload="none">` without `controls`, reduced-motion safety, or HTML5 fallback text.
- P1 (C4): `posts/run-agro-on-mifune-console.md:7-10` uses legacy inline `author:` frontmatter instead of `authors: ["ryan"]` (dropping `author.url` in `BlogPosting` JSON-LD and header byline); line 21 uses a raw URL anchor (`https://console.mifune.dev`).
- P1 (C3/C8): Links off-site to GitHub (`lines 127, 191, 192`) instead of on-site `/docs/agro/harnesses/overview`, `/docs/agro/lifecycle-commands`, and `/docs/console/*`; `## Further reading` omits forward-journey posts (`/blog/daily-work-with-agro`, `/blog/coding-agent-brain-and-hand`, `/blog/voice-control-coding-agents-tailscale-ssh`) and a self-host `curl` pointer.
- P2 (C1/C5/C7): Opening defers the `12 free hours` / no-card hook to Section 2; Section 2 bundles free-tier terms, PAYG billing, node specs, and `n8` monthly ceiling under one `## 2. Know the free-tier terms` heading without `###` subheadings.
- P1 (C10/C9): No `run-agro-on-mifune-console` section exists in `flaw-register.md` yet.
Rejected findings: none
Decision: continue (`mean 0.723 < 0.900` and P1 findings present)

## Round 1 (rubric v1, n=3 per operator override)

Artifact: `posts/run-agro-on-mifune-console.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `5cc3401eae003748d418ad0265a3eec19538d1da`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: Normalized `authors: ["ryan"]` and descriptive Mifune Console link anchor; surfaced the cloud-VM value, `12 free hours` / no-card / `$10` PAYG offer, and self-host `curl` alternative above the fold; added `###` subheadings in Section 2 while keeping all pricing numbers verbatim; replaced autoplay `<video>` with accessible user-controlled markup and fallback text; reconciled Connect-card tiles with `content/docs/console/connect.md:13,19` (with transparent note on `v1.26.0` screenshot); switched off-site GitHub links to on-site `/docs/agro/*` and `/docs/console/*` and expanded `## Further reading`; updated `flaw-register.md`.

| Grader | Batch | Total |
| --- | --- | ---: |
| run-agro-on-mifune-console-R1-G1 | 1 | 0.943 |
| run-agro-on-mifune-console-R1-G2 | 1 | 0.935 |
| run-agro-on-mifune-console-R1-G3 | 1 | 0.936 |

```text
n: 3
mean: 0.938
min: 0.935
max: 0.943
sd: 0.004
mean_prev: 0.723
sd_prev: 0.010
spread: 0.010
delta: 0.215
decision: continue
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.936`, max deviation `0.007 <= 0.050`).
Mean per criterion: C1 0.950 · C2 0.940 · C3 0.957 · C4 0.950 · C5 0.907 · C6 0.927 · C7 0.900 · C8 0.970 · C9 0.963 · C10 0.923
First-gap counts: C5 2/3, C7 1/3
Top gaps: C7 (0.010), C5 (0.009), C6 (0.009), C2 (0.008), C1 (0.006), C3 (0.005), C4 (0.005), C10 (0.005), C8 (0.002), C9 (0.002)
Verified findings: none (only minor P2 polish: tall inline `create-form.png` vertical framing, Section 2 placement ahead of Step 3, and `ED-6` screenshot recapture tracked for operator decision).
Rejected findings: none
Decision: stop: PASS-THRESHOLD (`mean 0.938 >= 0.900`, min criterion `C7 0.900 >= 0.800`, zero P0/P1 flaws; advancing to Post 6 per advisor brief § 3.3).

---

# Post 6: `first-sandbox-agent-auth`

## Round 0 (rubric v1, n=3 per operator override)

Artifact: `posts/first-sandbox-agent-auth.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `58b64201c3a9706dc712e7665a6f6a4cbc482180`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| first-sandbox-agent-auth-R0-G1 | 1 | 0.724 |
| first-sandbox-agent-auth-R0-G2 | 1 | 0.699 |
| first-sandbox-agent-auth-R0-G3 | 1 | 0.698 |

```text
n: 3
mean: 0.707
min: 0.698
max: 0.724
sd: 0.015
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.699`, max deviation `0.025 <= 0.050`).
Mean per criterion: C1 0.770 · C2 0.868 · C3 0.550 · C4 0.793 · C5 0.670 · C6 0.938 · C7 0.783 · C8 0.733 · C9 0.350 · C10 0.167
First-gap counts: C3 3/3
Top gaps: C3 (0.054), C10 (0.050), C9 (0.039), C5 (0.033), C1 (0.028), C7 (0.022), C8 (0.021), C4 (0.021), C2 (0.018), C6 (0.007)
Verified findings:
- P1 (C3/C8): `posts/first-sandbox-agent-auth.md` omits self-host `curl` install and any contextual bridge to Mifune Console (`12 free hours`, no card, Pay-As-You-Go from `$10`, `/pricing`, `https://console.mifune.dev`) and ends abruptly on line 238 with no `## Where to go next` section or companion post links.
- P1 (C4/C1): Excerpt (line 4) is 190 chars (exceeding 120–160 target) and teases second-sandbox inheritance ("shows what a second sandbox on the same host inherits") that Section 5 later retracts; opening defers durable-auth / host-isolation benefit.
- P1 (C2): Line 151 tells readers to start `codex` (`claude`, `codex`, `pi`, `hermes`) even though Step 3 never installs `codex`; line 236 loosely says the image changes "the tools" rather than the base runtime.
- P1 (C5/C7): Missing an AEO credential-persistence summary table (`gh`, Claude Code, Pi, Hermes -> login flow + credential path + persistence scope) and missing `Mifune Console` / `Brain` / `Hands` framing; repeats "image contains no agent CLI" and `~/.local` explanation multiple times; line 218 warning is plain text instead of a blockquote.
- P1 (C10/C9): No `first-sandbox-agent-auth` section exists in `flaw-register.md` yet.
Rejected findings: none
Decision: continue (`mean 0.707 < 0.900` and P1 findings present)

## Round 1 (rubric v1, n=3 per operator override)

Artifact: `posts/first-sandbox-agent-auth.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `4ee69a0931f2a23c609f6bab50fa29d502c7e885`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: Tightened excerpt from 190 to 146 chars and removed retracted second-sandbox inheritance claim; added host-isolation and `/home/sandbox` persistence opening plus self-host `curl` and Mifune Console (`12 free hours`, no card, `$10` PAYG, `/pricing`) bridges; removed un-installed `codex` from Step 3 and tightened line 243 to "base runtime"; added 4-row credential-persistence summary table (`gh`, Claude Code, Pi, Hermes); formatted Section 5 data-loss warning as blockquote; added `## Where to go next`; updated `flaw-register.md` (`P6-1`–`P6-4`, `ED-7`).

| Grader | Batch | Total |
| --- | --- | ---: |
| first-sandbox-agent-auth-R1-G1 | 1 | 0.940 |
| first-sandbox-agent-auth-R1-G2 | 1 | 0.926 |
| first-sandbox-agent-auth-R1-G3 | 1 | 0.925 |

```text
n: 3
mean: 0.930
min: 0.925
max: 0.940
sd: 0.008
mean_prev: 0.707
sd_prev: 0.015
spread: 0.015
delta: 0.223
decision: continue
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.926`, max deviation `0.014 <= 0.050`).
Mean per criterion: C1 0.920 · C2 0.927 · C3 0.945 · C4 0.945 · C5 0.892 · C6 0.957 · C7 0.878 · C8 0.967 · C9 0.983 · C10 0.898
First-gap counts: C7 1/3, C2 1/3, C5 1/3
Top gaps: C7 (0.012), C5 (0.011), C2 (0.010), C1 (0.010), C3 (0.007), C10 (0.006), C4 (0.006), C6 (0.005), C8 (0.003), C9 (0.001)
Verified findings: none (minor P2 polish noted: line 46 historical wording vs. lines 130/162, line 16 vs. 245 step-verb consistency, Section 5 isolation summary inside retraction blockquote, and `ED-7` historical callout rewrite tracked for operator decision).
Rejected findings: none
Decision: stop: PASS-THRESHOLD (`mean 0.930 >= 0.900`, min criterion `C7 0.878 >= 0.800`, zero P0 flaws; advancing to Post 7 per advisor brief § 3.3).

---

# Post 7: `tokenmaxxing-openharness`

## Round 0 (rubric v1, n=3 per operator override)

Artifact: `posts/tokenmaxxing-openharness.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `src/components/ui/MermaidDiagram.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `a6b0e188711a990118156f3e942e12ccf63bff14`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| tokenmaxxing-openharness-R0-G1 | 1 | 0.686 |
| tokenmaxxing-openharness-R0-G2 | 1 | 0.635 |
| tokenmaxxing-openharness-R0-G3 | 1 | 0.684 |

```text
n: 3
mean: 0.668
min: 0.635
max: 0.686
sd: 0.029
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.684`, max deviation `0.049 <= 0.050`).
Mean per criterion: C1 0.800 · C2 0.853 · C3 0.483 · C4 0.590 · C5 0.650 · C6 0.932 · C7 0.760 · C8 0.713 · C9 0.383 · C10 0.050
First-gap counts: C3 3/3
Top gaps: C3 (0.062), C10 (0.057), C4 (0.041), C9 (0.037), C5 (0.035), C1 (0.024), C7 (0.024), C8 (0.023), C2 (0.021), C6 (0.008)
Verified findings:
- P1 (C3/C8): `posts/tokenmaxxing-openharness.md:14-129` contains zero internal links and zero contextual onboarding bridges to self-hosting AGRO (`curl` / `/docs/agro/intro`, `/docs/agro/harnesses/overview`, `/docs/model-selection`) or evaluating Mifune Console (`12 free hours`, no card, Pay-As-You-Go from `$10`, `/pricing`, `https://console.mifune.dev`), and ends at line 129 with no `## Where to go next` section.
- P1 (C4/C2): `posts/tokenmaxxing-openharness.md:4` excerpt is 195 chars (exceeding 120–160 target), and line 5 retains legacy `"Open Harness"` in `categories` (drift vs. `"AGRO"` rename noted on line 12).
- P1 (C5/C7): `posts/tokenmaxxing-openharness.md:65-80` presents the 5-part AGRO routing split only as bold-lead paragraphs without `###` subheadings or a quotable AEO summary table (`Stage` / `Model or harness` / `Job` / `Install or boundary`), and omits canonical `Mifune Console` / `Brain` / `Hands` entity framing; prose repeats noun phrases (`Codex xhigh`, `Hermes`, `The leaderboard`).
- P2 (C1/C6): Opening (lines 14–18) defers naming AGRO and the 5-part routing split until lines 57–80; `agro harness install hermes` on line 71 is inline rather than a copyable fenced block.
- P1 (C10/C9): No `tokenmaxxing-openharness` section exists in `flaw-register.md` yet.
Rejected findings: none
Decision: continue (`mean 0.668 < 0.900` and P1 findings present)

## Round 1 (rubric v1, n=3 per operator override)

Artifact: `posts/tokenmaxxing-openharness.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `src/components/ui/MermaidDiagram.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `b8166105abdafa13c7e0c0439178b2b865d406d7`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: Tightened excerpt to 154 chars and replaced `"Open Harness"` with `"Model Routing"` in `categories`; added above-the-fold AGRO 5-part routing summary and onboarding bridge; added 5-row routing summary table, `###` role headings, and copyable `agro harness install hermes` block; added `## Where to go next`; updated `flaw-register.md`.

| Grader | Batch | Total |
| --- | --- | ---: |
| tokenmaxxing-openharness-R1-G1 | 1 | 0.808 |
| tokenmaxxing-openharness-R1-G2 | 1 | 0.812 |
| tokenmaxxing-openharness-R1-G3 | 1 | 0.773 |

```text
n: 3
mean: 0.798
min: 0.773
max: 0.812
sd: 0.021
mean_prev: 0.668
sd_prev: 0.029
spread: 0.029
delta: 0.130
decision: continue
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.808`, max deviation `0.035 <= 0.050`).
Mean per criterion: C1 0.903 · C2 0.417 · C3 0.667 · C4 0.893 · C5 0.867 · C6 0.953 · C7 0.880 · C8 0.960 · C9 0.943 · C10 0.650
First-gap counts: C2 3/3
Top gaps: C2 (0.082), C3 (0.040), C10 (0.021), C5 (0.013), C1 (0.012), C7 (0.012), C4 (0.011), C6 (0.006), C9 (0.003), C8 (0.003)
Verified findings:
- P0 (C2/C3/C10): `posts/tokenmaxxing-openharness.md:20,162` published wrong installer URL/shell `curl -fsSL https://agro.sh/install.sh | sh` instead of the canonical `curl -fsSL https://mifune.dev/install.sh | bash` (`src/components/pricing/SelfHostCommand.tsx:6`, `scripts/check-docs-drift.mjs:134`).
- P1 (C2): `posts/tokenmaxxing-openharness.md:165` says "Every account starts with 12 free hours" instead of matching personal-account free-tier scope (`content/docs/console/free-tier.md:7,26`).
- P2 (C4/C5/C7): `posts/tokenmaxxing-openharness.md:20,165` uses raw path anchor text `[/pricing](/pricing)` instead of descriptive text; `:20` says "Brain and Hands sandboxes" instead of "nodes" and packs the routing summary and onboarding CTA into one dense paragraph.
Rejected findings: none
Decision: continue (`mean 0.798 < 0.900`, P0 installer URL bug present — running Round 2)

## Round 2 (rubric v1, n=3 per operator override)

Artifact: `posts/tokenmaxxing-openharness.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `src/components/ui/MermaidDiagram.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `a98a6ed88bdb7e018a4da03e9edaf040ad0f7325`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: Replaced broken `curl -fsSL https://agro.sh/install.sh | sh` with canonical `curl -fsSL https://mifune.dev/install.sh | bash` (lines 22, 164); split lines 20 and 22 into two crisp paragraphs using `"Brain and Hands nodes"`; aligned free-tier wording to personal accounts after access review (line 167); replaced raw `[/pricing](/pricing)` with `[Mifune Console pricing](/pricing)` (lines 22, 167); added `[Getting started with AGRO](/blog/agro-getting-started)` to curated links; updated `flaw-register.md` (`P7-5` + shifted line numbers).

| Grader | Batch | Total |
| --- | --- | ---: |
| tokenmaxxing-openharness-R2-G1 | 1 | 0.953 |
| tokenmaxxing-openharness-R2-G2 | 1 | 0.961 |
| tokenmaxxing-openharness-R2-G3 | 1 | 0.945 |

```text
n: 3
mean: 0.953
min: 0.945
max: 0.961
sd: 0.008
mean_prev: 0.798
sd_prev: 0.021
spread: 0.021
delta: 0.155
decision: continue
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.953`, max deviation `0.008 <= 0.050`).
Mean per criterion: C1 0.950 · C2 0.963 · C3 0.957 · C4 0.953 · C5 0.943 · C6 0.953 · C7 0.913 · C8 0.960 · C9 1.000 · C10 0.950
First-gap counts: C7 3/3
Top gaps: C7 (0.009), C1 (0.006), C5 (0.006), C6 (0.006), C2 (0.005), C3 (0.005), C4 (0.005), C10 (0.003), C8 (0.003), C9 (0.000)
Verified findings: none (minor P2 polish: mild STE noun repetition on lines 14–28, line 22 omitting "after access review", and `ED-8` tracked for operator decision).
Rejected findings: none
Decision: stop: PASS-THRESHOLD (`mean 0.953 >= 0.900`, min criterion `C7 0.913 >= 0.800`, zero P0/P1 flaws; advancing to Post 8 per advisor brief § 3.3).

---

# Post 8: `containers-microvms-vms`

## Round 0 (rubric v1, n=3 per operator override)

Artifact: `posts/containers-microvms-vms.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `src/components/ui/MermaidDiagram.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `6a4ba3e9b3003fbc307cb0295fcf3ecd4e774a0b`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| containers-microvms-vms-R0-G1 | 1 | 0.668 |
| containers-microvms-vms-R0-G2 | 1 | 0.631 |
| containers-microvms-vms-R0-G3 | 1 | 0.690 |

```text
n: 3
mean: 0.663
min: 0.631
max: 0.690
sd: 0.030
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.668`, max deviation `0.037 <= 0.050`).
Mean per criterion: C1 0.860 · C2 0.767 · C3 0.483 · C4 0.717 · C5 0.683 · C6 0.893 · C7 0.650 · C8 0.717 · C9 0.333 · C10 0.083
First-gap counts: C3 3/3
Top gaps: C3 (0.062), C10 (0.055), C9 (0.040), C7 (0.035), C2 (0.033), C5 (0.032), C4 (0.028), C8 (0.023), C1 (0.017), C6 (0.013)
Verified findings:
- P1 (C2/C9): `posts/containers-microvms-vms.md:126` claims AGRO lists MicroSandbox in its runtime catalog as a planned microVM runtime, contradicting AGRO's current `docs/runtimes/overview.md:41-52` (Docker is the only runtime; any other runtime exits 1 with `unknown runtime "<runtime>" — the only runtime is docker`). Also line 130 loosely says "Docker as its only dependency" (host prerequisites are Docker, Git, and Node 22+).
- P1 (C3/C8): `posts/containers-microvms-vms.md:128-134` recommends an always-on VM host and ends with `## Try it` without bridging to Mifune Console (`Brain` + `Hands` nodes, `12 free hours` on the personal free tier after access review, no card, Pay-As-You-Go from `$10`, `/pricing`, `/docs/console/nodes`) or giving the canonical self-host command `curl -fsSL https://mifune.dev/install.sh | bash`, and links zero related blog posts.
- P1 (C4): `posts/containers-microvms-vms.md:4` excerpt is 212 chars (exceeding 120–160 target).
- P1 (C5/C6/C7): Six dense multi-sentence paragraphs (`lines 16, 60, 67, 75, 126, 130`), blank first header cell in the comparison table (`line 87`), inline CLI commands instead of copyable fenced blocks (`lines 60, 130`), and missing canonical `Mifune Console`/`Brain`/`Hands` entities.
- P1 (C10/C9): No `containers-microvms-vms` section exists in `flaw-register.md` yet.
Rejected findings: none
Decision: continue (`mean 0.663 < 0.900` and P1 findings present)

## Round 1 (rubric v1, n=3 per operator override)

Artifact: `posts/containers-microvms-vms.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `src/components/ui/MermaidDiagram.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `efca0dbdf16d4eb4813836302983964e42e924fe`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: Tightened excerpt to 141 chars; replaced stale MicroSandbox catalog claim with current Docker-only runtime catalog truth (`docs/runtimes/overview.md`) and updated host prerequisites to Docker, Git, and Node 22+; split six dense paragraphs and trimmed noun repetition; renamed `## So which box?` to `## How to choose: VM, container, or microVM` and added `Dimension` table header; added copyable `bash` blocks (`agro sandbox install docker --checkout <dir>` and `curl -fsSL https://mifune.dev/install.sh | bash`); bridged `## Where to run it` and `## Try it and where to go next` to Mifune Console (`Brain` + `Hands`, `12 free hours`, `$10` PAYG, `/pricing`, `/docs/console/nodes`) and 4 curated related posts; updated `flaw-register.md`.

| Grader | Batch | Total |
| --- | --- | ---: |
| containers-microvms-vms-R1-G1 | 1 | 0.926 |
| containers-microvms-vms-R1-G2 | 1 | 0.913 |
| containers-microvms-vms-R1-G3 | 1 | 0.921 |

```text
n: 3
mean: 0.920
min: 0.913
max: 0.926
sd: 0.007
mean_prev: 0.663
sd_prev: 0.030
spread: 0.030
delta: 0.257
decision: continue
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.921`, max deviation `0.008 <= 0.050`).
Mean per criterion: C1 0.953 · C2 0.970 · C3 0.950 · C4 0.947 · C5 0.907 · C6 0.957 · C7 0.920 · C8 0.953 · C9 0.550 · C10 0.907
First-gap counts: C9 3/3
Top gaps: C9 (0.027), C5 (0.009), C7 (0.008), C1 (0.006), C3 (0.006), C10 (0.006), C4 (0.005), C6 (0.005), C2 (0.004), C8 (0.003)
Verified findings:
- P1 (C9): `.agro/tasks/blog-grade-loop/flaw-register.md:162` (`P8-1`) cited line `146` for Docker, Git, and Node 22+ host prerequisites instead of line `148`.
Rejected findings: none
Decision: continue (`C9 mean 0.550 < 0.800` due to 2-line citation typo in `flaw-register.md:162`; fixing `flaw-register.md` and running Round 2)

## Round 2 (rubric v1, n=3 per operator override)

Artifact: `posts/containers-microvms-vms.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `src/components/ui/MermaidDiagram.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `685341c171ce285711d97aa0f105a43bea702cb1`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: Fixed `P8-1` line citation in `.agro/tasks/blog-grade-loop/flaw-register.md:162` (`line 146` → `line 148` for Docker, Git, and Node 22+ host prerequisites).

| Grader | Batch | Total |
| --- | --- | ---: |
| containers-microvms-vms-R2-G1 | 1 | 0.948 |
| containers-microvms-vms-R2-G2 | 1 | 0.959 |
| containers-microvms-vms-R2-G3 | 1 | 0.941 |

```text
n: 3
mean: 0.949
min: 0.941
max: 0.959
sd: 0.009
mean_prev: 0.920
sd_prev: 0.007
spread: 0.009
delta: 0.029
decision: continue
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.948`, max deviation `0.011 <= 0.050`).
Mean per criterion: C1 0.953 · C2 0.963 · C3 0.950 · C4 0.943 · C5 0.940 · C6 0.950 · C7 0.920 · C8 0.957 · C9 0.970 · C10 0.947
First-gap counts: C7 3/3
Top gaps: C7 (0.008), C6 (0.006), C5 (0.006), C1 (0.006), C3 (0.006), C4 (0.006), C2 (0.005), C10 (0.003), C8 (0.003), C9 (0.002)
Verified findings: none (minor P2 polish: 97-word paragraph on line 148, `dateModified` schema parity, and `ED-9` tracked for operator decision).
Rejected findings: none
Decision: stop: PASS-THRESHOLD (`mean 0.949 >= 0.900`, min criterion `C7 0.920 >= 0.800`, zero P0/P1 flaws; advancing to Post 9 per advisor brief § 3.3).

---

# Post 9: `compound-engineering`

## Round 0 (rubric v1, n=3 per operator override)

Artifact: `posts/compound-engineering.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `a986c54a4798e3651dac4d2856c563e95eb52ccd`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| compound-engineering-R0-G1 | 1 | 0.678 |
| compound-engineering-R0-G2 | 1 | 0.687 |
| compound-engineering-R0-G3 | 1 | 0.673 |

```text
n: 3
mean: 0.679
min: 0.673
max: 0.687
sd: 0.007
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.678`, max deviation `0.009 <= 0.050`).
Mean per criterion: C1 0.800 · C2 0.890 · C3 0.550 · C4 0.830 · C5 0.550 · C6 0.900 · C7 0.603 · C8 0.717 · C9 0.417 · C10 0.067
First-gap counts: C10 2/3, C3 1/3
Top gaps: C10 (0.056), C3 (0.054), C5 (0.045), C7 (0.040), C9 (0.035), C1 (0.024), C8 (0.023), C4 (0.017), C2 (0.015), C6 (0.012)
Verified findings:
- P1 (C3/C8): `posts/compound-engineering.md:50-54` lacks a copyable self-host install block (`curl -fsSL https://mifune.dev/install.sh | bash` + `agro sandbox install docker`), omits any contextual Mifune Console bridge (`Brain` + `Hands` nodes, `12 free hours` on the personal free tier after access review, no card, Pay-As-You-Go from `$10`, `/pricing`), and links zero related blog posts.
- P1 (C5/C4/C7): `posts/compound-engineering.md:14-48` buries the four AGRO mechanisms and two failure modes in dense 73–115-word bold-lead prose paragraphs with repetitive sentence stems (`"The post..."`, `"The idea..."`, `"The fix..."`), zero summary tables or `###` subheadings, conversational `##` headings, and no canonical `AGRO` naming in the opening or `Mifune Console`/`Brain`/`Hands` context.
- P1 (C2/C9): Line 28 promises a file pointer for each mechanism, but line 34 leaves the load-bearing-paths regression guardrail without a pointer (or clarification that it lives in the harness audit/skill guardrails); line 30 omits that agents never create follow-up issues autonomously (operator decides).
- P1 (C10/C9): No `compound-engineering` section exists in `flaw-register.md` yet.
Rejected findings: none
Decision: continue (`mean 0.679 < 0.900` and P1 findings present)

## Round 1 (rubric v1, n=3 per operator override)

Artifact: `posts/compound-engineering.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `6a8076c9efc6c3ca9b572ab270c31bce49c4c694`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: Named AGRO and previewed the four mechanisms and two failure modes in lines 16–18 while trimming repetitive sentence stems; added a 4-row AEO summary table (lines 30–35) and converted the four mechanisms and two failure modes into `###` subheadings with crisp paragraphs; aligned Mechanism 3 pointer accuracy, operator-decided proposed follow-up issues, and parallel isolated worktrees vs. single-story main checkout; upgraded `## Try it and where to go next` with a copyable `bash` block (`curl -fsSL https://mifune.dev/install.sh | bash` + `agro sandbox install docker`), Mifune Console (`Brain` + `Hands` nodes, `12 free hours`, `$10` PAYG, `/pricing`), and four curated related posts; updated `flaw-register.md`.

| Grader | Batch | Total |
| --- | --- | ---: |
| compound-engineering-R1-G1 | 1 | 0.944 |
| compound-engineering-R1-G2 | 1 | 0.929 |
| compound-engineering-R1-G3 | 1 | 0.956 |

```text
n: 3
mean: 0.943
min: 0.929
max: 0.956
sd: 0.014
mean_prev: 0.679
sd_prev: 0.007
spread: 0.014
delta: 0.264
decision: continue
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.944`, max deviation `0.015 <= 0.050`).
Mean per criterion: C1 0.940 · C2 0.953 · C3 0.937 · C4 0.943 · C5 0.927 · C6 0.947 · C7 0.933 · C8 0.967 · C9 0.953 · C10 0.933
First-gap counts: C3 1/3, C5 1/3, C6 1/3
Top gaps: C3 (0.008), C5 (0.007), C1 (0.007), C7 (0.007), C2 (0.007), C6 (0.006), C4 (0.006), C10 (0.004), C9 (0.003), C8 (0.002)
Verified findings: none (minor P2 polish: optional mid-article docs cue, narrative `## A note on the name` heading, closing line below `### Related reading`, and `ED-10` tracked for operator decision).
Rejected findings: none
Decision: stop: PASS-THRESHOLD (`mean 0.943 >= 0.900`, min criterion `C5 0.927 >= 0.800`, zero P0/P1 flaws; advancing to Post 10 per advisor brief § 3.3).

---

# Post 10: `four-words-multi-agent`

## Round 0 (rubric v1, n=3 per operator override)

Artifact: `posts/four-words-multi-agent.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `src/components/ui/MermaidDiagram.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `30a016d23d45cd2cbf09337a2146120e217eb1d8`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| four-words-multi-agent-R0-G1 | 1 | 0.649 |
| four-words-multi-agent-R0-G2 | 1 | 0.633 |
| four-words-multi-agent-R0-G3 | 1 | 0.654 |

```text
n: 3
mean: 0.645
min: 0.633
max: 0.654
sd: 0.011
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.649`, max deviation `0.016 <= 0.050`).
Mean per criterion: C1 0.807 · C2 0.867 · C3 0.433 · C4 0.550 · C5 0.640 · C6 0.850 · C7 0.800 · C8 0.600 · C9 0.317 · C10 0.117
First-gap counts: C3 3/3
Top gaps: C3 (0.068), C10 (0.053), C4 (0.045), C9 (0.041), C5 (0.036), C8 (0.032), C1 (0.023), C7 (0.020), C2 (0.019), C6 (0.018)
Verified findings:
- P1 (C4/C6/C1): `posts/four-words-multi-agent.md:10` renders a duplicate `# Four words that made multi-agent click...` `<h1>` beneath the template's `<h1>` (`src/app/blog/[slug]/page.tsx:170-172`), and the body (`lines 1-82`) contains zero internal links.
- P1 (C3/C8): `posts/four-words-multi-agent.md:69-82` lacks a copyable self-host install block (`curl -fsSL https://mifune.dev/install.sh | bash` + `agro sandbox install docker`), omits any contextual Mifune Console bridge (`Brain` + `Hands` nodes, `12 free hours` on the personal free tier after access review, no card, Pay-As-You-Go from `$10`, `/pricing`, `/docs/console/nodes`), and ends with zero links to docs, glossary, or related posts.
- P1 (C5/C2/C7): Missing a 4-role quick-reference summary table and canonical `Mifune Console`/`Brain`/`Hands` mapping; line 76 does not disambiguate the post's general `"Harness"` role from AGRO's `coding harness` (`content/docs/glossary.md:11`) vs. `/delegate` worker; repetitive noun-led sentence starts across lines 24–38.
- P1 (C10/C9): No `four-words-multi-agent` section exists in `flaw-register.md` yet.
Rejected findings: none
Decision: continue (`mean 0.645 < 0.900` and P1 findings present)

## Round 1 (rubric v1, n=3 per operator override)

Artifact: `posts/four-words-multi-agent.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `src/components/ui/MermaidDiagram.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `67c84a3063bf6818bae0bbe5cdb4d5c87ccc48ee`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: Removed duplicate body `<h1>` on line 10; previewed AGRO above the fold and added a 4-row quick-reference summary table (lines 20–25); smoothed repetitive noun-led sentence starts across lines 27–49; added `[AGRO intro docs](/docs/agro/intro)`, `[AGRO glossary](/docs/glossary)`, Mifune Console `Brain`/`Hands` cloud VM mapping (`[Console nodes docs](/docs/console/nodes)`), and `Harness` vs. AGRO `coding harness` + `/delegate` worker disambiguation (lines 76–81); added `## Try it and where to go next` (lines 89–107) with copyable self-host `curl` + `agro sandbox install docker`, Mifune Console (`12 free hours`, `$10` PAYG, `[Mifune Console pricing](/pricing)`), and 4 curated related posts while keeping the closing challenge prose ahead of the CTA (lines 85–87); updated `flaw-register.md`.

| Grader | Batch | Total |
| --- | --- | ---: |
| four-words-multi-agent-R1-G1 | 1 | 0.949 |
| four-words-multi-agent-R1-G2 | 1 | 0.939 |
| four-words-multi-agent-R1-G3 | 1 | 0.953 |

```text
n: 3
mean: 0.947
min: 0.939
max: 0.953
sd: 0.007
mean_prev: 0.645
sd_prev: 0.011
spread: 0.011
delta: 0.302
decision: continue
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.949`, max deviation `0.010 <= 0.050`).
Mean per criterion: C1 0.943 · C2 0.957 · C3 0.957 · C4 0.940 · C5 0.937 · C6 0.937 · C7 0.937 · C8 0.933 · C9 1.000 · C10 0.943
First-gap counts: C1 1/3, C2 1/3, C6 1/3
Top gaps: C6 (0.008), C1 (0.007), C7 (0.006), C5 (0.006), C4 (0.006), C2 (0.006), C8 (0.005), C3 (0.005), C10 (0.003), C9 (0.000)
Verified findings: none (minor P2 polish: non-overflowing Mermaid `aria-label`, `dateModified` schema parity, Console VM untrusted-code caveat on line 79, and `ED-11` tracked for operator decision).
Rejected findings: none
Decision: stop: PASS-THRESHOLD (`mean 0.947 >= 0.900`, min criterion `C8 0.933 >= 0.800`, `C9 1.000`, zero P0/P1 flaws; advancing to Post 11 per advisor brief § 3.3).

---

# Post 11: `statusline-context-rot`

## Round 0 (rubric v1, n=3 per operator override)

Artifact: `posts/statusline-context-rot.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `cd7facd602af5dda5c4408529063dafdfca799e7`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: none (baseline)

| Grader | Batch | Total |
| --- | --- | ---: |
| statusline-context-rot-R0-G1 | 1 | 0.670 |
| statusline-context-rot-R0-G2 | 1 | 0.644 |
| statusline-context-rot-R0-G3 | 1 | 0.646 |

```text
n: 3
mean: 0.653
min: 0.644
max: 0.670
sd: 0.014
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.646`, max deviation `0.024 <= 0.050`).
Mean per criterion: C1 0.860 · C2 0.807 · C3 0.450 · C4 0.600 · C5 0.603 · C6 0.893 · C7 0.880 · C8 0.660 · C9 0.250 · C10 0.000
First-gap counts: C3 3/3
Top gaps: C3 (0.066), C10 (0.060), C9 (0.045), C4 (0.040), C5 (0.040), C2 (0.027), C8 (0.027), C1 (0.017), C6 (0.013), C7 (0.012)
Verified findings:
- P1 (C4/C6/C1): `posts/statusline-context-rot.md:10` renders a duplicate `# Claude Code hides your context window. /statusline is the fix.` `<h1>` beneath the template's `<h1>` (`src/app/blog/[slug]/page.tsx:170-172`), and the body (`lines 1-139`) contains zero internal links.
- P1 (C2): `posts/statusline-context-rot.md:95-103` has a comment/code boundary mismatch (`< 50`/`< 75` vs. `(( CTX > 50 ))`/`(( CTX > 75 ))`), breaks in bash integer arithmetic and `printf "%d"` if `used_percentage` is a float (needs `| floor` or `| round` in `jq`), and omits noting `jq` as a prerequisite.
- P1 (C3/C5/C8): Despite tagging `"AGRO"` on line 5, the body (`lines 1-139`) never mentions `AGRO`, `Mifune Console`, `Brain`, or `Hands`, has zero contextual onboarding bridge (self-host `curl -fsSL https://mifune.dev/install.sh | bash` + `agro sandbox install docker` / `/docs/agro/intro`, or Mifune Console `12 free hours`, Pay-As-You-Go from `$10`, `/pricing`), and ends with zero curated links to related posts or docs.
- P2 (C1/C5/C7): "Ralph loops" on line 12 lacks a 4-word inline gloss; `colour-coded` (line 84) vs. `colors` (line 137) mixes UK/US spelling; lacks a compact Tiny/Lazy/Full comparison table.
- P1 (C10/C9): No `statusline-context-rot` section exists in `flaw-register.md` yet.
Rejected findings: none
Decision: continue (`mean 0.653 < 0.900` and P1 findings present)

## Round 1 (rubric v1, n=3 per operator override)

Artifact: `posts/statusline-context-rot.md`, `src/app/blog/[slug]/page.tsx`, `src/components/ui/MarkdownContent.tsx`, `.agro/tasks/blog-grade-loop/flaw-register.md` at `1a663af9eb1f04e257de5701101256c30bc14ee5`. Rubric: v1 at `45f09b0d828c5103d192379134b1cd5a4deec613`.
Edits since the previous round: Removed duplicate body `<h1>` on line 10 and added 4-word gloss for Ralph loops; added `jq` prerequisite and 3-row Tiny/Lazy/Full comparison table (lines 47–53); rounded float percentages in `jq` across Tiny, valid-JSON 5h Tiny, and Full bash scripts (lines 63, 76, 106–107) and aligned color thresholds (`< 50`, `50-74`, `>= 75`, lines 109–110); normalized `color-coded` spelling (line 95) and explicit `chmod +x ~/.claude/bin/statusline.sh` (line 118); kept speedometer closing prose ahead of CTA (lines 148–150); added `## Running Claude Code in AGRO` (lines 152–163) with `/home/sandbox` persistence, copyable `curl -fsSL https://mifune.dev/install.sh | bash` + `agro sandbox install docker`, Mifune Console (`Brain` + `Hands`, `12 free hours`, `$10` PAYG, `[Mifune Console pricing](/pricing)`), and `### Related reading` (lines 165–170); updated `flaw-register.md`.

| Grader | Batch | Total |
| --- | --- | ---: |
| statusline-context-rot-R1-G1 | 1 | 0.953 |
| statusline-context-rot-R1-G2 | 1 | 0.963 |
| statusline-context-rot-R1-G3 | 1 | 0.945 |

```text
n: 3
mean: 0.954
min: 0.945
max: 0.963
sd: 0.009
mean_prev: 0.653
sd_prev: 0.014
spread: 0.014
delta: 0.301
decision: continue
```

Arithmetic check: all 3 reports ok (`diff 0.000`), zero outliers (median `0.953`, max deviation `0.010 <= 0.050`).
Mean per criterion: C1 0.960 · C2 0.953 · C3 0.960 · C4 0.970 · C5 0.927 · C6 0.940 · C7 0.943 · C8 0.957 · C9 1.000 · C10 0.940
First-gap counts: C6 2/3, C5 1/3
Top gaps: C5 (0.007), C6 (0.007), C2 (0.007), C7 (0.006), C1 (0.005), C3 (0.005), C10 (0.004), C8 (0.003), C4 (0.003), C9 (0.000)
Verified findings: none (minor P2 polish: `jsonc`/untagged code fences, idiomatic H2 on line 142, `mkdir -p ~/.claude/bin`, and `ED-12` tracked for operator decision).
Rejected findings: none
Decision: stop: PASS-THRESHOLD (`mean 0.954 >= 0.900`, min criterion `C5 0.927 >= 0.800`, `C9 1.000`, zero P0/P1 flaws — ALL 11 ACTIVE BLOG POSTS COMPLETE!).

---

# Final 11-Post Summary Scorecard (Rubric v1 @ `45f09b0`)

| # | Slug | Graders/Round | R0 Mean | Final Mean | Delta | Rounds | Min Criterion | Final Fix Commit | Status |
| --- | --- | :---: | ---: | ---: | ---: | :---: | --- | --- | --- |
| 1 | `voice-control-coding-agents-tailscale-ssh` | n=10 | 0.754 | 0.935 | +0.181 | R1 | C7 (0.897) | `ce68280` | PASS |
| 2 | `coding-agent-brain-and-hand` | n=10 | 0.669 | 0.944 | +0.275 | R1 | C7 (0.902) | `4782d4a` | PASS |
| 3 | `agro-getting-started` | n=10 | 0.763 | 0.951 | +0.188 | R1 | C5 (0.925) | `3012367` | PASS |
| 4 | `daily-work-with-agro` | n=3 | 0.718 | 0.944 | +0.226 | R1 | C5 (0.913) | `3ecde54` | PASS |
| 5 | `run-agro-on-mifune-console` | n=3 | 0.723 | 0.938 | +0.215 | R1 | C7 (0.900) | `5cc3401` | PASS |
| 6 | `first-sandbox-agent-auth` | n=3 | 0.707 | 0.930 | +0.223 | R1 | C7 (0.878) | `4ee69a0` | PASS |
| 7 | `tokenmaxxing-openharness` | n=3 | 0.668 | 0.953 | +0.285 | R2 | C7 (0.913) | `a98a6ed` | PASS |
| 8 | `containers-microvms-vms` | n=3 | 0.663 | 0.949 | +0.286 | R2 | C7 (0.920) | `efca0db` / `685341c` | PASS |
| 9 | `compound-engineering` | n=3 | 0.679 | 0.943 | +0.264 | R1 | C5 (0.927) | `6a8076c` | PASS |
| 10 | `four-words-multi-agent` | n=3 | 0.645 | 0.947 | +0.302 | R1 | C8 (0.933) | `67c84a3` | PASS |
| 11 | `statusline-context-rot` | n=3 | 0.653 | 0.954 | +0.301 | R1 | C5 (0.927) | `1a663af` | PASS |

**Portfolio Average:** R0 `0.695` → Final `0.944` (`+0.250` mean gain across all 11 active posts; all 11/11 >= `0.930`; zero P0 flaws; zero archived posts modified; live preview verified HTTP `200` on `/blog` and all 11 `/blog/<slug>` routes on `agro-sbx-dev-001:3000`).
