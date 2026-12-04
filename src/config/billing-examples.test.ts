import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  HOURS_PER_31_DAY_MONTH,
  HOURS_PER_MONTH,
  nodeMonthUsd,
  planBySpec,
  type NodeSpec,
} from "./cloud-pricing.ts";

type BillingScenario = {
  id: string;
  spec: NodeSpec;
  hours: number;
  disposable: boolean;
  expectedUsd: number;
  uncappedUsd?: number;
};

const examples = JSON.parse(
  readFileSync(new URL("./billing-examples.v1.json", import.meta.url), "utf8"),
) as { version: number; scenarios: BillingScenario[] };

function allInCents(spec: NodeSpec, hours: number): number {
  const plan = planBySpec(spec);
  const rateTenThousandths =
    Math.round(plan.computeHourlyUsd * 10000) +
    Math.round(plan.storageHourlyUsd * 10000);
  return Math.round((rateTenThousandths * hours) / 100);
}

function scenario(id: string): BillingScenario {
  const found = examples.scenarios.find((candidate) => candidate.id === id);
  assert.ok(found, `missing scenario ${id}`);
  return found;
}

test("shared billing examples are version 1 and cover the five launch scenarios", () => {
  assert.equal(examples.version, 1);
  assert.deepEqual(
    examples.scenarios.map((candidate) => candidate.id),
    [
      "hand-4gb-50h",
      "brain-4gb-730h",
      "brain-4gb-730h-plus-hands-150h",
      "node-8gb-730h",
      "node-8gb-744h",
    ],
  );
  for (const candidate of examples.scenarios) {
    assert.equal(candidate.disposable, false, candidate.id);
  }
});

test("each uncapped scenario total equals the all-in rate times hours, rounded to cents", () => {
  for (const candidate of examples.scenarios) {
    const publishedUsd = candidate.uncappedUsd ?? candidate.expectedUsd;
    assert.equal(
      allInCents(candidate.spec, candidate.hours),
      Math.round(publishedUsd * 100),
      candidate.id,
    );
  }
});

test("the 8 GB node publishes $55.04 for 730 h and the uncapped $56.10 for a 744 h month", () => {
  const month730 = scenario("node-8gb-730h");
  assert.equal(month730.hours, HOURS_PER_MONTH);
  assert.equal(allInCents("n8", HOURS_PER_MONTH), 5504);

  const month744 = scenario("node-8gb-744h");
  assert.equal(month744.hours, HOURS_PER_31_DAY_MONTH);
  assert.equal(month744.uncappedUsd, 56.1);
  assert.equal(allInCents("n8", HOURS_PER_31_DAY_MONTH), 5610);
});

test("the 744 h expectedUsd of $56.00 equals the n8 monthly running cap in the site config", () => {
  const month744 = scenario("node-8gb-744h");
  const plan = planBySpec(month744.spec);
  assert.equal(month744.expectedUsd, 56);
  assert.equal(plan.monthlyRunningCapUsd, month744.expectedUsd);
  assert.equal(nodeMonthUsd(plan, month744.hours), month744.expectedUsd);
  assert.equal(Math.round(nodeMonthUsd(plan, HOURS_PER_MONTH) * 100), Math.round(scenario("node-8gb-730h").expectedUsd * 100));
  assert.ok(month744.expectedUsd < (month744.uncappedUsd ?? 0));
  for (const other of ["n2", "n4", "n16", "n32", "n64"] as const) {
    assert.equal(planBySpec(other).monthlyRunningCapUsd, undefined, other);
  }
});
