import { test } from "node:test";
import assert from "node:assert/strict";
import { buildFaqs, buildPricingFaqs, faqs, pricingFaqs } from "./faqs.ts";
import { MONTHLY_PLAN_COPY } from "../config/pricing-copy.ts";

test("default FAQs follow the disabled monthly plans flag", () => {
  assert.deepEqual(faqs, buildFaqs(false));
  assert.deepEqual(pricingFaqs, buildPricingFaqs(false));
});

test("with monthly plans off, FAQs never mention monthly plans", () => {
  for (const faq of [...buildFaqs(false), ...buildPricingFaqs(false)]) {
    assert.doesNotMatch(faq.question, MONTHLY_PLAN_COPY, faq.question);
    assert.doesNotMatch(faq.answer, MONTHLY_PLAN_COPY, faq.answer);
  }
  assert.ok(
    buildPricingFaqs(false).some(
      (faq) => faq.question === "How does Pay-As-You-Go credit work?",
    ),
  );
});

test("with monthly plans on, FAQs describe Plus, Pro, and Max", () => {
  const billing = buildPricingFaqs(true).find(
    (faq) => faq.question === "How does billing work?",
  );
  assert.ok(billing);
  assert.match(
    billing.answer,
    /Monthly plans \(Plus \$20, Pro \$50, Max \$100\)/,
  );
  assert.ok(
    buildPricingFaqs(true).some(
      (faq) =>
        faq.question ===
        "How do monthly plans and Pay-As-You-Go work together?",
    ),
  );
  assert.match(
    buildFaqs(true).at(-1)?.answer ?? "",
    /manual snapshots are available on paid plans/,
  );
  assert.equal(buildPricingFaqs(true).length, buildPricingFaqs(false).length);
});

const storyFaqs = {
  home: [
    {
      question: "What is a brain and hands setup?",
      answer:
        "A brain is a persistent Console node that runs your orchestrator agent. It creates hand nodes for tasks; a hand is disposable or keeps your projects. Its token acts only on your hands. The agro CLI creates both with agro node create; for a Docker brain, add --provider docker --profile brain on the host.",
    },
  ],
  pricing: [
    {
      question: "How do I control spend?",
      answer:
        "Credit is prepaid. Idle nodes auto-pause after 30 minutes by default. Auto top-up takes a monthly limit. Spend alerts email each org admin and verified billing account manager when the balance covers less than 24 hours of spend, and when auto top-up reaches its monthly limit. Only a persistent 8 GB node has a monthly ceiling.",
    },
    {
      question: "Can my team try it first?",
      answer:
        "One member tries the free hours in a personal space. Then your org pays per node, with no per-seat fee.",
    },
  ],
};

for (const monthlyPlans of [false, true]) {
  test(`the story FAQs hold the spec text (monthly plans ${monthlyPlans ? "on" : "off"})`, () => {
    for (const faq of storyFaqs.home) {
      assert.deepEqual(
        buildFaqs(monthlyPlans).find((entry) => entry.question === faq.question),
        faq,
      );
    }
    for (const faq of storyFaqs.pricing) {
      assert.deepEqual(
        buildPricingFaqs(monthlyPlans).find(
          (entry) => entry.question === faq.question,
        ),
        faq,
      );
    }
  });
}

test("the story FAQs stay out of the other FAQ", () => {
  const homeQuestions = buildFaqs(false).map((faq) => faq.question);
  const pricingQuestions = buildPricingFaqs(false).map((faq) => faq.question);
  for (const faq of storyFaqs.home) {
    assert.ok(!pricingQuestions.includes(faq.question), faq.question);
  }
  for (const faq of storyFaqs.pricing) {
    assert.ok(!homeQuestions.includes(faq.question), faq.question);
  }
});

test("the pricing FAQ states the n8 monthly ceiling terms", () => {
  const ceiling = buildPricingFaqs(false).find(
    (faq) => faq.question === "Is there a monthly ceiling?",
  );
  assert.ok(ceiling);
  for (const term of ["8 GB", "$0.0754/hr", "$56 per UTC month", "$0.14/GB-month", "$0.05 cold", "Disposable nodes and other sizes have no ceiling"]) {
    assert.ok(ceiling.answer.includes(term), term);
  }
  assert.ok(!ceiling.answer.includes("keeps running"));
});

test("the pricing FAQ states SSH gateway enrollment and private-network rules", () => {
  const sshKeyFaq = buildPricingFaqs(false).find(
    (faq) => faq.question === "Do I need an SSH key?",
  );
  assert.ok(sshKeyFaq);
  assert.match(sshKeyFaq.answer, /SSH key is optional for free nodes/i);
  assert.match(sshKeyFaq.answer, /ssh ssh\.mifune\.dev/);
  assert.match(sshKeyFaq.answer, /\/auth\/ssh-key/);
  assert.match(sshKeyFaq.answer, /private network with no public IPv4/);
  assert.match(sshKeyFaq.answer, /Brain-to-Hand SSH/);
});

test("the pricing FAQ covers Always On vs PAYG break-even and intermittent use", () => {
  for (const monthlyPlans of [false, true]) {
    const alwaysOn = buildPricingFaqs(monthlyPlans, true).find(
      (faq) =>
        faq.question === "When should I choose Always On vs Pay-As-You-Go?",
    );
    assert.ok(alwaysOn);
    for (const term of [
      "~556",
      "~517",
      "$25/mo",
      "$39/mo",
      "US-EAST-VA-1",
      "intermittent",
      "Pay-As-You-Go",
    ]) {
      assert.ok(alwaysOn.answer.includes(term), term);
    }
    if (!monthlyPlans) {
      assert.doesNotMatch(alwaysOn.question, MONTHLY_PLAN_COPY);
      assert.doesNotMatch(alwaysOn.answer, MONTHLY_PLAN_COPY);
    }
  }
});

test("with Always On off, no FAQ mentions Always On", () => {
  for (const faq of [...faqs, ...pricingFaqs]) {
    assert.doesNotMatch(`${faq.question} ${faq.answer}`, /always on/i, faq.question);
  }
});

test("the FAQs state both ways in and both credit minimums", () => {
  const bypass = "To skip the review, buy $25 or more of prepaid credit. This way includes no free hours.";
  const answerTo = (list: typeof faqs, question: string) =>
    list.find((faq) => faq.question === question)?.answer ?? "";
  assert.ok(answerTo(faqs, "How do I start?").includes(bypass));
  const card = answerTo(pricingFaqs, "Do I need a card to start?");
  assert.ok(card.includes(bypass));
  assert.match(card, /A declined or revoked account cannot skip the review\./);
  const credit = answerTo(pricingFaqs, "How does Pay-As-You-Go credit work?");
  assert.match(credit, /the smallest pack is \$10\. To skip the access review, the minimum is \$25\./);
  assert.match(credit, /Checkout adds no tax: you pay the listed amount\./);
});
