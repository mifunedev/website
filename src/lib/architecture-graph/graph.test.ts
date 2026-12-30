import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { planBySpec } from "../../config/cloud-pricing.ts";
import { AGENTS } from "../../config/harnesses.ts";
import * as graph from "./graph.ts";

const {
  BRAIN,
  BRAIN_HARNESSES,
  CONNECT,
  CONNECTIONS,
  EDGES,
  HANDS,
  NODE_IDS,
  STEPS,
  specLabel,
} = graph;

const docs = (path: string) =>
  readFileSync(
    new URL(`../../../content/docs/console/${path}.md`, import.meta.url),
    "utf8",
  );

const nodeIds = new Set<string>(NODE_IDS);
const edgeIds = new Set(Object.keys(EDGES));
const copy = JSON.stringify(graph);

describe("graph structure", () => {
  it("connects only known nodes and explains each connector", () => {
    for (const [id, { from, to, meaning }] of Object.entries(EDGES)) {
      assert.ok(nodeIds.has(from), `${id} starts at ${from}`);
      assert.ok(nodeIds.has(to), `${id} ends at ${to}`);
      assert.ok(meaning.length > 0, `${id} has no meaning`);
    }
  });

  it("gives each connector that leaves the Brain a label with its source", () => {
    for (const { from, to, label, ...rest } of Object.values(EDGES)) {
      if (!from.startsWith("advisor") || !to.startsWith("hand")) continue;
      assert.ok(label);
      assert.ok("stackedLabel" in rest && rest.stackedLabel.startsWith(from));
    }
  });

  it("has unique connection options and known harnesses", () => {
    assert.equal(CONNECTIONS.length, 6);
    assert.equal(new Set(CONNECTIONS.map(({ id }) => id)).size, 6);
    for (const logo of BRAIN_HARNESSES)
      assert.ok(
        AGENTS.some((agent) => agent.logo === logo),
        logo,
      );
  });
});

describe("walkthrough steps", () => {
  it("targets and highlights only known parts", () => {
    assert.ok(STEPS.length >= 6 && STEPS.length <= 8);
    for (const { target, nodes, edges, caption } of STEPS) {
      assert.ok(nodes.includes(target), `${target} is not highlighted`);
      for (const node of nodes) assert.ok(nodeIds.has(node), node);
      for (const id of edges) assert.ok(edgeIds.has(id), id);
      assert.ok(caption.length > 0 && caption.length <= 110, caption);
    }
  });

  it("covers each connector and each Hand", () => {
    const edges = new Set<string>(STEPS.flatMap((step) => step.edges));
    const nodes = new Set<string>(STEPS.flatMap((step) => step.nodes));
    assert.deepEqual([...edges].sort(), [...edgeIds].sort());
    for (const { id } of HANDS) assert.ok(nodes.has(id), id);
  });
});

describe("product claims", () => {
  it("writes each spec from the plans", () => {
    assert.equal(BRAIN.spec, specLabel(planBySpec("n8")));
    for (const { spec, nodeSpec } of HANDS) {
      const plan = planBySpec(nodeSpec);
      assert.equal(
        spec,
        `${plan.spec} · ${plan.vcpu} vCPU · ${plan.ramGb} GB RAM`,
      );
    }
  });

  it("shows Always On only for specs with a reservation price", () => {
    for (const { billing, nodeSpec } of HANDS)
      if (billing === "Always On")
        assert.ok(planBySpec(nodeSpec).alwaysOnMonthlyUsd, nodeSpec);
    assert.ok(planBySpec("n8").alwaysOnMonthlyUsd);
  });

  it("has no GPU, estimate, first-person, or third-party tool copy", () => {
    assert.doesNotMatch(
      copy,
      /\bGPU|\bEst\.|estimate|roadmap|\bmy\b (?:setup|choice)|Post-Bridge|OpenScreen|horizontal scaling/i,
    );
  });

  const sources: [string, string, RegExp][] = [
    ["browser terminal", "connect", /Ghostty terminal in your browser/],
    ["browser editor", "connect", /code-server in your browser/],
    ["T3 on a phone", "connect", /T3 on your phone over your tailnet/],
    [
      "remote desktop",
      "connect",
      /Linux desktop over RDP through your tailnet/,
    ],
    ["SSH command", "connect", /ssh ssh\.mifune\.dev/],
    ["VS Code", "connect", /Remote - SSH extension/],
    ["Brain-to-Hand SSH", "connect", /A brain connects to a private hand/],
    ["own subscription", "nodes", /your own subscription or API key/],
    ["Supervisor", "nodes", /you talk only to the supervisor/],
    ["Advisor tabs", "nodes", /opens an `advisor-\*` tab for each task/],
    ["fork", "nodes", /The whole disk carries over/],
    ["promotion", "nodes", /Promote the app to a fork \| `admin`/],
    ["node tools", "nodes", /\*\*Agro\*\*, \*\*Docker\*\*, or \*\*Desktop\*\*/],
    ["app URL", "apps", /https:\/\/<alias>\.mifune\.app/],
    ["custom domain", "custom-domains", /app\.example\.com/],
    ["pause", "billing", /A paused node incurs no compute charge/],
    ["paused storage", "billing", /bills at \$[\d.]+ per GB-month/],
    ["Always On pilot", "billing", /`US-EAST-VA-1` pilot/],
    ["no auto-pause", "billing", /Always On turns off idle auto-pause/],
  ];
  for (const [claim, page, evidence] of sources) {
    it(`finds the ${claim} claim in ${page}.md`, () => {
      assert.match(docs(page), evidence);
    });
  }

  it("links to the setup guide", () => {
    assert.equal(CONNECT.guide.href, "/docs/console/connect");
  });
});
