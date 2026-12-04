import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LLM_TXT_CONTENT, LLM_TXT_PATH } from "./generate-llm-txt.mjs";
import { monthlyPlansEnabled } from "../src/config/features.ts";
import { MONTHLY_PLAN_COPY } from "../src/config/pricing-copy.ts";

const committed = readFileSync(LLM_TXT_PATH, "utf8");

test("committed llm.txt matches the generator output", () => {
  assert.equal(
    committed,
    LLM_TXT_CONTENT,
    "public/llm.txt is stale; run node scripts/generate-llm-txt.mjs",
  );
});

test("llm.txt follows the monthly plans flag", () => {
  if (monthlyPlansEnabled()) return;
  const match = committed.match(MONTHLY_PLAN_COPY);
  assert.equal(match, null, `public/llm.txt contains monthly plan copy: ${match?.[0]}`);
  assert.match(committed, /prepaid pay-as-you-go \(PAYG\) wallet/);
  assert.match(committed, /a negative balance starts a 24-hour grace window/);
});

test("llm.txt does not disclose the internal margin target", () => {
  for (const [label, content] of [
    ["LLM_TXT_CONTENT", LLM_TXT_CONTENT],
    ["public/llm.txt", committed],
  ]) {
    assert.doesNotMatch(content, /\d+\s*%-net/i, `${label} contains a %-net margin target`);
    assert.doesNotMatch(content, /net pricing/i, `${label} contains net pricing copy`);
    assert.doesNotMatch(content, /margin/i, `${label} mentions margin`);
    assert.doesNotMatch(content, /%/, `${label} contains a percentage sign`);
  }
});
