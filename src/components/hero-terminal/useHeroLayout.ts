import { useLayoutEffect, useState } from "react";
import {
  layoutHero,
  settle,
  type HeroLayout,
} from "@/lib/hero-terminal/heroLayout";

const PARTS = ["text", "title", "terminal", "nav", "agro"] as const;

export function useHeroLayout(host: HTMLElement | null) {
  const [layout, setLayout] = useState<HeroLayout | null | undefined>();

  useLayoutEffect(() => {
    const hero = host?.parentElement;
    if (!hero) return;
    const parts = PARTS.map((part) =>
      hero.parentElement?.querySelector<HTMLElement>(`[data-stage="${part}"]`),
    );
    const grid = parts[0]?.parentElement;
    if (!grid || !parts.every((el) => !!el)) return;
    const read = () => {
      const origin = hero.getBoundingClientRect();
      const row = grid.getBoundingClientRect();
      const [text, title, terminal, nav, agro] = parts.map((el) => {
        const { left, top, bottom, width, height } = el.getBoundingClientRect();
        return { x: left - origin.left, top, bottom, w: width, h: height };
      });
      const { hero: size, content } = settle({
        width: origin.width,
        padTop: row.top - origin.top,
        padBottom: origin.bottom - row.bottom,
        text: {
          x: text.x,
          w: Math.max(text.w, parts[0].scrollWidth),
          h: text.h,
        },
        title: { dy: title.top - text.top, h: title.h },
        terminal: { x: terminal.x, w: terminal.w, h: terminal.h },
        nav: { gap: nav.top - terminal.bottom, h: nav.h },
        agro: { x: agro.x, w: agro.w, h: agro.h },
      });
      setLayout(layoutHero(size, content));
    };
    read();
    const observer = new ResizeObserver(read);
    [hero, ...parts].forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [host]);

  return layout;
}
