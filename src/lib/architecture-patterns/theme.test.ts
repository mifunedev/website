import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const COMPONENTS = new URL(
  "../../components/architecture-pattern/",
  import.meta.url,
);
const css = readFileSync(
  new URL("architecture-pattern.css", COMPONENTS),
  "utf8",
);
const siteCss = readFileSync(
  new URL("../../app/globals.css", import.meta.url),
  "utf8",
);

const block = (source: string, selector: string) => {
  const match = source.match(
    new RegExp(`^ *${selector.replace(".", "\\.")} \\{([^}]*)\\}`, "m"),
  );
  assert.ok(match, `no ${selector} block`);
  return new Map(
    [...match[1].matchAll(/(--[\w-]+):\s*(#[\da-f]{6});/g)].map((m) => [
      m[1],
      m[2],
    ]),
  );
};

const themes = { light: block(css, ":root"), dark: block(css, ".dark") };

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const s = parseInt(hex.slice(i, i + 2), 16) / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const TEXT: [string, string[]][] = [
  ["ink", ["canvas", "card", "inset", "brain", "tint"]],
  ["muted", ["canvas", "card", "brain"]],
  ["accent", ["canvas", "card", "brain", "tint"]],
  ["selected-ink", ["selected"]],
  ["session-ink", ["session", "session-inset"]],
  ["session-muted", ["session", "session-bar", "session-inset"]],
  ["session-accent", ["session", "session-bar", "session-inset"]],
];

const SHAPES: [string, string[]][] = [
  ["edge", ["canvas", "card", "brain"]],
  ["border", ["canvas", "card", "inset", "brain"]],
  ["session-border", ["brain"]],
  ["session-accent", ["session"]],
  ["docker", ["card"]],
  ["linkedin", ["session-inset"]],
  ["youtube", ["session-inset"]],
  ["instagram", ["session-inset"]],
];

describe("graph tokens", () => {
  it("defines the same tokens in each theme", () => {
    assert.deepEqual([...themes.light.keys()], [...themes.dark.keys()]);
  });

  it("defines each graph token that a component uses", () => {
    const used = readdirSync(COMPONENTS, { encoding: "utf8", recursive: true })
      .filter((name) => name.endsWith(".tsx"))
      .flatMap((name) => [
        ...readFileSync(new URL(name, COMPONENTS), "utf8").matchAll(
          /\((--graph-[\w-]+)\)/g,
        ),
      ])
      .map((match) => match[1]);
    assert.ok(used.length > 0);
    for (const name of used) assert.ok(css.includes(`${name}:`), name);
  });

  for (const theme of ["light", "dark"] as const) {
    const color = (name: string) => {
      const value = themes[theme].get(`--graph-${name}`);
      assert.ok(value, name);
      return value;
    };

    it(`matches the section background in the ${theme} theme`, () => {
      const site = block(siteCss, theme === "dark" ? ".dark" : ":root");
      assert.equal(color("canvas"), site.get("--oh-paper"));
    });

    for (const [pairs, floor, kind] of [
      [TEXT, 4.5, "text"],
      [SHAPES, 3, "connectors and borders"],
    ] as const) {
      it(`keeps ${kind} at ${floor}:1 in the ${theme} theme`, () => {
        for (const [front, grounds] of pairs)
          for (const ground of grounds) {
            const ratio = contrast(color(front), color(ground));
            assert.ok(
              ratio >= floor,
              `${front} on ${ground}: ${ratio.toFixed(2)}`,
            );
          }
      });
    }
  }
});
