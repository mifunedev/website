import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LLM_TXT_CONTENT, LLM_TXT_PATH } from "./generate-llm-txt.mjs";
import {
  AUTO_PAUSE_DEFAULT_IDLE_MINUTES,
  LOW_BALANCE_WARNING_HOURS,
  PAID_IDLE_MINUTES_MAX,
  PAUSED_NODE_CAP_PER_ORG,
} from "../src/config/cloud-pricing.ts";
import { monthlyPlansEnabled } from "../src/config/features.ts";
import { MONTHLY_PLAN_COPY } from "../src/config/pricing-copy.ts";

const committed = readFileSync(LLM_TXT_PATH, "utf8");

test("committed llm.txt matches the generator output", () => {
  assert.equal(
    committed,
    LLM_TXT_CONTENT,
    "public/llm.txt is stale; run node scripts/generate-llm-txt.mjs",
  );
});

test("llm.txt follows the monthly plans flag", () => {
  if (monthlyPlansEnabled()) return;
  const match = committed.match(MONTHLY_PLAN_COPY);
  assert.equal(match, null, `public/llm.txt contains monthly plan copy: ${match?.[0]}`);
  assert.match(committed, /prepaid pay-as-you-go \(PAYG\) wallet/);
  assert.match(committed, /a negative balance starts a 24-hour grace window/);
});

test("llm.txt states auto-pause and brain and hands", () => {
  const autoPause = `Auto-pause is on by default: an idle node pauses after ${AUTO_PAUSE_DEFAULT_IDLE_MINUTES} minutes; paid nodes set up to ${PAID_IDLE_MINUTES_MAX.toLocaleString("en-US")} minutes or off; an org holds at most ${PAUSED_NODE_CAP_PER_ORG} paused nodes. Wake on request is opt-in per node. Spend alerts: each org admin and each verified billing account manager gets an email when the balance covers less than ${LOW_BALANCE_WARNING_HOURS} hours of spend, and when auto top-up reaches its monthly limit.`;
  const brainAndHands =
    "Brain and hands: a lights-out software factory in the cloud. A brain node runs the orchestrator agent on your own subscription or API key and creates disposable or persistent hand nodes with a scoped token, so heavy work does not starve the brain. On the brain, a supervisor agent gives each task its own advisor tab, checks progress with bounded monitors, and directs a compaction at a clean seam when the context of an advisor fills, and one brain can act as the operator for the supervisor of another brain. A persistent hand holds many projects at ~/projects/<owner>/<repo>, and you can pause, resume, or fork it. A typical journey: build an MVP on a hand as your dev environment and serve it as an app, fork it into a prod hand, set up your own CI/CD, promote the app to the prod hand and publish it on your own custom domain, and move parts to managed services after light traction. Control hands from the brain or a laptop, and share them across your org. No per-seat fee: invite your whole team free, one shared wallet.";
  assert.equal(
    autoPause,
    "Auto-pause is on by default: an idle node pauses after 30 minutes; paid nodes set up to 1,440 minutes or off; an org holds at most 3 paused nodes. Wake on request is opt-in per node. Spend alerts: each org admin and each verified billing account manager gets an email when the balance covers less than 24 hours of spend, and when auto top-up reaches its monthly limit.",
  );
  for (const [label, content] of [
    ["LLM_TXT_CONTENT", LLM_TXT_CONTENT],
    ["public/llm.txt", committed],
  ]) {
    assert.ok(content.includes(`\n${autoPause}\n${brainAndHands}\n`), `${label} lacks the auto-pause and brain and hands lines`);
  }
});

test("llm.txt states one start path: a short review, the free hours, then a card and the minimum credit", () => {
  for (const [label, content] of [
    ["LLM_TXT_CONTENT", LLM_TXT_CONTENT],
    ["public/llm.txt", committed],
  ]) {
    assert.doesNotMatch(content, /Free Beta|sends no alert|no review/i, label);
    assert.ok(
      content.includes(
        "Every account, free or paid, starts through one short access review. When the starter allowance runs out, add a payment method and buy at least 10 USD of credit. Adding a payment method ends free-hour use; removing it returns you to the free hours left. During evaluation, admins can grant extra credit and nodes on request.",
      ),
      label,
    );
  }
});

test("llm.txt does not disclose the internal margin target", () => {
  for (const [label, content] of [
    ["LLM_TXT_CONTENT", LLM_TXT_CONTENT],
    ["public/llm.txt", committed],
  ]) {
    assert.doesNotMatch(content, /\d+\s*%-net/i, `${label} contains a %-net margin target`);
    assert.doesNotMatch(content, /net pricing/i, `${label} contains net pricing copy`);
  }
});
