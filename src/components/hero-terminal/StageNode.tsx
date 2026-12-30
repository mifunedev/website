import type { CSSProperties, ReactNode } from "react";
import { motion } from "motion/react";
import { stageNodes, type StageNodeId } from "@/data/heroTerminal";
import {
  isAccented,
  isLit,
  nodeOpacity,
  nodeTextOpacity,
} from "@/lib/hero-terminal/focus";
import {
  CHIP_GAP,
  COLUMN_GAP,
  compactChipWidth,
  NODE_BORDER,
  NODE_PAD_X,
  NODE_PAD_Y,
  TEXT_COLUMN,
  type Rect,
} from "@/lib/hero-terminal/heroLayout";
import {
  cssTransition,
  DURATION_S,
  highlightStartS,
} from "@/lib/hero-terminal/motion";
import {
  ACCENT,
  BADGE,
  CHIP,
  HERE_RING,
  LINE,
  NODE_GLOW,
  STAGE_TEXT,
  toneOf,
} from "@/lib/hero-terminal/palette";
import type {
  StageNode as StageNodeData,
  StageState,
} from "@/lib/hero-terminal/stage";
import { cn } from "@/lib/utils";
import { ease, exitOf, play, type StageMotion } from "./stageMotion";

function Chip({ children, strong }: { children: ReactNode; strong?: boolean }) {
  const { fill, border } = strong ? BADGE : CHIP;
  return (
    <span
      className={cn(
        "block w-fit max-w-full truncate rounded-[6px] border px-[6px] font-mono text-[12px] leading-[16px]",
        strong && "font-bold",
      )}
      style={{
        backgroundColor: fill,
        borderColor: border,
        color: strong ? STAGE_TEXT.accent : STAGE_TEXT.label,
      }}
    >
      {children}
    </span>
  );
}

function TestBar({
  tests,
  animate,
  paused,
}: {
  tests: NonNullable<StageState["tests"]>;
  animate: boolean;
  paused: boolean;
}) {
  const filling = !tests.passed && animate;
  return (
    <div className="flex w-full items-center gap-[6px]">
      <div className="h-[4px] flex-1 overflow-hidden rounded-full bg-(--stage-bar-track)">
        {tests.passed || filling ? (
          <div
            className={cn(
              "bg-oh-accent h-full rounded-full",
              filling && "stage-bar",
            )}
            style={
              filling
                ? {
                    animationDuration: `${Math.round(tests.runMs)}ms`,
                    ...play(paused),
                  }
                : undefined
            }
          />
        ) : null}
      </div>
      <span
        className="font-mono text-[12px] leading-[16px]"
        style={{ color: tests.passed ? STAGE_TEXT.accent : STAGE_TEXT.label }}
      >
        {tests.passed ? `${tests.total}/${tests.total} ✔` : "…"}
      </span>
    </div>
  );
}

type ChipText = { key: string; text: string; strong?: boolean };

function compactChip(
  id: StageNodeId,
  stage: StageState,
  width: number,
): ChipText | null {
  const badge = stage.badges[id];
  if (badge) return { key: "badge", text: badge, strong: true };
  if (stage.tests?.node === id) return null;
  const candidates = [...(stage.chips[id] ?? [])].reverse();
  for (const extra of [stage.repos[id], stage.captions[id]])
    if (extra) candidates.push(extra);
  const text = candidates.find(
    (candidate) => compactChipWidth(candidate) <= width,
  );
  return text ? { key: text, text } : null;
}

function nodeChips(id: StageNodeId, stage: StageState, m: StageMotion) {
  const texts: ChipText[] = [];
  const badge = stage.badges[id];
  if (badge) texts.push({ key: "badge", text: badge, strong: true });
  for (const text of stage.chips[id] ?? []) texts.push({ key: text, text });
  const caption = stage.captions[id];
  if (caption) texts.push({ key: "caption", text: caption });
  const repo = stage.repos[id];
  if (repo) texts.push({ key: "repo", text: repo });
  return texts.slice(0, 2).map(({ key, text, strong }) => (
    <span
      key={key}
      className={cn("block max-w-full", m.births && "weave-chip")}
      style={m.births ? play(m.paused, DURATION_S.chipDelay) : undefined}
    >
      <Chip strong={strong}>{text}</Chip>
    </span>
  ));
}

function Ring({ className, paused }: { className: string; paused: boolean }) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute -inset-[3px] rounded-[13px] border",
        className,
      )}
      style={{ borderColor: ACCENT, ...play(paused) }}
    />
  );
}

function CompactBody({
  id,
  stage,
  m,
  width,
}: {
  id: StageNodeId;
  stage: StageState;
  m: StageMotion;
  width: number;
}) {
  const chip = compactChip(id, stage, width);
  const tests = stage.tests?.node === id && !chip ? stage.tests : null;
  return (
    <div className="flex min-w-0 flex-1 flex-col justify-center gap-[2px]">
      <div className="flex min-w-0 items-center gap-[6px]">
        <span
          className="h-[6px] w-[6px] shrink-0 rounded-full"
          style={{ backgroundColor: toneOf(isAccented(id, m.focus)) }}
        />
        <span
          className="font-montserrat truncate text-[14px] leading-tight font-bold"
          style={{ color: STAGE_TEXT.name }}
        >
          {stageNodes[id].name}
        </span>
      </div>
      <div
        className="truncate font-mono text-[12px] leading-tight"
        style={{ color: STAGE_TEXT.label }}
      >
        {stageNodes[id].label}
      </div>
      <div className="flex h-[18px] min-w-0 items-center">
        {chip ? (
          <span
            key={chip.key}
            className={cn("block max-w-full min-w-0", m.births && "weave-chip")}
            style={m.births ? play(m.paused, DURATION_S.chipDelay) : undefined}
          >
            <Chip strong={chip.strong}>{chip.text}</Chip>
          </span>
        ) : null}
        {tests ? (
          <TestBar tests={tests} animate={m.animate} paused={m.paused} />
        ) : null}
      </div>
    </div>
  );
}

export function StageNode({
  node,
  box,
  stage,
  m,
  compact,
}: {
  node: StageNodeData;
  box: Rect;
  stage: StageState;
  m: StageMotion;
  compact?: boolean;
}) {
  const { id } = node;
  const { focus, animate, births, paused, emphasis } = m;
  const lit = isLit(id, focus);
  const accented = isAccented(id, focus);
  const born = births && focus?.step === node.step && !focus.preview;
  const here = m.here === id;
  const traced = stage.links.some(
    (link) => link.to === id && link.step === node.step,
  );
  const tests = stage.tests?.node === id ? stage.tests : null;
  const shadows = [
    here ? `0 0 0 3px ${HERE_RING}` : null,
    lit ? NODE_GLOW : null,
  ].filter(Boolean);

  return (
    <motion.div
      className="absolute"
      style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
      initial={false}
      animate={{ opacity: 1 }}
      exit={exitOf(animate)}
    >
      <div
        className={cn(
          "bg-background relative flex h-full rounded-[10px]",
          born && "weave-spawn",
        )}
        style={{
          padding: `${NODE_PAD_Y}px ${NODE_PAD_X}px`,
          ...(born ? play(paused) : null),
        }}
      >
        <motion.div
          className={cn(
            "pointer-events-none absolute inset-0 rounded-[10px] border",
            id === "base" && "border-dashed",
            born && "weave-highlight",
          )}
          style={
            {
              borderColor: toneOf(here || accented),
              boxShadow: shadows.length ? shadows.join(", ") : undefined,
              transition: animate
                ? cssTransition("border-color", "box-shadow")
                : undefined,
              "--from-border": LINE,
              ...(born ? play(paused, highlightStartS(traced)) : null),
            } as CSSProperties
          }
          initial={false}
          animate={{ opacity: nodeOpacity(id, focus) }}
          transition={ease(animate)}
        />
        <motion.div
          className="relative flex min-w-0 flex-1"
          style={{ columnGap: COLUMN_GAP }}
          initial={false}
          animate={{ opacity: nodeTextOpacity(id, focus) }}
          transition={ease(animate)}
        >
          {compact ? (
            <CompactBody
              id={id}
              stage={stage}
              m={m}
              width={box.w - 2 * (NODE_PAD_X + NODE_BORDER)}
            />
          ) : (
            <>
              <div
                className="flex shrink-0 flex-col justify-center"
                style={{ width: TEXT_COLUMN[id] }}
              >
                <div className="flex items-center gap-[6px]">
                  <span
                    className="h-[6px] w-[6px] shrink-0 rounded-full"
                    style={{ backgroundColor: toneOf(isAccented(id, m.focus)) }}
                  />
                  <span
                    className="font-montserrat text-[14px] leading-tight font-bold"
                    style={{ color: STAGE_TEXT.name }}
                  >
                    {stageNodes[id].name}
                  </span>
                </div>
                <div
                  className="mt-[2px] font-mono text-[12px] leading-tight whitespace-nowrap"
                  style={{ color: STAGE_TEXT.label }}
                >
                  {stageNodes[id].label}
                </div>
              </div>
              <div
                className="flex min-w-0 flex-1 flex-col items-start justify-center"
                style={{ rowGap: CHIP_GAP }}
              >
                {nodeChips(id, stage, m)}
                {tests ? (
                  <TestBar tests={tests} animate={animate} paused={paused} />
                ) : null}
              </div>
            </>
          )}
        </motion.div>
        {animate ? (
          <>
            {born ? <Ring className="weave-ripple" paused={paused} /> : null}
            {lit && emphasis.ring === "breathe" ? (
              <Ring className="weave-breathe" paused={paused} />
            ) : null}
            {lit && emphasis.ring === "flash" ? (
              <Ring
                key={focus?.flashKey}
                className="weave-flash"
                paused={paused}
              />
            ) : null}
          </>
        ) : null}
      </div>
    </motion.div>
  );
}
