import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";
import {
  AUTOMATIC_THEME_RULE,
  buildTimeOfDayThemeScript,
  clearThemeChoice,
  resolveAutoTheme,
  resolveTimeOfDayTheme,
  THEME_COLORS,
  type TimeOfDayTheme,
} from "./time-of-day-theme.ts";

type Conditions = {
  stored?: Record<string, string>;
  prefersDark: boolean;
  hour: number;
};

type Scenario = Omit<Conditions, "hour"> & {
  title: string;
  hours: number[];
  theme: TimeOfDayTheme;
  automatic: boolean;
  writes: string[][];
};

const THEMES: TimeOfDayTheme[] = ["light", "dark"];

const SCENARIOS: Scenario[] = [
  {
    title: "S1 no stored key, OS light, night",
    prefersDark: false,
    hours: [3, 6, 18, 21],
    theme: "dark",
    automatic: true,
    writes: [],
  },
  {
    title: "S2 no stored key, OS light, day",
    prefersDark: false,
    hours: [7, 14, 17],
    theme: "light",
    automatic: true,
    writes: [],
  },
  {
    title: "S3 no stored key, OS dark, day",
    prefersDark: true,
    hours: [14],
    theme: "dark",
    automatic: true,
    writes: [],
  },
  {
    title: "S4 legacy automatic seed, OS light, day",
    stored: { theme: "dark", "theme-auto": "dark" },
    prefersDark: false,
    hours: [14],
    theme: "light",
    automatic: true,
    writes: [],
  },
  {
    title: "S5 legacy explicit dark over a light seed, OS light, day",
    stored: { theme: "dark", "theme-auto": "light" },
    prefersDark: false,
    hours: [14],
    theme: "dark",
    automatic: false,
    writes: [["setItem", "theme-choice", "dark"]],
  },
  {
    title: "S6 legacy explicit light without a seed, OS light, night",
    stored: { theme: "light" },
    prefersDark: false,
    hours: [21],
    theme: "light",
    automatic: false,
    writes: [["setItem", "theme-choice", "light"]],
  },
  {
    title: "S7 explicit dark, OS light, day",
    stored: { "theme-choice": "dark" },
    prefersDark: false,
    hours: [14],
    theme: "dark",
    automatic: false,
    writes: [],
  },
  {
    title: "S8 system choice, OS dark, day",
    stored: { "theme-choice": "system" },
    prefersDark: true,
    hours: [14],
    theme: "dark",
    automatic: false,
    writes: [],
  },
  {
    title: "S9 system choice, OS light, night",
    stored: { "theme-choice": "system" },
    prefersDark: false,
    hours: [21],
    theme: "light",
    automatic: false,
    writes: [],
  },
  {
    title: "S10 explicit light, OS dark, night",
    stored: { "theme-choice": "light" },
    prefersDark: true,
    hours: [21],
    theme: "light",
    automatic: false,
    writes: [],
  },
];

const AUTOMATIC_ROWS: Conditions[] = [false, true].flatMap((prefersDark) =>
  Array.from({ length: 24 }, (_, hour) => ({ prefersDark, hour })),
);

function recordingStorage(stored: Record<string, string> = {}) {
  const writes: string[][] = [];
  const items = { ...stored };
  const methods: Record<string, unknown> = {
    getItem: (key: string) => items[key] ?? null,
    setItem: (key: string, value: string) => {
      writes.push(["setItem", key, value]);
      items[key] = value;
    },
    removeItem: (key: string) => {
      writes.push(["removeItem", key]);
      delete items[key];
    },
    clear: () => {
      writes.push(["clear"]);
      for (const key of Object.keys(items)) delete items[key];
    },
  };
  const localStorage = new Proxy(items, {
    get: (target, key) => methods[String(key)] ?? target[String(key)],
    set: (target, key, value) => {
      writes.push(["set", String(key), value]);
      target[String(key)] = value;
      return true;
    },
    deleteProperty: (target, key) => {
      writes.push(["delete", String(key)]);
      delete target[String(key)];
      return true;
    },
  });
  return { localStorage, writes };
}

function runThemeScript({ stored, prefersDark, hour }: Conditions) {
  const label = `hour ${hour}, OS ${prefersDark ? "dark" : "light"}`;
  const { localStorage, writes } = recordingStorage(stored);
  const classes = new Set<string>(THEMES);
  const attributes = new Map<string, string>();
  const style = { colorScheme: "" };
  const meta = new Map([["content", "#000000"]]);

  const context: Record<string, unknown> = {
    localStorage,
    Date: class {
      getHours() {
        return hour;
      }
    },
    matchMedia: (query: string) => ({
      matches: prefersDark && query === "(prefers-color-scheme: dark)",
    }),
    document: {
      documentElement: {
        classList: {
          add: (...names: string[]) =>
            names.forEach((name) => classes.add(name)),
          remove: (...names: string[]) =>
            names.forEach((name) => classes.delete(name)),
        },
        setAttribute: (name: string, value: string) => {
          attributes.set(name, value);
        },
        style,
      },
      querySelector: (selector: string) =>
        selector === 'meta[name="theme-color"]'
          ? {
              setAttribute: (name: string, value: string) => {
                meta.set(name, value);
              },
            }
          : null,
    },
  };
  context.window = context;
  runInNewContext(buildTimeOfDayThemeScript(), context);

  const applied = THEMES.filter((theme) => classes.has(theme));
  assert.equal(applied.length, 1, `${label}: one theme class remains`);
  const [theme] = applied;
  assert.equal(
    meta.get("content"),
    THEME_COLORS[theme],
    `${label}: the script ran to its last statement`,
  );

  return { label, theme, classes, attributes, style, writes };
}

const runScenario = ({ stored, prefersDark, hours }: Scenario) =>
  hours.map((hour) => runThemeScript({ stored, prefersDark, hour }));

describe("resolved theme", () => {
  for (const scenario of SCENARIOS) {
    it(scenario.title, () => {
      for (const { label, classes, style } of runScenario(scenario)) {
        assert.deepEqual([...classes], [scenario.theme], `${label}: class`);
        assert.equal(
          style.colorScheme,
          scenario.theme,
          `${label}: color scheme`,
        );
      }
    });
  }
});

describe("data-theme-auto attribute", () => {
  for (const scenario of SCENARIOS) {
    it(scenario.title, () => {
      for (const { label, theme, attributes } of runScenario(scenario)) {
        assert.equal(
          attributes.get("data-theme-auto"),
          scenario.automatic ? theme : undefined,
          label,
        );
      }
    });
  }
});

describe("storage writes", () => {
  it("48 rows with no stored key write nothing", () => {
    for (const row of AUTOMATIC_ROWS) {
      const { label, writes } = runThemeScript(row);
      assert.deepEqual(writes, [], label);
    }
  });

  for (const scenario of SCENARIOS) {
    it(scenario.title, () => {
      for (const { label, writes } of runScenario(scenario)) {
        assert.deepEqual(writes, scenario.writes, label);
      }
    });
  }

  it("recorder probe sees each kind of write once", () => {
    const { localStorage, writes } = recordingStorage();
    runInNewContext(
      [
        "localStorage.setItem('theme-choice', 'dark');",
        "localStorage.removeItem('theme-choice');",
        "localStorage.clear();",
        "localStorage['theme-choice'] = 'light';",
        "delete localStorage['theme-choice'];",
      ].join("\n"),
      { localStorage },
    );
    assert.deepEqual(writes, [
      ["setItem", "theme-choice", "dark"],
      ["removeItem", "theme-choice"],
      ["clear"],
      ["set", "theme-choice", "light"],
      ["delete", "theme-choice"],
    ]);
  });
});

describe("agreement with the resolvers", () => {
  it("48 rows with no stored key match the resolvers", () => {
    for (const { prefersDark, hour } of AUTOMATIC_ROWS) {
      const { label, theme } = runThemeScript({ prefersDark, hour });
      assert.equal(theme, resolveAutoTheme(hour, prefersDark), label);
      if (!prefersDark) {
        assert.equal(theme, resolveTimeOfDayTheme(hour), label);
      }
    }
  });
});

describe("return to the automatic theme", () => {
  it("rule copy states the hours of the code", () => {
    assert.equal(
      AUTOMATIC_THEME_RULE,
      "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
    );
  });

  it("cleared choice with legacy keys stays automatic on the next load", () => {
    const { localStorage } = recordingStorage({
      "theme-choice": "dark",
      theme: "dark",
      "theme-auto": "light",
    });
    clearThemeChoice(localStorage as unknown as Pick<Storage, "removeItem">);

    const { theme, attributes, writes } = runThemeScript({
      stored: { ...localStorage },
      prefersDark: false,
      hour: 14,
    });
    assert.equal(theme, "light");
    assert.equal(attributes.has("data-theme-auto"), true);
    assert.deepEqual(writes, []);
  });
});
