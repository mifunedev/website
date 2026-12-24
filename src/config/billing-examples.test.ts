import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { estimate, LATEST_RATES } from "@mifunedev/pricing";
import {
  billingExamples,
  billingScenarios,
  scenarioConfig,
  UNCAPPED_RATES,
} from "./billing-scenarios.ts";
import { planBySpec } from "./cloud-pricing.ts";

function example(id: string) {
  const found = billingExamples.scenarios.find((candidate) => candidate.id === id);
  assert.ok(found, `missing scenario ${id}`);
  return found;
}

test("the billing examples fixture is gone and the scenarios live in website code", () => {
  assert.equal(
    existsSync(new URL("./billing-examples.v1.json", import.meta.url)),
    false,
  );
  assert.equal(billingExamples.version, 2);
  assert.deepEqual(
    billingScenarios.map((candidate) => candidate.id),
    [
      "hand-4gb-50h",
      "brain-4gb-730h",
      "brain-4gb-730h-plus-hands-150h",
      "node-8gb-730h",
      "node-8gb-744h",
    ],
  );
  for (const candidate of billingScenarios) {
    assert.equal(candidate.disposable, false, candidate.id);
    assert.equal("expectedUsd" in candidate, false, candidate.id);
  }
});

test("each scenario figure equals estimate() of the package, capped and uncapped", () => {
  for (const candidate of billingScenarios) {
    const config = scenarioConfig(candidate);
    const published = example(candidate.id);
    assert.equal(published.expectedUsd, estimate(config, LATEST_RATES).totalUsd, candidate.id);
    assert.equal(published.uncappedUsd, estimate(config, UNCAPPED_RATES).totalUsd, candidate.id);
  }
});

test("the published figures match the v2 rate catalog", () => {
  assert.deepEqual(
    billingExamples.scenarios.map(({ id, expectedUsd, uncappedUsd }) => [
      id,
      expectedUsd,
      uncappedUsd,
    ]),
    [
      ["hand-4gb-50h", 2.25, 2.25],
      ["brain-4gb-730h", 32.85, 32.85],
      ["brain-4gb-730h-plus-hands-150h", 39.6, 39.6],
      ["node-8gb-730h", 55.04, 55.04],
      ["node-8gb-744h", 56, 56.1],
    ],
  );
});

test("the uncapped rates null every running cap and change nothing else", () => {
  for (const [spec, rate] of Object.entries(UNCAPPED_RATES.specs)) {
    assert.equal(rate.monthlyRunningCapUsd, null, spec);
    assert.deepEqual(
      { ...rate, monthlyRunningCapUsd: LATEST_RATES.specs[spec].monthlyRunningCapUsd },
      LATEST_RATES.specs[spec],
    );
  }
  assert.equal(example("node-8gb-744h").expectedUsd, LATEST_RATES.specs.n8.monthlyRunningCapUsd);
  assert.equal(planBySpec("n8").monthlyRunningCapUsd, LATEST_RATES.specs.n8.monthlyRunningCapUsd);
});
