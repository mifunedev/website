import { motion } from "motion/react";
import {
  isLinkAccented,
  isLinkLit,
  labelOpacity,
  linkOpacity,
} from "@/lib/hero-terminal/focus";
import type { Rect } from "@/lib/hero-terminal/heroLayout";
import { BIRTH, cssTransition } from "@/lib/hero-terminal/motion";
import {
  ACCENT,
  LINK_GLOW,
  SIGNAL_CORE,
  STAGE_TEXT,
  toneOf,
} from "@/lib/hero-terminal/palette";
import type { StageLinkKind } from "@/data/heroTerminal";
import type { StageLink as StageLinkData } from "@/lib/hero-terminal/stage";
import { cn } from "@/lib/utils";
import { ease, exitOf, play, type StageMotion } from "./stageMotion";

const LINE_STYLE: Record<StageLinkKind, string | undefined> = {
  socket: undefined,
  ssh: "14 5",
  api: "6 5",
  exec: "1 5",
};

export function StageLink({
  link,
  d,
  m,
}: {
  link: StageLinkData;
  d: string;
  m: StageMotion;
}) {
  const { focus, animate, births, paused, emphasis } = m;
  const lit = isLinkLit(link.id, focus);
  const born = animate && births && focus?.step === link.step && !focus.preview;
  const packets = animate && emphasis.packets === link.id;
  const common = { d, fill: "none", strokeLinecap: "round" as const };
  const trace = `stage-trace-${link.kind}`;

  return (
    <motion.g initial={false} animate={{ opacity: 1 }} exit={exitOf(animate)}>
      {born ? (
        <mask
          id={trace}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="100%"
          height="100%"
        >
          <path
            {...common}
            pathLength={100}
            stroke="white"
            strokeWidth={3}
            strokeDasharray="100 100"
            className="weave-draw"
            style={play(paused, BIRTH.trace.start)}
          />
        </mask>
      ) : null}
      <g mask={born ? `url(#${trace})` : undefined}>
        <motion.path
          {...common}
          data-stage-link={link.kind}
          strokeWidth={lit ? 2 : 1.5}
          strokeDasharray={LINE_STYLE[link.kind]}
          style={{
            stroke: toneOf(isLinkAccented(link.id, focus)),
            filter: lit ? LINK_GLOW : undefined,
            transition: animate
              ? cssTransition("stroke", "stroke-width")
              : undefined,
          }}
          initial={false}
          animate={{ opacity: linkOpacity(link.id, focus) }}
          transition={ease(animate)}
        />
      </g>
      {born ? (
        <g className="weave-appear" style={play(paused, BIRTH.trace.start)}>
          <path
            {...common}
            pathLength={100}
            stroke={ACCENT}
            strokeWidth={3}
            strokeDasharray="6 200"
            className="weave-comet-tail"
            style={play(paused, BIRTH.trace.start)}
          />
          <path
            {...common}
            pathLength={100}
            stroke={SIGNAL_CORE}
            strokeWidth={2}
            strokeDasharray="3 200"
            className="weave-comet-core"
            style={play(paused, BIRTH.trace.start)}
          />
        </g>
      ) : null}
      {packets ? (
        <g
          className="weave-appear"
          style={play(paused, born ? BIRTH.highlight.start : 0)}
        >
          <path
            {...common}
            pathLength={100}
            stroke={SIGNAL_CORE}
            strokeWidth={3}
            strokeDasharray="0 20"
            className="weave-packets"
            style={play(paused)}
          />
        </g>
      ) : null}
    </motion.g>
  );
}

export function StageLinkLabel({
  link,
  at,
  m,
}: {
  link: StageLinkData;
  at: Rect;
  m: StageMotion;
}) {
  const { focus, animate, births, paused } = m;
  const born = births && focus?.step === link.step && !focus.preview;
  const accented = isLinkAccented(link.id, focus);
  return (
    <motion.span
      className="absolute"
      style={{ left: at.x, top: at.y, width: at.w, height: at.h }}
      initial={false}
      animate={{ opacity: 1 }}
      exit={exitOf(animate)}
    >
      <span
        className={cn(
          "bg-background flex h-full w-full items-center justify-center rounded-full border font-mono text-[12px] leading-none whitespace-nowrap",
          born && "weave-fade",
        )}
        style={{
          borderColor: toneOf(accented),
          ...(born ? play(paused, BIRTH.link.start) : null),
        }}
      >
        <motion.span
          style={{ color: accented ? STAGE_TEXT.accent : STAGE_TEXT.label }}
          initial={false}
          animate={{ opacity: labelOpacity(link.id, focus) }}
          transition={ease(animate)}
        >
          {link.label}
        </motion.span>
      </span>
    </motion.span>
  );
}
