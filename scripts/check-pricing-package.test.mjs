import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  compareSemver,
  isPrerelease,
  newerVersions,
  PACKAGE,
  pinnedVersion,
} from "./check-pricing-package.mjs";

test("prerelease numbers compare numerically", () => {
  assert.equal(compareSemver("1.28.0-rc.22", "1.28.0-rc.23"), -1);
  assert.equal(compareSemver("1.28.0-rc.9", "1.28.0-rc.10"), -1);
  assert.equal(compareSemver("1.28.0-rc.10", "1.28.0-rc.9"), 1);
});

test("a release outranks its prereleases", () => {
  assert.equal(compareSemver("1.28.0-rc.30", "1.28.0"), -1);
  assert.equal(compareSemver("1.28.0", "1.28.0-rc.30"), 1);
  assert.equal(compareSemver("1.28.0", "1.28.1-rc.1"), -1);
});

test("SemVer 2 prerelease precedence rules hold", () => {
  const ordered = [
    "1.0.0-alpha",
    "1.0.0-alpha.1",
    "1.0.0-alpha.beta",
    "1.0.0-beta",
    "1.0.0-beta.2",
    "1.0.0-beta.11",
    "1.0.0-rc.1",
    "1.0.0",
    "1.0.1",
    "1.1.0",
    "2.0.0",
  ];
  for (let i = 0; i < ordered.length - 1; i += 1) {
    assert.equal(compareSemver(ordered[i], ordered[i + 1]), -1, ordered[i]);
  }
  assert.equal(compareSemver("1.0.0+build.1", "1.0.0+build.2"), 0);
});

test("equal versions are fresh", () => {
  assert.equal(compareSemver("1.28.0-rc.22", "1.28.0-rc.22"), 0);
  assert.deepEqual(newerVersions("1.28.0-rc.22", ["1.28.0-rc.21", "1.28.0-rc.22"]), []);
});

test("newer published versions are listed", () => {
  assert.deepEqual(
    newerVersions("1.28.0-rc.22", ["1.27.0", "1.28.0-rc.22", "1.28.0-rc.23", "1.28.0"]),
    ["1.28.0-rc.23", "1.28.0"],
  );
});

test("a stable pin ignores newer prereleases", () => {
  assert.deepEqual(
    newerVersions("1.28.1", ["1.28.0-rc.25", "1.28.0", "1.28.1", "1.29.0-rc.1"]),
    [],
  );
});

test("a stable pin still flags a newer stable release", () => {
  assert.deepEqual(newerVersions("1.28.1", ["1.28.1", "1.29.0-rc.1", "1.29.0"]), ["1.29.0"]);
});

test("a prerelease pin compares with every published version", () => {
  assert.deepEqual(
    newerVersions("1.28.0-rc.25", ["1.28.0-rc.25", "1.28.0-rc.26", "1.28.1", "1.29.0-rc.1"]),
    ["1.28.0-rc.26", "1.28.1", "1.29.0-rc.1"],
  );
});

test("the pin is read from package.json as an exact version", () => {
  assert.equal(pinnedVersion({ dependencies: { [PACKAGE]: "1.28.0-rc.22" } }), "1.28.0-rc.22");
  assert.throws(() => pinnedVersion({ dependencies: { [PACKAGE]: "^1.28.0" } }));
  assert.throws(() => pinnedVersion({ dependencies: {} }));
});

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), "check-pricing-package.mjs");
const PINNED = pinnedVersion(
  JSON.parse(readFileSync(join(dirname(SCRIPT), "..", "package.json"), "utf8")),
);

function runWithPublished(versions) {
  const bin = mkdtempSync(join(tmpdir(), "pricing-package-"));
  try {
    const npm = join(bin, "npm");
    const output = versions === null ? "" : JSON.stringify(versions);
    writeFileSync(
      npm,
      `#!/bin/sh\nfor arg in "$@"; do\n  if [ "$arg" = "${PACKAGE}@${PINNED}" ]; then\n    printf '%s' '${output}'\n  fi\ndone\n`,
    );
    chmodSync(npm, 0o755);
    return spawnSync(process.execPath, [SCRIPT], {
      encoding: "utf8",
      env: { PATH: [bin, "/usr/bin", "/bin"].join(delimiter) },
    });
  } finally {
    rmSync(bin, { recursive: true, force: true });
  }
}

test("the check exits 1 when the registry has a newer version and 0 otherwise", () => {
  const stale = runWithPublished([PINNED, "99.0.0"]);
  assert.equal(stale.status, 1, stale.stderr);
  assert.match(stale.stderr, /99\.0\.0/);
  const fresh = runWithPublished(["0.0.1", PINNED]);
  assert.equal(fresh.status, 0, fresh.stderr);
});

test(
  "the check exits 0 for a stable pin when the registry has only a newer prerelease",
  { skip: isPrerelease(PINNED) && "the pin is a prerelease" },
  () => {
    const result = runWithPublished([PINNED, "99.0.0-rc.1"]);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /newest published release/);
  },
);

test("empty registry output fails with a message that names the command", () => {
  const empty = runWithPublished(null);
  assert.equal(empty.status, 1, empty.stderr);
  assert.ok(
    empty.stderr.includes(`npm view ${PACKAGE}@${PINNED} versions --json`),
    empty.stderr,
  );
  assert.doesNotMatch(empty.stderr, /SyntaxError/);
});
