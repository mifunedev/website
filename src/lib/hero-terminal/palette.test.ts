import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { OPACITY } from "./focus.ts";
import {
  ACCENT,
  BADGE,
  CHIP,
  contrast,
  fadedContrast,
  HERE_RING,
  LINE,
  over,
  REGION_FILL,
  SIGNAL_CORE,
  STAGE_BACKING,
  STAGE_TEXT,
  type Rgb,
} from "./palette.ts";

type Theme = "light" | "dark";
type Tokens = Map<string, string>;
type Paint = { rgb: Rgb; alpha: number };

const AA = 4.5;
const CLEAR_LINE = 3;
const DIM_LINE = 2;

const read = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8");

const COMPONENTS = "../../components/hero-terminal/";
const stageCss = read(`${COMPONENTS}hero-terminal.css`);
const siteCss = read("../../app/globals.css");
const heroSection = read("../../sections/HeroSection.tsx");
const components = readdirSync(new URL(COMPONENTS, import.meta.url))
  .filter((name) => name.endsWith(".tsx"))
  .map((name): [string, string] => [name, read(`${COMPONENTS}${name}`)]);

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

const stageTokens = {
  light: tokensOf(stageCss, ":root"),
  dark: tokensOf(stageCss, ".dark"),
};

const themes: Record<Theme, Tokens> = {
  light: new Map([
    ...tokensOf(siteCss, ":root"),
    ...stageTokens.light,
    ...tokensOf(stageCss, ":root:not(.dark) .hero-surface"),
  ]),
  dark: new Map([
    ...tokensOf(siteCss, ":root"),
    ...tokensOf(siteCss, ".dark"),
    ...stageTokens.dark,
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

const lay = (theme: Theme, value: string, bg: Rgb) => {
  const { rgb, alpha } = paint(theme, value);
  return over(rgb, bg, alpha);
};

const atLeast = (actual: number, floor: number) =>
  assert.ok(actual >= floor, `${actual.toFixed(3)} < ${floor.toFixed(3)}`);

const heroGlow = heroSection.match(/closest-side,(rgba\([^)]*\))/)?.[1];
assert.ok(heroGlow);
const tinted = lay(
  "light",
  "var(--stage-glow-core)",
  lay("light", heroGlow, STAGE_BACKING.light),
);
const GREEN_500: Rgb = [0, 201, 80];
const PANEL_ALPHA = 0.1;
const tintedPanel = over(GREEN_500, tinted, PANEL_ALPHA);

describe("theme tokens", () => {
  it("measures black on white at 21:1 and equal colors at 1:1", () => {
    assert.ok(Math.abs(contrast([0, 0, 0], [255, 255, 255]) - 21) < 0.5e-5);
    assert.equal(contrast(STAGE_BACKING.dark, STAGE_BACKING.dark), 1);
  });

  it("defines the same stage tokens in each theme", () => {
    assert.ok(stageTokens.light.size > 0);
    assert.deepEqual(
      [...stageTokens.light.keys()].sort(),
      [...stageTokens.dark.keys()].sort(),
    );
  });

  it("defines each stage token that the hero uses", () => {
    const used = [
      stageCss,
      heroSection,
      read("./palette.ts"),
      ...components.map(([, source]) => source),
    ].flatMap((source) =>
      [...source.matchAll(/\((--stage-[\w-]+)\)/g)].map((m) => m[1]),
    );
    assert.ok(used.length > 0);
    for (const name of used)
      assert.ok(stageTokens.light.has(name), `${name} is not defined`);
  });
});

const surfaces: [string, Theme, Rgb][] = [
  ["dark", "dark", STAGE_BACKING.dark],
  ["light", "light", STAGE_BACKING.light],
  ["tinted light", "light", tinted],
];

for (const [surface, theme, open] of surfaces) {
  describe(`diagram text on the ${surface} backing`, () => {
    const card = STAGE_BACKING[theme];
    const badge = lay(theme, BADGE.fill, card);
    const cases: [string, string, Rgb, Rgb][] = [
      ["node name", STAGE_TEXT.name, card, card],
      ["node sublabel", STAGE_TEXT.label, card, card],
      ["chip text", STAGE_TEXT.label, lay(theme, CHIP.fill, card), card],
      ["badge text", STAGE_TEXT.accent, badge, card],
      ["passed tests", STAGE_TEXT.accent, card, card],
      ["quiet link label", STAGE_TEXT.label, card, card],
      ["accented link label", STAGE_TEXT.accent, card, card],
      ...Object.entries(REGION_FILL).map(
        ([state, fill]): [string, string, Rgb, Rgb] => [
          `region title on the ${state} fill`,
          STAGE_TEXT.label,
          lay(theme, fill, open),
          open,
        ],
      ),
    ];
    for (const [name, fg, bg, base] of cases) {
      it(`keeps the ${name} at AA contrast in every focus state`, () => {
        for (const opacity of Object.values(OPACITY.text))
          atLeast(fadedContrast(colorOf(theme, fg), bg, opacity, base), AA);
      });
    }
  });

  describe(`diagram lines on the ${surface} backing`, () => {
    const against = (color: string, opacity: number, bg: Rgb) => {
      const { rgb, alpha } = paint(theme, color);
      return contrast(over(rgb, bg, alpha * opacity), bg);
    };
    const backings = [open, STAGE_BACKING[theme]];
    const shapes = { connector: OPACITY.link, border: OPACITY.node };
    for (const [shape, { rest, dim, focus }] of Object.entries(shapes)) {
      it(`keeps each ${shape} at 3:1 at rest and in focus`, () => {
        for (const bg of backings) {
          atLeast(against(LINE, rest, bg), CLEAR_LINE);
          atLeast(against(ACCENT, focus, bg), CLEAR_LINE);
        }
      });

      it(`keeps each dimmed ${shape} clearly visible and quieter than the focused one`, () => {
        for (const bg of backings) {
          atLeast(against(LINE, dim, bg), DIM_LINE);
          atLeast(against(ACCENT, focus, bg), 1.5 * against(LINE, dim, bg));
        }
      });
    }

    it("keeps the comet and packet core clear", () => {
      for (const bg of backings)
        atLeast(against(SIGNAL_CORE, 1, bg), CLEAR_LINE);
    });
  });
}

describe("light hero text over the green tints", () => {
  const cases: [string, string, Rgb][] = [
    ["muted text", "hsl(var(--muted-foreground))", tintedPanel],
    ["accent text", "var(--oh-accent)", tintedPanel],
    ["heading text", "hsl(var(--foreground))", tintedPanel],
    ["faint text", "var(--stage-faint)", tinted],
    ["prompt path", "var(--stage-path)", over([255, 255, 255], tinted, 0.95)],
  ];
  for (const [name, fg, bg] of cases) {
    it(`keeps the ${name} at AA contrast`, () => {
      atLeast(contrast(colorOf("light", fg), bg), AA);
    });
  }
});

describe("light diagram details", () => {
  const lineContrast = (theme: Theme, color: string, alpha: number) => {
    const bg = STAGE_BACKING[theme];
    const { rgb, alpha: own } = paint(theme, color);
    return contrast(over(rgb, bg, own * alpha), bg);
  };
  const details: [string, string, number[]][] = [
    ["here ring", HERE_RING, Object.values(OPACITY.node)],
    ["chip border", CHIP.border, Object.values(OPACITY.text)],
    ["test bar track", "var(--stage-bar-track)", Object.values(OPACITY.text)],
  ];
  for (const [name, color, opacities] of details) {
    it(`keeps the ${name} as clear as in the dark theme`, () => {
      for (const opacity of opacities)
        atLeast(
          lineContrast("light", color, opacity),
          lineContrast("dark", color, opacity),
        );
    });
  }
});

describe("stage strokes", () => {
  it("draws no stage path wider than 3px and blurs none", () => {
    const widths = components.flatMap(([, source]) =>
      [...source.matchAll(/strokeWidth=\{([^}]*)\}/g)].flatMap((m) =>
        [...m[1].matchAll(/[\d.]+/g)].map((n) => Number(n[0])),
      ),
    );
    assert.ok(widths.length > 0);
    assert.ok(Math.max(...widths) <= 3);
    for (const [name, source] of components)
      assert.equal(source.includes("feGaussianBlur"), false, name);
  });

  it("uses only the emerald accent and neutral tones for lines and fills", () => {
    for (const theme of ["light", "dark"] as const)
      for (const color of [
        LINE,
        ACCENT,
        HERE_RING,
        STAGE_TEXT.label,
        ...Object.values(CHIP),
        ...Object.values(BADGE),
        ...Object.values(REGION_FILL),
      ]) {
        const [r, g, b] = colorOf(theme, color);
        const neutral = Math.max(r, g, b) - Math.min(r, g, b) <= 12;
        assert.ok(neutral || (g > r && g > b), `${theme} ${color}`);
      }
  });
});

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
