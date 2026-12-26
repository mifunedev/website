import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import process from "node:process";

import { PACKAGE } from "./check-pricing-package.mjs";
import {
  assertUpdate,
  BOT_EMAIL,
  BRANCH,
  check,
  compareRates,
  errorLine,
  GATES,
  newestStable,
  PR_TITLE,
  publish,
  pullRequestBody,
} from "./pricing-update.mjs";

const RATES = {
  version: 2,
  priceVersion: "2026-01",
  specs: { n8: { label: "8 GB", computeUsdPerHour: 0.05, monthlyRunningCapUsd: null } },
  disk: { extraUsdPerGbMonth: 0.1 },
  plans: { pro: { usdPerMonth: 20 } },
  topUpAmountsUsd: [10, 25],
  hoursPerBillingMonth: 730,
  minimumBilledSeconds: 60,
};

function changedRates(change) {
  const rates = structuredClone(RATES);
  change(rates);
  return rates;
}

function bodyFor(newRates) {
  return pullRequestBody({
    pinned: "1.29.0",
    newest: "1.30.0",
    oldRates: RATES,
    newRates,
    runUrl: "https://github.com/o/r/actions/runs/7",
  });
}

test("the newest stable version wins by SemVer order", () => {
  assert.equal(newestStable("1.29.0", ["1.30.0", "1.100.0", "1.99.0", "2.0.0-rc.1"]), "1.100.0");
  assert.equal(newestStable("1.29.0", ["1.28.0", "1.29.0", "1.30.0-rc.1"]), undefined);
});

test("a prerelease pin moves only to a stable version", () => {
  assert.equal(newestStable("1.30.0-rc.1", ["1.29.0", "1.30.0-rc.2"]), undefined);
  assert.equal(newestStable("1.30.0-rc.1", ["1.30.0-rc.2", "1.30.0", "1.31.0-rc.1"]), "1.30.0");
});

test("invalid, prerelease, and older versions are rejected", () => {
  for (const newest of ["1.30.0; id", "^1.30.0", "", undefined, "1.30.0\nupdate=true"]) {
    assert.throws(() => assertUpdate("1.29.0", newest), /not a SemVer version/);
  }
  assert.throws(() => assertUpdate("latest", "1.30.0"), /not a SemVer version/);
  assert.throws(() => assertUpdate("1.29.0", "1.30.0-rc.1"), /prerelease/);
  assert.throws(() => assertUpdate("1.29.0", "1.29.0"), /not newer/);
});

test("a current pin needs no GitHub call and no update", () => {
  const run = () => assert.fail("no command expected");
  const result = check({ pinned: "1.29.0", published: ["1.29.0", "1.30.0-rc.1"], run });
  assert.equal(result.update, false);
  assert.equal(result.newest, "1.29.0");
});

test("an open pull request stops the update only when it has the newest version", () => {
  const checkWithOpenPin = (pin) =>
    check({
      pinned: "1.29.0",
      published: ["1.29.0", "1.30.0", "1.31.0"],
      run: (command, args) =>
        args.at(-1).includes("/pulls?")
          ? JSON.stringify(pin ? [{ number: 5, head: { sha: "abc" } }] : [])
          : JSON.stringify({ dependencies: { [PACKAGE]: pin } }),
    });
  assert.equal(checkWithOpenPin("1.31.0").update, false);
  assert.match(checkWithOpenPin("1.31.0").reason, /#5/);
  assert.equal(checkWithOpenPin("1.30.0").update, true);
  assert.equal(checkWithOpenPin(undefined).update, true);
});

test("equal rates have no changes", () => {
  assert.deepEqual(compareRates(RATES, structuredClone(RATES)), { prices: [], metadata: [] });
});

test("changed, added, removed, and null prices are found", () => {
  const rates = changedRates((next) => {
    next.specs.n8.computeUsdPerHour = 0.06;
    next.specs.n8.monthlyRunningCapUsd = 30;
    next.specs.n16 = { computeUsdPerHour: 0.1 };
    next.topUpAmountsUsd.pop();
    next.minimumBilledSeconds = 30;
    next.hoursPerBillingMonth = 744;
    delete next.disk.extraUsdPerGbMonth;
    next.plans.pro.usdPerMonth = null;
  });
  const { prices, metadata } = compareRates(RATES, rates);
  assert.deepEqual(metadata, []);
  assert.deepEqual(
    Object.fromEntries(prices.map((change) => [change.path, [change.old, change.new]])),
    {
      "specs.n8.computeUsdPerHour": [0.05, 0.06],
      "specs.n8.monthlyRunningCapUsd": [null, 30],
      "specs.n16.computeUsdPerHour": [undefined, 0.1],
      "topUpAmountsUsd.1": [25, undefined],
      minimumBilledSeconds: [60, 30],
      hoursPerBillingMonth: [730, 744],
      "disk.extraUsdPerGbMonth": [0.1, undefined],
      "plans.pro.usdPerMonth": [20, null],
    },
  );
});

test("the body of a price change has the table, the run, the gates, and the decision", () => {
  const body = bodyFor(changedRates((next) => (next.specs.n8.computeUsdPerHour = 0.06)));
  assert.match(body, /Old version: 1\.29\.0/);
  assert.match(body, /New version: 1\.30\.0/);
  assert.match(body, /Prices changed: yes/);
  assert.ok(body.includes("| specs.n8.computeUsdPerHour | 0.05 | 0.06 |"));
  assert.ok(body.includes("https://github.com/o/r/actions/runs/7"));
  for (const gate of GATES) assert.ok(body.includes(`- \`${gate}\``), gate);
  assert.match(body, /CI does not start on this pull request because `GITHUB_TOKEN` opened it/);
  assert.match(body, /A merge publishes the website\. The operator decides\./);
});

test("changed metadata is listed, escaped, and is not a price change", () => {
  const body = bodyFor(
    changedRates((next) => {
      next.version = 3;
      next.priceVersion = "a|b\\|c\n`d`<e>";
      next.specs.n8.label = "8 GiB";
    }),
  );
  assert.match(body, /Prices changed: no/);
  assert.doesNotMatch(body, /## Changed prices/);
  assert.match(body, /## Other changed values/);
  assert.ok(body.includes("| specs.n8.label | 8 GB | 8 GiB |"));
  assert.ok(body.includes("| priceVersion | 2026-01 | a\\|b\\\\\\|c \\`d\\`&lt;e> |"), body);
});

test("an error is one annotation line without the token", () => {
  assert.equal(errorLine("50%\nsecret-value", "secret-value"), "::error::50%25%0A***");
});

const manifest = (pin, extra = {}) =>
  JSON.stringify({ name: "site", dependencies: { [PACKAGE]: pin, next: "1.0.0" }, ...extra });

const LOCK_ENTRY = `node_modules/${PACKAGE}`;

function lockfile(pin, change = () => {}) {
  const lock = {
    name: "site",
    lockfileVersion: 3,
    packages: {
      "": { name: "site", dependencies: { [PACKAGE]: pin, next: "1.0.0" } },
      [LOCK_ENTRY]: {
        version: pin,
        resolved: `https://npm.pkg.github.com/download/${PACKAGE}/${pin}/abc`,
        integrity: `sha512-${pin}`,
        peerDependencies: { react: "^19.0.0" },
      },
      "node_modules/@next/swc-linux-x64-gnu": {
        version: "1.0.0",
        cpu: ["x64"],
        libc: ["glibc"],
        optional: true,
      },
    },
  };
  change(lock.packages);
  return JSON.stringify(lock);
}

function withRepository(callback) {
  const directory = mkdtempSync(join(tmpdir(), "pricing-update-"));
  const root = join(directory, "checkout");
  const remote = join(directory, "remote.git");
  const env = {
    PATH: process.env.PATH,
    HOME: directory,
    GIT_CONFIG_GLOBAL: "/dev/null",
    GIT_CONFIG_NOSYSTEM: "1",
  };
  const git = (...args) =>
    execFileSync("git", args, { cwd: root, env, encoding: "utf8", stdio: "pipe" }).trim();
  const commitAs = (email, message) =>
    git("-c", "user.name=x", "-c", `user.email=${email}`, "commit", "-qam", message);
  try {
    execFileSync("git", ["init", "-q", "--bare", remote], { env });
    execFileSync("git", ["init", "-q", "-b", "master", root], { env });
    git("remote", "add", "origin", remote);
    writeFileSync(join(root, "package.json"), manifest("1.29.0"));
    writeFileSync(join(root, "package-lock.json"), lockfile("1.29.0"));
    writeFileSync(join(root, "other.txt"), "old");
    git("add", ".");
    commitAs("person@example.com", "initial");
    git("push", "-q", "origin", "master");
    callback({ root, git, commitAs });
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

function openBranch({ root, git, commitAs }, email) {
  git("switch", "-q", "-c", BRANCH);
  writeFileSync(join(root, "package.json"), manifest("1.29.1"));
  commitAs(email, "earlier update");
  git("push", "-q", "origin", BRANCH);
  const sha = git("rev-parse", "HEAD");
  git("switch", "-q", "master");
  return { number: 5, head: { sha }, email };
}

function publishIn(
  { root, git },
  { open, createError, updated = manifest("1.30.0"), updatedLock = lockfile("1.30.0") } = {},
) {
  writeFileSync(join(root, "package.json"), updated);
  writeFileSync(join(root, "package-lock.json"), updatedLock);
  writeFileSync(join(root, "other.txt"), "must stay out of the commit");
  const calls = [];
  const run = (command, args) => {
    if (command === "git") return git(...args);
    calls.push(args.join(" "));
    if (args[1].includes("/pulls?")) return JSON.stringify(open ? [open] : []);
    if (args[1].includes("/commits?")) {
      const actor = { email: open.email };
      return JSON.stringify([{ sha: open.head.sha, commit: { author: actor, committer: actor } }]);
    }
    if (args[1] === "create" && createError) throw new Error(createError);
    return "";
  };
  const result = () =>
    publish({ pinned: "1.29.0", newest: "1.30.0", bodyFile: "/tmp/body.md", root, run });
  return { calls, result };
}

const creates = (calls) => calls.filter((call) => call.startsWith("pr create"));
const edits = (calls) => calls.filter((call) => call.includes("--method PATCH"));
const remoteHead = (git) => git("ls-remote", "origin", `refs/heads/${BRANCH}`).split("\t")[0];

test("publish pushes one bot commit with only the two files and creates one pull request", () => {
  withRepository((repository) => {
    const { git } = repository;
    const { calls, result } = publishIn(repository);
    result();
    assert.equal(remoteHead(git), git("rev-parse", "HEAD"));
    assert.equal(git("rev-parse", "HEAD^"), git("rev-parse", "master"));
    assert.deepEqual(git("diff", "--name-only", "HEAD^", "HEAD").split("\n"), [
      "package-lock.json",
      "package.json",
    ]);
    assert.equal(
      git("log", "-1", "--format=%s|%ae|%ce"),
      `chore: update ${PACKAGE} to 1.30.0|${BOT_EMAIL}|${BOT_EMAIL}`,
    );
    assert.deepEqual(creates(calls), [
      `pr create --base master --head ${BRANCH} --title ${PR_TITLE} --body-file /tmp/body.md`,
    ]);
    assert.equal(edits(calls).length, 0);
  });
});

test("publish replaces the branch and edits the open pull request", () => {
  withRepository((repository) => {
    const { git } = repository;
    const open = openBranch(repository, BOT_EMAIL);
    const { calls, result } = publishIn(repository, { open });
    result();
    assert.notEqual(remoteHead(git), open.head.sha);
    assert.equal(remoteHead(git), git("rev-parse", "HEAD"));
    assert.equal(creates(calls).length, 0);
    assert.deepEqual(edits(calls), [
      `api --method PATCH repos/{owner}/{repo}/pulls/5 -f title=${PR_TITLE} -F body=@/tmp/body.md`,
    ]);
  });
});

test("publish refuses to replace a commit of a person", () => {
  withRepository((repository) => {
    const open = openBranch(repository, "person@example.com");
    const { calls, result } = publishIn(repository, { open });
    assert.throws(result, /#5 .*Merge or close the pull request/);
    assert.equal(remoteHead(repository.git), open.head.sha);
    assert.equal(creates(calls).length + edits(calls).length, 0);
  });
});

test("publish does not overwrite a branch that moved after the lookup", () => {
  withRepository((repository) => {
    const open = openBranch(repository, BOT_EMAIL);
    const moved = open.head.sha;
    open.head.sha = repository.git("rev-parse", "master");
    const { calls, result } = publishIn(repository, { open });
    assert.throws(result, /stale info/);
    assert.equal(remoteHead(repository.git), moved);
    assert.equal(edits(calls).length, 0);
  });
});

test("publish names the setting when Actions may not create pull requests", () => {
  withRepository((repository) => {
    const { result } = publishIn(repository, {
      createError:
        "pull request create failed: GraphQL: GitHub Actions is not permitted to create or approve pull requests (createPullRequest)",
    });
    assert.throws(
      result,
      /Settings > Actions > General > Workflow permissions > "Allow GitHub Actions to create and approve pull requests"/,
    );
  });
});

test("publish keeps the message of any other failure", () => {
  withRepository((repository) => {
    const { result } = publishIn(repository, { createError: "HTTP 502" });
    assert.throws(result, /^Error: HTTP 502$/);
  });
});

test("publish rejects a package.json with any other change", () => {
  for (const updated of [
    manifest("1.31.0"),
    manifest("1.30.0", { scripts: { build: "id" } }),
    manifest("1.30.0").replace('"next":"1.0.0"', '"next":"1.0.1"'),
  ]) {
    withRepository((repository) => {
      const { calls, result } = publishIn(repository, { updated });
      assert.throws(result, /must change only/);
      assert.deepEqual(calls, []);
      assert.equal(remoteHead(repository.git), "");
    });
  }
});

test("publish rejects a package-lock.json with any other change", () => {
  const unrelated = "node_modules/@next/swc-linux-x64-gnu";
  const changes = {
    "libc fields removed": (packages) => delete packages[unrelated].libc,
    "unrelated version changed": (packages) => (packages[unrelated].version = "1.0.1"),
    "package added": (packages) => (packages["node_modules/extra"] = { version: "1.0.0" }),
    "pricing dependency added": (packages) =>
      (packages[LOCK_ENTRY].dependencies = { extra: "1.0.0" }),
    "resolved on another host": (packages) =>
      (packages[LOCK_ENTRY].resolved = `https://example.com/download/${PACKAGE}/1.30.0/abc`),
    "integrity without sha512": (packages) => (packages[LOCK_ENTRY].integrity = "sha1-abc"),
    "pricing entry missing": (packages) => delete packages[LOCK_ENTRY],
  };
  for (const [name, change] of Object.entries(changes)) {
    withRepository((repository) => {
      const { calls, result } = publishIn(repository, { updatedLock: lockfile("1.30.0", change) });
      assert.throws(result, /package-lock\.json must change only .* pull request by hand/, name);
      assert.deepEqual(calls, [], name);
      assert.equal(remoteHead(repository.git), "", name);
    });
  }
});

const workflow = (name) =>
  readFileSync(new URL(`../.github/workflows/${name}`, import.meta.url), "utf8");
const gates = (text) =>
  [...text.matchAll(/^\s+(?:- )?run: (npm (?:test|run \S+))$/gm)]
    .map((match) => match[1])
    .filter((gate) => gate !== "npm run check:pricing-package");

test("the update job runs every gate of CI in the same order", () => {
  assert.ok(gates(workflow("ci.yml")).length > 0);
  assert.deepEqual(gates(workflow("pricing-update.yml")), gates(workflow("ci.yml")));
  assert.deepEqual(GATES, gates(workflow("ci.yml")));
});

test("only the pull request job can write, and it runs no npm command", () => {
  const [update, pullRequest] = workflow("pricing-update.yml").split(/^ {2}pull-request:$/m);
  assert.doesNotMatch(update, /: write$/m);
  assert.match(pullRequest, /contents: write/);
  assert.doesNotMatch(pullRequest, /\b(?:npm|npx)\b/);
});

test("the manifest and the lockfile are uploaded before code of the new version runs", () => {
  const [update] = workflow("pricing-update.yml").split(/^ {2}pull-request:$/m);
  const steps = update.split(/^ {6}- /m).slice(1);
  const install = steps.findIndex((step) =>
    /run: npx --yes npm@\d+\.\d+\.\d+ install --save-exact --ignore-scripts "/.test(step),
  );
  const upload = steps.findIndex((step) => /^ +name: pricing-update$/m.test(step));
  const runsCode = steps.findIndex(
    (step, index) =>
      index > install && (step.includes("node scripts/pricing-update.mjs") || gates(step).length > 0),
  );
  assert.ok(install >= 0);
  assert.match(steps[upload], /uses: actions\/upload-artifact@/);
  assert.match(steps[upload], /path: \|\n +package\.json\n +package-lock\.json\n/);
  assert.ok(install < upload && upload < runsCode, `${install} ${upload} ${runsCode}`);
});
