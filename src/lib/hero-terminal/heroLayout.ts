import type { StageLinkKind, StageNodeId } from "../../data/heroTerminal.ts";

export type Rect = { x: number; y: number; w: number; h: number };

export type Point = { x: number; y: number };

export type Cubic = { from: Point; c1: Point; c2: Point; to: Point };

export type HeroSize = { width: number; height: number };

export type HeroContent = {
  text: Rect;
  title: Rect;
  terminal: Rect;
  nav: Rect;
  agro: Rect;
};

export type HeroMeasure = {
  width: number;
  padTop: number;
  padBottom: number;
  text: { x: number; w: number; h: number };
  title: { dy: number; h: number };
  terminal: { x: number; w: number; h: number };
  nav: { gap: number; h: number };
  agro: { x: number; w: number; h: number };
};

export type StageLayout = {
  nodes: Partial<Record<StageNodeId, Rect>>;
  region: Rect | null;
  linkLabels: Partial<Record<StageLinkKind, Rect>>;
  links: Partial<Record<StageLinkKind, Cubic[]>>;
  compact?: boolean;
};

export type ExecRoute = "lane" | "unlabelled" | "stub";

export type HeroLayout = {
  nodes: Record<StageNodeId, Rect>;
  region: Rect;
  linkLabels: Partial<Record<StageLinkKind, Rect>>;
  links: Record<StageLinkKind, Cubic[]>;
  execRoute: ExecRoute;
};

export type CompactLayout = StageLayout & {
  nodes: Record<StageNodeId, Rect>;
  region: Rect;
  linkLabels: Record<StageLinkKind, Rect>;
  links: Record<StageLinkKind, Cubic[]>;
  compact: true;
  height: number;
};

export const CHAR_12 = 7.3;
export const NODE_PAD_X = 10;
export const NODE_PAD_Y = 6;
export const NODE_BORDER = 1;
export const CHIP_H = 18;
export const CHIP_GAP = 4;
export const COLUMN_GAP = 10;

const EDGE = 8;
const GAP = 14;
export const BRAIN_CLEARANCE = 32;
export const CARD_CLEARANCE = 24;
export const REGION_PAD = 8;
export const REGION_TITLE_H = 22;
export const LABEL_H = 20;
export const OBSTACLE_CLEARANCE = 16;
const LABEL_PAD_X = 16;
export const HEADLINE_CLEARANCE = 24;
const HAND_INSET = 40;
const BASE_INSET = 12;
const STACK_GAP = 8;
const CORNER = 16;
const SOCKET_LANE = 18;
const SSH_LANE = 24;
export const EXEC_LANE = 33;
export const EXEC_TRACK = 18;
export const EXEC_STUB = 28;
const PORT = { socket: 9, exec: 21, ssh: 33, api: 45 };
const API_LANE = 32;
const API_INSET = 12;

export const TEXT_COLUMN: Record<StageNodeId, number> = {
  laptop: 72,
  brain: 96,
  hand: 96,
  base: 96,
  consoleHand: 104,
};

const CHIP_COLUMN: Record<StageNodeId, number> = {
  laptop: 44,
  brain: 80,
  hand: 140,
  base: 154,
  consoleHand: 146,
};

export const NODE_W = Object.fromEntries(
  (Object.keys(TEXT_COLUMN) as StageNodeId[]).map((id) => [
    id,
    2 * (NODE_PAD_X + NODE_BORDER) +
      TEXT_COLUMN[id] +
      COLUMN_GAP +
      CHIP_COLUMN[id],
  ]),
) as Record<StageNodeId, number>;

export const NODE_H = 2 * (NODE_PAD_Y + NODE_BORDER) + 2 * CHIP_H + CHIP_GAP;

export const LINK_TEXT: Record<StageLinkKind, string> = {
  socket: "docker.sock",
  ssh: "ssh",
  api: "api",
  exec: "docker exec",
};

const right = (r: Rect) => r.x + r.w;
const bottom = (r: Rect) => r.y + r.h;
const mid = (r: Rect): Point => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });
const centerX = (r: Rect) => r.x + r.w / 2;

export const labelAt = (text: string, center: Point): Rect => {
  const w = text.length * CHAR_12 + LABEL_PAD_X;
  return { x: center.x - w / 2, y: center.y - LABEL_H / 2, w, h: LABEL_H };
};

const lerp = (a: Point, b: Point, t: number): Point => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
});

const toward = (from: Point, to: Point, distance: number): Point => {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  return length === 0 ? from : lerp(from, to, distance / length);
};

const line = (from: Point, to: Point): Cubic => ({
  from,
  c1: lerp(from, to, 1 / 3),
  c2: lerp(from, to, 2 / 3),
  to,
});

export function elbow(points: Point[], radius = CORNER): Cubic[] {
  const cubics: Cubic[] = [];
  let cursor = points[0];
  for (let i = 1; i < points.length - 1; i++) {
    const [prev, corner, next] = [points[i - 1], points[i], points[i + 1]];
    const r = Math.min(
      radius,
      Math.hypot(corner.x - prev.x, corner.y - prev.y) / 2,
      Math.hypot(next.x - corner.x, next.y - corner.y) / 2,
    );
    const enter = toward(corner, prev, r);
    const leave = toward(corner, next, r);
    cubics.push(line(cursor, enter));
    cubics.push({
      from: enter,
      c1: lerp(enter, corner, 0.55),
      c2: lerp(leave, corner, 0.55),
      to: leave,
    });
    cursor = leave;
  }
  cubics.push(line(cursor, points[points.length - 1]));
  return cubics;
}

export const pathOf = (cubics: Cubic[]) =>
  cubics
    .map(
      (c, i) =>
        `${i === 0 ? `M ${c.from.x} ${c.from.y} ` : ""}C ${c.c1.x} ${c.c1.y} ${c.c2.x} ${c.c2.y} ${c.to.x} ${c.to.y}`,
    )
    .join(" ");

export function sample(cubics: Cubic[], perCubic = 12): Point[] {
  const points: Point[] = [cubics[0].from];
  for (const { from, c1, c2, to } of cubics) {
    for (let k = 1; k <= perCubic; k++) {
      const t = k / perCubic;
      const u = 1 - t;
      const [a, b, c, d] = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
      points.push({
        x: a * from.x + b * c1.x + c * c2.x + d * to.x,
        y: a * from.y + b * c1.y + c * c2.y + d * to.y,
      });
    }
  }
  return points;
}

const fits = (r: Rect, hero: HeroSize) =>
  r.x >= EDGE &&
  r.y >= EDGE &&
  right(r) <= hero.width - EDGE &&
  bottom(r) <= hero.height - EDGE;

export function clearance(a: Rect, b: Rect) {
  const dx = Math.max(b.x - right(a), a.x - right(b), 0);
  const dy = Math.max(b.y - bottom(a), a.y - bottom(b), 0);
  return Math.hypot(dx, dy);
}

const overlaps = (a: Rect, b: Rect) =>
  a.x < right(b) && b.x < right(a) && a.y < bottom(b) && b.y < bottom(a);

const spans = (cubics: Cubic[]): Rect[] => {
  const points = sample(cubics);
  return points.slice(1).map((p, i) => ({
    x: Math.min(p.x, points[i].x),
    y: Math.min(p.y, points[i].y),
    w: Math.abs(p.x - points[i].x),
    h: Math.abs(p.y - points[i].y),
  }));
};

const keeps = (r: Rect, others: Rect[], distance: number) =>
  others.every((other) => clearance(r, other) >= distance - 0.01);

export function settle(m: HeroMeasure): {
  hero: HeroSize;
  content: HeroContent;
} {
  const cardH = m.terminal.h + m.nav.gap + m.nav.h;
  const rowH = Math.max(m.text.h, cardH);
  const textY = m.padTop + (rowH - m.text.h) / 2;
  const cardY = m.padTop + (rowH - cardH) / 2;
  const height = m.padTop + rowH + m.padBottom;
  return {
    hero: { width: m.width, height },
    content: {
      text: { ...m.text, y: textY },
      title: { ...m.text, y: textY + m.title.dy, h: m.title.h },
      terminal: { ...m.terminal, y: cardY },
      nav: {
        ...m.terminal,
        y: cardY + m.terminal.h + m.nav.gap,
        h: m.nav.h,
      },
      agro: { ...m.agro, y: height },
    },
  };
}

export function layoutHero(
  hero: HeroSize,
  { text, title, terminal, nav, agro }: HeroContent,
): HeroLayout | null {
  if (terminal.x <= right(text)) return null;
  const node = (id: StageNodeId, x: number, y: number): Rect => ({
    x,
    y,
    w: NODE_W[id],
    h: NODE_H,
  });

  const laptop = node("laptop", text.x, title.y - HEADLINE_CLEARANCE - NODE_H);
  const brain = node(
    "brain",
    right(text) - NODE_W.brain,
    bottom(text) + BRAIN_CLEARANCE,
  );
  const baseX = right(terminal) - BASE_INSET - NODE_W.base;
  const sideBySide = terminal.x + HAND_INSET + NODE_W.hand + 2 * GAP <= baseX;
  const hand = node(
    "hand",
    terminal.x + HAND_INSET,
    terminal.y - CARD_CLEARANCE - NODE_H,
  );
  const base = node(
    "base",
    baseX,
    sideBySide ? hand.y : hand.y - STACK_GAP - NODE_H,
  );
  const region: Rect = {
    x: right(terminal) - NODE_W.consoleHand - 2 * REGION_PAD,
    y: bottom(nav) + CARD_CLEARANCE,
    w: NODE_W.consoleHand + 2 * REGION_PAD,
    h: REGION_TITLE_H + NODE_H + REGION_PAD,
  };
  const consoleHand = node(
    "consoleHand",
    region.x + REGION_PAD,
    region.y + REGION_TITLE_H,
  );

  const nodes = { laptop, brain, hand, base, consoleHand };

  const socketLane = right(text) + SOCKET_LANE;
  const sshLane = terminal.x - SSH_LANE;
  const socketIn = brain.y + PORT.socket;
  const sshOut = brain.y + PORT.ssh;
  const apiOut = brain.y + PORT.api;

  const socket = elbow([
    { x: right(laptop), y: mid(laptop).y },
    { x: socketLane, y: mid(laptop).y },
    { x: socketLane, y: socketIn },
    { x: right(brain), y: socketIn },
  ]);

  const ssh = elbow([
    { x: right(brain), y: sshOut },
    { x: sshLane, y: sshOut },
    { x: sshLane, y: mid(hand).y },
    { x: hand.x, y: mid(hand).y },
  ]);

  const apiAbove = apiOut < region.y + API_INSET;
  const apiBelow = apiOut > bottom(region) - API_INSET;
  const apiLane = apiAbove ? sshLane : region.x - API_LANE;
  const api =
    apiAbove || apiBelow
      ? elbow([
          { x: right(brain), y: apiOut },
          { x: apiLane, y: apiOut },
          { x: apiLane, y: mid(consoleHand).y },
          { x: region.x, y: mid(consoleHand).y },
        ])
      : elbow([
          { x: right(brain), y: apiOut },
          { x: region.x, y: apiOut },
        ]);
  const apiLabel = labelAt(LINK_TEXT.api, {
    x: ((apiAbove ? sshLane : right(brain)) + region.x) / 2,
    y: apiAbove ? mid(consoleHand).y : apiOut,
  });

  const execLane = right(text) + EXEC_LANE;
  const execOut = brain.y + PORT.exec;
  const track = hand.y - EXEC_TRACK;
  const laneFits = execLane <= sshLane - 12 && (!sideBySide || track >= EDGE);
  const stubEnd = { x: brain.x - EXEC_STUB, y: mid(brain).y };
  const exec = !laneFits
    ? elbow([{ x: brain.x, y: stubEnd.y }, stubEnd])
    : elbow(
        sideBySide
          ? [
              { x: right(brain), y: execOut },
              { x: execLane, y: execOut },
              { x: execLane, y: track },
              { x: centerX(base), y: track },
              { x: centerX(base), y: base.y },
            ]
          : [
              { x: right(brain), y: execOut },
              { x: execLane, y: execOut },
              { x: execLane, y: mid(base).y },
              { x: base.x, y: mid(base).y },
            ],
      );
  const execWidth = labelAt(LINK_TEXT.exec, stubEnd).w;
  const execLabel = !laneFits
    ? labelAt(LINK_TEXT.exec, { x: stubEnd.x - execWidth / 2, y: stubEnd.y })
    : sideBySide
      ? labelAt(LINK_TEXT.exec, { x: (execLane + centerX(base)) / 2, y: track })
      : labelAt(LINK_TEXT.exec, { x: (execLane + base.x) / 2, y: mid(base).y });

  const candidates: [StageLinkKind, Rect][] = [
    [
      "socket",
      labelAt(LINK_TEXT.socket, {
        x: (right(laptop) + socketLane) / 2,
        y: mid(laptop).y,
      }),
    ],
    [
      "ssh",
      labelAt(LINK_TEXT.ssh, { x: (sshLane + hand.x) / 2, y: mid(hand).y }),
    ],
    ["api", apiLabel],
    ["exec", execLabel],
  ];
  const card = [terminal, nav];
  const obstacles = [text, ...card, agro];
  const boxes = [region, ...Object.values(nodes)];
  const linkLabels: Partial<Record<StageLinkKind, Rect>> = {};
  for (const [kind, label] of candidates) {
    const clear =
      fits(label, hero) &&
      keeps(label, card, CARD_CLEARANCE) &&
      keeps(label, obstacles, OBSTACLE_CLEARANCE) &&
      [...boxes, ...Object.values(linkLabels)].every(
        (r) => !overlaps(label, r),
      );
    if (clear) linkLabels[kind] = label;
    else if (kind !== "exec") return null;
  }
  const links = { socket, ssh, api, exec };
  const placed = [...boxes, ...Object.values(links).flatMap(spans)];
  if (
    !boxes.every((r) => fits(r, hero)) ||
    !placed.every((r) => keeps(r, obstacles, OBSTACLE_CLEARANCE))
  )
    return null;
  const execRoute: ExecRoute = !laneFits
    ? "stub"
    : linkLabels.exec
      ? "lane"
      : "unlabelled";

  return {
    nodes,
    region,
    linkLabels,
    links,
    execRoute,
  };
}

export const COMPACT_H = 70;
export const compactChipWidth = (text: string) =>
  [...text].length * CHAR_12 + 14;
export const COMPACT_MIN_W = 140;
const COMPACT_MAX_W = 200;
const COMPACT_GAP = 16;
const COMPACT_DROP = 48;
const COMPACT_ROW_GAP = 64;
const COMPACT_SPLIT = 16;
const COMPACT_BRANCH = 20;
const COMPACT_REGION_MIN_W = 248;

export function layoutCompact(width: number): CompactLayout | null {
  const cw = Math.min(COMPACT_MAX_W, (width - 2 * EDGE - COMPACT_GAP) / 2);
  if (cw < COMPACT_MIN_W) return null;
  const cx = width / 2;
  const box = (x: number, y: number): Rect => ({ x, y, w: cw, h: COMPACT_H });

  const laptop = box(cx - cw / 2, EDGE);
  const brain = box(cx - cw / 2, bottom(laptop) + COMPACT_DROP);
  const rowY = bottom(brain) + COMPACT_ROW_GAP;
  const hand = box(cx - COMPACT_GAP / 2 - cw, rowY);
  const base = box(cx + COMPACT_GAP / 2, rowY);
  const regionW = Math.max(cw + 2 * REGION_PAD, COMPACT_REGION_MIN_W);
  const region: Rect = {
    x: cx - regionW / 2,
    y: bottom(hand) + COMPACT_ROW_GAP,
    w: regionW,
    h: REGION_TITLE_H + COMPACT_H + REGION_PAD,
  };
  const consoleHand = box(cx - cw / 2, region.y + REGION_TITLE_H);

  const splitY = bottom(brain) + COMPACT_SPLIT;
  const branch = (target: Rect, startX: number) =>
    elbow([
      { x: startX, y: bottom(brain) },
      { x: startX, y: splitY },
      { x: centerX(target), y: splitY },
      { x: centerX(target), y: target.y },
    ]);
  const dropY = (splitY + rowY) / 2;

  return {
    compact: true,
    nodes: { laptop, brain, hand, base, consoleHand },
    region,
    linkLabels: {
      socket: labelAt(LINK_TEXT.socket, {
        x: cx,
        y: (bottom(laptop) + brain.y) / 2,
      }),
      ssh: labelAt(LINK_TEXT.ssh, { x: centerX(hand), y: dropY }),
      exec: labelAt(LINK_TEXT.exec, { x: centerX(base), y: dropY }),
      api: labelAt(LINK_TEXT.api, { x: cx, y: (bottom(hand) + region.y) / 2 }),
    },
    links: {
      socket: elbow([
        { x: cx, y: bottom(laptop) },
        { x: cx, y: brain.y },
      ]),
      ssh: branch(hand, cx - COMPACT_BRANCH),
      exec: branch(base, cx + COMPACT_BRANCH),
      api: elbow([
        { x: cx, y: bottom(brain) },
        { x: cx, y: consoleHand.y },
      ]),
    },
    height: bottom(region) + EDGE,
  };
}

export const COMPACT_HEIGHT = layoutCompact(
  2 * (COMPACT_MAX_W + EDGE) + COMPACT_GAP,
)!.height;
