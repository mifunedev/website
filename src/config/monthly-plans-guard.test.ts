import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { alwaysOnEnabled, monthlyPlansEnabled } from "./features.ts";
import { MONTHLY_PLAN_COPY } from "./pricing-copy.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

const PLAN_GATED_DOCS = [
  "content/docs/console/billing.md",
  "content/docs/console/free-tier.md",
  "content/docs/console/nodes.md",
  "content/docs/index.md",
  "posts/run-agro-on-mifune-console.md",
];

const RESTORE_MONTHLY_PLAN_DOCS = `git checkout 57b53db -- ${PLAN_GATED_DOCS.join(" ")}`;

const PRICING_SOURCES = [
  "src/app/pricing/page.tsx",
  "src/app/pricing/compare/page.tsx",
  "src/components/pricing/CompareTable.tsx",
  "src/sections/HeroSection.tsx",
  "src/config/offerings.ts",
  "src/components/pricing/FleetCalculator.tsx",
];

const INLINE_PLAN_COPY =
  /\b(?:PLUS_PLAN_MONTHLY_USD|PRO_PLAN_MONTHLY_USD|MAX_PLAN_MONTHLY_USD|PLAN_FREE_PAUSED_DAYS)\b|\bBucket\b|\bPlus\b|\bPro \(|\bMax \(|\$(?:20|50|100)\/mo/;

const read = (rel: string) => readFileSync(join(ROOT, rel), "utf8");

test("console docs and blog post follow the monthly plans flag", () => {
  if (monthlyPlansEnabled()) {
    const billing = read("content/docs/console/billing.md");
    for (const plan of ["Plus", "Pro", "Max"]) {
      assert.match(
        billing,
        new RegExp(`\\b${plan}\\b`),
        `Monthly plans are enabled but content/docs/console/billing.md does not mention ${plan}. Restore the plan docs with: ${RESTORE_MONTHLY_PLAN_DOCS}`,
      );
    }
    return;
  }
  for (const rel of PLAN_GATED_DOCS) {
    const match = read(rel).match(MONTHLY_PLAN_COPY);
    assert.equal(match, null, `${rel} contains monthly plan copy: ${match?.[0]}`);
  }
});

test("console docs and llm.txt do not offer Always On while its flag is off", () => {
  if (alwaysOnEnabled()) return;
  for (const rel of [
    "content/docs/console/billing.md",
    "content/docs/console/free-tier.md",
    "content/docs/console/getting-started.md",
    "content/docs/console/nodes.md",
    "content/docs/index.md",
    "public/llm.txt",
    "public/llms.txt",
  ]) {
    assert.doesNotMatch(read(rel), /always on|\$(?:25|39)\/mo/i, rel);
  }
});

test("pricing sources render plan copy only through pricing-copy helpers", () => {
  for (const rel of PRICING_SOURCES) {
    const match = read(rel).match(INLINE_PLAN_COPY);
    assert.equal(
      match,
      null,
      `${rel} inlines monthly plan copy (${match?.[0]}); use src/config/pricing-copy.ts`,
    );
  }
});

test("Always On reservation copy passes both guards while legacy Plus, Pro, and Max bucket plans remain blocked", () => {
  const allowedAlwaysOnCopy = [
    "Always On",
    "Always On reservation",
    "$25/mo",
    "$39/mo",
    "US-EAST-VA-1",
    "Flat UTC-month Always On reservations for n4 ($25/mo) and n8 ($39/mo) in US-EAST-VA-1.",
  ];
  for (const line of allowedAlwaysOnCopy) {
    assert.doesNotMatch(line, MONTHLY_PLAN_COPY, line);
    assert.doesNotMatch(line, INLINE_PLAN_COPY, line);
  }

  const blockedMonthlyPlanCopy = [
    "Plus",
    "Pro (monthly)",
    "Max (monthly)",
    "$20/mo",
    "$50/mo",
    "$100/mo",
    "Bucket",
    "monthly plan",
    "subscription",
  ];
  for (const line of blockedMonthlyPlanCopy) {
    assert.match(line, MONTHLY_PLAN_COPY, line);
  }

  const blockedInlinePlanCopy = [
    "Plus",
    "Pro (monthly)",
    "Max (monthly)",
    "$20/mo",
    "$50/mo",
    "$100/mo",
    "Bucket",
  ];
  for (const line of blockedInlinePlanCopy) {
    assert.match(line, INLINE_PLAN_COPY, line);
  }
});
