import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import process from "node:process";
import { LATEST_RATES } from "@mifunedev/pricing";

import {
  ALWAYS_ON_PRICE_VERSION,
  alwaysOnMonthlyUsd,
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
  PLUS_PLAN_MONTHLY_USD,
  PRO_PLAN_MONTHLY_USD,
  REVIEW_BYPASS_MIN_USD,
  TOP_UP_AMOUNTS_USD,
} from "../src/config/cloud-pricing.ts";
import {
  autoPausedBrainExample,
  shortSessionCharge,
} from "../src/config/pricing-copy.ts";
import {
  CAP_PUBLISHED,
  publishedScenarioUsd,
} from "../src/config/billing-cap.ts";
import { billingExamples } from "../src/config/billing-scenarios.ts";
import { alwaysOnEnabled } from "../src/config/features.ts";
import {
  buildComparison,
  MIFUNE_PROVIDER_ID,
} from "../src/data/competitors.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export { CAP_PUBLISHED, publishedScenarioUsd };
export const SCENARIOS = "src/config/billing-scenarios.ts";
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

export function knownFigures({
  examples = billingExamples,
  capPublished = CAP_PUBLISHED,
  alwaysOnOffered = alwaysOnEnabled(),
} = {}) {
  const bySpec = new Map();
  for (const plan of cloudNodePlans) {
    const cap = monthlyRunningCapUsd(plan, capPublished);
    const alwaysOn = alwaysOnMonthlyUsd(plan, alwaysOnOffered);
    const figures = new Set([
      toMicros(plan.computeHourlyUsd),
      toMicros(plan.storageHourlyUsd),
      toMicros(plan.hourlyUsd),
      centsMicros(nodeMonthUsd(plan, HOURS_PER_MONTH, capPublished)),
      centsMicros(nodeMonthUsd(plan, HOURS_PER_31_DAY_MONTH, capPublished)),
      centsMicros(pausedMonthlyUsd(plan)),
      ...(cap === null ? [] : [toMicros(cap)]),
      ...(alwaysOn === null ? [] : [toMicros(alwaysOn)]),
    ]);
    bySpec.set(plan.spec, figures);
  }

  const session = shortSessionCharge();
  const autoPaused = autoPausedBrainExample();
  const generic = new Set([
    centsMicros(autoPaused.alwaysOnUsd),
    centsMicros(autoPaused.autoPausedUsd),
    centsMicros(autoPaused.runningUsd),
    centsMicros(autoPaused.pausedDiskUsd),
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
    toMicros(REVIEW_BYPASS_MIN_USD),
    ...examples.scenarios.map((s) =>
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
            ? `does not match ${only} in cloud-pricing.ts or the package estimate()`
            : "does not match cloud-pricing.ts or the package estimate()",
        });
      }
    }
  });
  return findings;
}

export function checkComparison(
  competitors,
  examples = billingExamples,
  capPublished = CAP_PUBLISHED,
) {
  const findings = [];
  for (const scenario of buildComparison(competitors, examples, capPublished)) {
    const example = examples.scenarios.find((s) => s.id === scenario.id);
    const mifune = scenario.rows.find((row) => row.provider.id === MIFUNE_PROVIDER_ID);
    const published = Math.round(publishedScenarioUsd(example, capPublished) * 100);
    if (!mifune || mifune.cost.creditCents !== published) {
      findings.push({
        file: COMPARISON,
        line: 0,
        figure: mifune ? `$${(mifune.cost.creditCents / 100).toFixed(2)}` : "missing",
        reason: `Mifune ${scenario.id} does not match the package estimate() of ${SCENARIOS}`,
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

function parseProviderCatalogAlwaysOn(text) {
  let priceVersion = null;
  let priceVersionLine = 0;
  const monthlyPrices = new Map();
  let inPlans = false;
  let plansIndent = -1;
  let currentSpec = null;
  let specIndent = -1;

  text.split(/\r?\n/).forEach((rawLine, index) => {
    const line = rawLine.replace(/#.*$/, "");
    if (!line.trim()) return;
    const indent = line.search(/\S/);
    const trimmed = line.trim();

    const versionMatch = trimmed.match(/^priceVersion:\s*(.+)$/);
    if (versionMatch && priceVersion === null) {
      priceVersion = versionMatch[1].trim().replace(/^["']|["']$/g, "");
      priceVersionLine = index + 1;
    }

    if (trimmed === "plans:" && (!inPlans || indent <= plansIndent)) {
      inPlans = true;
      plansIndent = indent;
      currentSpec = null;
      specIndent = -1;
      return;
    }

    if (!inPlans) return;

    if (indent <= plansIndent) {
      inPlans = false;
      currentSpec = null;
      specIndent = -1;
      return;
    }

    const specMatch = trimmed.match(/^(n(?:2|4|8|16|32|64)):$/);
    if (specMatch && (specIndent === -1 || indent <= specIndent)) {
      currentSpec = specMatch[1];
      specIndent = indent;
      return;
    }

    if (currentSpec && indent <= specIndent) {
      currentSpec = null;
      specIndent = -1;
      return;
    }

    if (currentSpec) {
      const priceMatch = trimmed.match(/^monthlyCustomerPriceUsd:\s*(.+)$/);
      if (priceMatch) {
        const rawValue = priceMatch[1].trim();
        const parsed =
          rawValue === "null" || rawValue === "~" ? null : Number(rawValue);
        if (parsed === null || Number.isFinite(parsed)) {
          monthlyPrices.set(currentSpec, {
            value: parsed,
            line: index + 1,
          });
        }
      }
    }
  });

  return { priceVersion, priceVersionLine, monthlyPrices };
}

function compareRatesMonthlyPrices(file, specs, requirePopulated) {
  const findings = [];
  if (!specs || typeof specs !== "object") {
    if (requirePopulated) {
      findings.push({
        file,
        line: 0,
        figure: "missing",
        reason: "Always On specs map is missing",
      });
    }
    return findings;
  }

  const hasNumeric = Object.values(specs).some(
    (rate) => typeof rate?.monthlyPriceUsd === "number",
  );
  if (!hasNumeric && !requirePopulated) return findings;

  for (const plan of cloudNodePlans) {
    const raw = specs[plan.spec]?.monthlyPriceUsd;
    const actual = typeof raw === "number" ? raw : null;
    const expected = alwaysOnMonthlyUsd(plan, true);
    if (actual !== expected) {
      findings.push({
        file,
        line: 0,
        figure: actual === null ? "missing" : `$${actual}`,
        reason: `Always On monthlyPriceUsd for ${plan.spec} does not match cloud-pricing.ts (${expected === null ? "null" : `$${expected}`})`,
      });
    }
  }
  return findings;
}

export function checkAlwaysOnCatalogSync({
  rates = LATEST_RATES,
  catalogText,
  catalogPath,
  ratesJsonText,
  ratesJsonPath,
  requireExternal = false,
} = {}) {
  const findings = [
    ...compareRatesMonthlyPrices("@mifunedev/pricing", rates?.specs, false),
  ];

  let resolvedCatalogText = catalogText;
  if (resolvedCatalogText === undefined && catalogPath) {
    if (existsSync(catalogPath)) {
      resolvedCatalogText = readFileSync(catalogPath, "utf8");
    } else if (requireExternal) {
      findings.push({
        file: catalogPath,
        line: 0,
        figure: "missing",
        reason: "Always On provider-catalog.yaml path does not exist",
      });
    }
  }

  if (resolvedCatalogText !== undefined) {
    const file = catalogPath ?? "provider-catalog.yaml";
    const parsed = parseProviderCatalogAlwaysOn(resolvedCatalogText);
    if (
      parsed.priceVersion !== null &&
      parsed.priceVersion !== ALWAYS_ON_PRICE_VERSION
    ) {
      findings.push({
        file,
        line: parsed.priceVersionLine,
        figure: parsed.priceVersion,
        reason: `does not match ALWAYS_ON_PRICE_VERSION (${ALWAYS_ON_PRICE_VERSION}) in cloud-pricing.ts`,
      });
    }
    const hasNumeric = [...parsed.monthlyPrices.values()].some(
      (entry) => typeof entry.value === "number",
    );
    if (hasNumeric || requireExternal) {
      for (const plan of cloudNodePlans) {
        const entry = parsed.monthlyPrices.get(plan.spec);
        const actual = entry ? entry.value : null;
        const expected = alwaysOnMonthlyUsd(plan, true);
        if (actual !== expected) {
          findings.push({
            file,
            line: entry?.line ?? 0,
            figure: actual === null ? "missing" : `$${actual}`,
            reason: `Always On monthlyCustomerPriceUsd for ${plan.spec} does not match cloud-pricing.ts (${expected === null ? "null" : `$${expected}`})`,
          });
        }
      }
    }
  }

  let resolvedRatesJsonText = ratesJsonText;
  if (resolvedRatesJsonText === undefined && ratesJsonPath) {
    if (existsSync(ratesJsonPath)) {
      resolvedRatesJsonText = readFileSync(ratesJsonPath, "utf8");
    } else if (requireExternal) {
      findings.push({
        file: ratesJsonPath,
        line: 0,
        figure: "missing",
        reason: "Always On rates.v1.json path does not exist",
      });
    }
  }

  if (resolvedRatesJsonText !== undefined) {
    const file = ratesJsonPath ?? "rates.v1.json";
    const parsed = JSON.parse(resolvedRatesJsonText);
    findings.push(
      ...compareRatesMonthlyPrices(file, parsed?.specs, requireExternal),
    );
  }

  return findings;
}

export function checkRepo(
  root = ROOT,
  capPublished = CAP_PUBLISHED,
  syncOptions = {},
) {
  const figures = knownFigures({ capPublished });
  const competitors = JSON.parse(readFileSync(join(root, COMPARISON), "utf8"));
  const envCatalogPath = process.env.AGRO_CONSOLE_CATALOG_PATH;
  const envRatesPath = process.env.AGRO_CONSOLE_RATES_PATH;
  const hasEnvExternal = Boolean(envCatalogPath || envRatesPath);
  const mergedSyncOptions = {
    ...(envCatalogPath ? { catalogPath: envCatalogPath } : {}),
    ...(envRatesPath ? { ratesJsonPath: envRatesPath } : {}),
    ...(hasEnvExternal ? { requireExternal: true } : {}),
    ...syncOptions,
  };
  return [
    ...checkAlwaysOnCatalogSync(mergedSyncOptions),
    ...checkComparison(competitors, billingExamples, capPublished),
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
    `[pricing-drift] PASS — ${files} file(s) match cloud-pricing.ts and the @mifunedev/pricing estimate() of ${SCENARIOS}, and the ${COMPARISON} Mifune cells match it (CAP_PUBLISHED=${CAP_PUBLISHED})`,
  );
}
