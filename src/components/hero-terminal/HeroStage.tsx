import { useLayoutEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import type { StageNodeId } from "@/data/heroTerminal";
import { deriveEmphasis, type FocusState } from "@/lib/hero-terminal/focus";
import {
  layoutHero,
  pathOf,
  type HeroContent,
  type Rect,
  type StageLayout,
} from "@/lib/hero-terminal/heroLayout";
import type { StageState } from "@/lib/hero-terminal/stage";
import { StageLink, StageLinkLabel } from "./StageLink";
import { StageNode } from "./StageNode";
import { StageRegion } from "./StageRegion";
import type { StageMotion } from "./stageMotion";

const CONTENT_PARTS = ["text", "title", "card"] as const;

function useHeroMeasure(host: HTMLElement) {
  const [measure, setMeasure] = useState<{
    width: number;
    height: number;
    content: HeroContent;
  } | null>(null);

  useLayoutEffect(() => {
    const hero = host.parentElement;
    if (!hero) return;
    const parts = CONTENT_PARTS.map((part) =>
      hero.querySelector<HTMLElement>(`[data-stage="${part}"]`),
    );
    if (parts.some((el) => !el)) return;
    const read = () => {
      const origin = hero.getBoundingClientRect();
      const rectOf = (el: HTMLElement): Rect => {
        const r = el.getBoundingClientRect();
        return {
          x: r.left - origin.left,
          y: r.top - origin.top,
          w: r.width,
          h: r.height,
        };
      };
      const [text, title, card] = parts.map((el) => rectOf(el!));
      setMeasure({
        width: origin.width,
        height: origin.height,
        content: { text, title, card },
      });
    };
    read();
    const observer = new ResizeObserver(read);
    observer.observe(hero);
    parts.forEach((el) => observer.observe(el!));
    return () => observer.disconnect();
  }, [host]);

  return measure;
}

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
          <StageRegion
            key="region"
            box={layout.region}
            m={m}
            compact={layout.compact}
          />
        ) : null}
      </AnimatePresence>

      <svg className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <filter id="weave-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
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
  focus,
  here,
  animate,
  births,
  paused,
}: {
  host: HTMLElement;
  stage: StageState;
  focus: FocusState | null;
  here: StageNodeId | null;
  animate: boolean;
  births: boolean;
  paused: boolean;
}) {
  const measure = useHeroMeasure(host);
  const layout = measure ? layoutHero(measure, measure.content) : null;
  if (!layout) return null;
  const emphasis = deriveEmphasis(focus, stage);
  return (
    <StageLayer
      layout={layout}
      stage={stage}
      m={{ focus, here, animate, births, paused, emphasis }}
    />
  );
}
