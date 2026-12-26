import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { OPACITY } from "./focus.ts";
import {
  accent,
  CHIP_FILL,
  contrast,
  fadedContrast,
  HERE,
  LINK_BORDER_ALPHA,
  linkColor,
  linkLabelColor,
  NODE_BORDER_ALPHA,
  over,
  REGION_FILL_ALPHA,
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
const dim = OPACITY.text.dim;

const read = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8");

const COMPONENTS = "../../components/hero-terminal/";
const stageCss = read(`${COMPONENTS}hero-terminal.css`);
const siteCss = read("../../app/globals.css");
const heroSection = read("../../sections/HeroSection.tsx");
const components = readdirSync(new URL(COMPONENTS, import.meta.url))
  .filter((name) => name.endsWith(".tsx"))
  .map((name): [string, string] => [name, read(`${COMPONENTS}${name}`)]);

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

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
const percentOf = (theme: Theme, value: string) =>
  parseFloat(resolve(theme, value)) / 100;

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
  describe(`dimmed diagram text on the ${surface} backing`, () => {
    const card =
      theme === "light" ? over(STAGE_BACKING.light, open, 0.9) : open;
    const regionFill = over(
      colorOf(theme, accent.consoleHand),
      open,
      percentOf(theme, REGION_FILL_ALPHA.rest),
    );
    const cases: [string, string, Rgb, Rgb][] = [
      ["node name", STAGE_TEXT.name, card, card],
      ["node sublabel", STAGE_TEXT.label, card, card],
      ["chip text", STAGE_TEXT.label, lay(theme, CHIP_FILL, card), card],
      [
        "badge text",
        STAGE_TEXT.badgeText,
        colorOf(theme, STAGE_TEXT.badgeFill),
        card,
      ],
      ["passed tests", STAGE_TEXT.passed, card, card],
      ["region title", STAGE_TEXT.region, regionFill, open],
      ...Object.entries(linkLabelColor).map(
        ([kind, color]): [string, string, Rgb, Rgb] => [
          `${kind} label`,
          color,
          card,
          card,
        ],
      ),
    ];
    for (const [name, fg, bg, base] of cases) {
      it(`keeps the ${name} at AA contrast while dimmed`, () => {
        atLeast(fadedContrast(colorOf(theme, fg), bg, dim, base), AA);
      });
    }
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

describe("light diagram lines and borders", () => {
  const lineContrast = (theme: Theme, color: string, alpha: number) => {
    const bg = STAGE_BACKING[theme];
    const { rgb, alpha: own } = paint(theme, color);
    return contrast(over(rgb, bg, own * alpha), bg);
  };
  const lines: [string, string, number][] = [
    ...Object.entries(linkColor).map(([kind, color]): [
      string,
      string,
      number,
    ] => [`${kind} link`, color, OPACITY.link.focus]),
    ...Object.entries(accent).map(([id, color]): [string, string, number] => [
      `${id} border`,
      color,
      OPACITY.node.focus,
    ]),
    ["here border", HERE.border, OPACITY.node.focus],
    ["comet and packet core", SIGNAL_CORE, OPACITY.link.focus],
  ];
  for (const [name, color, alpha] of lines) {
    it(`keeps the lit ${name} clear`, () => {
      const rgb = colorOf("light", color);
      for (const bg of [STAGE_BACKING.light, tinted])
        atLeast(contrast(over(rgb, bg, alpha), bg), CLEAR_LINE);
    });
  }

  const textOpacities = Object.values(OPACITY.text);
  const quiet: [string, string, string | null, number[]][] = [
    ...Object.entries(linkColor).flatMap(
      ([kind, color]): [string, string, string | null, number[]][] => [
        [`${kind} link`, color, null, [OPACITY.link.rest, OPACITY.link.dim]],
        [`${kind} label border`, color, LINK_BORDER_ALPHA, [1]],
      ],
    ),
    ...Object.entries(accent).map(
      ([id, color]): [string, string, string | null, number[]] => [
        `${id} border`,
        color,
        NODE_BORDER_ALPHA,
        [OPACITY.node.rest, OPACITY.node.dim],
      ],
    ),
    [
      "region border",
      accent.consoleHand,
      LINK_BORDER_ALPHA,
      [OPACITY.node.rest, OPACITY.node.dim],
    ],
    ["here border", HERE.border, null, [OPACITY.node.rest, OPACITY.node.dim]],
    ["here ring", HERE.ring, null, [1, OPACITY.node.rest, OPACITY.node.dim]],
    ["chip border", "var(--stage-chip-border)", null, textOpacities],
    ["test bar track", "var(--stage-bar-track)", null, textOpacities],
  ];
  for (const [name, color, own, opacities] of quiet) {
    it(`keeps the quiet ${name} as clear as in the dark theme`, () => {
      for (const opacity of opacities) {
        const [light, dark] = (["light", "dark"] as const).map((theme) =>
          lineContrast(
            theme,
            color,
            opacity * (own ? percentOf(theme, own) : 1),
          ),
        );
        atLeast(light, dark);
      }
    });
  }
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
