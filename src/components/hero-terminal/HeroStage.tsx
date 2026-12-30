import { createPortal } from "react-dom";
import { AnimatePresence } from "motion/react";
import {
  COMPACT_HEIGHT,
  layoutCompact,
  pathOf,
  type StageLayout,
} from "@/lib/hero-terminal/heroLayout";
import type { StageState } from "@/lib/hero-terminal/stage";
import { cn } from "@/lib/utils";
import { Measured } from "./Measured";
import { StageLink, StageLinkLabel } from "./StageLink";
import { StageNode } from "./StageNode";
import { StageRegion } from "./StageRegion";
import type { StageMotion } from "./stageMotion";
import { useHeroLayout } from "./useHeroLayout";

export function StageLayer({
  layout,
  stage,
  m,
}: {
  layout: StageLayout;
  stage: StageState;
  m: StageMotion;
}) {
  const links = stage.links.flatMap((link) => {
    const cubics = layout.links[link.kind];
    const label = layout.linkLabels[link.kind];
    return cubics ? [{ link, d: pathOf(cubics), label }] : [];
  });
  return (
    <>
      <AnimatePresence initial={false}>
        {stage.consoleRegion && layout.region ? (
          <StageRegion key="region" box={layout.region} m={m} />
        ) : null}
      </AnimatePresence>

      <svg className="absolute inset-0 h-full w-full overflow-visible">
        <AnimatePresence initial={false}>
          {links.map(({ link, d }) => (
            <StageLink key={link.id} link={link} d={d} m={m} />
          ))}
        </AnimatePresence>
      </svg>

      <AnimatePresence initial={false}>
        {links.map(({ link, label }) =>
          label ? (
            <StageLinkLabel
              key={`label-${link.id}`}
              link={link}
              at={label}
              m={m}
            />
          ) : null,
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {stage.nodes.map((node) => {
          const box = layout.nodes[node.id];
          return box ? (
            <StageNode
              key={node.id}
              node={node}
              box={box}
              stage={stage}
              m={m}
              compact={layout.compact}
            />
          ) : null;
        })}
      </AnimatePresence>
    </>
  );
}

export function HeroStage({
  host,
  stage,
  m,
}: {
  host: HTMLElement | null;
  stage: StageState;
  m: StageMotion;
}) {
  const full = useHeroLayout(host);
  if (host && full)
    return createPortal(<StageLayer layout={full} stage={stage} m={m} />, host);
  return (
    <Measured
      layoutFor={full === null ? layoutCompact : () => null}
      initialHeight={COMPACT_HEIGHT}
      data-stage-diagram
      className={cn(
        "mx-auto mt-[24px] w-full max-w-[464px]",
        full === undefined && "lg:hidden",
      )}
    >
      {(layout) => <StageLayer layout={layout} stage={stage} m={m} />}
    </Measured>
  );
}
