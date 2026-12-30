import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

type Rgb = [number, number, number];
type Theme = "light" | "dark";
type Tokens = Map<string, string>;
type Paint = { rgb: Rgb; alpha: number };

const AA = 4.5;

const read = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8");

const COMPONENTS = "../../components/hero-terminal/";
const terminalCss = read(`${COMPONENTS}hero-terminal.css`);
const siteCss = read("../../app/globals.css");
const heroSection = read("../../sections/HeroSection.tsx");
const components = readdirSync(new URL(COMPONENTS, import.meta.url))
  .filter((name) => name.endsWith(".tsx"))
  .map((name): [string, string] => [name, read(`${COMPONENTS}${name}`)]);

const over = (fg: Rgb, bg: Rgb, alpha: number): Rgb =>
  fg.map((v, i) => bg[i] + alpha * (v - bg[i])) as Rgb;

const channel = (v: number) => {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

const luminance = ([r, g, b]: Rgb) =>
  0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);

function contrast(a: Rgb, b: Rgb) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const escapeRegExp = (text: string) =>
  text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function tokensOf(css: string, selector: string): Tokens {
  const block = css.match(
    new RegExp(`^[ ]*${escapeRegExp(selector)} \\{([^}]*)\\}`, "m"),
  );
  assert.ok(block, `no ${selector} block`);
  return new Map(
    [...block[1].matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]),
  );
}

const terminalTokens = {
  light: tokensOf(terminalCss, ":root"),
  dark: tokensOf(terminalCss, ".dark"),
};

const themes: Record<Theme, Tokens> = {
  light: new Map([
    ...tokensOf(siteCss, ":root"),
    ...terminalTokens.light,
    ...tokensOf(terminalCss, ":root:not(.dark) .hero-surface"),
  ]),
  dark: new Map([
    ...tokensOf(siteCss, ":root"),
    ...tokensOf(siteCss, ".dark"),
    ...terminalTokens.dark,
  ]),
};

const resolve = (theme: Theme, value: string) =>
  value.replace(/var\((--[\w-]+)\)/g, (_, name: string) => {
    const token = themes[theme].get(name);
    assert.ok(token, `${name} has no ${theme} value`);
    return token;
  });

function hslToRgb(h: number, s: number, l: number): Rgb {
  const a = s * Math.min(l, 1 - l);
  return [0, 8, 4].map((n) => {
    const k = (n + h / 30) % 12;
    return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
  }) as Rgb;
}

function parse(color: string): Paint {
  if (/^#[\da-f]{6}$/i.test(color))
    return {
      rgb: [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)) as Rgb,
      alpha: 1,
    };
  const [, kind, args] = color.match(/^(rgba|hsl)\(([^()]*)\)$/) ?? [];
  assert.ok(kind, `cannot parse ${color}`);
  const [a, b, c, alpha = 1] = args.split(/[\s,]+/).map(parseFloat);
  return {
    rgb: kind === "hsl" ? hslToRgb(a, b / 100, c / 100) : [a, b, c],
    alpha,
  };
}

const paint = (theme: Theme, value: string) => parse(resolve(theme, value));
const colorOf = (theme: Theme, value: string) => paint(theme, value).rgb;

const atLeast = (actual: number, floor: number) =>
  assert.ok(actual >= floor, `${actual.toFixed(3)} < ${floor.toFixed(3)}`);

const GREEN_500: Rgb = [0, 201, 80];

describe("theme tokens", () => {
  it("measures black on white at 21:1 and equal colors at 1:1", () => {
    assert.ok(Math.abs(contrast([0, 0, 0], [255, 255, 255]) - 21) < 0.5e-5);
    assert.equal(contrast(GREEN_500, GREEN_500), 1);
  });

  it("defines the same terminal tokens in each theme", () => {
    assert.ok(terminalTokens.light.size > 0);
    assert.deepEqual(
      [...terminalTokens.light.keys()].sort(),
      [...terminalTokens.dark.keys()].sort(),
    );
  });

  it("defines each terminal token that the hero uses", () => {
    const used = [
      terminalCss,
      heroSection,
      ...components.map(([, source]) => source),
    ].flatMap((source) =>
      [...source.matchAll(/\((--terminal-[\w-]+)\)/g)].map((m) => m[1]),
    );
    assert.ok(used.length > 0);
    for (const name of used)
      assert.ok(terminalTokens.light.has(name), `${name} is not defined`);
  });
});

for (const theme of ["light", "dark"] as const) {
  describe(`hero text in the ${theme} theme`, () => {
    const background = colorOf(theme, "hsl(var(--background))");
    const card = colorOf(theme, "hsl(var(--card))");
    const panel = over(GREEN_500, background, 0.1);
    const gridLine = over([128, 128, 128], background, 0x24 / 255);
    const surfaces = { card, background, panel, gridLine };
    const texts: [string, string, (keyof typeof surfaces)[]][] = [
      [
        "command, title, and active pill text",
        "hsl(var(--foreground))",
        ["card", "panel", "gridLine"],
      ],
      [
        "output and pill text",
        "hsl(var(--muted-foreground))",
        ["card", "background", "panel", "gridLine"],
      ],
      [
        "prompt and status text",
        "var(--oh-accent)",
        ["card", "background", "panel", "gridLine"],
      ],
      [
        "timing, table head, and pill number text",
        "var(--terminal-faint)",
        ["card", "background", "gridLine"],
      ],
      ["prompt path", "var(--terminal-path)", ["card"]],
    ];
    for (const [name, fg, grounds] of texts) {
      it(`keeps the ${name} at AA contrast`, () => {
        for (const ground of grounds)
          atLeast(contrast(colorOf(theme, fg), surfaces[ground]), AA);
      });
    }
  });
}

describe("theme guard", () => {
  const sources: [string, string][] = [
    ["HeroSection.tsx", heroSection],
    ...components,
  ];
  for (const [name, source] of sources) {
    it(`forces no theme class in ${name}`, () => {
      const classes = [...source.matchAll(/"([^"\n]*)"|`([^`]*)`/g)].flatMap(
        (m) => (m[1] ?? m[2]).split(/\s+/),
      );
      assert.deepEqual(
        classes.filter((token) => token === "dark" || token === "light"),
        [],
      );
    });
  }
  for (const [name, source] of components) {
    it(`hard-codes no color in ${name}`, () => {
      assert.deepEqual(
        source.match(
          /#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})\b|\b(?:rgb|hsl)a?\(\s*[\d.][^)]*\)?/gi,
        ) ?? [],
        [],
      );
    });
  }
});
