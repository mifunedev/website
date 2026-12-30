import { afterEach, beforeEach, describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as heroTerminal from "../../data/heroTerminal.ts";
import {
  brainShell,
  chapters,
  DIRECTION_LINES,
  laptopShell,
  sandboxName,
  SESSION_END_HOLD_MS,
  sessionSteps,
  type ChapterId,
  type Shell,
} from "../../data/heroTerminal.ts";
import { SessionPlayer } from "./sessionPlayer.ts";
import {
  activeChapter,
  buildTimeline,
  completeFrame,
  firstStepOf,
  SESSION_SPEED,
  type Frame,
} from "./sessionTimeline.ts";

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

  it("serves dev on the hand and runs build and test on the base", () => {
    assert.deepEqual(
      sessionSteps
        .map((step) => step.cmd)
        .filter((cmd) => cmd.startsWith("agro node exec")),
      [
        "agro node exec agro-hand -- pnpm dev",
        "agro node exec agro-base -- sh -c 'pnpm build && pnpm test'",
      ],
    );
  });

  it("moves the prompt from the laptop to the brain only after the shell command", () => {
    const shellStep = sessionSteps.findIndex((step) =>
      step.cmd.startsWith("agro node shell"),
    );
    for (const { view } of buildTimeline().frames) {
      view.entries
        .filter((entry) => entry.kind === "prompt")
        .forEach((entry, i) =>
          assert.equal(entry.shell, i > shellStep ? brainShell : laptopShell),
        );
      if (view.draft)
        assert.equal(
          view.shell,
          view.stepIndex > shellStep ? brainShell : laptopShell,
        );
    }
  });
});

describe("console node and fleet table", () => {
  const fleet = sessionSteps.find((step) => step.cmd === "agro node list")!;

  it("names the console node agro-hand-2 in the command and its output", () => {
    const create = sessionSteps.find((step) =>
      step.cmd.includes("--provider console"),
    )!;
    assert.equal(
      create.cmd,
      "agro node create agro-hand-2 --provider console --profile hand --spec n4 --operator",
    );
    assert.equal(create.output[0].text, "Node agro-hand-2 running");
  });

  it("names every sandbox agro-<profile>[-<n>] and lists in the fleet table exactly the sandboxes that the commands create", () => {
    assert.equal(sandboxName("brain"), "agro-brain");
    assert.equal(sandboxName("hand", 2), "agro-hand-2");
    const tableNames = fleet.output
      .slice(1)
      .map((line) => line.text.split(/\s+/)[0]);
    const created = sessionSteps.flatMap(
      ({ cmd }) => cmd.match(/^agro node create (\S+)/)?.[1] ?? [],
    );
    assert.deepEqual(tableNames.sort(), created.sort());
  });

  it("passes --profile to every create and prints a size default only where --spec is absent", () => {
    for (const step of sessionSteps.filter((step) =>
      step.cmd.startsWith("agro node create"),
    )) {
      assert.match(step.cmd, /--profile \w+/, step.cmd);
      const texts = step.output.map((line) => line.text.trim());
      assert.equal(
        texts.some((text) => text.includes("profile")),
        false,
        step.cmd,
      );
      assert.equal(
        texts.includes("size n4 (default)"),
        !step.cmd.includes("--spec"),
        step.cmd,
      );
    }
  });

  it("lists four running n4 sandboxes in row order with aligned columns", () => {
    const [head, ...rows] = fleet.output.map((line) => line.text);
    assert.deepEqual(
      rows.map((row) => row.split(/\s+/)),
      [
        ["agro-brain", "docker", "brain", "n4", "running"],
        ["agro-hand", "docker", "hand", "n4", "running"],
        ["agro-hand-2", "console", "hand", "n4", "running"],
        ["agro-base", "docker", "base", "n4", "running"],
      ],
    );
    for (const column of ["PROVIDER", "PROFILE", "SIZE", "STATUS"]) {
      const at = head.indexOf(column);
      for (const row of rows)
        assert.equal(row[at - 1], " ", `${column} in ${row}`);
      for (const row of rows)
        assert.notEqual(row[at], " ", `${column} in ${row}`);
    }
  });
});

const approved = JSON.parse(
  readFileSync(new URL("./mockSession.json", import.meta.url), "utf8"),
);

const asData = (value: unknown) => JSON.parse(JSON.stringify(value));

const RECORDED_V053_LINES = new Set([
  "NAME           PROVIDER  PROFILE  SIZE      STATUS",
  "agro-brain     docker    brain    2c/1280m  running",
  "agro-hand      docker    hand     2c/640m   running",
  "name: agro-hand",
  "status: running",
  "profile: hand",
  "next: agro workspace create",
]);

const promptOf = (shell: Shell) => `${shell.user}@${shell.host}:${shell.cwd}$`;

describe("approved mock session", () => {
  it("plays the approved mock session step for step: commands, output, and timing", () => {
    assert.deepEqual(
      asData({
        chapters,
        laptopShell,
        brainShell,
        sessionSteps,
        SESSION_END_HOLD_MS,
      }),
      approved,
    );
  });

  it("exports no placeholder flag", () => {
    assert.equal("PLACEHOLDER_OUTPUT" in heroTerminal, false);
  });
});

describe("direction lines", () => {
  const shown = [
    ...[laptopShell, ...sessionSteps.flatMap((step) => step.enterShell ?? [])]
      .map(promptOf)
      .map((text) => ({ kind: "prompt", text })),
    ...sessionSteps.map((step) => ({ kind: "command", text: step.cmd })),
    ...sessionSteps.flatMap((step) =>
      step.output.map((line) => ({ kind: "output", text: line.text })),
    ),
  ];

  it("lists every prompt, command, and output line that is not verbatim v0.53.0 output", () => {
    for (const { kind, text } of shown) {
      if (RECORDED_V053_LINES.has(text)) continue;
      assert.ok(
        DIRECTION_LINES.some(
          (line) => line.kind === kind && line.hero === text,
        ),
        `${kind}: ${text}`,
      );
    }
  });

  it("lists only lines the hero shows, each once, with its current v0.53.0 output", () => {
    const heroes = DIRECTION_LINES.map((line) => `${line.kind}:${line.hero}`);
    assert.equal(new Set(heroes).size, heroes.length);
    for (const line of DIRECTION_LINES) {
      assert.ok(
        shown.some(
          ({ kind, text }) => kind === line.kind && text === line.hero,
        ),
        line.hero,
      );
      assert.ok(line.current.length > 0, line.hero);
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

function assertCompleteRun(run: Frame[]) {
  sessionSteps.forEach((step, i) => {
    const drafts = new Set(
      run.filter((f) => f.view.stepIndex === i).map((f) => f.view.draft),
    );
    assert.ok(drafts.has(step.cmd), step.cmd);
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
  }

  function assertReplay(player: SessionPlayer, seen: Frame[]) {
    const timeline = player.timeline;
    const fromReplay = seen.length;
    player.replay();
    assert.equal(player.getEnded(), false);
    assert.equal(player.time, 0);
    assert.equal(player.getSnapshot(), timeline.frames[0]);
    assert.deepEqual(player.getSnapshot().view.entries, []);
    advance(timeline.total * 3);
    const run = seen.slice(fromReplay);
    assert.equal(run.length, timeline.frames.length);
    run.forEach((frame, i) => assert.equal(frame, timeline.frames[i]));
    assertCompleteRun(run);
    assertHeldEnd(player, run);
  }

  it("plays every frame once, pastes every command, resolves every spinner, and holds the final state", () => {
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

  it("restarts from step 0 on Replay with an empty terminal, and plays to the end again", () => {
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

  it("shows each command in one frame, and no part of a command", () => {
    const { frames } = buildTimeline();
    sessionSteps.forEach((step, i) => {
      const drafts = frames
        .filter(({ view }) => view.stepIndex === i && view.draft)
        .map(({ view }) => view.draft);
      assert.deepEqual(drafts, [step.cmd]);
    });
  });

  it("holds each pasted command for 480 ms to 900 ms, and longer commands for more time", () => {
    const beats = buildTimeline()
      .frames.filter(({ view }) => view.draft)
      .map(({ start, end, view }) => ({
        length: view.draft!.length,
        ms: end - start,
      }))
      .sort((a, b) => a.length - b.length);
    assert.equal(beats.length, sessionSteps.length);
    beats.forEach(({ length, ms }, i) => {
      assert.ok(ms >= 480 && ms <= 900, `${length} characters: ${ms} ms`);
      if (i > 0) assert.ok(ms >= beats[i - 1].ms - 1e-6);
    });
  });

  it("plays the whole session in 27.6 seconds", () => {
    assert.equal(Math.round(buildTimeline().total), 27640);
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
    brain: "agro node create agro-brain --profile brain --harness claude",
    hand: "agro node create agro-hand --profile hand --project mifunedev/website",
    base: "agro node create agro-base --profile base --project mifunedev/website",
    console: "agro auth login",
    fleet: "agro node list",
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
    it(`pastes the ${chapter.label} chapter's own first command after its button jump, with ${chapter.label} active`, () => {
      const player = new SessionPlayer(buildTimeline());
      const seen = record(player);
      player.start();
      advance(3000);
      player.jumpToStep(firstStepOf(chapter.id));
      const fromJump = seen.length - 1;
      assert.equal(activeChapter(player.getSnapshot().view), chapter.id);
      advance(1200);
      const pasted = seen.slice(fromJump).find((frame) => frame.view.draft)!;
      assert.equal(pasted.view.draft, CHAPTER_COMMANDS[chapter.id]);
      assert.equal(activeChapter(pasted.view), chapter.id);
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

  describe("timer", () => {
    let live: Set<unknown>;

    beforeEach(() => {
      live = new Set();
      const { setInterval: set, clearInterval: clear } = globalThis;
      mock.method(globalThis, "setInterval", (run: () => void, ms: number) => {
        const timer = set(run, ms);
        live.add(timer);
        return timer;
      });
      mock.method(
        globalThis,
        "clearInterval",
        (timer: ReturnType<typeof setInterval>) => {
          live.delete(timer);
          clear(timer);
        },
      );
    });

    afterEach(() => {
      mock.restoreAll();
    });

    it("stops when the session ends and starts again on Replay and on a chapter jump", () => {
      const player = new SessionPlayer(buildTimeline());
      assert.equal(live.size, 0);
      player.start();
      player.start();
      assert.equal(live.size, 1);
      advance(player.timeline.total + 500);
      assert.equal(player.getEnded(), true);
      assert.equal(live.size, 0);
      player.replay();
      assert.equal(live.size, 1);
      advance(player.timeline.total + 500);
      assert.equal(live.size, 0);
      player.jumpToStep(firstStepOf("console"));
      assert.equal(live.size, 1);
      player.stop();
      assert.equal(live.size, 0);
    });

    it("stops while paused and resumes without a time jump", () => {
      const player = new SessionPlayer(buildTimeline());
      player.start();
      advance(1000);
      player.setPaused(true);
      assert.equal(live.size, 0);
      const at = player.time;
      mock.timers.tick(5000);
      player.setPaused(false);
      assert.equal(live.size, 1);
      advance(160);
      assert.ok(player.time - at <= 160);
      player.stop();
    });

    it("starts no timer on a jump while the player is stopped", () => {
      const player = new SessionPlayer(buildTimeline());
      player.jumpToStep(firstStepOf("hand"));
      player.replay();
      player.setPaused(false);
      assert.equal(live.size, 0);
    });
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
    player.stop();
  });
});

describe("complete states for reduced motion", () => {
  const timeline = buildTimeline();

  it("shows the final state of the session with no chapter chosen", () => {
    assert.equal(completeFrame(timeline, null), timeline.frames.at(-1));
  });

  for (const { id, label } of chapters) {
    it(`shows every command and output of ${label} and nothing after it`, () => {
      const { view } = completeFrame(timeline, id);
      const last = sessionSteps.findLastIndex((step) => step.chapter === id);
      const shown = sessionSteps.slice(0, last + 1);
      assert.equal(activeChapter(view), id);
      assert.equal(view.draft, "");
      assert.deepEqual(
        view.entries.map((entry) =>
          entry.kind === "prompt" ? entry.text : entry.line.text,
        ),
        shown.flatMap((step) => [
          step.cmd,
          ...step.output.map((line) => line.text),
        ]),
      );
      assert.equal(
        view.entries.some((entry) => entry.kind === "output" && entry.spinning),
        false,
      );
    });
  }
});
