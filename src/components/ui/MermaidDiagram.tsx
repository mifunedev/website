"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import mermaid from "mermaid";

interface MermaidDiagramProps {
  chart: string;
  className?: string;
}

const DARK_THEME_VARIABLES = {
  darkMode: true,
  background: "#0f172a",
  primaryColor: "#1e293b",
  primaryTextColor: "#f1f5f9",
  primaryBorderColor: "#475569",
  lineColor: "#94a3b8",
  secondaryColor: "#172554",
  tertiaryColor: "#0f172a",
  clusterBkg: "#111827",
  clusterBorder: "#334155",
  edgeLabelBackground: "#0f172a",
  fontSize: "16px",
};

const LIGHT_THEME_VARIABLES = {
  darkMode: false,
  background: "#f8fafc",
  primaryColor: "#ffffff",
  primaryTextColor: "#0f172a",
  primaryBorderColor: "#94a3b8",
  lineColor: "#475569",
  secondaryColor: "#f1f5f9",
  tertiaryColor: "#f8fafc",
  clusterBkg: "#f1f5f9",
  clusterBorder: "#cbd5e1",
  edgeLabelBackground: "#f8fafc",
  fontSize: "16px",
};

const LABEL_PX = 16;
const MIN_LABEL_PX = 12;

let renderQueue: Promise<void> = Promise.resolve();

function enqueueMermaidRender<T>(task: () => Promise<T>): Promise<T> {
  const result = renderQueue.then(task, task);
  renderQueue = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}

function subscribeToNothing() {
  return () => {};
}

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
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
  const isDark = resolvedTheme === "dark";

  const scrollRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [overflowing, setOverflowing] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    let cancelled = false;

    const renderDiagram = async () => {
      try {
        const renderedSvg = await enqueueMermaidRender(async () => {
          const family = getComputedStyle(document.body).fontFamily;
          await document.fonts.load(`${LABEL_PX}px ${family}`, chart).catch(() => undefined);
          const id = `mermaid-${Math.random().toString(36).slice(2, 11)}`;
          mermaid.initialize({
            startOnLoad: false,
            securityLevel: "loose",
            fontFamily: "inherit",
            theme: "base",
            themeVariables: isDark ? DARK_THEME_VARIABLES : LIGHT_THEME_VARIABLES,
          });

          try {
            const { svg: rawSvg } = await mermaid.render(id, chart);
            return sizedForReading(rawSvg);
          } finally {
            document.getElementById(`d${id}`)?.remove();
          }
        });

        if (!cancelled) {
          setSvg(renderedSvg);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Mermaid rendering error:", err);
          setError(err instanceof Error ? err.message : "Failed to render diagram");
        }
      }
    };

    renderDiagram();

    return () => {
      cancelled = true;
    };
  }, [chart, isDark, mounted]);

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
      <div className="relative rounded-lg border border-border bg-muted/30 dark:border-slate-800 dark:bg-slate-950">
        {svg ? (
          <div
            ref={scrollRef}
            data-diagram-scroll
            onScroll={measure}
            role={overflowing ? "region" : undefined}
            aria-label={overflowing ? "Diagram, scroll horizontally to see all of it" : undefined}
            tabIndex={overflowing ? 0 : undefined}
            className="overflow-x-auto rounded-lg p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 motion-reduce:transition-none"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <div
            role="status"
            aria-live="polite"
            className="flex min-h-24 items-center justify-center p-4 text-sm text-muted-foreground"
          >
            Loading diagram...
          </div>
        )}
        {svg && overflowing && !atEnd && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 rounded-r-lg bg-linear-to-l from-card to-transparent dark:from-slate-950"
          />
        )}
      </div>
      {svg && overflowing && (
        <figcaption className="mt-2 text-right text-sm text-muted-foreground">
          Scroll sideways to see the whole diagram →
        </figcaption>
      )}
    </figure>
  );
}
