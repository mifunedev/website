import type { StageLinkKind, StageNodeId } from "../../data/heroTerminal.ts";

export type Rgb = [number, number, number];

export const accent: Record<StageNodeId, string> = {
  laptop: "var(--stage-accent-laptop)",
  brain: "var(--oh-accent)",
  hand: "var(--stage-accent-hand)",
  base: "var(--stage-accent-base)",
  consoleHand: "var(--stage-accent-console)",
};

export const linkColor: Record<StageLinkKind, string> = {
  socket: "var(--stage-link-socket)",
  ssh: "var(--stage-link-ssh)",
  api: "var(--stage-link-api)",
  exec: "var(--stage-link-exec)",
};

export const linkLabelColor: Record<StageLinkKind, string> = {
  socket: "var(--stage-link-label-socket)",
  ssh: "var(--stage-link-label-ssh)",
  api: "var(--stage-link-label-api)",
  exec: "var(--stage-link-label-exec)",
};

export const STAGE_TEXT = {
  name: "hsl(var(--foreground))",
  label: "var(--stage-label)",
  region: "var(--stage-region)",
  badgeText: "var(--stage-badge-text)",
  badgeFill: "var(--oh-solid)",
  passed: "var(--stage-passed)",
};

export const SIGNAL_CORE = "hsl(var(--foreground))";

export const HERE = {
  border: "var(--stage-here)",
  ring: "var(--stage-here-ring)",
};

export const CHIP_FILL = "var(--stage-chip-fill)";

export const NODE_BORDER_ALPHA = "var(--stage-node-border-alpha)";

export const LINK_BORDER_ALPHA = "var(--stage-link-border-alpha)";

export const REGION_FILL_ALPHA = { lit: "7.843%", rest: "3.922%" };

export const fade = (color: string, alpha: string) =>
  `color-mix(in srgb, ${color} ${alpha}, transparent)`;

export const STAGE_BACKING: Record<"light" | "dark", Rgb> = {
  light: [255, 255, 255],
  dark: [11, 13, 14],
};

export const over = (fg: Rgb, bg: Rgb, alpha: number): Rgb =>
  fg.map((v, i) => bg[i] + alpha * (v - bg[i])) as Rgb;

const channel = (v: number) => {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

export const luminance = ([r, g, b]: Rgb) =>
  0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);

export function contrast(a: Rgb, b: Rgb) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export const fadedContrast = (fg: Rgb, bg: Rgb, alpha: number, base: Rgb) =>
  contrast(over(fg, base, alpha), over(bg, base, alpha));
