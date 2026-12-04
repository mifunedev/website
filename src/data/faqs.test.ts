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

test("the pricing FAQ states the n8 monthly ceiling terms", () => {
  const ceiling = buildPricingFaqs(false).find(
    (faq) => faq.question === "Is there a monthly ceiling?",
  );
  assert.ok(ceiling);
  for (const term of ["8 GB", "$0.0754/hr", "$56 per UTC month", "keeps running", "$0.14/GB-month", "$0.05 cold", "Disposable nodes and other sizes have no ceiling"]) {
    assert.ok(ceiling.answer.includes(term), term);
  }
});
