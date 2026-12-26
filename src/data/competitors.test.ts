import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CAP_PUBLISHED } from "../config/billing-cap.ts";
import { billingExamples } from "../config/billing-scenarios.ts";
import {
  buildComparison,
  cheaperInEveryWorkload,
  formatCents,
  joinNames,
  largerDiskAt4Gb,
  MIFUNE_PROVIDER_ID,
  mifuneVerdict,
  mifuneWins,
  SCENARIO_ID_PATTERN,
  teamExample,
  type CompetitorData,
} from "./competitors.ts";

const dataText = readFileSync(
  new URL("./competitors.v1.json", import.meta.url),
  "utf8",
);
const data = JSON.parse(dataText) as CompetitorData;
const examples = billingExamples;

const PROVIDER_IDS = [
  "agent37",
  "mifune",
  "exe-dev",
  "boat",
  "digitalocean",
  "daytona",
];

type Cell = [credit: string | null, newCash: string, commitment: string, estimate: boolean];

const EXPECTED: Record<string, Record<string, Cell>> = {
  "hand-4gb-50h": {
    agent37: ["$0.33", "$0.33", "$0.00", true],
    mifune: ["$2.25", "$10.00", "$0.00", false],
    "exe-dev": [null, "$15.00", "$15.00", false],
    boat: ["$0.90", "$20.00", "$20.00", false],
    digitalocean: ["$1.79", "$1.79", "$0.00", false],
    daytona: ["$8.39", "$8.39", "$0.00", true],
  },
  "brain-4gb-730h": {
    agent37: ["$4.76", "$4.76", "$0.00", true],
    mifune: ["$32.85", "$32.85", "$0.00", false],
    "exe-dev": [null, "$15.00", "$15.00", false],
    boat: ["$13.14", "$20.00", "$20.00", false],
    digitalocean: ["$24.00", "$24.00", "$0.00", false],
    daytona: ["$122.46", "$122.46", "$0.00", true],
  },
  "brain-4gb-730h-plus-hands-150h": {
    agent37: ["$5.74", "$5.74", "$0.00", true],
    mifune: ["$39.60", "$39.60", "$0.00", false],
    "exe-dev": [null, "$35.00", "$35.00", true],
    boat: ["$15.84", "$20.00", "$20.00", false],
    digitalocean: ["$29.36", "$29.36", "$0.00", false],
    daytona: ["$147.63", "$147.63", "$0.00", true],
  },
  "node-8gb-730h": {
    agent37: ["$9.17", "$9.17", "$0.00", true],
    mifune: ["$55.04", "$55.04", "$0.00", false],
    "exe-dev": [null, "$35.00", "$35.00", false],
    boat: ["$26.28", "$26.30", "$20.00", true],
    digitalocean: ["$48.00", "$48.00", "$0.00", false],
    daytona: ["$243.35", "$243.35", "$0.00", true],
  },
  "node-8gb-744h": {
    agent37: ["$9.34", "$9.34", "$0.00", true],
    mifune: ["$56.00", "$56.00", "$0.00", false],
    "exe-dev": [null, "$35.00", "$35.00", false],
    boat: ["$26.78", "$26.80", "$20.00", true],
    digitalocean: ["$48.00", "$48.00", "$0.00", false],
    daytona: ["$248.02", "$248.02", "$0.00", true],
  },
};

function cellsOf(comparison: ReturnType<typeof buildComparison>) {
  return Object.fromEntries(
    comparison.map((scenario) => [
      scenario.id,
      Object.fromEntries(
        scenario.rows.map((row) => [
          row.provider.id,
          [
            row.cost.creditCents === null ? null : formatCents(row.cost.creditCents),
            formatCents(row.cost.newCashCents),
            formatCents(row.cost.commitmentCents),
            row.cost.estimate !== null,
          ],
        ]),
      ),
    ]),
  );
}

test("the comparison covers the five shared billing scenarios and all six providers", () => {
  assert.equal(data.version, 1);
  const comparison = buildComparison(data, examples);
  assert.deepEqual(
    comparison.map((scenario) => scenario.id),
    examples.scenarios.map((scenario) => scenario.id),
  );
  for (const scenario of comparison) {
    assert.match(scenario.id, SCENARIO_ID_PATTERN);
    assert.deepEqual(
      scenario.rows.map((row) => row.provider.id),
      PROVIDER_IDS,
    );
  }
});

test("each workload matches the shared scenario's size and total hours", () => {
  for (const scenario of examples.scenarios) {
    const workload = data.workloads[scenario.id];
    assert.ok(workload, scenario.id);
    const memoryGb = Number(scenario.spec.slice(1));
    assert.equal(
      workload.nodes.reduce((total, node) => total + node.hours, 0),
      scenario.hours,
      scenario.id,
    );
    for (const node of workload.nodes) assert.equal(node.memoryGb, memoryGb);
    assert.ok(workload.peakMemoryGb >= memoryGb);
  }
});

test("every cell recomputes from the recorded unit terms", () => {
  assert.equal(CAP_PUBLISHED, true);
  assert.deepEqual(cellsOf(buildComparison(data, examples)), EXPECTED);
});

test("the 730 h 4 GB column reproduces the #926 starting comparison", () => {
  const brain = buildComparison(data, examples).find(
    (scenario) => scenario.id === "brain-4gb-730h",
  )!;
  const usage = Object.fromEntries(
    brain.rows.map((row) => [
      row.provider.id,
      row.cost.creditCents ?? row.cost.newCashCents,
    ]),
  );
  assert.deepEqual(usage, {
    agent37: 476,
    mifune: 3285,
    "exe-dev": 1500,
    boat: 1314,
    digitalocean: 2400,
    daytona: 12246,
  });
  const boat = brain.rows.find((row) => row.provider.id === "boat")!;
  assert.equal(boat.cost.newCashCents, 2000);
});

test("the Mifune cells equal the published billing examples", () => {
  for (const capPublished of [false, true]) {
    for (const scenario of buildComparison(data, examples, capPublished)) {
      const example = examples.scenarios.find((s) => s.id === scenario.id)!;
      const mifune = scenario.rows.find(
        (row) => row.provider.id === MIFUNE_PROVIDER_ID,
      )!;
      const published =
        example.id === "node-8gb-744h" && !capPublished
          ? example.uncappedUsd!
          : example.expectedUsd;
      assert.equal(mifune.cost.creditCents, Math.round(published * 100), example.id);
    }
  }
});

test("the 744 h Mifune cell shows $56.10 est. with the cap unpublished and $56.00 with it published", () => {
  const pick = (capPublished: boolean) =>
    buildComparison(data, examples, capPublished)
      .find((scenario) => scenario.id === "node-8gb-744h")!
      .rows.find((row) => row.provider.id === MIFUNE_PROVIDER_ID)!.cost;
  assert.equal(pick(false).creditCents, 5610);
  assert.notEqual(pick(false).estimate, null);
  assert.equal(pick(true).creditCents, 5600);
  assert.equal(pick(true).estimate, null);
});

test("every provider records source, date, terms, and fit text", () => {
  for (const row of buildComparison(data, examples)[0].rows) {
    const { provider, terms } = row;
    assert.match(provider.sourceUrl, /^https:\/\//, provider.id);
    assert.match(provider.verifiedOn, /^\d{4}-\d{2}-\d{2}$/, provider.id);
    for (const key of [
      "vcpu",
      "memory",
      "disk",
      "cpuClass",
      "isolation",
      "seats",
      "credits",
      "minimumPayment",
      "storage",
    ] as const) {
      assert.ok(terms[key]?.trim(), `${provider.id} ${key}`);
    }
    for (const text of [
      provider.operator,
      provider.capacity,
      provider.pause,
      provider.betterFit,
    ]) {
      assert.ok(text.trim(), provider.id);
    }
  }
});

test("the verdict counts every cheaper alternative, estimates included", () => {
  const comparison = buildComparison(data, examples);
  assert.deepEqual(
    comparison.map((scenario) => mifuneVerdict(scenario).cheaperCount),
    [3, 4, 4, 4, 4],
  );
  assert.deepEqual(
    comparison.map((scenario) => mifuneVerdict(scenario).text),
    [
      "Mifune Console: $10.00 this month, no fixed fee. 3 of 5 alternatives cost less, estimates included; none is a managed AGRO workspace.",
      "Mifune Console: $32.85 this month, no fixed fee. 4 of 5 alternatives cost less, estimates included; none is a managed AGRO workspace.",
      "Mifune Console: $39.60 this month, no fixed fee. 4 of 5 alternatives cost less, estimates included; none is a managed AGRO workspace.",
      "Mifune Console: $55.04 this month, no fixed fee. 4 of 5 alternatives cost less, estimates included; none is a managed AGRO workspace.",
      "Mifune Console: $56.00 this month, no fixed fee. 4 of 5 alternatives cost less, estimates included; none is a managed AGRO workspace.",
    ],
  );
});

test("the verdict drops the estimates clause when no cheaper row is an estimate", () => {
  const scenario = buildComparison(data, examples)[1];
  const withoutAgent37 = {
    ...scenario,
    rows: scenario.rows.filter((row) => row.provider.id !== "agent37"),
  };
  assert.equal(
    mifuneVerdict(withoutAgent37).text,
    "Mifune Console: $32.85 this month, no fixed fee. 3 of 4 alternatives cost less; none is a managed AGRO workspace.",
  );
});

test("the verdict marks the Mifune figure as an estimate when its cost is one", () => {
  const scenario = buildComparison(data, examples)[1];
  const estimatedMifune = {
    ...scenario,
    rows: scenario.rows.map((row) =>
      row.provider.id === MIFUNE_PROVIDER_ID
        ? { ...row, cost: { ...row.cost, estimate: "Uncapped estimate." } }
        : row,
    ),
  };
  assert.equal(
    mifuneVerdict(estimatedMifune).text,
    "Mifune Console: $32.85 est. this month, no fixed fee. 4 of 5 alternatives cost less, estimates included; none is a managed AGRO workspace.",
  );
});

test("the verdict says no alternative costs less when none does", () => {
  const scenario = buildComparison(data, examples)[1];
  const withoutCheaper = {
    ...scenario,
    rows: scenario.rows.filter(
      (row) =>
        row.provider.id === MIFUNE_PROVIDER_ID || row.provider.id === "daytona",
    ),
  };
  assert.equal(
    mifuneVerdict(withoutCheaper).text,
    "Mifune Console: $32.85 this month, no fixed fee. No alternative costs less this month.",
  );
});

test("Agent 37 Cloud and DigitalOcean cost less than Mifune in every workload", () => {
  assert.deepEqual(
    cheaperInEveryWorkload(buildComparison(data, examples)).map(
      (provider) => provider.id,
    ),
    ["agent37", "digitalocean"],
  );
});

test("only published disk sizes above the Mifune 4 GB disk count as larger", () => {
  assert.deepEqual(
    largerDiskAt4Gb(data).map((provider) => provider.id),
    ["exe-dev", "boat", "digitalocean"],
  );
});

test("provider names join with commas and a final and", () => {
  assert.equal(joinNames([]), "");
  assert.equal(joinNames(["A"]), "A");
  assert.equal(joinNames(["A", "B"]), "A and B");
  assert.equal(joinNames(["A", "B", "C"]), "A, B and C");
  assert.equal(
    joinNames(largerDiskAt4Gb(data).map((provider) => provider.name)),
    "exe.dev Personal, boat and DigitalOcean Basic with self-hosted AGRO",
  );
});

test("the compare page team example and wins hold the approved copy", () => {
  const scenarios = buildComparison(data, examples);
  const team =
    "three teammates on one 4 GB brain and 150 h of hands pay $39.60 for 880 h on Mifune Console, no per-seat fee. Three boat seats cost at least $60 and include 1,665 h.";
  assert.equal(teamExample(scenarios), team);
  const footnote = "Each member needs Console access: a short access review, or $25 or more of prepaid credit in their personal space.";
  assert.deepEqual(mifuneWins(scenarios), [
    {
      lead: "A managed AGRO workspace",
      detail: "Mifune operates it, and you operate your agents and repositories.",
    },
    {
      lead: "Bring your own subscription or API key",
      detail: "no token markup, no model lock-in.",
    },
    {
      lead: "No fixed monthly fee and no per-seat fee",
      detail: "invite your whole team free, one shared wallet.",
      note: footnote,
    },
    {
      lead: "Team example",
      detail: team,
      links: [
        { href: "#compare-heading", label: "See the compare table" },
        {
          href: "/docs/console/organizations#invite-a-member-by-email",
          label: "Member invite docs",
        },
      ],
    },
    { lead: "Prepaid credit that never expires", detail: "" },
    {
      lead: "A dedicated VM for each node",
      detail: "with 20 to 25 GB of disk.",
    },
    {
      lead: "Idle auto-pause",
      detail: "a paused node stops compute and keeps its disk.",
      links: [
        { href: "/docs/console/nodes#lifecycle", label: "Node lifecycle docs" },
      ],
    },
    {
      lead: "A way out",
      detail: "move the workspace to self-hosted AGRO.",
    },
  ]);
});

test("the public data holds no score, rank, or weight", () => {
  assert.doesNotMatch(dataText, /score|rank|weight|rating/i);
});
