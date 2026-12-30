import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  sessionSteps,
  type StageLinkId,
  type StageNodeId,
} from "../../data/heroTerminal.ts";
import {
  createdFocus,
  deriveEmphasis,
  deriveFocus,
  hereOf,
  isAccented,
  isLinkAccented,
  isLit,
  isRegionAccented,
  labelOpacity,
  linkOpacity,
  nodeOpacity,
  nodeTextOpacity,
  OPACITY,
  previewOf,
  regionOpacity,
  type FocusState,
} from "./focus.ts";
import { buildTimeline, type Frame } from "./sessionTimeline.ts";
import { deriveStage } from "./stage.ts";

const timeline = buildTimeline();
const finalStage = deriveStage(
  timeline.frames[timeline.frames.length - 1].view.entries,
);
const ALL_NODES: StageNodeId[] = [
  "laptop",
  "brain",
  "hand",
  "base",
  "consoleHand",
];
const ALL_LINKS: StageLinkId[] = [
  "laptop→brain",
  "brain→hand",
  "brain→consoleHand",
];
const CHAIN = {
  nodes: ["laptop", "brain"] as StageNodeId[],
  links: ["laptop→brain"] as StageLinkId[],
};

type Expected =
  | {
      nodes: StageNodeId[];
      links: StageLinkId[];
      region: boolean;
      packets: StageLinkId | null;
    }
  | "calm";

const FOCUS_MAP: Expected[] = [
  { nodes: ["laptop"], links: [], region: false, packets: null },
  {
    nodes: ["brain", "laptop"],
    links: ["laptop→brain"],
    region: false,
    packets: null,
  },
  {
    nodes: ["brain", "laptop"],
    links: ["laptop→brain"],
    region: false,
    packets: "laptop→brain",
  },
  {
    nodes: ["brain", "hand", "laptop"],
    links: ["brain→hand", "laptop→brain"],
    region: false,
    packets: null,
  },
  {
    nodes: ["brain", "hand", "laptop"],
    links: ["brain→hand", "laptop→brain"],
    region: false,
    packets: "brain→hand",
  },
  {
    nodes: ["base", "brain", "laptop"],
    links: ["brain→base", "laptop→brain"],
    region: false,
    packets: null,
  },
  {
    nodes: ["base", "brain", "laptop"],
    links: ["brain→base", "laptop→brain"],
    region: false,
    packets: null,
  },
  {
    nodes: ["base", "brain", "laptop"],
    links: ["brain→base", "laptop→brain"],
    region: false,
    packets: null,
  },
  {
    nodes: ["brain", "consoleHand", "laptop"],
    links: ["brain→consoleHand", "laptop→brain"],
    region: true,
    packets: "brain→consoleHand",
  },
  "calm",
];

const prompts = (frame: Frame) =>
  frame.view.entries.filter((entry) => entry.kind === "prompt").length;
const focusOf = (frame: Frame) => deriveFocus(frame.view);
const sorted = <T>(items: T[]) => [...items].sort();
const shape = (focus: FocusState | null) =>
  focus &&
  (focus.calm
    ? "calm"
    : {
        nodes: sorted(focus.nodes),
        links: sorted(focus.links),
        region: focus.region,
        packets: focus.packets,
      });
const resolved = (frame: Frame, text: string) =>
  frame.view.entries.some(
    (entry) =>
      entry.kind === "output" && !entry.spinning && entry.line.text === text,
  );
const includesAll = <T>(items: T[], expected: T[]) =>
  expected.every((item) => items.includes(item));

function framesOfStep(step: number) {
  return timeline.frames.filter(
    (frame) => frame.view.stepIndex === step && prompts(frame) === step + 1,
  );
}

function framesOfCommand(step: number) {
  return timeline.frames.filter(
    (frame) =>
      frame.view.stepIndex === step &&
      (frame.view.draft || prompts(frame) === step + 1),
  );
}

function opacities(frame: Frame) {
  const focus = focusOf(frame);
  const stage = deriveStage(frame.view.entries);
  return {
    nodes: Object.fromEntries(
      stage.nodes.map(({ id }) => [id, nodeOpacity(id, focus)]),
    ),
    links: Object.fromEntries(
      stage.links.map(({ id }) => [id, linkOpacity(id, focus)]),
    ),
    region: stage.consoleRegion ? regionOpacity(focus) : null,
  };
}

function expectFull(
  frame: Frame,
  nodes: StageNodeId[],
  links: StageLinkId[],
  label: string,
) {
  const focus = focusOf(frame);
  for (const id of nodes)
    assert.equal(nodeOpacity(id, focus), OPACITY.node.focus, `${label}: ${id}`);
  for (const id of links)
    assert.equal(linkOpacity(id, focus), OPACITY.link.focus, `${label}: ${id}`);
}

const quietFocus = (): FocusState => ({
  step: 0,
  nodes: [],
  links: [],
  region: false,
  packets: null,
  running: false,
  flashKey: null,
  calm: false,
  preview: false,
});

describe("deriveFocus", () => {
  it("maps every step to its lit set once its output has printed", () => {
    assert.equal(FOCUS_MAP.length, sessionSteps.length);
    FOCUS_MAP.forEach((expected, step) => {
      const settled = framesOfStep(step).at(-1)!;
      assert.deepEqual(
        shape(focusOf(settled)),
        expected,
        `step ${step}: ${sessionSteps[step].cmd}`,
      );
    });
  });

  it("lights the command's host from Enter, before any output resolves, and marks it running under a spinner", () => {
    sessionSteps.forEach((step, index) => {
      const [afterEnter] = framesOfStep(index).filter(
        (frame) => frame.view.draft === null,
      );
      const focus = focusOf(afterEnter)!;
      assert.ok(
        focus.nodes.includes(hereOf(afterEnter.view.shell)!),
        `step ${index}`,
      );
      assert.equal(focus.preview, false, `step ${index}`);
      assert.equal(
        focus.running,
        Boolean(step.output[0].spinnerMs),
        `step ${index}`,
      );
    });
  });

  it("adds each created element, with its new edge and region, from the frame its line resolves", () => {
    const creators = sessionSteps.flatMap((step, index) =>
      step.output.flatMap((line) =>
        createdFocus(line.scene) ? [{ index, line }] : [],
      ),
    );
    assert.deepEqual(
      creators.map(({ line }) => createdFocus(line.scene)!.nodes),
      [["laptop"], ["brain"], ["hand"], ["base"], ["consoleHand"]],
    );
    for (const { index, line } of creators) {
      const frames = framesOfStep(index).filter((frame) => !frame.view.draft);
      const born = frames.findIndex((frame) => resolved(frame, line.text));
      const created = createdFocus(line.scene)!;
      assert.ok(born > 0, line.text);
      const focus = focusOf(frames[born])!;
      assert.ok(includesAll(focus.nodes, created.nodes), line.text);
      assert.ok(includesAll(focus.links, created.links), line.text);
      assert.equal(focus.region, created.region, line.text);
      const before = deriveStage(frames[born - 1].view.entries).nodes.map(
        (node) => node.id,
      );
      assert.equal(includesAll(before, created.nodes), false, line.text);
    }
  });

  it("moves the here ring to the brain only when the prompt becomes agro-brain", () => {
    const upToShell = timeline.frames.filter(
      (frame) =>
        frame.view.stepIndex <= 2 && prompts(frame) >= 2 && !frame.view.draft,
    );
    const mounted = upToShell.findIndex((frame) =>
      resolved(frame, "Docker socket mounted"),
    );
    const switchAt = upToShell.findIndex(
      (frame) => frame.view.shell.host === "agro-brain",
    );
    assert.ok(mounted > 0);
    assert.ok(switchAt > mounted);
    for (const frame of upToShell.slice(0, mounted))
      assert.deepEqual(focusOf(frame)?.nodes, ["laptop"]);
    for (const frame of upToShell.slice(mounted))
      assert.deepEqual(sorted(focusOf(frame)!.nodes), ["brain", "laptop"]);
    for (const frame of upToShell.slice(0, switchAt)) {
      assert.equal(hereOf(frame.view.shell), "laptop");
      assert.equal(focusOf(frame)?.packets ?? null, null);
    }
    const switched = upToShell[switchAt];
    assert.equal(switched.view.stepIndex, 2);
    assert.equal(hereOf(switched.view.shell), "brain");
    assert.deepEqual(shape(focusOf(switched)), {
      nodes: ["brain", "laptop"],
      links: ["laptop→brain"],
      region: false,
      packets: "laptop→brain",
    });
    for (const frame of timeline.frames.filter(
      (frame) => frame.view.stepIndex > 2,
    ))
      assert.equal(hereOf(frame.view.shell), "brain");
  });

  it("lets the console region appear only with the console node", () => {
    for (const frame of timeline.frames) {
      const stage = deriveStage(frame.view.entries);
      assert.equal(
        stage.consoleRegion,
        stage.nodes.some((node) => node.id === "consoleHand"),
      );
    }
  });

  it("rests before the first command", () => {
    assert.equal(focusOf(timeline.frames[0]), null);
  });

  it("lights the typed command's path at full strength with no glow, then adds the glow on Enter", () => {
    sessionSteps.forEach((step, index) => {
      const typed = timeline.frames.filter(
        (frame) => frame.view.stepIndex === index && frame.view.draft,
      );
      assert.ok(typed.length > 0, step.cmd);
      for (const frame of typed) {
        const focus = focusOf(frame)!;
        assert.equal(focus.preview, true, step.cmd);
        for (const { id } of deriveStage(frame.view.entries).nodes) {
          assert.equal(isLit(id, focus), false, id);
          assert.equal(
            nodeOpacity(id, focus),
            focus.nodes.includes(id) ? OPACITY.node.focus : OPACITY.node.dim,
            id,
          );
          assert.equal(isAccented(id, focus), focus.nodes.includes(id), id);
        }
        assert.deepEqual(deriveEmphasis(focus, finalStage), {
          birthStep: null,
          packets: null,
          ring: null,
        });
      }
      const [afterEnter] = framesOfStep(index).filter(
        (frame) => frame.view.draft === null,
      );
      assert.equal(focusOf(afterEnter)!.preview, false, step.cmd);
    });
  });

  it("previews what the long create commands touch: the laptop while the brain is created, the brain while a hand is created", () => {
    const brain = sessionSteps.findIndex((step) =>
      step.cmd.startsWith("agro node create agro-brain"),
    );
    assert.equal(
      sessionSteps[brain].cmd,
      "agro node create agro-brain --profile brain --harness claude",
    );
    assert.deepEqual(previewOf(sessionSteps[brain]).nodes, ["laptop", "brain"]);
    const hand = sessionSteps.findIndex((step) =>
      step.cmd.startsWith("agro node create agro-hand "),
    );
    assert.deepEqual(previewOf(sessionSteps[hand]).nodes, ["brain", "hand"]);
    assert.deepEqual(previewOf(sessionSteps.at(-1)!).nodes, [
      "brain",
      "hand",
      "consoleHand",
      "base",
    ]);
  });

  it("sweeps the fleet in row order, adding each node with its edge to the live chain", () => {
    const fleet = sessionSteps.at(-1)!;
    const rows = fleet.output.slice(1);
    const listing = framesOfStep(sessionSteps.length - 1);
    const lit = rows.map((row) =>
      focusOf(listing.find((frame) => resolved(frame, row.text))!)!,
    );
    assert.deepEqual(
      lit.map((focus) => focus.nodes),
      [
        ["laptop", "brain"],
        ["laptop", "brain", "hand"],
        ["laptop", "brain", "hand", "consoleHand"],
        ["laptop", "brain", "hand", "consoleHand", "base"],
      ],
    );
    assert.deepEqual(
      lit.map((focus) => focus.links),
      [
        ["laptop→brain"],
        ["laptop→brain", "brain→hand"],
        ["laptop→brain", "brain→hand", "brain→consoleHand"],
        ["laptop→brain", "brain→hand", "brain→consoleHand", "brain→base"],
      ],
    );
  });

  it("flashes on each resolved line with a new key", () => {
    const keys = framesOfStep(1).map(
      (frame) => focusOf(frame)?.flashKey ?? null,
    );
    assert.equal(new Set(keys.filter((key) => key !== null)).size, 3);
  });
});

describe("lit rules", () => {
  it("rule 1: keeps the command's host, every edge from the host to the target, and the target lit at every beat", () => {
    const exec = sessionSteps.findIndex((step) =>
      step.cmd.startsWith("agro node exec agro-hand"),
    );
    const beats = framesOfCommand(exec);
    assert.ok(beats.some((frame) => frame.view.draft));
    assert.ok(beats.some((frame) => frame.view.draft === null));
    for (const frame of beats)
      expectFull(
        frame,
        ["brain", "hand"],
        ["brain→hand"],
        `exec ${frame.start.toFixed(0)} ms`,
      );

    const build = sessionSteps.findIndex((step) =>
      step.cmd.startsWith("agro node exec agro-base"),
    );
    for (const frame of framesOfCommand(build)) {
      expectFull(
        frame,
        ["brain", "base"],
        ["brain→base"],
        `build and test ${frame.start.toFixed(0)} ms`,
      );
    }

    const shell = sessionSteps.findIndex(
      (step) => step.cmd === "agro node shell agro-brain",
    );
    for (const frame of framesOfCommand(shell))
      expectFull(
        frame,
        ["laptop", "brain"],
        ["laptop→brain"],
        `shell ${frame.start.toFixed(0)} ms`,
      );

    for (const frame of framesOfStep(1).filter((frame) =>
      resolved(frame, "Docker socket mounted"),
    )) {
      expectFull(
        frame,
        ["laptop", "brain"],
        ["laptop→brain"],
        `create brain ${frame.start.toFixed(0)} ms`,
      );
    }
    for (const frame of timeline.frames) {
      const host = hereOf(frame.view.shell)!;
      if (
        deriveStage(frame.view.entries).nodes.some((node) => node.id === host)
      ) {
        expectFull(frame, [host], [], `host at ${frame.start.toFixed(0)} ms`);
      }
    }
  });

  it("rule 2: keeps laptop, laptop→brain, and brain lit while the prompt is mifunetu@agro-brain", () => {
    const connected = timeline.frames.filter(
      (frame) => frame.view.shell.host === "agro-brain",
    );
    assert.ok(connected.length > 100);
    for (const frame of connected)
      expectFull(
        frame,
        CHAIN.nodes,
        CHAIN.links,
        `${frame.start.toFixed(0)} ms`,
      );
  });

  it("rule 3: keeps the previous beat's lit set through auth login and every pause gap", () => {
    const auth = sessionSteps.findIndex(
      (step) => step.cmd === "agro auth login",
    );
    const before = opacities(framesOfStep(auth - 1).at(-1)!);
    assert.ok(
      Object.values(before.nodes).filter((o) => o === OPACITY.node.focus)
        .length > 2,
    );
    for (const frame of framesOfCommand(auth)) {
      assert.deepEqual(
        opacities(frame),
        before,
        `auth ${frame.start.toFixed(0)} ms`,
      );
      assert.equal(focusOf(frame)!.region, false);
      assert.equal(deriveStage(frame.view.entries).consoleRegion, false);
    }
    timeline.frames.forEach((frame, i) => {
      if (
        i === 0 ||
        frame.view.draft !== "" ||
        sessionSteps[frame.view.stepIndex].settle
      )
        return;
      assert.deepEqual(
        opacities(frame),
        opacities(timeline.frames[i - 1]),
        `gap at ${frame.start.toFixed(0)} ms`,
      );
    });
  });

  it("rule 4: lights every node, edge, label, and the region at full strength in the final held state", () => {
    const fleet = framesOfStep(sessionSteps.length - 1);
    const lastRow = fleet.findIndex((frame) =>
      resolved(frame, sessionSteps.at(-1)!.output.at(-1)!.text),
    );
    const settle = fleet.findIndex((frame) => focusOf(frame)?.calm);
    assert.ok(lastRow > 0);
    assert.ok(settle > lastRow);
    assert.equal(fleet.at(-1), timeline.frames.at(-1));
    for (const frame of fleet.slice(settle)) {
      const focus = focusOf(frame)!;
      assert.equal(focus.calm, true);
      for (const id of ALL_NODES) {
        assert.equal(nodeOpacity(id, focus), OPACITY.node.focus, id);
        assert.equal(nodeTextOpacity(id, focus), OPACITY.text.focus, id);
      }
      for (const id of ALL_LINKS) {
        assert.equal(linkOpacity(id, focus), OPACITY.link.focus, id);
        assert.equal(labelOpacity(id, focus), OPACITY.text.focus, id);
      }
      assert.equal(regionOpacity(focus), OPACITY.node.focus);
    }
  });
});

describe("focus opacity", () => {
  it("rests every node and edge when nothing is in focus", () => {
    for (const id of ALL_NODES)
      assert.equal(nodeOpacity(id, null), OPACITY.node.rest);
    for (const id of ALL_LINKS)
      assert.equal(linkOpacity(id, null), OPACITY.link.rest);
  });

  FOCUS_MAP.forEach((expected, step) => {
    if (expected === "calm") return;
    it(`lights the lit set and dims everything else at step ${step}`, () => {
      const focus = focusOf(framesOfStep(step).at(-1)!);
      for (const { id } of finalStage.nodes) {
        const lit = expected.nodes.includes(id);
        assert.equal(
          nodeOpacity(id, focus),
          lit ? OPACITY.node.focus : OPACITY.node.dim,
          id,
        );
        assert.equal(
          nodeTextOpacity(id, focus),
          lit ? OPACITY.text.focus : OPACITY.text.dim,
          id,
        );
      }
      for (const { id } of finalStage.links) {
        assert.equal(
          linkOpacity(id, focus),
          expected.links.includes(id) ? OPACITY.link.focus : OPACITY.link.dim,
          id,
        );
      }
      assert.equal(
        regionOpacity(focus),
        expected.region ? OPACITY.node.focus : OPACITY.node.dim,
      );
    });
  });

  it("dims below resting and lights above resting", () => {
    for (const level of Object.values(OPACITY)) {
      assert.ok(level.dim < level.rest);
      assert.ok(level.focus > level.rest);
    }
    assert.ok(OPACITY.text.dim > OPACITY.node.dim);
  });

  it("accents the focused parts and every part at the calm end, and nothing at rest", () => {
    const calm = { ...quietFocus(), calm: true };
    const hand = { ...quietFocus(), nodes: ["hand" as const] };
    assert.equal(isAccented("hand", null), false);
    assert.equal(isAccented("hand", hand), true);
    assert.equal(isAccented("base", hand), false);
    assert.equal(isAccented("base", calm), true);
    assert.equal(isLinkAccented("brain→hand", hand), false);
    assert.equal(
      isLinkAccented("brain→hand", { ...hand, links: ["brain→hand"] }),
      true,
    );
    assert.equal(isLinkAccented("brain→hand", calm), true);
    assert.equal(isRegionAccented(hand), false);
    assert.equal(isRegionAccented({ ...hand, region: true }), true);
    assert.equal(isRegionAccented(calm), true);
  });
});
