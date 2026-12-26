import type { CSSProperties, ReactNode } from "react";
import { motion } from "motion/react";
import { stageNodes, type StageNodeId } from "@/data/heroTerminal";
import {
  isLit,
  isPreviewed,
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
  accent,
  CHIP_FILL,
  fade,
  HERE,
  NODE_BORDER_ALPHA,
  STAGE_TEXT,
} from "@/lib/hero-terminal/palette";
import type {
  StageNode as StageNodeData,
  StageState,
} from "@/lib/hero-terminal/stage";
import { cn } from "@/lib/utils";
import { ease, exitOf, play, type StageMotion } from "./stageMotion";

function Chip({
  children,
  strong,
  compact,
}: {
  children: ReactNode;
  strong?: boolean;
  compact?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-block max-w-full rounded-md px-1.5 py-px font-mono whitespace-nowrap",
        compact ? "truncate text-xs leading-4" : "text-[11px] leading-[14px]",
        strong ? "font-bold" : "border border-(--stage-chip-border)",
      )}
      style={
        strong
          ? {
              backgroundColor: STAGE_TEXT.badgeFill,
              color: STAGE_TEXT.badgeText,
            }
          : {
              backgroundColor: CHIP_FILL,
              color: STAGE_TEXT.label,
            }
      }
    >
      {children}
    </span>
  );
}

function TestBar({
  tests,
  animate,
  paused,
  compact,
}: {
  tests: NonNullable<StageState["tests"]>;
  animate: boolean;
  paused: boolean;
  compact?: boolean;
}) {
  const filling = !tests.passed && animate;
  return (
    <div className="flex items-center gap-1.5 self-stretch">
      <div className="h-1 flex-1 overflow-hidden rounded-full bg-(--stage-bar-track)">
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
        className={cn(
          "font-mono",
          compact ? "text-xs leading-4" : "text-[11px] leading-3",
        )}
        style={{ color: tests.passed ? STAGE_TEXT.passed : STAGE_TEXT.label }}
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

function Ring({
  id,
  className,
  paused,
}: {
  id: StageNodeId;
  className: string;
  paused: boolean;
}) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute -inset-[4px] rounded-[13px] border-2",
        className,
      )}
      style={{ borderColor: accent[id], ...play(paused) }}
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
    <div className="flex min-w-0 flex-1 flex-col justify-center gap-0.5">
      <div className="flex min-w-0 items-center gap-1.5">
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{
            backgroundColor: accent[id],
            boxShadow: `0 0 6px ${accent[id]}`,
          }}
        />
        <span
          className="font-montserrat truncate text-sm leading-tight font-bold"
          style={{ color: STAGE_TEXT.name }}
        >
          {stageNodes[id].name}
        </span>
      </div>
      <div
        className="truncate font-mono text-xs leading-tight"
        style={{ color: STAGE_TEXT.label }}
      >
        {stageNodes[id].label}
      </div>
      <div className="flex h-4 min-w-0 items-center">
        {chip ? (
          <span
            key={chip.key}
            className={cn("block max-w-full min-w-0", m.births && "weave-chip")}
            style={m.births ? play(m.paused, DURATION_S.chipDelay) : undefined}
          >
            <Chip strong={chip.strong} compact>
              {chip.text}
            </Chip>
          </span>
        ) : null}
        {tests ? (
          <TestBar
            tests={tests}
            animate={m.animate}
            paused={m.paused}
            compact
          />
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
  const previewed = isPreviewed(id, focus);
  const calm = Boolean(focus?.calm);
  const born = births && focus?.step === node.step && !focus.preview;
  const here = m.here === id;
  const traced = stage.links.some(
    (link) => link.to === id && link.step === node.step,
  );
  const tests = stage.tests?.node === id ? stage.tests : null;
  const dimBorder = fade(accent[id], NODE_BORDER_ALPHA);
  const shadows = [
    here ? `0 0 0 3px ${HERE.ring}` : null,
    lit ? `0 0 0 1px ${dimBorder}, 0 0 30px -6px ${accent[id]}` : null,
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
          "bg-background/90 relative flex h-full rounded-[10px]",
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
              borderColor: here
                ? HERE.border
                : lit || calm || previewed
                  ? accent[id]
                  : dimBorder,
              boxShadow: shadows.length ? shadows.join(", ") : undefined,
              transition: cssTransition("border-color", "box-shadow"),
              "--from-border": dimBorder,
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
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: accent[id],
                      boxShadow: `0 0 6px ${accent[id]}`,
                    }}
                  />
                  <span
                    className="font-montserrat text-sm leading-tight font-bold"
                    style={{ color: STAGE_TEXT.name }}
                  >
                    {stageNodes[id].name}
                  </span>
                </div>
                <div
                  className="mt-0.5 font-mono text-[11px] leading-tight whitespace-nowrap"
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
            {born ? (
              <Ring id={id} className="weave-ripple" paused={paused} />
            ) : null}
            {lit && emphasis.ring === "breathe" ? (
              <Ring id={id} className="weave-breathe" paused={paused} />
            ) : null}
            {lit && emphasis.ring === "flash" ? (
              <Ring
                key={focus?.flashKey}
                id={id}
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
