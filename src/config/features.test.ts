import { test } from "node:test";
import assert from "node:assert/strict";
import { features, monthlyPlansEnabled } from "./features.ts";

test("monthly plans ship disabled by default", () => {
  assert.equal(features.monthlyPlans, false);
  assert.equal(monthlyPlansEnabled(), false);
});

test("monthlyPlansEnabled reads the given config", () => {
  assert.equal(monthlyPlansEnabled({ monthlyPlans: true }), true);
  assert.equal(monthlyPlansEnabled({ monthlyPlans: false }), false);
});
