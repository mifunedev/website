import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  sessionSteps,
  type OutputLine,
  type StageLinkId,
} from "../../data/heroTerminal.ts";
import { deriveEmphasis, type FocusState } from "./focus.ts";
import {
  BIRTH,
  birthSchedule,
  DURATION_S,
  highlightStartS,
  PHASE_S,
} from "./motion.ts";
import { SessionPlayer } from "./sessionPlayer.ts";
import { buildTimeline, type SessionEntry } from "./sessionTimeline.ts";
import { deriveStage } from "./stage.ts";

const prompt = (text: string): SessionEntry => ({
  kind: "prompt",
  shell: { user: "you", host: "laptop", cwd: "~" },
  text,
  chapter: "brain",
});

const output = (line: OutputLine, spinning = false): SessionEntry => ({
  kind: "output",
  line,
  spinning,
});

const focusAt = (
  step: number,
  extra: Partial<FocusState> = {},
): FocusState => ({
  step,
  nodes: [],
  links: [],
  region: false,
  packets: null,
  running: false,
  flashKey: null,
  calm: false,
  preview: false,
  ...extra,
});

describe("deriveStage", () => {
  it("returns an empty stage before any output", () => {
    assert.deepEqual(deriveStage([]), {
      nodes: [],
      badges: {},
      chips: {},
      captions: {},
      repos: {},
      links: [],
      consoleRegion: false,
      tests: null,
    });
  });

  it("applies scene events only when their line resolves, stamped with the step index", () => {
    const line: OutputLine = {
      text: "Docker socket mounted",
      style: "ok",
      spinnerMs: 500,
      scene: [
        { add: "brain", from: "laptop" },
        { link: "laptop→brain", kind: "socket", label: "docker.sock" },
      ],
    };
    assert.deepEqual(
      deriveStage([prompt("a"), prompt("b"), output(line, true)]).nodes,
      [],
    );
    const resolved = deriveStage([prompt("a"), prompt("b"), output(line)]);
    assert.deepEqual(resolved.nodes, [
      { id: "brain", from: "laptop", step: 1 },
    ]);
    assert.deepEqual(resolved.links, [
      {
        id: "laptop→brain",
        from: "laptop",
        to: "brain",
        kind: "socket",
        label: "docker.sock",
        step: 1,
      },
    ]);
  });

  it("starts the test bar under the spinner and marks it passed on resolve", () => {
    const line: OutputLine = {
      text: "18 test files passed",
      style: "ok",
      spinnerMs: 1600,
      scene: [{ tests: "hand", total: 18 }],
    };
    assert.deepEqual(deriveStage([prompt("t"), output(line, true)]).tests, {
      node: "hand",
      total: 18,
      runMs: 1600,
      passed: false,
    });
    assert.deepEqual(deriveStage([prompt("t"), output(line)]).tests, {
      node: "hand",
      total: 18,
      runMs: 1600,
      passed: true,
    });
  });

  it("accumulates chips and keeps the caption, repo, and badge", () => {
    const stage = deriveStage([
      prompt("x"),
      output({
        text: "",
        scene: [
          { chip: "brain", text: "workspace" },
          { badge: "laptop", text: "agro" },
        ],
      }),
      output({
        text: "",
        scene: [
          { chip: "brain", text: "claude" },
          { repo: "hand", text: "mifunedev/website" },
        ],
      }),
      output({
        text: "",
        scene: [
          { caption: "base", text: "no agro · no socket" },
          { region: "console" },
        ],
      }),
    ]);
    assert.deepEqual(stage.chips.brain, ["workspace", "claude"]);
    assert.equal(stage.badges.laptop, "agro");
    assert.equal(stage.repos.hand, "mifunedev/website");
    assert.equal(stage.captions.base, "no agro · no socket");
    assert.equal(stage.consoleRegion, true);
  });

  it("builds the full fleet from the session data", () => {
    const timeline = buildTimeline();
    const stage = deriveStage(timeline.frames.at(-1)!.view.entries);
    assert.deepEqual(
      stage.nodes.map((node) => node.id),
      ["laptop", "brain", "hand", "base", "consoleHand"],
    );
    assert.deepEqual(
      stage.links.map((link) => link.id),
      ["laptop→brain", "brain→hand", "brain→base", "brain→consoleHand"],
    );
  });

  it("serves dev on the hand and runs build and test on the base", () => {
    const stage = deriveStage(buildTimeline().frames.at(-1)!.view.entries);
    assert.equal(stage.badges.hand, "● dev :3000");
    assert.equal(stage.tests?.node, "base");
    assert.equal(stage.tests?.total, 18);
    assert.equal(stage.tests?.passed, true);
    const exec = sessionSteps.filter((step) =>
      step.cmd.startsWith("agro node exec"),
    );
    assert.deepEqual(
      exec.map((step) => step.cmd),
      [
        "agro node exec agro-hand -- pnpm dev",
        "agro node exec agro-base -- sh -c 'pnpm build && pnpm test'",
      ],
    );
  });

  it("draws the docker exec edge from the brain to the base", () => {
    const stage = deriveStage(buildTimeline().frames.at(-1)!.view.entries);
    const exec = stage.links.find((link) => link.kind === "exec");
    assert.equal(exec?.id, "brain→base");
    assert.equal(exec?.label, "docker exec");
  });
});

describe("element appearance", () => {
  const creators = sessionSteps.flatMap((step) =>
    step.output.flatMap((line) =>
      (line.scene ?? []).flatMap((event) =>
        "add" in event ? [{ id: event.add, line }] : [],
      ),
    ),
  );

  for (const reducedMotion of [false, true]) {
    const timeline = buildTimeline({ reducedMotion });
    const label = reducedMotion ? "under reduced motion" : "with motion";

    it(`starts empty at t=0, holds the full stage at the end, and starts empty again after Replay ${label}`, () => {
      const empty = { nodes: [], links: [], consoleRegion: false };
      const pick = (entries: SessionEntry[]) => {
        const { nodes, links, consoleRegion } = deriveStage(entries);
        return { nodes, links, consoleRegion };
      };
      assert.deepEqual(pick(timeline.frames[0].view.entries), empty);
      const player = new SessionPlayer(timeline, () => 0);
      player.seek(timeline.total);
      assert.equal(
        deriveStage(player.getSnapshot().view.entries).nodes.length,
        5,
      );
      player.replay();
      assert.deepEqual(pick(player.getSnapshot().view.entries), empty);
    });

    it(`shows each node only from the frame where its creating line resolves ${label}`, () => {
      assert.deepEqual(
        creators.map((creator) => creator.id),
        ["laptop", "brain", "hand", "base", "consoleHand"],
      );
      for (const { id, line } of creators) {
        for (const frame of timeline.frames) {
          const created = frame.view.entries.some(
            (entry) =>
              entry.kind === "output" && entry.line === line && !entry.spinning,
          );
          const present = deriveStage(frame.view.entries).nodes.some(
            (node) => node.id === id,
          );
          assert.equal(
            present,
            created,
            `${id} at ${frame.start.toFixed(0)} ms`,
          );
        }
      }
    });
  }

  it("leaves time for appear, trace, link, and highlight before the next command is typed", () => {
    const timeline = buildTimeline();
    for (const { id, line } of creators) {
      const born = timeline.frames.find((frame) =>
        frame.view.entries.some(
          (entry) =>
            entry.kind === "output" && entry.line === line && !entry.spinning,
        ),
      )!;
      const traced = (line.scene ?? []).some((event) => "link" in event);
      const next = timeline.frames.find(
        (frame) => frame.start > born.start && frame.view.draft,
      );
      const until = next?.start ?? timeline.total;
      assert.ok(
        until - born.start >=
          (highlightStartS(traced) + PHASE_S.highlight) * 1000,
        id,
      );
    }
  });
});

describe("birthSchedule", () => {
  it("runs appear, trace, link, and highlight in strict sequence", () => {
    const schedule = birthSchedule();
    assert.equal(schedule.appear.start, 0);
    assert.equal(schedule.trace.start, schedule.appear.end);
    assert.equal(schedule.link.start, schedule.trace.end);
    assert.equal(schedule.highlight.start, schedule.link.end);
    for (const phase of Object.values(schedule))
      assert.ok(phase.end > phase.start);
  });

  it("starts the edge trace only after the target node's appear phase ends", () => {
    assert.ok(BIRTH.trace.start >= DURATION_S.spawn);
    assert.ok(BIRTH.trace.start >= DURATION_S.ripple);
  });

  it("switches every phase instantly under reduced motion, in the same order", () => {
    const schedule = birthSchedule(false);
    for (const phase of Object.values(schedule))
      assert.deepEqual(phase, { start: 0, end: 0 });
  });
});

describe("deriveEmphasis", () => {
  const timeline = buildTimeline();
  const finalStage = deriveStage(timeline.frames.at(-1)!.view.entries);
  const packetSteps = sessionSteps.flatMap((step, i) =>
    (step.shellFocus ?? step.focus).packets ? [i] : [],
  );

  it("is empty at rest", () => {
    assert.deepEqual(deriveEmphasis(null, finalStage), {
      birthStep: null,
      packets: null,
      ring: null,
    });
  });

  it("lets a birth own the beat: no breathe or flash ring while a node spawns", () => {
    const emphasis = deriveEmphasis(
      focusAt(1, { running: true, flashKey: 3 }),
      finalStage,
    );
    assert.deepEqual(emphasis, { birthStep: 1, packets: null, ring: null });
  });

  it("keeps packets after a birth in the same step and drops every ring", () => {
    const packets: StageLinkId = "brain→consoleHand";
    assert.deepEqual(
      deriveEmphasis(focusAt(8, { packets, running: true }), finalStage),
      { birthStep: 8, packets, ring: null },
    );
  });

  it("drops the breathe ring while packets run", () => {
    const packets: StageLinkId = "brain→hand";
    assert.deepEqual(
      deriveEmphasis(
        focusAt(4, { packets, running: true, flashKey: 9 }),
        finalStage,
      ),
      {
        birthStep: null,
        packets,
        ring: null,
      },
    );
  });

  it("shows packets only once their link exists", () => {
    const empty = deriveStage([]);
    assert.deepEqual(
      deriveEmphasis(
        focusAt(8, { packets: "brain→consoleHand", running: true }),
        empty,
      ),
      {
        birthStep: null,
        packets: null,
        ring: "breathe",
      },
    );
  });

  it("breathes under a spinner and flashes on a resolved line otherwise", () => {
    assert.equal(
      deriveEmphasis(focusAt(6, { running: true, flashKey: 2 }), finalStage)
        .ring,
      "breathe",
    );
    assert.equal(
      deriveEmphasis(focusAt(6, { flashKey: 2 }), finalStage).ring,
      "flash",
    );
    assert.equal(deriveEmphasis(focusAt(6), finalStage).ring, null);
  });

  it("names packets on exactly the shell, dev server, and console steps", () => {
    assert.deepEqual(packetSteps, [2, 4, 8]);
  });

  it("drops every effect once the fleet settles", () => {
    assert.deepEqual(
      deriveEmphasis(focusAt(9, { calm: true, flashKey: 4 }), finalStage),
      {
        birthStep: null,
        packets: null,
        ring: null,
      },
    );
  });
});
