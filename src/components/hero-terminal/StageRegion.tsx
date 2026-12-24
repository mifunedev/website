import { motion } from "motion/react";
import { consoleRegionLabel } from "@/data/heroTerminal";
import {
  isRegionLit,
  regionOpacity,
  regionTextOpacity,
} from "@/lib/hero-terminal/focus";
import type { Rect } from "@/lib/hero-terminal/heroLayout";
import { cssTransition } from "@/lib/hero-terminal/motion";
import {
  accent,
  REGION_FILL_ALPHA,
  STAGE_TEXT,
} from "@/lib/hero-terminal/palette";
import { cn } from "@/lib/utils";
import { ease, exitOf, play, type StageMotion } from "./stageMotion";

const hexAlpha = (alpha: number) =>
  Math.round(alpha * 255)
    .toString(16)
    .padStart(2, "0");

export function StageRegion({
  box,
  m,
  compact,
}: {
  box: Rect;
  m: StageMotion;
  compact?: boolean;
}) {
  const { focus, animate, births, paused } = m;
  const color = accent.consoleHand;
  const lit = isRegionLit(focus);
  return (
    <motion.div
      className="absolute"
      style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
      initial={false}
      animate={{ opacity: 1 }}
      exit={exitOf(animate)}
    >
      <div
        className={cn("absolute inset-0", births && "weave-spawn")}
        style={births ? play(paused) : undefined}
      >
        <motion.div
          className="absolute inset-0 rounded-[14px] border border-dashed"
          style={{
            borderColor: lit || focus?.calm ? color : `${color}59`,
            backgroundColor: `${color}${hexAlpha(lit ? REGION_FILL_ALPHA.lit : REGION_FILL_ALPHA.rest)}`,
            transition: cssTransition("border-color", "background-color"),
          }}
          initial={false}
          animate={{ opacity: regionOpacity(focus) }}
          transition={ease(animate)}
        />
        <motion.span
          className={cn(
            "absolute top-[3px] left-2 font-mono leading-4",
            compact ? "text-xs" : "text-[11px]",
          )}
          style={{ color: STAGE_TEXT.region }}
          initial={false}
          animate={{ opacity: regionTextOpacity(focus) }}
          transition={ease(animate)}
        >
          {consoleRegionLabel}
        </motion.span>
      </div>
    </motion.div>
  );
}
