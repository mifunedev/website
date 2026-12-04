import { test } from "node:test";
import assert from "node:assert/strict";
import { ANALYTICS_CONSENT_STORAGE_KEY } from "./analytics-consent.ts";
import {
  checkoutUrl,
  trackEvent,
  type AnalyticsEnvironment,
} from "./analytics-events.ts";

const CONSOLE_URL = "https://console.mifune.dev";

function environment(consent: string | null) {
  const calls: unknown[][] = [];
  const env: AnalyticsEnvironment = {
    storage: {
      getItem: (key: string) =>
        key === ANALYTICS_CONSENT_STORAGE_KEY ? consent : null,
      setItem: () => {},
    },
    sink: (...args) => {
      calls.push(args);
    },
  };
  return { env, calls };
}

test("no event is sent without a stored consent choice", () => {
  const { env, calls } = environment(null);
  assert.equal(trackEvent("comparison_view", { scenario_id: "brain-4gb-730h" }, env), false);
  assert.deepEqual(calls, []);
});

test("no event is sent when consent is denied or invalid", () => {
  for (const consent of ["denied", "yes"]) {
    const { env, calls } = environment(consent);
    assert.equal(trackEvent("scenario_select", { scenario_id: "hand-4gb-50h" }, env), false);
    assert.deepEqual(calls, []);
  }
});

test("no event is sent outside a browser", () => {
  assert.equal(trackEvent("comparison_view", { scenario_id: "brain-4gb-730h" }, null), false);
});

test("granted consent sends a GA4 event with its params", () => {
  const { env, calls } = environment("granted");
  assert.equal(trackEvent("comparison_view", { scenario_id: "brain-4gb-730h" }, env), true);
  assert.equal(trackEvent("scenario_select", { scenario_id: "node-8gb-744h" }, env), true);
  const link = checkoutUrl(CONSOLE_URL, "node-8gb-744h");
  assert.equal(
    trackEvent("checkout_start", { scenario_id: "node-8gb-744h", link_url: link }, env),
    true,
  );
  assert.deepEqual(calls, [
    ["event", "comparison_view", { scenario_id: "brain-4gb-730h" }],
    ["event", "scenario_select", { scenario_id: "node-8gb-744h" }],
    ["event", "checkout_start", { scenario_id: "node-8gb-744h", link_url: link }],
  ]);
});

test("checkout links carry the comparison source and scenario", () => {
  assert.equal(
    checkoutUrl(CONSOLE_URL, "brain-4gb-730h-plus-hands-150h"),
    "https://console.mifune.dev/?src=compare&scenario=brain-4gb-730h-plus-hands-150h",
  );
  assert.equal(
    checkoutUrl("https://console.mifune.dev/sign-in", "hand-4gb-50h"),
    "https://console.mifune.dev/sign-in?src=compare&scenario=hand-4gb-50h",
  );
});

test("a scenario id outside [a-z0-9-] is dropped from the link", () => {
  assert.equal(
    checkoutUrl(CONSOLE_URL, "Brain 4GB&x=1"),
    "https://console.mifune.dev/?src=compare",
  );
});
