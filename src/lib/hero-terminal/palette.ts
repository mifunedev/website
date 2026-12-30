export type Rgb = [number, number, number];

export const LINE = "var(--stage-line)";

export const ACCENT = "var(--oh-accent)";

export const toneOf = (accented: boolean) => (accented ? ACCENT : LINE);

export const STAGE_TEXT = {
  name: "hsl(var(--foreground))",
  label: "var(--stage-label)",
  accent: ACCENT,
};

export const SIGNAL_CORE = "hsl(var(--foreground))";

export const HERE_RING = "var(--stage-here-ring)";

export const NODE_GLOW = "var(--stage-node-glow)";

export const LINK_GLOW = "drop-shadow(0 0 3px var(--stage-link-glow))";

export const CHIP = {
  fill: "var(--stage-chip-fill)",
  border: "var(--stage-chip-border)",
};

export const BADGE = {
  fill: "var(--stage-badge-fill)",
  border: "var(--stage-badge-border)",
};

export const REGION_FILL = {
  lit: "var(--stage-region-fill-lit)",
  rest: "var(--stage-region-fill)",
};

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
