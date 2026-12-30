import { motion } from "motion/react";
import { consoleRegionLabel } from "@/data/heroTerminal";
import {
  isRegionAccented,
  isRegionLit,
  regionOpacity,
  regionTextOpacity,
} from "@/lib/hero-terminal/focus";
import type { Rect } from "@/lib/hero-terminal/heroLayout";
import { cssTransition } from "@/lib/hero-terminal/motion";
import { REGION_FILL, STAGE_TEXT, toneOf } from "@/lib/hero-terminal/palette";
import { cn } from "@/lib/utils";
import { ease, exitOf, play, type StageMotion } from "./stageMotion";

export function StageRegion({ box, m }: { box: Rect; m: StageMotion }) {
  const { focus, animate, births, paused } = m;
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
            borderColor: toneOf(isRegionAccented(focus)),
            backgroundColor: lit ? REGION_FILL.lit : REGION_FILL.rest,
            transition: animate
              ? cssTransition("border-color", "background-color")
              : undefined,
          }}
          initial={false}
          animate={{ opacity: regionOpacity(focus) }}
          transition={ease(animate)}
        />
        <motion.span
          className="absolute top-[3px] left-[8px] font-mono text-[12px] leading-[16px]"
          style={{ color: STAGE_TEXT.label }}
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
