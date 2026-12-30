import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  consoleRegionLabel,
  stageNodes,
  type StageLinkKind,
  type StageNodeId,
} from "../../data/heroTerminal.ts";
import {
  CARD_CLEARANCE,
  CHAR_12,
  clearance,
  COMPACT_HEIGHT,
  COMPACT_MIN_W,
  elbow,
  EXEC_STUB,
  HEADLINE_CLEARANCE,
  LABEL_H,
  layoutCompact,
  layoutHero,
  NODE_BORDER,
  NODE_PAD_X,
  NODE_PAD_Y,
  NODE_W,
  REGION_PAD,
  OBSTACLE_CLEARANCE,
  sample,
  settle,
  type Cubic,
  type HeroLayout,
  type HeroMeasure,
  type Point,
  type Rect,
} from "./heroLayout.ts";
import {
  chipRects,
  nodeTextRects,
  regionTitleRect,
} from "./heroLayout.testkit.ts";
import { buildTimeline } from "./sessionTimeline.ts";
import { deriveStage } from "./stage.ts";

const SIDE_PADDING = 16;
const PAD_TOP = 148;
const PAD_BOTTOM = 132;
const CONTAINER_MAX = 1280;
const COLUMN_GAP = 72;
const NAV = { gap: 16, h: 36 };
const AGRO_H = 100;

const textHeight = (width: number) =>
  width < 440 ? 763 : width < 470 ? 708 : width < 535 ? 596 : 567;
const terminalHeight = (viewportHeight: number) =>
  viewportHeight <= 760 ? 335 : viewportHeight >= 960 ? 655 : 431;

function measureAt(width: number, viewportHeight: number): HeroMeasure {
  const container = Math.min(width - 2 * SIDE_PADDING, CONTAINER_MAX);
  const x = (width - container) / 2;
  const textW = (container - COLUMN_GAP) * 0.45;
  return {
    width,
    padTop: PAD_TOP,
    padBottom: PAD_BOTTOM,
    text: { x, w: textW, h: textHeight(textW) },
    title: { dy: 0, h: textW < 440 ? 250 : 196 },
    terminal: {
      x: x + textW + COLUMN_GAP,
      w: (container - COLUMN_GAP) * 0.55,
      h: terminalHeight(viewportHeight),
    },
    nav: NAV,
    agro: { x, w: container, h: AGRO_H },
  };
}

const desktopHero = (width: number, viewportHeight: number) =>
  settle(measureAt(width, viewportHeight));

const TEXT_ZOOM_1920: Record<string, HeroMeasure> = {
  "125%": {
    ...measureAt(1920, 1080),
    text: { x: 160, w: 687.6, h: 677.3 },
    title: { dy: 0, h: 244.7 },
    terminal: { x: 919.6, w: 840.4, h: 818 },
    nav: { gap: 16, h: 45 },
  },
  "150%": {
    ...measureAt(1920, 1080),
    text: { x: 24, w: 810, h: 812.4 },
    title: { dy: 0, h: 293.7 },
    terminal: { x: 906, w: 990, h: 981 },
    nav: { gap: 16, h: 54 },
  },
};

const SWEEP_HEIGHTS = [650, 720, 800, 900, 1080];
const SWEEP_WIDTHS = Array.from(
  { length: (1920 - 1024) / 16 + 1 },
  (_, i) => 1024 + 16 * i,
);

const DESKTOP: [number, number][] = [
  ...SWEEP_WIDTHS.flatMap((width) =>
    SWEEP_HEIGHTS.map((height): [number, number] => [width, height]),
  ),
  [1230, 760],
  [1366, 768],
  [1536, 864],
  [1366, 657],
  [1536, 730],
  [1440, 760],
  [1920, 960],
  [1024, 700],
  [1100, 700],
  [1164, 700],
];

const ORDER: StageNodeId[] = ["laptop", "brain", "hand", "base", "consoleHand"];

const timeline = buildTimeline();
const finalStage = deriveStage(
  timeline.frames[timeline.frames.length - 1].view.entries,
);

const overlaps = (a: Rect, b: Rect) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const inside = (r: Rect, w: number, h: number) =>
  r.x >= 0 && r.y >= 0 && r.x + r.w <= w && r.y + r.h <= h;
const contains = (outer: Rect, inner: Rect) =>
  inner.x >= outer.x &&
  inner.y >= outer.y &&
  inner.x + inner.w <= outer.x + outer.w + 1e-6 &&
  inner.y + inner.h <= outer.y + outer.h;
const within = (p: Point, r: Rect) =>
  p.x > r.x && p.x < r.x + r.w && p.y > r.y && p.y < r.y + r.h;
const centerX = (r: Rect) => r.x + r.w / 2;
const closeTo = (actual: number, expected: number, message?: string) =>
  assert.ok(
    Math.abs(actual - expected) < 0.005,
    message ?? `${actual} is not close to ${expected}`,
  );

const OBSTACLES = ["text", "terminal", "nav", "agro"] as const;

function assertClear(
  layout: HeroLayout,
  content: ReturnType<typeof settle>["content"],
) {
  const items: [string, Rect][] = [
    ...Object.entries(layout.nodes),
    ["region", layout.region],
    ...Object.entries(layout.linkLabels).map(([kind, r]): [string, Rect] => [
      `label ${kind}`,
      r,
    ]),
    ...Object.entries(layout.links).flatMap(([kind, cubics]) =>
      sample(cubics, 48).map((p): [string, Rect] => [
        `link ${kind}`,
        { ...p, w: 0, h: 0 },
      ]),
    ),
  ];
  for (const [name, r] of items)
    for (const part of OBSTACLES)
      assert.ok(
        clearance(r, content[part]) >= OBSTACLE_CLEARANCE - 0.01,
        `${name} is ${clearance(r, content[part])}px from ${part}`,
      );
}

describe("layoutHero", () => {
  it("models the desktop padding and the column gap of HeroSection", () => {
    const source = readFileSync(
      new URL("../../sections/HeroSection.tsx", import.meta.url),
      "utf8",
    );
    for (const name of [
      `lg:pt-[${PAD_TOP}px]`,
      `lg:pb-[${PAD_BOTTOM}px]`,
      `lg:gap-[${COLUMN_GAP}px]`,
    ])
      assert.ok(source.includes(name), name);
  });

  it("uses a final stage with every node, link, and the console region", () => {
    assert.equal(finalStage.nodes.length, 5);
    assert.equal(finalStage.links.length, 4);
    assert.equal(finalStage.consoleRegion, true);
  });

  for (const [width, viewportHeight] of DESKTOP) {
    describe(`at a ${width}x${viewportHeight} viewport`, () => {
      const { hero, content } = desktopHero(width, viewportHeight);
      const layout = layoutHero(hero, content)!;

      it("produces the full layout with every node, link, and the console region", () => {
        assert.notEqual(layout, null);
        assert.deepEqual(Object.keys(layout.nodes).sort(), [...ORDER].sort());
        assert.deepEqual(Object.keys(layout.links).sort(), [
          "api",
          "exec",
          "socket",
          "ssh",
        ]);
      });

      it("keeps the docker.sock, ssh, and api labels; only docker exec may degrade", () => {
        for (const kind of ["socket", "ssh", "api"])
          assert.ok(kind in layout.linkLabels, kind);
        assert.equal(
          layout.execRoute === "unlabelled",
          layout.linkLabels.exec === undefined,
        );
      });

      it("keeps every node, the region, and every label inside the hero", () => {
        const rects: [string, Rect][] = [
          ...ORDER.map((id): [string, Rect] => [
            `node ${id}`,
            layout.nodes[id],
          ]),
          ["region", layout.region],
          ["region title", regionTitleRect(layout, consoleRegionLabel)],
          ...Object.entries(layout.linkLabels).map(
            ([kind, r]): [string, Rect] => [`label ${kind}`, r],
          ),
        ];
        for (const [name, r] of rects)
          assert.equal(
            inside(r, hero.width, hero.height),
            true,
            `${name} inside`,
          );
      });

      it("keeps every node and the console region at least 24px from the terminal card and the chapter row", () => {
        assert.ok(CARD_CLEARANCE >= 24);
        for (const part of [content.terminal, content.nav]) {
          for (const id of ORDER)
            assert.ok(
              clearance(layout.nodes[id], part) >= CARD_CLEARANCE - 1e-6,
              id,
            );
          assert.ok(clearance(layout.region, part) >= CARD_CLEARANCE - 1e-6);
        }
      });

      it("keeps node labels, chips, link labels, and the region off the text block and the card", () => {
        const labels: Rect[] = [
          ...nodeTextRects(layout),
          ...chipRects(layout, finalStage),
          ...Object.values(layout.linkLabels),
          layout.region,
          regionTitleRect(layout, consoleRegionLabel),
        ];
        for (const [i, r] of labels.entries()) {
          assert.equal(overlaps(r, content.text), false, `label ${i} vs text`);
          assert.equal(overlaps(r, content.terminal), false, `label ${i}`);
          assert.equal(overlaps(r, content.nav), false, `label ${i} vs nav`);
        }
      });

      it("keeps every chip inside its node", () => {
        const boxes = Object.values(layout.nodes);
        for (const chip of chipRects(layout, finalStage))
          assert.ok(boxes.some((box) => contains(box, chip)));
      });

      it("keeps nodes apart and link labels off every node and each other", () => {
        for (let i = 0; i < ORDER.length; i++) {
          for (let j = i + 1; j < ORDER.length; j++) {
            assert.equal(
              overlaps(layout.nodes[ORDER[i]], layout.nodes[ORDER[j]]),
              false,
              `${ORDER[i]} vs ${ORDER[j]}`,
            );
          }
        }
        const labels = Object.entries(layout.linkLabels);
        for (const [kind, label] of labels) {
          for (const id of ORDER)
            assert.equal(
              overlaps(label, layout.nodes[id]),
              false,
              `${kind} vs ${id}`,
            );
          for (const [other, rect] of labels)
            if (other !== kind)
              assert.equal(overlaps(label, rect), false, `${kind} vs ${other}`);
        }
      });

      it("reads left to right: laptop, brain, hand, base, console", () => {
        for (let i = 1; i < ORDER.length; i++) {
          assert.ok(
            centerX(layout.nodes[ORDER[i]]) >
              centerX(layout.nodes[ORDER[i - 1]]),
            ORDER[i],
          );
        }
      });

      it("keeps every node, the region, every label, and every link 16px from the text, the terminal, the chapter nav, and the AGRO card", () => {
        assertClear(layout, content);
      });

      it("threads the socket and ssh links through the gap between the text and the card in separate lanes", () => {
        const gap = {
          x: content.text.x + content.text.w,
          y: 0,
          w: content.terminal.x - content.text.x - content.text.w,
          h: hero.height,
        };
        const aboveBrain = layout.nodes.brain.y - 20;
        const lane = (kind: "socket" | "ssh") =>
          sample(layout.links[kind], 24)
            .filter((p) => within(p, gap) && p.y < aboveBrain)
            .map((p) => p.x);
        assert.ok(lane("socket").length > 0);
        assert.ok(lane("ssh").length > 0);
        assert.ok(Math.min(...lane("ssh")) - Math.max(...lane("socket")) >= 12);
        assert.ok(
          layout.linkLabels.ssh!.x - Math.max(...lane("socket")) >= 8,
          "ssh label clears the socket lane",
        );
      });

      it("draws the ssh link without a hook: it only moves right and up from the brain to the hand", () => {
        const points = sample(layout.links.ssh);
        for (let i = 1; i < points.length; i++) {
          assert.ok(points[i].x >= points[i - 1].x - 1e-6);
          assert.ok(points[i].y <= points[i - 1].y + 1e-6);
        }
      });

      it("keeps the laptop node at least 24px above the headline", () => {
        assert.ok(
          content.title.y - (layout.nodes.laptop.y + layout.nodes.laptop.h) >=
            HEADLINE_CLEARANCE,
        );
        assert.ok(HEADLINE_CLEARANCE >= 24);
      });

      it("keeps the brain node at least 28px below the text column and above the hero floor", () => {
        const { brain } = layout.nodes;
        const above = brain.y - (content.text.y + content.text.h);
        const below = hero.height - (brain.y + brain.h);
        assert.ok(above >= 28, `${above}px below the text column`);
        assert.ok(below >= 28, `${below}px above the hero floor`);
      });

      it("routes docker exec from the brain with 24px card clearance and no text overlap", () => {
        const exec = sample(layout.links.exec, 24);
        const { brain, base } = layout.nodes;
        if (layout.execRoute === "stub") {
          closeTo(exec[0].x, brain.x);
        } else {
          closeTo(exec[0].x, brain.x + brain.w);
          assert.ok(
            within(exec.at(-1)!, {
              x: base.x - 1,
              y: base.y - 1,
              w: base.w + 2,
              h: base.h + 2,
            }),
          );
        }
        for (const p of exec) {
          assert.ok(
            clearance({ x: p.x, y: p.y, w: 0, h: 0 }, content.terminal) >=
              CARD_CLEARANCE - 1e-6,
            `exec at ${p.x},${p.y}`,
          );
          assert.equal(within(p, content.text), false, "exec vs text");
          for (const r of nodeTextRects(layout))
            assert.equal(within(p, r), false, "exec vs node text");
          assert.equal(
            within(p, layout.linkLabels.ssh!),
            false,
            "exec vs ssh label",
          );
        }
        const label = layout.linkLabels.exec;
        if (label) {
          assert.ok(clearance(label, content.terminal) >= CARD_CLEARANCE);
          for (const chip of chipRects(layout, finalStage))
            assert.equal(overlaps(label, chip), false);
        }
      });

      it("keeps every link path inside the hero", () => {
        for (const cubics of Object.values(layout.links)) {
          for (const p of sample(cubics))
            assert.ok(
              p.x >= 0 && p.x <= hero.width && p.y >= 0 && p.y <= hero.height,
            );
        }
      });
    });
  }

  for (const [zoom, measure] of Object.entries(TEXT_ZOOM_1920)) {
    it(`routes the api link around the chapter nav at 1920x1080 with ${zoom} text`, () => {
      const { hero, content } = settle(measure);
      const layout = layoutHero(hero, content)!;
      assert.ok(content.nav.y + content.nav.h > layout.nodes.brain.y);
      assertClear(layout, content);
    });
  }

  it("keeps the full layout beside a classic scrollbar at a 1024px window", () => {
    const { hero, content } = desktopHero(1024 - 15, 768);
    const layout = layoutHero(hero, content)!;
    assert.notEqual(layout, null);
    assertClear(layout, content);
  });

  it("keeps the full layout up to a 2560px window", () => {
    const { hero, content } = desktopHero(2560, 1440);
    assertClear(layoutHero(hero, content)!, content);
  });

  describe("when a stage item cannot keep its distance", () => {
    const measure = measureAt(1440, 1080);
    const place = (change: Partial<HeroMeasure>) => {
      const { hero, content } = settle({ ...measure, ...change });
      return layoutHero(hero, content);
    };

    it("lays out the unchanged hero", () => {
      assert.notEqual(place({}), null);
    });

    it("gives no layout when the AGRO card is less than 16px below the region", () => {
      const spare = PAD_BOTTOM - CARD_CLEARANCE - 84;
      assert.notEqual(
        place({ padBottom: PAD_BOTTOM - spare + OBSTACLE_CLEARANCE }),
        null,
      );
      assert.equal(
        place({ padBottom: PAD_BOTTOM - spare + OBSTACLE_CLEARANCE - 1 }),
        null,
      );
    });

    it("gives no layout when the nodes above the headline or the terminal do not fit", () => {
      assert.equal(place({ padTop: 60 }), null);
    });

    it("gives no layout when the text spills into the link lanes", () => {
      const { text } = measure;
      assert.equal(place({ text: { ...text, w: text.w + 40 } }), null);
    });

    it("gives no layout when the columns stack", () => {
      const { text, terminal } = measure;
      assert.equal(place({ terminal: { ...terminal, x: text.x } }), null);
    });
  });

  describe("when the docker exec lane runs out of room above the hand", () => {
    const { hero, content } = desktopHero(1440, 900);
    const withCardAt = (y: number) => {
      const shifted = { ...content, terminal: { ...content.terminal, y } };
      return { content: shifted, layout: layoutHero(hero, shifted)! };
    };

    it("draws the lane on its full route", () => {
      assert.equal(layoutHero(hero, content)!.execRoute, "lane");
    });

    it("first hides only the docker exec label pill", () => {
      const { layout } = withCardAt(106);
      assert.equal(layout.execRoute, "unlabelled");
      assert.equal(layout.linkLabels.exec, undefined);
      assert.deepEqual(Object.keys(layout.linkLabels).sort(), [
        "api",
        "socket",
        "ssh",
      ]);
      const end = layout.links.exec.at(-1)!.to;
      closeTo(end.x, centerX(layout.nodes.base));
      closeTo(end.y, layout.nodes.base.y);
      for (const p of sample(layout.links.exec)) assert.ok(p.y >= 0);
    });

    it("then draws docker exec as a short labelled stub from the brain", () => {
      const { layout, content: shifted } = withCardAt(92);
      assert.equal(layout.execRoute, "stub");
      const { brain } = layout.nodes;
      const stub = layout.links.exec;
      assert.deepEqual(stub[0].from, { x: brain.x, y: brain.y + brain.h / 2 });
      assert.equal(brain.x - stub.at(-1)!.to.x, EXEC_STUB);
      const label = layout.linkLabels.exec!;
      closeTo(label.x + label.w, brain.x - EXEC_STUB);
      assert.equal(inside(label, hero.width, hero.height), true);
      assert.equal(overlaps(label, shifted.text), false);
      for (const id of ORDER)
        assert.equal(overlaps(label, layout.nodes[id]), false, id);
      assert.equal(Object.keys(layout.nodes).length, 5);
    });
  });

  it("sizes link label pills for 12px text", () => {
    assert.ok(LABEL_H >= 18);
  });

  it("rounds elbow corners and keeps the end points", () => {
    const path = elbow([
      { x: 0, y: 0 },
      { x: 100, y: 0 },
      { x: 100, y: -100 },
    ]);
    assert.deepEqual(path[0].from, { x: 0, y: 0 });
    assert.deepEqual(path.at(-1)!.to, { x: 100, y: -100 });
    for (const p of sample(path)) assert.ok(Math.hypot(p.x - 100, p.y) > 4);
  });

  it("stacks base above hand when the card is too narrow to hold both side by side", () => {
    const { hero, content } = desktopHero(1024, 700);
    assert.ok(content.terminal.w < NODE_W.hand + NODE_W.base + 80);
    const { hand, base } = layoutHero(hero, content)!.nodes;
    assert.ok(base.y + base.h < hand.y);
    assert.ok(centerX(base) > centerX(hand));
  });

  it("keeps hand and base side by side when the card is wide enough", () => {
    const { hero, content } = desktopHero(1440, 900);
    const { hand, base } = layoutHero(hero, content)!.nodes;
    assert.equal(base.y, hand.y);
  });
});

describe("layoutCompact", () => {
  const LINK_ENDS: Record<StageLinkKind, [StageNodeId, StageNodeId]> = {
    socket: ["laptop", "brain"],
    ssh: ["brain", "hand"],
    exec: ["brain", "base"],
    api: ["brain", "consoleHand"],
  };
  const inside = (p: Point, r: Rect) =>
    p.x > r.x + 0.5 &&
    p.x < r.x + r.w - 0.5 &&
    p.y > r.y + 0.5 &&
    p.y < r.y + r.h - 0.5;
  const onTop = (p: Point, r: Rect) =>
    Math.abs(p.y - r.y) < 0.5 && p.x > r.x && p.x < r.x + r.w;
  const onBottom = (p: Point, r: Rect) =>
    Math.abs(p.y - (r.y + r.h)) < 0.5 && p.x > r.x && p.x < r.x + r.w;

  it("returns null when two node columns do not fit", () => {
    assert.equal(layoutCompact(300), null);
    assert.notEqual(layoutCompact(312), null);
  });

  it("reserves the same height at every width before the first measure", () => {
    for (const width of [312, 360, 390, 430, 464, 768, 1000])
      assert.equal(layoutCompact(width)!.height, COMPACT_HEIGHT, `${width}`);
  });

  for (const width of [360, 390, 430, 768, 1000]) {
    describe(`at ${width}px wide`, () => {
      const layout = layoutCompact(width)!;
      const nodes = Object.entries(layout.nodes) as [StageNodeId, Rect][];
      const labels = Object.entries(layout.linkLabels) as [
        StageLinkKind,
        Rect,
      ][];
      const title = {
        x: layout.region.x + REGION_PAD,
        y: layout.region.y + 3,
        w: consoleRegionLabel.length * CHAR_12 + 4,
        h: 16,
      };

      it("stacks laptop, brain, the hand and base row, then the console region", () => {
        assert.notEqual(layout, null);
        const { laptop, brain, hand, base, consoleHand } = layout.nodes;
        assert.ok(laptop.y + laptop.h < brain.y);
        assert.ok(brain.y + brain.h < hand.y);
        assert.equal(base.y, hand.y);
        assert.ok(hand.x + hand.w < base.x);
        assert.ok(hand.y + hand.h < layout.region.y);
        assert.equal(
          inside({ x: consoleHand.x + 1, y: consoleHand.y + 1 }, layout.region),
          true,
        );
        assert.ok(consoleHand.y >= title.y + title.h);
      });

      it("overlaps nothing: nodes, the region, link labels, and the region title keep 8px apart", () => {
        const boxes: [string, Rect][] = [
          ...nodes.filter(([id]) => id !== "consoleHand"),
          ["region", layout.region],
          ...labels.map(([kind, r]): [string, Rect] => [`label ${kind}`, r]),
        ];
        for (let i = 0; i < boxes.length; i++)
          for (let j = i + 1; j < boxes.length; j++)
            assert.ok(
              clearance(boxes[i][1], boxes[j][1]) >= 8,
              `${boxes[i][0]} vs ${boxes[j][0]}`,
            );
        for (const [kind, r] of labels)
          assert.ok(clearance(r, title) >= 8, `label ${kind} vs region title`);
      });

      it("connects every edge from the bottom of its source to the top of its target", () => {
        for (const [kind, [from, to]] of Object.entries(LINK_ENDS) as [
          StageLinkKind,
          [StageNodeId, StageNodeId],
        ][]) {
          const cubics = layout.links[kind];
          assert.equal(
            onBottom(cubics[0].from, layout.nodes[from]),
            true,
            `${kind} start`,
          );
          assert.equal(
            onTop(cubics.at(-1)!.to, layout.nodes[to]),
            true,
            `${kind} end`,
          );
        }
      });

      it("puts no text over an edge and runs no edge through a node", () => {
        for (const [kind, cubics] of Object.entries(layout.links) as [
          StageLinkKind,
          Cubic[],
        ][]) {
          for (const p of sample(cubics)) {
            for (const [id, r] of nodes)
              assert.equal(inside(p, r), false, `${kind} through ${id}`);
            for (const [other, r] of labels)
              if (other !== kind)
                assert.equal(
                  inside(p, r),
                  false,
                  `${kind} under label ${other}`,
                );
            assert.equal(
              inside(p, title),
              false,
              `${kind} under the region title`,
            );
          }
        }
      });

      it("clips nothing: every box and edge stays inside the diagram", () => {
        const all = [
          ...nodes.map(([, r]) => r),
          layout.region,
          ...labels.map(([, r]) => r),
          title,
        ];
        for (const r of all) {
          assert.ok(r.x >= 0);
          assert.ok(r.y >= 0);
          assert.ok(r.x + r.w <= width);
          assert.ok(r.y + r.h <= layout.height);
        }
        for (const cubics of Object.values(layout.links))
          for (const p of sample(cubics))
            assert.ok(
              p.x >= 0 && p.x <= width && p.y >= 0 && p.y <= layout.height,
            );
      });

      it("fits a 14px name, a 12px sublabel, and a 12px chip row in each node", () => {
        const textHeight = 14 * 1.25 + 2 + 12 * 1.25 + 2 + 18;
        for (const [id, r] of nodes) {
          assert.ok(r.h - 2 * (NODE_PAD_Y + NODE_BORDER) >= textHeight, id);
          assert.ok(r.w >= COMPACT_MIN_W, id);
          assert.ok(
            stageNodes[id].label.length * CHAR_12 <=
              r.w - 2 * (NODE_PAD_X + NODE_BORDER),
            `${id} sublabel`,
          );
        }
      });
    });
  }
});
