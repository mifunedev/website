import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

import { ALLOW, RETIRED, findDrift, isScanned } from "./check-docs-drift.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const SCRIPT = join(HERE, "check-docs-drift.mjs");

const entry = (name) => {
  const found = RETIRED.find((r) => r.name === name);
  assert.ok(found, `RETIRED has no entry named ${name}`);
  return found;
};

const matches = (pattern, line) => {
  pattern.lastIndex = 0;
  return pattern.test(line);
};

test("pi-autoresearch is a retired token", () => {
  const autoresearch = entry("pi-autoresearch");
  assert.match(autoresearch.instead, /no longer part of the harness/);
});

test("the pi-autoresearch pattern matches the shapes it must catch", () => {
  const { pattern } = entry("pi-autoresearch");
  for (const line of [
    "try it with `pi -e npm:pi-autoresearch@1.6.0`",
    "- [`pi-autoresearch`](../integrations/pi-autoresearch.md) — loops for Pi",
    "inspect results through `/autoresearch export`",
    "Use `/skill:autoresearch-create` to create `.auto/` session files",
  ]) {
    assert.ok(matches(pattern, line), `expected a match in: ${line}`);
  }
});

test("the pi-autoresearch pattern does not flag retained packages", () => {
  const { pattern } = entry("pi-autoresearch");
  for (const line of [
    '"npm:@ff-labs/pi-fff@0.9.5"',
    "`pi -e npm:@trevonistrevon/pi-loop`, or `pi -e npm:@guwidoe/pi-prompt-suggester@0.3.10`.",
    "- [`@tintinweb/pi-subagents`](https://pi.dev/packages/@tintinweb/pi-subagents)",
    "`@narumitw/pi-goal`, `@narumitw/pi-codex-usage`, `@tifan/pi-recap`",
    "use `/loop` or `LoopCreate` for cron-triggered follow-up prompts",
  ]) {
    assert.ok(!matches(pattern, line), `expected no match in: ${line}`);
  }
});

test("no page is exempted from the pi-autoresearch token", () => {
  assert.equal(ALLOW.filter((a) => a.token === "pi-autoresearch").length, 0);
});

const RETIRED_SKILLS = "a retired /spec, /retro, or /wiki compile skill";

test("the retired-skills entry names the core chain", () => {
  const { instead } = entry(RETIRED_SKILLS);
  assert.match(instead, /`\/prd` → draft PR → `\/delegate` → ready PR/);
});

test("the retired-skills pattern matches the shapes it must catch", () => {
  const { pattern } = entry(RETIRED_SKILLS);
  for (const line of [
    "the `/spec` pipeline reads and writes",
    "such as the `/spec execute` implementation cycle",
    "`/architect`, `/spec`, `/audit`, `/retro`, and",
    "run /retro after the merge",
    "`/wiki query`, `/wiki lint`, `/wiki compile`, and more",
    "Source: [`.oh/skills/spec/references/execute.md`](https://example.com)",
    "see .agro/skills/retro/SKILL.md",
  ]) {
    assert.ok(matches(pattern, line), `expected a match in: ${line}`);
  }
});

test("the retired-skills pattern does not flag current skills or prose", () => {
  const { pattern } = entry(RETIRED_SKILLS);
  for (const line of [
    "`/prd` writes the plan and `/delegate` runs the stories",
    "`/wiki query` and `/wiki lint` read the knowledge base",
    "write a spec, then hold a retrospective",
    "the OpenAPI /specification endpoint and /spec-kit",
    "https://example.com/spec and docs/spec/overview.md",
    "`/retrospective` is not a skill",
  ]) {
    assert.ok(!matches(pattern, line), `expected no match in: ${line}`);
  }
});

test("no page is exempted from the retired-skills token", () => {
  assert.equal(ALLOW.filter((a) => a.token === RETIRED_SKILLS).length, 0);
});

test("the get-oh.sh entry names install.sh and its URL", () => {
  assert.match(entry("get-oh.sh").instead, /https:\/\/mifune\.dev\/install\.sh/);
});

test("the get-oh.sh pattern matches the name in prose and in a URL", () => {
  const { pattern } = entry("get-oh.sh");
  for (const line of [
    "the `oh` CLI / `get-oh.sh` path",
    "curl -fsSL https://oh.mifune.dev/get-oh.sh | bash",
  ]) {
    assert.ok(matches(pattern, line), `expected a match in: ${line}`);
  }
});

test("the get-oh.sh pattern does not flag get-agro.sh", () => {
  const { pattern } = entry("get-oh.sh");
  for (const line of [
    "curl -fsSL https://mifune.dev/get-agro.sh | bash",
    "`get-agro.sh` installs to `~/.local/bin/agro`",
  ]) {
    assert.ok(!matches(pattern, line), `expected no match in: ${line}`);
  }
});

test("the OH_JS_URL entry names AGRO_JS_URL", () => {
  assert.match(entry("OH_JS_URL").instead, /\bAGRO_JS_URL\b/);
});

test("the OH_JS_URL pattern matches OH_JS_URL and not AGRO_JS_URL", () => {
  const { pattern } = entry("OH_JS_URL");
  assert.ok(matches(pattern, "downloads `OH_JS_URL` into the same directory"));
  assert.ok(matches(pattern, "OH_JS_URL=https://o.example/oh.js agro update"));
  for (const line of [
    "downloads `AGRO_JS_URL` into the same directory",
    "AGRO_JS_URL=https://a.example/agro.js agro update",
  ]) {
    assert.ok(!matches(pattern, line), `expected no match in: ${line}`);
  }
});

const names = (rel, text) => findDrift(rel, text).map((v) => v.name);

for (const { name, hit, miss } of [
  { name: "get-agro.sh", hit: "curl -fsSL https://mifune.dev/get-agro.sh | bash", miss: "curl -fsSL https://mifune.dev/install.sh | bash" },
  { name: "agro migrate", hit: "Run `agro migrate` after the upgrade.", miss: "Run `agro sandbox upgrade <name> --version 0.18.1`." },
  { name: "agro start", hit: "Run `agro start my-box` to boot it.", miss: "Run `agro stop my-box` and then `agro restart my-box`." },
  { name: "oh-sbx", hit: "The default name is `oh-sbx-1`.", miss: "The default name is `agro-sbx-1`." },
  { name: "oh <verb>", hit: "<code>oh harness install claude-code</code>", miss: "<code>agro harness install claude-code</code>, oh well" },
]) {
  test(`the ${name} rule flags the retired form`, () => {
    assert.ok(names("content/docs/console/getting-started.md", hit).includes(name), hit);
  });
  test(`the ${name} rule does not flag the current form`, () => {
    assert.ok(!names("content/docs/console/getting-started.md", miss).includes(name), miss);
  });
}

const NODE_MODEL = [
  {
    name: "agro workspace",
    instead: /`agro shell <name>`.*`~\/\.agro\/workspaces\/harness`/,
    hits: ["Run `agro workspace` to open the harness folder.", "agro  workspace ls"],
    misses: ["Run `agro shell my-box`.", "cd ~/.agro/workspaces/harness", "cd /home/sandbox/.agro/workspaces/harness"],
  },
  {
    name: "a --host install",
    instead: /in the node.*`docker-engine`, `desktop`, `microsandbox`.*confirmation or `--yes`/,
    hits: [
      "agro tool install code-server --host",
      "run `agro harness install <id> --host`",
      "agro tool uninstall --host desktop",
      "agro harness uninstall claude --host",
    ],
    misses: [
      "agro tool install code-server",
      "agro tool install desktop --yes",
      "agro harness install claude",
      "agro hands create --host-port 8080",
    ],
  },
  {
    name: "sandbox install docker",
    instead: /`agro sandbox create \[name\]`/,
    hits: ["Run `agro sandbox install docker` on the host.", "agro sandbox install docker --name my-box"],
    misses: [
      "Run `agro sandbox create my-box`.",
      "`agro sandbox install docker` is an alias for `agro sandbox create` for one release.",
      "The alias `agro sandbox install docker` still works.",
    ],
  },
  {
    name: "an agro-hand- name",
    instead: /hand name.*container name and hostname/,
    hits: ["The container is `agro-hand-3f2a`.", "docker logs agro-hand-worker-1"],
    misses: ["Run `agro hands create worker-1`.", "the `agro-hands` network", "the hand `worker-1`"],
  },
  {
    name: "the agro-hands network",
    instead: /`agro-net-<id>`/,
    hits: ["Hands join the `agro-hands` network.", "docker network inspect agro-hands"],
    misses: ["Hands join the per-brain network `agro-net-<id>`.", "Run `agro hands list`.", "agro-hand-3f2a"],
  },
  {
    name: "/home/sandbox/harness",
    instead: /`~\/\.agro\/workspaces\/harness`/,
    hits: ["The orchestrator runs at `/home/sandbox/harness`.", "cd /home/sandbox/harness/projects"],
    misses: ["cd /home/sandbox/.agro/workspaces/harness", "cd ~/.agro/workspaces/harness", "the `/home/sandbox` mount"],
  },
];

for (const { name, instead, hits, misses } of NODE_MODEL) {
  test(`the ${name} rule names its replacement and skips posts/`, () => {
    const rule = entry(name);
    assert.match(rule.instead, instead);
    assert.deepEqual(rule.scope, ["content/docs", "src"]);
  });
  test(`the ${name} pattern matches the planted lines`, () => {
    for (const line of hits) assert.ok(matches(entry(name).pattern, line), `expected a match in: ${line}`);
  });
  test(`the ${name} pattern does not match the current form`, () => {
    for (const line of misses) assert.ok(!matches(entry(name).pattern, line), `expected no match in: ${line}`);
  });
  test(`findDrift flags the ${name} lines in content/docs and src but not in posts/`, () => {
    for (const line of hits) {
      assert.ok(names("content/docs/glossary.md", line).includes(name), line);
      assert.ok(names("src/sections/HeroSection.tsx", line).includes(name), line);
      assert.deepEqual(findDrift("posts/2026-10-01-node-model.md", line), [], line);
    }
  });
}

test("the sandbox install docker rule reports the command, not the whole line", () => {
  const [violation] = findDrift("content/docs/glossary.md", "First run `agro sandbox install docker` on the host.");
  assert.equal(violation.match, "sandbox install docker");
});

test("no existing instead text points to a retired replacement", () => {
  for (const { name, instead } of RETIRED.filter((r) => !NODE_MODEL.some((n) => n.name === r.name))) {
    assert.doesNotMatch(instead, /\/home\/sandbox\/harness|agro sandbox install docker/, name);
  }
});

test("the oh <verb> rule applies to src and posts but not public", () => {
  const line = 'text: "oh sandbox install docker && oh shell"';
  assert.ok(names("src/sections/HeroSection.tsx", line).includes("oh <verb>"));
  assert.ok(names("posts/post.md", line).includes("oh <verb>"));
  assert.ok(!names("public/manifest.json", line).includes("oh <verb>"));
});

test("the posts dated note is exempt and only in posts/", () => {
  const note = "Updated on 2026-10-08. Open Harness is now AGRO. Run `oh shell` no more.";
  assert.deepEqual(names("posts/post.md", note), []);
  assert.deepEqual(names("posts/archive/post.md", note), []);
  assert.ok(names("posts/post.md", `Run oh shell.\n${note}`).includes("oh <verb>"));
  assert.ok(names("content/docs/console/getting-started.md", note).includes("oh <verb>"));
});

test("content/docs/agro is skipped and the rest of content/docs/ is scanned", () => {
  assert.equal(isScanned("content/docs/agro/quickstart.md"), false);
  assert.deepEqual(findDrift("content/docs/agro/quickstart.md", "curl https://mifune.dev/get-agro.sh"), []);
  assert.equal(isScanned("content/docs/agro-notes.md"), true);
  assert.equal(isScanned("content/docs/console/getting-started.md"), true);
  assert.equal(isScanned("posts/byoh.md"), true);
});

test("each ALLOW entry names a file that exists", () => {
  for (const { file } of ALLOW) {
    assert.ok(existsSync(join(HERE, "..", file)), file);
  }
});

test("importing the checker has no side effects and running it directly passes", () => {
  const run = spawnSync(process.execPath, [SCRIPT], { encoding: "utf8" });
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /\[docs-drift\] PASS — \d+ file\(s\)/);
});
