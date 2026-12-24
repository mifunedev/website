import { test } from "node:test";
import assert from "node:assert/strict";
import { alwaysOnEnabled, features, monthlyPlansEnabled } from "./features.ts";

test("monthly plans ship disabled by default", () => {
  assert.equal(features.monthlyPlans, false);
  assert.equal(monthlyPlansEnabled(), false);
});

test("Always On ships disabled by default", () => {
  assert.equal(features.alwaysOn, false);
  assert.equal(alwaysOnEnabled(), false);
});
