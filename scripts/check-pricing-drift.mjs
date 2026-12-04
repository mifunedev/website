import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import process from "node:process";

import {
  brainPlusHandsMonthlyUsd,
  brainPlusHandsPresets,
  cloudNodePlans,
  COLD_PAUSED_DISK_USD_PER_GB_MONTH,
  DISPOSABLE_BOOT_STORAGE_HOURLY_USD,
  EXTRA_DISK_USD_PER_GB_MONTH,
  HOURS_PER_31_DAY_MONTH,
  HOURS_PER_MONTH,
  MAX_PLAN_MONTHLY_USD,
  monthlyRunningCapUsd,
  nodeMonthUsd,
  PAUSED_DISK_USD_PER_GB_MONTH,
  pausedMonthlyUsd,
  planBySpec,
  PLUS_PLAN_MONTHLY_USD,
  PRO_PLAN_MONTHLY_USD,
  TOP_UP_AMOUNTS_USD,
} from "../src/config/cloud-pricing.ts";
import { shortSessionCharge } from "../src/config/pricing-copy.ts";
import {
  CAP_PUBLISHED,
  publishedScenarioUsd,
} from "../src/config/billing-cap.ts";
import {
  buildComparison,
  MIFUNE_PROVIDER_ID,
} from "../src/data/competitors.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export { CAP_PUBLISHED, publishedScenarioUsd };
export const FIXTURE = "src/config/billing-examples.v1.json";
export const COMPARISON = "src/data/competitors.v1.json";
export const SCANNED_FILES = [
  "content/docs/index.md",
  "posts/run-agro-on-mifune-console.md",
  "src/data/faqs.ts",
  "src/config/pricing-copy.ts",
  "src/app/pricing/page.tsx",
  "public/llm.txt",
];
export const SCANNED_DIRS = ["content/docs/console"];

const DOLLAR = /\$(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?/g;
const SPEC_TOKEN = /\bn(2|4|8|16|32|64)\b/g;

const toMicros = (usd) => Math.round(usd * 1_000_000);
const centsMicros = (usd) => Math.round(usd * 100) * 10_000;

export function loadFixture(root = ROOT) {
  return JSON.parse(readFileSync(join(root, FIXTURE), "utf8"));
}

export function knownFigures({ fixture, capPublished = CAP_PUBLISHED }) {
  const bySpec = new Map();
  for (const plan of cloudNodePlans) {
    const cap = monthlyRunningCapUsd(plan, capPublished);
    const figures = new Set([
      toMicros(plan.computeHourlyUsd),
      toMicros(plan.storageHourlyUsd),
      toMicros(plan.hourlyUsd),
      centsMicros(nodeMonthUsd(plan, HOURS_PER_MONTH, capPublished)),
      centsMicros(nodeMonthUsd(plan, HOURS_PER_31_DAY_MONTH, capPublished)),
      centsMicros(pausedMonthlyUsd(plan)),
      ...(cap === null ? [] : [toMicros(cap)]),
    ]);
    bySpec.set(plan.spec, figures);
  }

  const session = shortSessionCharge();
  const generic = new Set([
    0,
    session.computeMicros,
    session.storageMicros,
    session.totalMicros,
    toMicros(EXTRA_DISK_USD_PER_GB_MONTH),
    toMicros(PAUSED_DISK_USD_PER_GB_MONTH),
    toMicros(COLD_PAUSED_DISK_USD_PER_GB_MONTH),
    toMicros(DISPOSABLE_BOOT_STORAGE_HOURLY_USD),
    toMicros(PLUS_PLAN_MONTHLY_USD),
    toMicros(PRO_PLAN_MONTHLY_USD),
    toMicros(MAX_PLAN_MONTHLY_USD),
    ...TOP_UP_AMOUNTS_USD.map(toMicros),
    ...brainPlusHandsPresets.map((preset) =>
      centsMicros(brainPlusHandsMonthlyUsd(preset)),
    ),
    ...fixture.scenarios.map((s) =>
      centsMicros(publishedScenarioUsd(s, capPublished)),
    ),
  ]);

  const all = new Set(generic);
  for (const figures of bySpec.values()) for (const f of figures) all.add(f);
  return { bySpec, generic, all };
}

function parseDollar(match) {
  const whole = Number(match[1].replaceAll(",", ""));
  const fraction = match[2] ?? "";
  return {
    text: match[0],
    micros:
      whole * 1_000_000 +
      (fraction ? Math.round(Number(`0.${fraction}`) * 1_000_000) : 0),
  };
}

export function checkText(file, text, figures) {
  const findings = [];
  text.split("\n").forEach((line, index) => {
    const dollars = [...line.matchAll(DOLLAR)].map(parseDollar);
    if (dollars.length === 0) return;
    const specs = new Set([...line.matchAll(SPEC_TOKEN)].map((m) => `n${m[1]}`));
    const only = specs.size === 1 ? [...specs][0] : null;
    for (const dollar of dollars) {
      const allowed = only
        ? figures.bySpec.get(only).has(dollar.micros) ||
          figures.generic.has(dollar.micros)
        : figures.all.has(dollar.micros);
      if (!allowed) {
        findings.push({
          file,
          line: index + 1,
          figure: dollar.text,
          reason: only
            ? `does not match ${only} in cloud-pricing.ts or ${FIXTURE}`
            : `does not match cloud-pricing.ts or ${FIXTURE}`,
        });
      }
    }
  });
  return findings;
}

export function checkFixture(fixture, fixtureText) {
  const lines = fixtureText.split("\n");
  const findings = [];
  for (const scenario of fixture.scenarios) {
    const plan = planBySpec(scenario.spec);
    const expectations = [
      [scenario.expectedUsd, nodeMonthUsd(plan, scenario.hours, true), "capped"],
      ...(scenario.uncappedUsd === undefined
        ? []
        : [[scenario.uncappedUsd, nodeMonthUsd(plan, scenario.hours, false), "uncapped"]]),
    ];
    for (const [publishedUsd, computedUsd, kind] of expectations) {
      const published = centsMicros(publishedUsd);
      const computed = centsMicros(computedUsd);
      if (computed === published) continue;
      const line = lines.findIndex((text) => text.includes(`"${scenario.id}"`));
      findings.push({
        file: FIXTURE,
        line: line + 1,
        figure: `$${(published / 1_000_000).toFixed(2)}`,
        reason: `${scenario.id} recomputes to $${(computed / 1_000_000).toFixed(2)} ${kind} from cloud-pricing.ts`,
      });
    }
  }
  return findings;
}

export function checkComparison(competitors, fixture, capPublished = CAP_PUBLISHED) {
  const findings = [];
  for (const scenario of buildComparison(competitors, fixture, capPublished)) {
    const example = fixture.scenarios.find((s) => s.id === scenario.id);
    const mifune = scenario.rows.find((row) => row.provider.id === MIFUNE_PROVIDER_ID);
    const published = Math.round(publishedScenarioUsd(example, capPublished) * 100);
    if (!mifune || mifune.cost.creditCents !== published) {
      findings.push({
        file: COMPARISON,
        line: 0,
        figure: mifune ? `$${(mifune.cost.creditCents / 100).toFixed(2)}` : "missing",
        reason: `Mifune ${scenario.id} does not match ${FIXTURE}`,
      });
    }
  }
  return findings;
}

export function scannedFiles(root = ROOT) {
  const fromDirs = SCANNED_DIRS.flatMap((dir) =>
    readdirSync(join(root, dir))
      .filter((name) => name.endsWith(".md"))
      .map((name) => `${dir}/${name}`),
  );
  return [...SCANNED_FILES, ...fromDirs].sort();
}

export function checkRepo(root = ROOT, capPublished = CAP_PUBLISHED) {
  const fixtureText = readFileSync(join(root, FIXTURE), "utf8");
  const fixture = JSON.parse(fixtureText);
  const figures = knownFigures({ fixture, capPublished });
  const competitors = JSON.parse(readFileSync(join(root, COMPARISON), "utf8"));
  return [
    ...checkFixture(fixture, fixtureText),
    ...checkComparison(competitors, fixture, capPublished),
    ...scannedFiles(root).flatMap((file) =>
      checkText(file, readFileSync(join(root, file), "utf8"), figures),
    ),
  ];
}

const invokedDirectly =
  Boolean(process.argv[1]) &&
  fileURLToPath(import.meta.url) === resolve(process.argv[1]);

if (invokedDirectly) {
  const findings = checkRepo();
  const files = scannedFiles().length;
  if (findings.length > 0) {
    console.error(`[pricing-drift] ${findings.length} mismatch(es):\n`);
    for (const f of findings) {
      console.error(`  ${f.file}:${f.line} — ${f.figure} ${f.reason}`);
    }
    process.exit(1);
  }
  console.log(
    `[pricing-drift] PASS — ${files} file(s) and ${FIXTURE} match cloud-pricing.ts, and the ${COMPARISON} Mifune cells match the fixture (CAP_PUBLISHED=${CAP_PUBLISHED})`,
  );
}
