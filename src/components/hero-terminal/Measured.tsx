import type { HTMLAttributes, ReactNode } from "react";
import { useSize } from "@/lib/hero-terminal/useSize";
import { cn } from "@/lib/utils";

type Props<T> = Omit<HTMLAttributes<HTMLDivElement>, "children" | "style"> & {
  layoutFor: (width: number) => T | null;
  initialHeight: number;
  children: (layout: T) => ReactNode;
};

export function Measured<T extends { height: number }>({
  layoutFor,
  initialHeight,
  children,
  className,
  ...rest
}: Props<T>) {
  const { ref, width } = useSize<HTMLDivElement>();
  const layout = width ? layoutFor(width) : null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("relative", className)}
      style={{ height: width ? layout?.height : initialHeight }}
      {...rest}
    >
      {layout ? children(layout) : null}
    </div>
  );
}
