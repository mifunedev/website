import { afterEach, beforeEach, describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import {
  chapters,
  sandboxName,
  sessionSteps,
  stageNodes,
  type ChapterId,
} from "../../data/heroTerminal.ts";
import { SessionPlayer } from "./sessionPlayer.ts";
import {
  activeChapter,
  buildTimeline,
  firstStepOf,
  SESSION_SPEED,
  type Frame,
} from "./sessionTimeline.ts";
import { deriveStage } from "./stage.ts";

const ALL_NODES = ["laptop", "brain", "hand", "base", "consoleHand"];

const closeTo = (actual: number, expected: number, message?: string) =>
  assert.ok(
    Math.abs(actual - expected) < 0.5e-6,
    message ?? `${actual} is not close to ${expected}`,
  );

const TICK_MS = 16;

function advance(ms: number) {
  for (let elapsed = 0; elapsed < ms; elapsed += TICK_MS)
    mock.timers.tick(Math.min(TICK_MS, ms - elapsed));
}

describe("command nouns", () => {
  it("runs every session command as `agro node <verb>`, except the install and the console sign-in", () => {
    for (const { cmd } of sessionSteps) {
      if (cmd === "npm install -g @mifune/agro" || cmd === "agro auth login")
        continue;
      assert.match(cmd, /^agro node (create|shell|exec|list)( |$)/);
    }
  });

  it("names each node with --name and gives every docker command --provider docker", () => {
    for (const { cmd } of sessionSteps) {
      if (cmd.startsWith("agro node create"))
        assert.match(cmd, /--name agro-[a-z0-9-]+( |$)/, cmd);
      if (/^agro node (create|list|exec)/.test(cmd))
        assert.match(cmd, /--provider (docker|console)( |$)/, cmd);
    }
  });

  it("uses only the v0.53.0 profiles of each provider", () => {
    for (const { cmd } of sessionSteps.filter((step) =>
      step.cmd.startsWith("agro node create"),
    )) {
      const profile = cmd.match(/--profile (\S+)/)?.[1];
      if (cmd.includes("--provider console")) {
        assert.match(cmd, /--operator/, cmd);
        assert.ok(profile === "agro" || profile === "sandbox", cmd);
      } else {
        assert.ok(
          profile === undefined || ["base", "hand", "brain"].includes(profile),
          cmd,
        );
      }
    }
  });
});

describe("console node and node tables", () => {
  const lists = sessionSteps.filter(
    (step) => step.cmd === "agro node list --provider docker",
  );

  it("names the console node agro-hand-2 in the command and the stage", () => {
    const create = sessionSteps.find((step) =>
      step.cmd.includes("--provider console"),
    )!;
    assert.equal(
      create.cmd,
      "agro node create --provider console --operator --name agro-hand-2 --profile agro",
    );
    assert.deepEqual(
      create.output.map((line) => line.text),
      [""],
    );
    assert.deepEqual(stageNodes.consoleHand, {
      name: "hand-2",
      label: "agro-hand-2",
    });
    assert.ok(
      create.output[0].scene?.some(
        (event) =>
          "chip" in event &&
          event.chip === "consoleHand" &&
          event.text === "console",
      ),
    );
  });

  it("names every sandbox agro-<profile>[-<n>] and matches the table names to the stage labels", () => {
    assert.equal(sandboxName("brain"), "agro-brain");
    assert.equal(sandboxName("hand", 2), "agro-hand-2");
    const tableNames = lists.map((list) =>
      list.output.slice(1).map((line) => line.text.split(/\s+/)[0]),
    );
    assert.deepEqual(tableNames, [
      [stageNodes.brain.label],
      [stageNodes.hand.label, stageNodes.brain.label],
    ]);
  });

  it("prints only lines recorded in the v0.53.0 host run, with the node names renamed", () => {
    const recorded = new Set([
      "",
      "NAME           PROVIDER  PROFILE  SIZE      STATUS",
      "agro-brain     docker    brain    2c/1280m  running",
      "agro-hand      docker    hand     2c/640m   running",
      "name: agro-hand",
      "status: running",
      "ssh host: agro-hand-agro-hand",
      "agro-hand-agro-hand",
    ]);
    for (const step of sessionSteps)
      for (const line of step.output)
        assert.ok(recorded.has(line.text), `${step.cmd}: ${line.text}`);
  });

  it("lists the running docker nodes in the recorded row order with aligned columns", () => {
    assert.deepEqual(
      lists.map((list) =>
        list.output.slice(1).map((line) => line.text.split(/\s+/)),
      ),
      [
        [["agro-brain", "docker", "brain", "2c/1280m", "running"]],
        [
          ["agro-hand", "docker", "hand", "2c/640m", "running"],
          ["agro-brain", "docker", "brain", "2c/1280m", "running"],
        ],
      ],
    );
    for (const list of lists) {
      const [head, ...rows] = list.output.map((line) => line.text);
      for (const column of ["PROVIDER", "PROFILE", "SIZE", "STATUS"]) {
        const at = head.indexOf(column);
        for (const row of rows)
          assert.equal(row[at - 1], " ", `${column} in ${row}`);
        for (const row of rows)
          assert.notEqual(row[at], " ", `${column} in ${row}`);
      }
    }
  });
});

function record(player: SessionPlayer) {
  const seen: Frame[] = [player.getSnapshot()];
  player.subscribe(() => {
    if (player.getSnapshot() !== seen.at(-1)) seen.push(player.getSnapshot());
  });
  return seen;
}

function restartIndexes(seen: Frame[]) {
  return seen.flatMap((frame, i) =>
    i > 0 &&
    frame.view.entries.length === 0 &&
    seen[i - 1].view.entries.length > 0
      ? [i]
      : [],
  );
}

function spinnerLines() {
  return sessionSteps.flatMap((step) =>
    step.output.filter((line) => line.spinnerMs),
  );
}

function assertCompleteRun(run: Frame[], keystrokes = true) {
  sessionSteps.forEach((step, i) => {
    const drafts = new Set(
      run.filter((f) => f.view.stepIndex === i).map((f) => f.view.draft),
    );
    for (let k = keystrokes ? 1 : step.cmd.length; k <= step.cmd.length; k++) {
      assert.ok(drafts.has(step.cmd.slice(0, k)), `${step.cmd} typed to ${k}`);
    }
  });
  const last = run[run.length - 1].view;
  for (const line of spinnerLines()) {
    assert.ok(
      run.some((f) =>
        f.view.entries.some(
          (e) => e.kind === "output" && e.line === line && e.spinning,
        ),
      ),
      line.text,
    );
    assert.ok(
      last.entries.some(
        (e) => e.kind === "output" && e.line === line && !e.spinning,
      ),
      line.text,
    );
  }
  const firstSeen = ALL_NODES.map((id) =>
    run.findIndex((f) =>
      deriveStage(f.view.entries).nodes.some((node) => node.id === id),
    ),
  );
  assert.ok(firstSeen.every((index) => index > 0));
  assert.deepEqual(
    [...firstSeen].sort((a, b) => a - b),
    firstSeen,
  );
}

describe("SessionPlayer", () => {
  beforeEach(() => {
    mock.timers.enable({ apis: ["setInterval", "Date"] });
  });

  afterEach(() => {
    mock.timers.reset();
  });

  function assertHeldEnd(player: SessionPlayer, seen: Frame[]) {
    const timeline = player.timeline;
    assert.deepEqual(restartIndexes(seen), []);
    assert.equal(player.getEnded(), true);
    assert.equal(player.time, timeline.total);
    assert.equal(player.getSnapshot(), timeline.frames.at(-1));
    assert.equal(seen.at(-1), timeline.frames.at(-1));
    const end = player.getSnapshot().view;
    assert.equal(
      end.entries.filter((e) => e.kind === "prompt").length,
      sessionSteps.length,
    );
    assert.deepEqual(
      deriveStage(end.entries).nodes.map((n) => n.id),
      ALL_NODES,
    );
  }

  function assertReplay(
    player: SessionPlayer,
    seen: Frame[],
    keystrokes = true,
  ) {
    const timeline = player.timeline;
    const fromReplay = seen.length;
    player.replay();
    assert.equal(player.getEnded(), false);
    assert.equal(player.time, 0);
    assert.equal(player.getSnapshot(), timeline.frames[0]);
    assert.deepEqual(deriveStage(player.getSnapshot().view.entries).nodes, []);
    advance(timeline.total * 3);
    const run = seen.slice(fromReplay);
    assert.equal(run.length, timeline.frames.length);
    run.forEach((frame, i) => assert.equal(frame, timeline.frames[i]));
    assertCompleteRun(run, keystrokes);
    assertHeldEnd(player, run);
  }

  it("plays every frame once, types every command, resolves every spinner, and holds the final state", () => {
    const timeline = buildTimeline();
    const player = new SessionPlayer(timeline);
    const seen = record(player);
    player.start();
    assert.equal(player.getEnded(), false);
    advance(timeline.total + 500);

    assert.equal(seen.length, timeline.frames.length);
    seen.forEach((frame, i) => assert.equal(frame, timeline.frames[i]));
    assertCompleteRun(seen);
    assertHeldEnd(player, seen);
    player.stop();
  });

  it("restarts from step 0 on Replay with an empty terminal and diagram, and plays to the end again", () => {
    const timeline = buildTimeline();
    const player = new SessionPlayer(timeline);
    const seen = record(player);
    player.start();
    advance(timeline.total + 500);
    assertReplay(player, seen);
    player.stop();
  });

  it("does not restart by itself after the end, however long the clock runs", () => {
    const timeline = buildTimeline();
    const player = new SessionPlayer(timeline);
    const seen = record(player);
    player.start();
    advance(timeline.total * 5 + 120000);
    assert.equal(seen.length, timeline.frames.length);
    assertHeldEnd(player, seen);
    player.stop();
  });

  it("does not restart a finished session when a hold is released", () => {
    const timeline = buildTimeline();
    const player = new SessionPlayer(timeline);
    const seen = record(player);
    player.start();
    advance(timeline.total + 500);
    player.setPaused(true);
    advance(10000);
    player.setPaused(false);
    advance(timeline.total);
    assertHeldEnd(player, seen);
    player.stop();
  });

  it("scales every duration by SESSION_SPEED", () => {
    const base = buildTimeline({ speed: 1 });
    const timeline = buildTimeline();
    assert.equal(timeline.frames.length, base.frames.length);
    closeTo(timeline.total, base.total / SESSION_SPEED);
    timeline.frames.forEach((frame, i) => {
      closeTo(
        frame.end - frame.start,
        (base.frames[i].end - base.frames[i].start) / SESSION_SPEED,
      );
    });
  });

  it("plays once under reduced motion, with whole-line commands and the same pacing, and holds the final state", () => {
    const timeline = buildTimeline({ reducedMotion: true });
    closeTo(timeline.total, buildTimeline().total);
    const player = new SessionPlayer(timeline);
    const seen = record(player);
    player.start();
    advance(timeline.total * 3 + 60000);

    sessionSteps.forEach((step, i) => {
      const drafts = new Set(
        seen
          .filter((f) => f.view.stepIndex === i && f.view.draft !== null)
          .map((f) => f.view.draft),
      );
      assert.ok(
        [...drafts].every((d) => d === "" || d === step.cmd),
        step.cmd,
      );
      assert.ok(drafts.has(step.cmd), step.cmd);
    });
    assert.equal(seen.length, timeline.frames.length);
    assertHeldEnd(player, seen);
    player.stop();
  });

  it("restarts from step 0 on Replay under reduced motion", () => {
    const timeline = buildTimeline({ reducedMotion: true });
    const player = new SessionPlayer(timeline);
    const seen = record(player);
    player.start();
    advance(timeline.total + 500);
    assertReplay(player, seen, false);
    player.stop();
  });

  it("continues to the end and stops after a chapter jump mid-session", () => {
    const timeline = buildTimeline();
    const player = new SessionPlayer(timeline);
    const seen = record(player);
    player.start();
    advance(5000);

    const target = firstStepOf("console");
    player.jumpToStep(target);
    const jumped = player.getSnapshot().view;
    assert.equal(jumped.stepIndex, target);
    assert.equal(jumped.draft, "");
    assert.equal(
      jumped.entries.filter((e) => e.kind === "prompt").length,
      target,
    );

    const fromJump = seen.length - 1;
    advance(timeline.total * 2);
    const after = seen.slice(fromJump);
    assertHeldEnd(player, after);
    assert.ok(
      after.some(
        (f) =>
          f.view.stepIndex === sessionSteps.length - 1 &&
          (f.view.draft ?? "").length > 0,
      ),
    );

    player.jumpToStep(firstStepOf("hand"));
    assert.equal(player.getEnded(), false);
    const fromSecondJump = seen.length - 1;
    advance(timeline.total * 2);
    const resumed = seen.slice(fromSecondJump);
    assert.ok(
      resumed.some(
        (f) =>
          f.view.stepIndex === firstStepOf("hand") &&
          (f.view.draft ?? "").length > 0,
      ),
    );
    assertHeldEnd(player, resumed);
    player.stop();
  });

  for (const speed of [1, 1.1, 1.21, 1.331, 1.5]) {
    it(`lands on each chapter's first step after a jump at speed ${speed}`, () => {
      const player = new SessionPlayer(buildTimeline({ speed }));
      for (const chapter of chapters) {
        const target = firstStepOf(chapter.id);
        player.jumpToStep(target);
        const view = player.getSnapshot().view;
        assert.equal(view.stepIndex, target, chapter.id);
        assert.equal(sessionSteps[view.stepIndex].chapter, chapter.id);
        assert.equal(view.draft, "");
        assert.equal(
          view.entries.filter((e) => e.kind === "prompt").length,
          target,
        );
      }
    });
  }

  const CHAPTER_COMMANDS: Record<Exclude<ChapterId, "install">, string> = {
    brain:
      "agro node create --provider docker --name agro-brain --profile brain --memory 1280m",
    hand: "agro node create --provider docker --name agro-hand --memory 640m",
    base: "agro node create --provider docker --name agro-base --profile base",
    console: "agro auth login",
  };

  it("plays the install as a prelude before the Brain chapter, with no chapter button active", () => {
    const view = new SessionPlayer(buildTimeline()).getSnapshot().view;
    assert.equal(
      sessionSteps[view.stepIndex].cmd,
      "npm install -g @mifune/agro",
    );
    assert.equal(
      chapters.some((chapter) => chapter.id === activeChapter(view)),
      false,
    );
    assert.equal(firstStepOf("brain"), 1);
  });

  for (const chapter of chapters) {
    it(`types the ${chapter.label} chapter's own first command after its button jump, with ${chapter.label} active`, () => {
      const player = new SessionPlayer(buildTimeline());
      const seen = record(player);
      player.start();
      advance(3000);
      player.jumpToStep(firstStepOf(chapter.id));
      const fromJump = seen.length - 1;
      assert.equal(activeChapter(player.getSnapshot().view), chapter.id);
      advance(1200);
      const typing = seen.slice(fromJump).find((frame) => frame.view.draft)!;
      assert.ok(CHAPTER_COMMANDS[chapter.id].startsWith(typing.view.draft!));
      assert.equal(
        sessionSteps[typing.view.stepIndex].cmd,
        CHAPTER_COMMANDS[chapter.id],
      );
      assert.equal(activeChapter(typing.view), chapter.id);
      player.stop();
    });
  }

  it("stops time while paused and continues on resume", () => {
    const timeline = buildTimeline();
    const player = new SessionPlayer(timeline);
    player.start();
    advance(3000);

    const t0 = player.time;
    const frame0 = player.getSnapshot();
    player.setPaused(true);
    advance(10000);
    assert.equal(player.time, t0);
    assert.equal(player.getSnapshot(), frame0);

    player.setPaused(false);
    advance(1000);
    assert.ok(player.time >= t0 + 984);
    assert.ok(player.time <= t0 + 1016);
    player.stop();
  });

  it("freezes at any step through jumpToStep, including the final state", () => {
    const timeline = buildTimeline();
    const player = new SessionPlayer(timeline);
    player.setPaused(true);
    player.jumpToStep(sessionSteps.length);
    player.start();
    advance(10000);
    const view = player.getSnapshot().view;
    assert.equal(
      view.entries.filter((e) => e.kind === "prompt").length,
      sessionSteps.length,
    );
    assert.deepEqual(
      deriveStage(view.entries).nodes.map((n) => n.id),
      ALL_NODES,
    );
    player.stop();
  });
});
