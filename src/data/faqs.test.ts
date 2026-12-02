import { test } from "node:test";
import assert from "node:assert/strict";
import { buildFaqs, buildPricingFaqs, faqs, pricingFaqs } from "./faqs.ts";

const MONTHLY_PLAN_COPY =
  /\bPlus\b|\bPro\b|\bMax\b|monthly plan|plan credit|paid plans|overage|subscribe/i;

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
