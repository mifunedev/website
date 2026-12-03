# Planted-line proof (advisor, commit 407bc80)

Planted the untracked file content/docs/console/zz-planted.md and a copy at posts/zz-planted.md. Then ran `npm run check:docs-drift` (exit 1). Removed both files after the run.

Planted lines 4-9 (one per new rule) and 10-11 (current forms):

    Run agro workspace create.
    Run agro tool install herdr --host.
    Run agro sandbox install docker now.
    The container agro-hand-foo runs.
    It joins the agro-hands network.
    Go to /home/sandbox/harness first.
    OK: agro sandbox create (alias sandbox install docker for one release).
    OK: agro hands create in ~/.agro/workspaces/harness on agro-net-1.

Output (planted file lines only; the other 6 were the known console and glossary hits):

    [docs-drift] 12 retired reference(s) in content/docs/, posts/, src/:
      content/docs/console/zz-planted.md:4 — agro workspace: "agro workspace"
      content/docs/console/zz-planted.md:5 — a --host install: "agro tool install herdr --host"
      content/docs/console/zz-planted.md:6 — sandbox install docker: "sandbox install docker"
      content/docs/console/zz-planted.md:7 — an agro-hand- name: "agro-hand-foo"
      content/docs/console/zz-planted.md:8 — the agro-hands network: "agro-hands"
      content/docs/console/zz-planted.md:9 — /home/sandbox/harness: "/home/sandbox/harness"

The checker did not flag posts/zz-planted.md or lines 10-11.
