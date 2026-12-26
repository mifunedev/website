import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";
import process from "node:process";

import {
  compareSemver,
  isPrerelease,
  newerVersions,
  PACKAGE,
  pinnedVersion,
  publishedVersions,
} from "./check-pricing-package.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = "master";
const FILES = ["package.json", "package-lock.json"];
const LOCK_ENTRY = `node_modules/${PACKAGE}`;
const MAX_OUTPUT_BYTES = 16 * 1024 * 1024;
const PRICE_ROOTS = new Set([
  "specs",
  "disk",
  "plans",
  "topUpAmountsUsd",
  "hoursPerBillingMonth",
  "minimumBilledSeconds",
]);

export const BRANCH = "chore/pricing-update";
export const PR_TITLE = `FROM ${BRANCH} TO ${BASE}`;
export const BOT_NAME = "github-actions[bot]";
export const BOT_EMAIL = "41898282+github-actions[bot]@users.noreply.github.com";
export const GATES = [
  "npm test",
  "npm run lint",
  "npm run check:docs-drift",
  "npm run check:ste",
  "npm run check:pricing-drift",
  "npm run build",
];

export function newestStable(pinned, published) {
  return newerVersions(pinned, published)
    .filter((version) => !isPrerelease(version))
    .sort(compareSemver)
    .at(-1);
}

export function assertUpdate(pinned, newest) {
  if (isPrerelease(newest)) throw new Error(`${newest} is a prerelease`);
  if (compareSemver(newest, pinned) <= 0) {
    throw new Error(`${newest} is not newer than ${pinned}`);
  }
}

function leaves(value, path = [], found = new Map()) {
  if (value !== null && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) leaves(child, [...path, key], found);
  } else {
    found.set(path.join("."), value);
  }
  return found;
}

export function compareRates(oldRates, newRates) {
  const before = leaves(oldRates);
  const after = leaves(newRates);
  const prices = [];
  const metadata = [];
  for (const path of new Set([...before.keys(), ...after.keys()])) {
    if (before.has(path) === after.has(path) && before.get(path) === after.get(path)) continue;
    const change = { path, old: before.get(path), new: after.get(path) };
    const numeric = typeof change.old === "number" || typeof change.new === "number";
    const isPrice = numeric && PRICE_ROOTS.has(path.split(".")[0]);
    (isPrice ? prices : metadata).push(change);
  }
  return { prices, metadata };
}

function cell(value) {
  if (value === undefined) return "(none)";
  return String(value)
    .replace(/[\\|`]/g, "\\$&")
    .replaceAll("<", "&lt;")
    .replace(/[\r\n]+/g, " ");
}

function table(changes) {
  return [
    "| Path | Old | New |",
    "| --- | --- | --- |",
    ...changes.map((change) => `| ${[change.path, change.old, change.new].map(cell).join(" | ")} |`),
  ];
}

export function pullRequestBody({ pinned, newest, oldRates, newRates, runUrl }) {
  assertUpdate(pinned, newest);
  const { prices, metadata } = compareRates(oldRates, newRates);
  return [
    `This pull request updates \`${PACKAGE}\`.`,
    "",
    `- Old version: ${pinned}`,
    `- New version: ${newest}`,
    `- Prices changed: ${prices.length > 0 ? "yes" : "no"}`,
    "",
    ...(prices.length > 0 ? ["## Changed prices", "", ...table(prices), ""] : []),
    ...(metadata.length > 0 ? ["## Other changed values", "", ...table(metadata), ""] : []),
    "## Checks",
    "",
    `These gates passed in [the workflow run](${runUrl}):`,
    "",
    ...GATES.map((gate) => `- \`${gate}\``),
    "",
    "CI does not start on this pull request because `GITHUB_TOKEN` opened it. The workflow run is the evidence.",
    "",
    "A merge publishes the website. The operator decides.",
    "",
  ].join("\n");
}

function runCommand(command, args) {
  try {
    return execFileSync(command, args, {
      cwd: ROOT,
      encoding: "utf8",
      maxBuffer: MAX_OUTPUT_BYTES,
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch (error) {
    const detail = String(error.stderr || error.message).trim();
    throw new Error(`${command} ${args[0]} ${args[1]} failed: ${detail}`);
  }
}

function openPullRequest(run) {
  const query = `head={owner}:${BRANCH}&base=${BASE}&state=open`;
  return JSON.parse(run("gh", ["api", `repos/{owner}/{repo}/pulls?${query}`]))[0];
}

export function check({ pinned, published, run = runCommand }) {
  const newest = newestStable(pinned, published);
  if (!newest) {
    return { newest: pinned, update: false, reason: `${pinned} is current` };
  }
  const open = openPullRequest(run);
  if (open) {
    const manifest = run("gh", [
      "api",
      "-H",
      "Accept: application/vnd.github.raw+json",
      `repos/{owner}/{repo}/contents/package.json?ref=${open.head.sha}`,
    ]);
    if (pinnedVersion(JSON.parse(manifest)) === newest) {
      return {
        newest,
        update: false,
        reason: `pull request #${open.number} already updates to ${newest}`,
      };
    }
  }
  return { newest, update: true, reason: `${newest} is newer than ${pinned}` };
}

export function verifyManifest(base, updated, pinned, newest) {
  if (pinnedVersion(base) !== pinned) {
    throw new Error(`${BASE} pins ${PACKAGE} to ${pinnedVersion(base)}, expected ${pinned}`);
  }
  const expected = {
    ...base,
    dependencies: { ...base.dependencies, [PACKAGE]: newest },
  };
  if (!isDeepStrictEqual(updated, expected)) {
    throw new Error(`package.json must change only the ${PACKAGE} pin to ${newest}`);
  }
}

export function verifyLockfile(base, updated, newest) {
  const root = base.packages?.[""];
  const before = base.packages?.[LOCK_ENTRY];
  const after = updated.packages?.[LOCK_ENTRY];
  const expected = {
    ...base,
    packages: {
      ...base.packages,
      "": { ...root, dependencies: { ...root?.dependencies, [PACKAGE]: newest } },
      [LOCK_ENTRY]: {
        ...before,
        version: newest,
        resolved: after?.resolved,
        integrity: after?.integrity,
      },
    },
  };
  const source = `https://npm.pkg.github.com/download/${PACKAGE}/${newest}/`;
  if (
    !before ||
    !after ||
    !String(after.resolved).startsWith(source) ||
    !String(after.integrity).startsWith("sha512-") ||
    !isDeepStrictEqual(updated, expected)
  ) {
    throw new Error(
      `package-lock.json must change only the ${PACKAGE} entries to ${newest}, with a sha512 integrity and a URL under ${source}. A release that changes more, for example its own dependencies, needs a pull request by hand. Nothing was pushed.`,
    );
  }
}

function assertOnlyBotCommits(open, run) {
  const commits = JSON.parse(
    run("gh", ["api", `repos/{owner}/{repo}/pulls/${open.number}/commits?per_page=100`]),
  );
  const foreign = commits.find(
    ({ commit }) => commit.author.email !== BOT_EMAIL || commit.committer.email !== BOT_EMAIL,
  );
  if (foreign) {
    throw new Error(
      `pull request #${open.number} has a commit that ${BOT_NAME} did not make (${foreign.sha}). Merge or close the pull request, then run this workflow again. Nothing was pushed.`,
    );
  }
}

function createPullRequest(bodyFile, run) {
  try {
    run("gh", [
      "pr",
      "create",
      "--base",
      BASE,
      "--head",
      BRANCH,
      "--title",
      PR_TITLE,
      "--body-file",
      bodyFile,
    ]);
  } catch (error) {
    if (!/not permitted to create or approve pull requests/i.test(error.message)) throw error;
    throw new Error(
      'GitHub Actions may not create pull requests in this repository. Turn on Settings > Actions > General > Workflow permissions > "Allow GitHub Actions to create and approve pull requests", then run this workflow again.',
    );
  }
}

export function publish({ pinned, newest, bodyFile, root = ROOT, run = runCommand }) {
  assertUpdate(pinned, newest);
  verifyManifest(
    JSON.parse(run("git", ["show", "HEAD:package.json"])),
    JSON.parse(readFileSync(join(root, "package.json"), "utf8")),
    pinned,
    newest,
  );
  verifyLockfile(
    JSON.parse(run("git", ["show", "HEAD:package-lock.json"])),
    JSON.parse(readFileSync(join(root, "package-lock.json"), "utf8")),
    newest,
  );
  const open = openPullRequest(run);
  if (open) assertOnlyBotCommits(open, run);

  run("git", ["config", "user.name", BOT_NAME]);
  run("git", ["config", "user.email", BOT_EMAIL]);
  run("git", ["switch", "--force-create", BRANCH]);
  run("git", ["add", "--", ...FILES]);
  run("git", ["commit", "--message", `chore: update ${PACKAGE} to ${newest}`]);
  run("gh", ["auth", "setup-git"]);
  const force = open ? `--force-with-lease=${BRANCH}:${open.head.sha}` : "--force";
  run("git", ["push", force, "origin", `HEAD:refs/heads/${BRANCH}`]);

  if (!open) {
    createPullRequest(bodyFile, run);
    return "created the pull request";
  }
  run("gh", [
    "api",
    "--method",
    "PATCH",
    `repos/{owner}/{repo}/pulls/${open.number}`,
    "-f",
    `title=${PR_TITLE}`,
    "-F",
    `body=@${bodyFile}`,
  ]);
  return `updated pull request #${open.number}`;
}

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

const commands = {
  check() {
    const pinned = pinnedVersion(readJson(join(ROOT, "package.json")));
    const { newest, update, reason } = check({ pinned, published: publishedVersions(pinned) });
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      `pinned=${pinned}\nnewest=${newest}\nupdate=${update}\n`,
    );
    console.log(`[pricing-update] ${update ? "update" : "no update"}: ${reason}`);
  },
  async rates(file) {
    const { LATEST_RATES } = await import(PACKAGE);
    writeFileSync(file, JSON.stringify(LATEST_RATES));
  },
  body(oldFile, newFile, bodyFile) {
    const { PINNED, NEWEST, GITHUB_SERVER_URL, GITHUB_REPOSITORY, GITHUB_RUN_ID } = process.env;
    writeFileSync(
      bodyFile,
      pullRequestBody({
        pinned: PINNED,
        newest: NEWEST,
        oldRates: readJson(oldFile),
        newRates: readJson(newFile),
        runUrl: `${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}`,
      }),
    );
  },
  publish(bodyFile) {
    const { PINNED, NEWEST } = process.env;
    console.log(`[pricing-update] ${publish({ pinned: PINNED, newest: NEWEST, bodyFile })}`);
  },
};

export function errorLine(message, token) {
  const safe = token ? message.replaceAll(token, "***") : message;
  return `::error::${safe.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A")}`;
}

const invokedDirectly =
  Boolean(process.argv[1]) &&
  fileURLToPath(import.meta.url) === resolve(process.argv[1]);

if (invokedDirectly) {
  const [name, ...args] = process.argv.slice(2);
  try {
    if (!Object.hasOwn(commands, name)) throw new Error(`unknown command: ${name}`);
    await commands[name](...args);
  } catch (error) {
    console.log(errorLine(error.message, process.env.GH_TOKEN));
    process.exit(1);
  }
}
