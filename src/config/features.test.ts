import { test } from "node:test";
import assert from "node:assert/strict";
import { features, monthlyPlansEnabled } from "./features.ts";

test("monthly plans ship disabled by default", () => {
  assert.equal(features.monthlyPlans, false);
  assert.equal(monthlyPlansEnabled(), false);
});
