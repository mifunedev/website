import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { ANALYTICS_CONSENT_STORAGE_KEY } from "./analytics-consent.ts";
import {
  checkoutUrl,
  consoleCampaign,
  consoleLinkUrl,
  trackEvent,
  type AnalyticsEnvironment,
} from "./analytics-events.ts";

const CONSOLE_URL = "https://console.mifune.dev";
const SOURCE_ROOT = join(import.meta.dirname, "..");
const RAW_CONSOLE_LINK =
  /<a\s(?:[^>]*\s)?href=\{OFFERING_URLS\.(cloud|terms|freeTierTerms|privacy|refunds)\}/g;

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

test("the campaign is the page path in lower case with dashes", () => {
  const campaigns: [string, string][] = [
    ["/", "home"],
    ["/index", "home"],
    ["", "home"],
    ["/pricing", "pricing"],
    ["/pricing/", "pricing"],
    ["/pricing/compare", "pricing-compare"],
    ["/Blog/AGRO Getting//Started", "blog-agro-getting-started"],
    ["/docs/v1.2_beta", "docs-v1.2_beta"],
  ];
  for (const [pathname, campaign] of campaigns) {
    assert.equal(consoleCampaign(pathname), campaign, pathname);
  }
});

test("a Console link carries the three tags of its page", () => {
  assert.equal(
    consoleLinkUrl(CONSOLE_URL, "/"),
    "https://console.mifune.dev/?utm_source=mifune.dev&utm_medium=website&utm_campaign=home",
  );
  assert.equal(
    consoleLinkUrl("https://console.mifune.dev/legal/privacy", "/pricing/compare"),
    "https://console.mifune.dev/legal/privacy?utm_source=mifune.dev&utm_medium=website&utm_campaign=pricing-compare",
  );
});

test("a Console link keeps its query and its fragment", () => {
  assert.equal(
    consoleLinkUrl(
      "https://console.mifune.dev/?src=compare&scenario=brain-4gb-730h",
      "/pricing/compare",
    ),
    "https://console.mifune.dev/?src=compare&scenario=brain-4gb-730h&utm_source=mifune.dev&utm_medium=website&utm_campaign=pricing-compare",
  );
  assert.equal(
    consoleLinkUrl("https://console.mifune.dev/legal/terms#charges-and-metering", "/pricing"),
    "https://console.mifune.dev/legal/terms?utm_source=mifune.dev&utm_medium=website&utm_campaign=pricing#charges-and-metering",
  );
});

test("existing tags are replaced and other parameters keep their value and order", () => {
  assert.equal(
    consoleLinkUrl("https://console.mifune.dev/?utm_campaign=old&src=compare", "/pricing"),
    "https://console.mifune.dev/?src=compare&utm_source=mifune.dev&utm_medium=website&utm_campaign=pricing",
  );
  assert.equal(
    consoleLinkUrl(
      "https://console.mifune.dev/?utm_source=a&q=a%20b+c~'d'&utm_medium=b&flag&utm_source=c&next=/x?y=1&q=2&utm_campaign=d&utm_term=e#f?utm_source=g",
      "/pricing",
    ),
    "https://console.mifune.dev/?q=a+b+c%7E%27d%27&flag=&next=%2Fx%3Fy%3D1&q=2&utm_term=e&utm_source=mifune.dev&utm_medium=website&utm_campaign=pricing#f?utm_source=g",
  );
});

test("tagging a tagged Console link changes nothing", () => {
  const tagged = consoleLinkUrl("https://console.mifune.dev/?src=compare#top", "/pricing");
  assert.equal(consoleLinkUrl(tagged, "/pricing"), tagged);
});

test("every other href stays unchanged", () => {
  const hrefs = [
    undefined,
    "",
    "/pricing",
    "#main-content",
    "./connect",
    "mailto:support@mifune.dev",
    "https://mifune.dev/pricing?utm_campaign=old",
    "https://github.com/mifunedev/agro",
    "https://console.mifune.dev.example.com/?utm_campaign=old",
    "https://example.com/?next=https://console.mifune.dev",
    "https://[console.mifune.dev",
  ];
  for (const href of hrefs) {
    assert.equal(consoleLinkUrl(href, "/pricing"), href);
  }
});

test("no component renders a Console URL in a raw <a> element", () => {
  const offenders = readdirSync(SOURCE_ROOT, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => ({
      file,
      count: [...readFileSync(join(SOURCE_ROOT, file), "utf8").matchAll(RAW_CONSOLE_LINK)].length,
    }))
    .filter(({ count }) => count > 0);
  const total = offenders.reduce((sum, { count }) => sum + count, 0);
  assert.equal(
    total,
    0,
    `${total} matches in ${offenders.length} files: ${offenders
      .map(({ file, count }) => `${file} (${count})`)
      .join(", ")}`,
  );
});
