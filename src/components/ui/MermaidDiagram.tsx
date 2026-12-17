"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

interface MermaidDiagramProps {
  chart: string;
  className?: string;
}

mermaid.initialize({
  startOnLoad: false,
  theme: "dark",
  securityLevel: "loose",
  fontFamily: "inherit",
});

const LABEL_PX = 16;
const MIN_LABEL_PX = 12;

function sizedForReading(svg: string) {
  return svg.replace(/<svg\b[^>]*>/, (tag) => {
    const viewBox = /viewBox="([^"]+)"/.exec(tag);
    if (!viewBox) return tag;
    const [, , width, height] = viewBox[1].trim().split(/[\s,]+/).map(Number);
    const minWidth = Math.ceil((width * MIN_LABEL_PX) / LABEL_PX);
    const style = `display:block;margin:0 auto;width:100%;max-width:${width}px;min-width:${minWidth}px;height:auto;`;
    return tag
      .replace(/\swidth="[^"]*"/, "")
      .replace(/\sheight="[^"]*"/, "")
      .replace(/\sstyle="[^"]*"/, "")
      .replace(/^<svg/, `<svg width="${width}" height="${height}" style="${style}"`);
  });
}

export function MermaidDiagram({ chart, className = "" }: MermaidDiagramProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [overflowing, setOverflowing] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const renderDiagram = async () => {
      try {
        const family = getComputedStyle(document.body).fontFamily;
        await document.fonts.load(`${LABEL_PX}px ${family}`, chart).catch(() => undefined);
        const id = `mermaid-${Math.random().toString(36).slice(2, 11)}`;
        const { svg } = await mermaid.render(id, chart);
        setSvg(sizedForReading(svg));
        setError(null);
      } catch (err) {
        console.error("Mermaid rendering error:", err);
        setError(err instanceof Error ? err.message : "Failed to render diagram");
      }
    };

    renderDiagram();
  }, [chart]);

  const measure = useCallback(() => {
    const region = scrollRef.current;
    if (!region) return;
    setOverflowing(region.scrollWidth > region.clientWidth + 1);
    setAtEnd(region.scrollLeft + region.clientWidth >= region.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const region = scrollRef.current;
    if (!region) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(region);
    return () => observer.disconnect();
  }, [svg, measure]);

  if (error) {
    return (
      <div className={`not-prose my-6 rounded-lg border border-red-500/20 bg-red-500/10 p-4 ${className}`}>
        <p className="text-sm text-red-500">Diagram rendering error: {error}</p>
        <pre className="mt-2 overflow-auto text-xs text-muted-foreground">
          <code>{chart}</code>
        </pre>
      </div>
    );
  }

  return (
    <figure data-diagram className={`not-prose my-8 ${className}`}>
      <div className="relative rounded-lg border border-slate-800 bg-slate-950">
        <div
          ref={scrollRef}
          data-diagram-scroll
          onScroll={measure}
          role={overflowing ? "region" : undefined}
          aria-label={overflowing ? "Diagram, scroll horizontally to see all of it" : undefined}
          tabIndex={overflowing ? 0 : undefined}
          className="overflow-x-auto rounded-lg p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
        {overflowing && !atEnd && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 rounded-r-lg bg-linear-to-l from-slate-950 to-transparent"
          />
        )}
      </div>
      {overflowing && (
        <figcaption className="mt-2 text-right text-sm text-muted-foreground">
          Scroll sideways to see the whole diagram →
        </figcaption>
      )}
    </figure>
  );
}
