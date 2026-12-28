import { test } from "node:test";
import assert from "node:assert/strict";
import { principles } from "./principles.ts";

test("principles hold the seven names in source order with only non-empty public fields", () => {
  assert.deepEqual(
    principles.map((principle) => principle.name),
    [
      "Harness-neutral",
      "The user owns the box",
      "Leave anytime",
      "Work outlives the operator's attention",
      "Safe by default",
      "Bring your own intelligence",
      "Demand before machinery",
    ],
  );
  for (const principle of principles) {
    assert.deepEqual(
      Object.keys(principle).sort(),
      ["commitment", "name", "rulesOut", "test"],
      principle.name,
    );
    for (const [field, value] of Object.entries(principle)) {
      assert.equal(typeof value, "string", `${principle.name}: ${field}`);
      assert.ok(value.trim(), `${principle.name}: ${field} is empty`);
    }
  }
});
