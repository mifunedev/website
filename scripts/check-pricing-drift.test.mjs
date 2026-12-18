import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { estimate, RATES_V1 } from "@mifunedev/pricing";
import {
  CAP_PUBLISHED,
  checkComparison,
  COMPARISON,
  checkRepo,
  checkText,
  knownFigures,
  scannedFiles,
} from "./check-pricing-drift.mjs";
import {
  billingExamples,
  billingScenarios,
  scenarioConfig,
  UNCAPPED_RATES,
} from "../src/config/billing-scenarios.ts";
import { autoPausedBrainExampleSentence } from "../src/config/pricing-copy.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const uncapped = knownFigures({ capPublished: false });
const capped = knownFigures({ capPublished: true });
const centsMicros = (usd) => Math.round(usd * 100) * 10_000;

test("the repository passes the pricing drift check", () => {
  assert.equal(CAP_PUBLISHED, true);
  assert.deepEqual(checkRepo(), []);
  assert.ok(scannedFiles().includes("public/llm.txt"));
  assert.ok(scannedFiles().includes("content/docs/console/billing.md"));
});

test("a seeded wrong rate in a spec row fails with file and line", () => {
  const text = "intro\n| `n8` | 8 GB | 4 | 8 GB | 25 GB | $0.0684 | $0.0070 | $0.0755 |";
  assert.deepEqual(checkText("nodes.md", text, uncapped), [
    {
      file: "nodes.md",
      line: 2,
      figure: "$0.0755",
      reason: "does not match n8 in cloud-pricing.ts or the package estimate()",
    },
  ]);
});

test("a correct rate on the wrong spec row fails", () => {
  const findings = checkText("nodes.md", "| `n8` | $0.0482 |", uncapped);
  assert.equal(findings.length, 1);
  assert.equal(findings[0].figure, "$0.0482");
});

test("a seeded wrong monthly figure without a spec fails", () => {
  const findings = checkText("llm.txt", "- 8 GB: about $55.05 for 730 hours", uncapped);
  assert.equal(findings.length, 1);
  assert.equal(findings[0].line, 1);
  assert.equal(findings[0].figure, "$55.05");
});

test("the 744 h figure for n8 is $56.10 until the cap ships, then $56.00", () => {
  const uncappedLine = "An `n8` node costs about $55.04 for 730 hours, or $56.10 for a 31-day month.";
  const cappedLine = "An `n8` node costs about $55.04 for 730 hours, or $56.00 for a 31-day month.";
  assert.deepEqual(checkText("x.md", uncappedLine, uncapped), []);
  assert.equal(checkText("x.md", cappedLine, uncapped)[0].figure, "$56.00");
  assert.deepEqual(checkText("x.md", cappedLine, capped), []);
  assert.equal(checkText("x.md", uncappedLine, capped)[0].figure, "$56.10");
});

test("with the cap published, the n8 ceiling comes from the config and any $56.10 fails", () => {
  assert.ok(capped.bySpec.get("n8").has(56_000_000));
  assert.ok(!capped.all.has(56_100_000));
  assert.ok(uncapped.bySpec.get("n8").has(56_100_000));
  const llmLine = "- 8 GB: about $55.04 for 730 hours, or about $56.10 for a 31-day month (744 hours)";
  assert.equal(checkText("llm.txt", llmLine, capped)[0].figure, "$56.10");
  assert.deepEqual(checkText("x.md", "Running charges for an `n8` node stop at $56 per UTC month.", capped), []);
});

test("the scenario figures come from estimate() of the package, not a fixture", () => {
  assert.equal(existsSync(join(ROOT, "src/config/billing-examples.v1.json")), false);
  for (const scenario of billingScenarios) {
    const config = scenarioConfig(scenario);
    assert.ok(
      capped.generic.has(centsMicros(estimate(config, RATES_V1).totalUsd)),
      scenario.id,
    );
    assert.ok(
      uncapped.generic.has(centsMicros(estimate(config, UNCAPPED_RATES).totalUsd)),
      scenario.id,
    );
  }
});

test("the auto-paused brain example figures are known figures", () => {
  for (const usd of [35.19, 8.36, 5.78, 2.58]) {
    assert.ok(capped.generic.has(centsMicros(usd)), String(usd));
    assert.ok(uncapped.generic.has(centsMicros(usd)), String(usd));
  }
  assert.deepEqual(checkText("pricing", autoPausedBrainExampleSentence(), capped), []);
  assert.equal(checkText("pricing", "With auto-pause it costs $8.37.", capped)[0].figure, "$8.37");
});

test("the comparison's Mifune cells match the package figures, and a drifted figure fails", () => {
  const competitors = JSON.parse(readFileSync(join(ROOT, COMPARISON), "utf8"));
  assert.deepEqual(checkComparison(competitors, billingExamples, false), []);
  assert.deepEqual(checkComparison(competitors, billingExamples, true), []);
  const seeded = structuredClone(billingExamples);
  seeded.scenarios.find((s) => s.id === "brain-4gb-730h").expectedUsd = 35.2;
  const findings = checkComparison(competitors, seeded, false);
  assert.equal(findings.length, 1);
  assert.equal(findings[0].file, COMPARISON);
  assert.equal(findings[0].figure, "$35.19");
});

test("Always On monthly rates pass for matching specs and fail for wrong spec or amount", () => {
  assert.deepEqual(
    checkText("billing.md", "An `n4` Always On reservation is $29/mo.", capped),
    [],
  );
  assert.deepEqual(
    checkText("billing.md", "An `n8` Always On reservation is $45/mo.", capped),
    [],
  );
  const wrongSpec = checkText(
    "billing.md",
    "An `n8` Always On reservation is $29/mo.",
    capped,
  );
  assert.equal(wrongSpec.length, 1);
  assert.equal(wrongSpec[0].figure, "$29");
  const wrongAmount = checkText(
    "billing.md",
    "An `n4` Always On reservation is $30/mo.",
    capped,
  );
  assert.equal(wrongAmount.length, 1);
  assert.equal(wrongAmount[0].figure, "$30");
});
