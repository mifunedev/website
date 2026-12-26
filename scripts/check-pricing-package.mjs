import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import process from "node:process";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export const PACKAGE = "@mifunedev/pricing";

const SEMVER =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;
const NUMERIC = /^(0|[1-9]\d*)$/;

function parse(version) {
  const match = SEMVER.exec(version);
  if (!match) throw new Error(`not a SemVer version: ${version}`);
  return {
    core: [match[1], match[2], match[3]].map(BigInt),
    prerelease: match[4] ? match[4].split(".") : [],
  };
}

function sign(difference) {
  return difference < 0 ? -1 : difference > 0 ? 1 : 0;
}

function compareIdentifier(a, b) {
  const aNumeric = NUMERIC.test(a);
  const bNumeric = NUMERIC.test(b);
  if (aNumeric && bNumeric) return sign(Number(BigInt(a) - BigInt(b)));
  if (aNumeric) return -1;
  if (bNumeric) return 1;
  return a < b ? -1 : a > b ? 1 : 0;
}

export function compareSemver(left, right) {
  const a = parse(left);
  const b = parse(right);
  for (let i = 0; i < 3; i += 1) {
    if (a.core[i] !== b.core[i]) return a.core[i] < b.core[i] ? -1 : 1;
  }
  if (a.prerelease.length === 0 || b.prerelease.length === 0) {
    return sign(b.prerelease.length - a.prerelease.length);
  }
  const length = Math.min(a.prerelease.length, b.prerelease.length);
  for (let i = 0; i < length; i += 1) {
    const order = compareIdentifier(a.prerelease[i], b.prerelease[i]);
    if (order !== 0) return order;
  }
  return sign(a.prerelease.length - b.prerelease.length);
}

export function isPrerelease(version) {
  return parse(version).prerelease.length > 0;
}

export function newerVersions(pinned, published) {
  const candidates = isPrerelease(pinned)
    ? published
    : published.filter((version) => !isPrerelease(version));
  return candidates.filter((version) => compareSemver(version, pinned) > 0);
}

export function outdatedWarning(pinned, newer) {
  const highest = [...newer].sort(compareSemver).at(-1);
  return `::warning::${PACKAGE} is pinned to ${pinned}, but the registry has ${newer.join(", ")}. Update: npm install --save-exact ${PACKAGE}@${highest}`;
}

export function pinnedVersion(manifest) {
  const pin = manifest.dependencies?.[PACKAGE];
  if (!pin || !SEMVER.test(pin)) {
    throw new Error(`package.json must pin ${PACKAGE} to an exact version, found ${pin}`);
  }
  return pin;
}

export function publishedVersions(pinned, root = ROOT) {
  const args = ["view", `${PACKAGE}@${pinned}`, "versions", "--json"];
  const command = `npm ${args.join(" ")}`;
  const output = execFileSync("npm", args, { cwd: root, encoding: "utf8" });
  if (!output.trim()) throw new Error(`${command} printed no output`);
  let versions;
  try {
    versions = JSON.parse(output);
  } catch {
    throw new Error(`${command} printed output that is not JSON: ${output.slice(0, 200)}`);
  }
  return Array.isArray(versions) ? versions : [versions];
}

const invokedDirectly =
  Boolean(process.argv[1]) &&
  fileURLToPath(import.meta.url) === resolve(process.argv[1]);

if (invokedDirectly) {
  const pinned = pinnedVersion(
    JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")),
  );
  let published;
  try {
    published = publishedVersions(pinned);
  } catch (error) {
    console.error(`[pricing-package] FAIL — ${error.message}`);
    process.exit(1);
  }
  const newer = newerVersions(pinned, published);
  if (newer.length > 0) {
    console.log(outdatedWarning(pinned, newer));
  } else {
    const newest = isPrerelease(pinned) ? "version" : "release";
    console.log(`[pricing-package] PASS — ${PACKAGE}@${pinned} is the newest published ${newest}`);
  }
}
