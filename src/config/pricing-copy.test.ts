import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  alwaysOnCardCopy,
  autoPausedBrainExample,
  autoPausedBrainExampleSentence,
  billingLimits,
  billingMeter,
  billingSourcePhrase,
  buyCreditLink,
  CHECKOUT_SENTENCE,
  CLOUD_SERVICE_DESCRIPTION,
  compareStartPath,
  consoleStartLink,
  CREDIT_MINIMUM_SENTENCE,
  DEPLOYMENT_PLANNING,
  eightGbMonthEstimate,
  homeConsoleCard,
  homeFactoryCopy,
  homeMetaDescription,
  MEMBER_REVIEW_FOOTNOTE,
  BRING_YOUR_OWN_AGENT_SENTENCE,
  MONTHLY_PLAN_COPY,
  monthlyCapTerms,
  PAYMENT_METHOD_SENTENCE,
  START_PATH_NOTE,
  paygCardCopy,
  planCards,
  plansSectionCopy,
  PRICE_CURRENCY_SENTENCE,
  pricingHeroStats,
  pricingPageDescription,
  shortSessionCharge,
  shortSessionExample,
  supportStartPath,
} from "./pricing-copy.ts";
import { LEGAL_LINKS, LEGAL_NAME, OFFERING_URLS } from "./offerings.ts";

const readSource = (rel: string) =>
  readFileSync(new URL(`../${rel}`, import.meta.url), "utf8");

test("the short-session example follows the ledger rounding for compute segments and started storage hours", () => {
  assert.deepEqual(shortSessionCharge(), {
    computeMicros: 11400,
    storageMicros: 7000,
    totalMicros: 18400,
  });
  assert.match(shortSessionExample(), /= \$0\.0114 compute, plus \$0\.0070 storage for the started hour, \$0\.0184 in total\./);
});

test("the 8 GB estimate names $55.04 for 730 hours and the capped $56.00 for a 744-hour month", () => {
  assert.equal(
    eightGbMonthEstimate(),
    "An 8 GB node that runs without a stop costs $55.04 for 730 hours and $56.00 for a 31-day month (744 hours), because running charges stop at $56 per UTC month.",
  );
});

test("the monthly ceiling terms name the eligible size, the rate, the ceiling, and the separate charges", () => {
  assert.equal(
    monthlyCapTerms(),
    "A persistent 8 GB node (4 vCPU) bills $0.0754/hr, up to $56 per UTC month for running charges: compute plus the included 25 GB disk. Extra disk ($0.14/GB-month) and paused storage ($0.14/GB-month warm, $0.05 cold) bill separately. Disposable nodes and other sizes have no ceiling.",
  );
  for (const monthlyPlans of [false, true]) {
    const card = paygCardCopy(monthlyPlans);
    assert.ok(
      card.bullets.includes(
        "8 GB nodes: $0.0754/hr, up to $56 per UTC month for running charges",
      ),
    );
    assert.match(card.capNote, /^Extra disk \(\$0\.14\/GB-month\) and paused storage/);
  }
  assert.deepEqual(
    billingLimits().find((limit) => limit.term === "Ceiling"),
    {
      term: "Ceiling",
      detail:
        "Persistent 8 GB: running charges stop at $56 per UTC month.",
    },
  );
});

test("the billing meter and limits state the three node states and three limits", () => {
  assert.deepEqual(billingMeter(false), [
    { term: "Queued, building, failed", value: "$0" },
    {
      term: "Running",
      value: "from $0.0301/hr",
      note: "Compute per second, 60s minimum. Included disk per started hour.",
    },
    {
      term: "Paused",
      value: "3 free days",
      note: "Running charge stops; disk kept. Per paid node each UTC month, then $0.14/GB-month warm, $0.05 cold.",
    },
  ]);
  assert.deepEqual(billingLimits(), [
    {
      term: "Ceiling",
      detail:
        "Persistent 8 GB: running charges stop at $56 per UTC month.",
    },
    {
      term: "Auto top-up limit",
      detail: "Set a monthly limit. At the limit, top-ups stop.",
    },
    {
      term: "Spend alerts",
      detail:
        "Each org admin and verified billing account manager gets an email when the balance covers less than 24h of spend, and when auto top-up reaches its monthly limit.",
    },
    {
      term: "Grace window",
      detail: "Below zero: 24h grace, then paid nodes pause.",
    },
    { term: "Extra disk", detail: "$0.14/GB-month, 10 GB steps to 500 GB." },
    {
      term: "Auto-pause",
      detail:
        "Idle nodes pause after 30 min by default; paid nodes set 5–1,440 min or off. An agent process keeps a node awake. Up to 3 paused nodes per org.",
    },
    {
      term: "Wake on request",
      detail:
        "Opt in per node. A signed-in operator wakes a paused node from its terminal address, except from cold storage.",
    },
  ]);
});

test("the auto-paused brain example computes the always-on, running, and paused disk figures", () => {
  assert.deepEqual(autoPausedBrainExample(), {
    label: "4 GB",
    runningHours: 120,
    pausedHours: 610,
    freePausedDays: 3,
    alwaysOnUsd: 32.85,
    autoPausedUsd: 7.98,
    runningUsd: 5.4,
    pausedDiskUsd: 2.58,
  });
  assert.equal(
    autoPausedBrainExampleSentence(),
    "Example: a 4 GB brain that never pauses costs $32.85 a month. With auto-pause and 120 running hours, it costs $7.98: $5.40 running plus $2.58 paused disk after 3 free paused days.",
  );
});

test("the plan copy states the trial, the seat line, and the member review footnote", () => {
  for (const monthlyPlans of [false, true]) {
    assert.equal(
      planCards(monthlyPlans)[0].summary,
      "Try before you buy: prove the value on your own work. No card needed.",
    );
    assert.equal(
      paygCardCopy(monthlyPlans).bullets[1],
      "No per-seat fee: invite your whole team free, one shared wallet",
    );
  }
  assert.equal(
    MEMBER_REVIEW_FOOTNOTE,
    "Each member needs Console access: a short access review, or $25 or more of prepaid credit in their personal space.",
  );
});

test("one start path: a short review, the free hours, then a card and the minimum credit", () => {
  assert.deepEqual(consoleStartLink(), {
    href: "https://console.mifune.dev",
    label: "Start free",
  });
  assert.equal(planCards(false)[0].cta, "Start free");
  assert.equal(planCards(false)[0].name, "Free tier");
  assert.equal(
    START_PATH_NOTE,
    "Short review: a closed-beta application about how you plan to use the Console. Then 12 free hours. When they run out, add a payment method and buy credit from $10. To skip the review, buy $25 or more of prepaid credit. This way includes no free hours.",
  );
  assert.deepEqual(buyCreditLink(), {
    href: consoleStartLink().href,
    label: "Add a payment method and buy credit",
  });
  assert.equal(
    PAYMENT_METHOD_SENTENCE,
    "Adding a payment method ends free-hour use; removing it returns you to the free hours left. During evaluation, admins can grant extra credit and nodes on request.",
  );
  for (const monthlyPlans of [false, true]) {
    for (const line of allCopy(monthlyPlans)) {
      assert.doesNotMatch(line, /Free Beta|no review|[Oo]pen (paid )?sign-up/, line);
    }
  }
});

test("the home factory band leads with a concise lights-out software factory pitch", () => {
  assert.equal(
    homeFactoryCopy().lead,
    "A lights-out cloud software factory. Right-size each machine, auto-pause idle compute, and bring your own subscription.",
  );
});

test("the home factory call to action uses the free-tier label and the Console URL", () => {
  assert.deepEqual(homeFactoryCopy().cta, {
    href: "https://console.mifune.dev",
    label: planCards(false)[0].cta,
  });
});

test("the home factory band pins its heading, three roles, harness strip, and docs links", () => {
  assert.deepEqual(homeFactoryCopy(), {
    eyebrow: "Mifune Console",
    heading: "One brain plans. Hands do the work.",
    lead: "A lights-out cloud software factory. Right-size each machine, auto-pause idle compute, and bring your own subscription.",
    commandsHeading: "Five commands with the docker provider",
    commands: [
      {
        command: "agro node create --provider docker --name agro-hand",
        caption: "Create a hand for your repositories.",
      },
      {
        command: "agro node destroy agro-base --provider docker --yes",
        caption: "Destroy a base, a node made with --profile base for one build and test run.",
      },
      {
        command: "agro node pause agro-hand --provider docker",
        caption: "Pause the hand to stop its compute. The disk stays.",
      },
      {
        command: "agro node fork agro-hand --provider docker --name agro-hand-2",
        caption: "Fork the paused hand. A docker fork needs a stopped source.",
      },
      {
        command: "agro node resume agro-hand --provider docker",
        caption: "Resume the hand. Its disk is as you left it.",
      },
    ],
    commandsClose:
      "Pause a hand to stop its compute, fork it into a second hand, and resume it when you need it again.",
    roles: [
      {
        step: "01",
        title: "Brain",
        badge: "4 GB+ RAM · Auto-pause",
        description:
          "Persistent workspace with a browser editor. Agents keep running after you close your laptop.",
        highlights: [
          "Bring your own subscription or API key",
          "Auto-pauses idle compute",
        ],
      },
      {
        step: "02",
        title: "Hands",
        badge: "2 GB–64 GB RAM · Forkable",
        description:
          "Isolated nodes for builds, dev, and prod. Heavy work runs on hands so the brain stays free to plan.",
        highlights: [
          "Pause, resume, or fork anytime",
          "Multiple repos per hand",
        ],
      },
      {
        step: "03",
        title: "Ship",
        badge: "Custom domains · No seat fee",
        description:
          "Control from the brain or laptop. Share with your team and publish live apps.",
        highlights: [
          "Publish apps on your own domain",
          "Monthly cap and spend alerts",
        ],
      },
    ],
    harnessesLabel: "Works with your harness",
    harnessesMoreLabel: "+5 more harnesses",
    harnessesMoreHref: "/docs/agro/harnesses/overview",
    links: [
      { href: "/docs/agro/intro", label: "Read the AGRO docs" },
      { href: "/docs/console/nodes#brain-and-hands", label: "Brain and hands docs" },
      { href: "/pricing#billing-mechanics-heading", label: "Budget controls" },
    ],
    cta: { href: "https://console.mifune.dev", label: planCards(false)[0].cta },
  });
});

test("the home factory command strip pins five agro node commands with the docker provider", () => {
  const { commands } = homeFactoryCopy();
  assert.deepEqual(
    commands.map((step) => step.command),
    [
      "agro node create --provider docker --name agro-hand",
      "agro node destroy agro-base --provider docker --yes",
      "agro node pause agro-hand --provider docker",
      "agro node fork agro-hand --provider docker --name agro-hand-2",
      "agro node resume agro-hand --provider docker",
    ],
  );
  for (const { command, caption } of commands) {
    assert.ok(command.startsWith("agro node "), command);
    assert.match(command, /--provider docker\b/, command);
    assert.ok(caption.length > 0, command);
  }
  const positionals = (command: string) =>
    command
      .split(" ")
      .slice(3)
      .filter((token, i, tokens) => !token.startsWith("-") && !["--provider", "--name"].includes(tokens[i - 1]));
  for (const [verb, expected] of [
    ["create", []],
    ["fork", ["agro-hand"]],
  ] as const) {
    const command = commands.find((step) => step.command.startsWith(`agro node ${verb} `))!.command;
    assert.match(command, / --name [a-z0-9-]+/, command);
    assert.deepEqual(positionals(command), expected, command);
  }
  assert.match(commands[3].caption, /docker fork needs a stopped source/);
});

test("the home factory command strip shows no unshipped app or domain verb", () => {
  const copy = homeFactoryCopy();
  const text = [copy.commandsHeading, copy.commandsClose, ...copy.commands.flatMap((step) => [step.command, step.caption])].join("\n");
  assert.doesNotMatch(text, /agro (app|domain)\b|promote|Eight steps/i);
});

test("services deployment planning pins its text and proof links", () => {
  assert.deepEqual(DEPLOYMENT_PLANNING, {
    title: "Deployment planning",
    description:
      "Plan your brain, hands, node sizes, auto-pause settings, apps, and custom domains for your workflow and budget.",
    links: [
      { href: "/docs/console/nodes#brain-and-hands", label: "Brain and hands docs" },
      { href: "/docs/console/nodes#lifecycle", label: "Node lifecycle docs" },
    ],
  });
});

test("the cloud service schema description names brain, hands, and auto-pause", () => {
  assert.equal(
    CLOUD_SERVICE_DESCRIPTION,
    "A managed AGRO workspace for coding agents: a brain plans, hands run the work, idle nodes auto-pause.",
  );
  const schemaSource = readFileSync(
    new URL("../lib/schema.ts", import.meta.url),
    "utf8",
  );
  const cloudService = schemaSource.slice(
    schemaSource.indexOf("export function cloudServiceSchema"),
  );
  assert.match(
    cloudService.slice(0, cloudService.indexOf("\n}\n")),
    /description: CLOUD_SERVICE_DESCRIPTION,/,
  );
});

test("the pricing description names auto-pause and the seat line after the first sentence", () => {
  assert.equal(
    pricingPageDescription(false),
    "Mifune Console nodes run on a dedicated VM from $0.0301/hr with included disk, and compute bills per second. Idle nodes auto-pause, and there is no per-seat fee. Start on the free tier (short access review, 12 free hours), then scale from a solo developer to a team, agency, or org with Pay-As-You-Go packs from $10 — shared org credit, no monthly commitment. To skip the review, buy $25 or more of prepaid credit. This way includes no free hours. AI usage is not included — sign in to each agent CLI with your own account. Or self-host the Apache-2.0 licensed project yourself.",
  );
});

function allCopy(monthlyPlans: boolean): string[] {
  const alwaysOn = alwaysOnCardCopy();
  return [
    CHECKOUT_SENTENCE,
    CREDIT_MINIMUM_SENTENCE,
    pricingPageDescription(monthlyPlans),
    ...pricingHeroStats(monthlyPlans).flatMap((stat) => [stat.value, stat.label]),
    ...Object.values(homeConsoleCard(monthlyPlans)),
    homeMetaDescription(monthlyPlans),
    billingSourcePhrase(monthlyPlans),
    ...Object.values(plansSectionCopy(monthlyPlans)),
    ...planCards(monthlyPlans).flatMap((card) => [
      card.eyebrow,
      card.name,
      card.summary,
      card.cta,
      ...card.bullets,
    ]),
    ...Object.values(paygCardCopy(monthlyPlans)).flat(),
    alwaysOn.eyebrow,
    alwaysOn.heading,
    alwaysOn.summary,
    alwaysOn.regionLabel,
    alwaysOn.cta.label,
    ...alwaysOn.tiers.flatMap((tier) => [
      tier.label,
      tier.specsSummary,
      tier.price,
      tier.cadence,
      tier.comparison,
      ...(tier.capNote ? [tier.capNote] : []),
    ]),
    ...alwaysOn.disclosures,
    ...billingMeter(monthlyPlans).flatMap((step) => Object.values(step)),
    ...billingLimits().flatMap((limit) => Object.values(limit)),
    supportStartPath(monthlyPlans),
    compareStartPath(monthlyPlans),
    START_PATH_NOTE,
    buyCreditLink().label,
  ];
}

test("the support start path names the review, the starter hours, and the minimum top-up for both flag states", () => {
  assert.equal(
    supportStartPath(false),
    "No Console account? Start free. Short access review, no card: 12 free hours. Then prepaid Pay-As-You-Go credit from $10. To skip the review, buy $25 or more of prepaid credit. This way includes no free hours.",
  );
  assert.equal(
    supportStartPath(true),
    "No Console account? Start free. Short access review, no card: 12 free hours. Then a monthly plan or Pay-As-You-Go, top-ups from $10. To skip the review, buy $25 or more of prepaid credit. This way includes no free hours.",
  );
});

test("the compare start path names the review, the starter hours, and the minimum top-up for both flag states", () => {
  assert.equal(
    compareStartPath(false),
    "Short access review, no card: 12 free hours. Then prepaid Pay-As-You-Go credit from $10. To skip the review, buy $25 or more of prepaid credit. This way includes no free hours.",
  );
  assert.equal(
    compareStartPath(true),
    "Short access review, no card: 12 free hours. Then a monthly plan or Pay-As-You-Go, top-ups from $10. To skip the review, buy $25 or more of prepaid credit. This way includes no free hours.",
  );
});

test("with monthly plans off, pricing copy shows only the free tier and Pay-As-You-Go", () => {
  assert.deepEqual(
    planCards(false).map((card) => card.id),
    ["free-tier"],
  );
  for (const line of allCopy(false)) {
    assert.doesNotMatch(line, MONTHLY_PLAN_COPY, line);
  }
  assert.deepEqual(homeConsoleCard(false), {
    summary:
      "Mifune runs dedicated VMs for your agents, and idle nodes pause. Try it on your own work first: 12 free hours, no card.",
    price: "Then prepaid Pay-As-You-Go credit from $10, nodes from $0.0301/hr.",
  });
  assert.deepEqual(pricingHeroStats(false), [
    { value: "$0", label: "Free tier, 12 free hours, no card" },
    { value: "$0.0301/hr", label: "Hourly Pay-As-You-Go, auto-pauses idle" },
    { value: "$10", label: "Smallest pack with access. Credit never expires" },
  ]);
  assert.equal(
    homeMetaDescription(false),
    "Coding-agent workspaces: a brain plans, hands run the work, idle nodes auto-pause. Self-host AGRO (Apache-2.0), or use the Mifune Console: start free, then prepaid Pay-As-You-Go credit from $10.",
  );
  assert.match(paygCardCopy(false).eyebrow, /^Recommended/);
  assert.equal(billingSourcePhrase(false), "your Pay-As-You-Go balance");
});

test("the monthly plan guard catches Mifune subscriptions and allows your own subscription", () => {
  for (const line of [
    "Subscribe to Pro",
    "a monthly subscription",
    "Subscription plans",
    "subscription",
  ]) {
    assert.match(line, MONTHLY_PLAN_COPY, line);
  }
  for (const line of [
    "Bring your own subscription or API key",
    BRING_YOUR_OWN_AGENT_SENTENCE,
    "Agents on the brain and hands use your own subscription or API key with the [harness you choose](/docs/agro/harnesses/overview).",
    "A brain node runs the orchestrator agent on your own subscription or API key and creates disposable or persistent hand nodes with a scoped token, so heavy work does not starve the brain.",
  ]) {
    assert.doesNotMatch(line, MONTHLY_PLAN_COPY, line);
  }
});

test("with monthly plans on, pricing copy matches the monthly plan lineup", () => {
  assert.deepEqual(
    planCards(true).map((card) => card.id),
    ["free-tier", "plus", "pro", "max"],
  );
  assert.equal(planCards(true).find((card) => card.primary)?.id, "pro");
  assert.deepEqual(homeConsoleCard(true), {
    summary:
      "Mifune runs dedicated VMs for your agents, and idle nodes pause. Try it on your own work first: 12 free hours, no card.",
    price: "Then plans from $20/mo or Pay-As-You-Go from $10, nodes from $0.0301/hr.",
  });
  assert.deepEqual(pricingHeroStats(true).at(-1), {
    value: "$20/mo",
    label: "Plus plan credit",
  });
  assert.equal(
    homeMetaDescription(true),
    "Coding-agent workspaces: a brain plans, hands run the work, idle nodes auto-pause. Self-host AGRO (Apache-2.0), or use the Mifune Console: start free, then plans from $20/mo or Pay-As-You-Go from $10.",
  );
  assert.equal(
    pricingPageDescription(true),
    "Mifune Console nodes run on a dedicated VM from $0.0301/hr with included disk, and compute bills per second. Idle nodes auto-pause, and there is no per-seat fee. Start on the free tier (short access review, 12 free hours), pick a solo-developer monthly plan (Plus $20/mo, Pro $50/mo, Max $100/mo), or scale small teams, agencies, and orgs with Pay-As-You-Go packs from $10. To skip the review, buy $25 or more of prepaid credit. This way includes no free hours. AI usage is not included — sign in to each agent CLI with your own account. Or self-host the Apache-2.0 licensed project yourself.",
  );
  assert.equal(
    paygCardCopy(true).bullets.at(-1),
    "Also covers overage on any monthly plan",
  );
  assert.equal(billingMeter(true)[2].value, "7 free days (Pay-As-You-Go: 3)");
  assert.equal(
    billingSourcePhrase(true),
    "your plan credit or Pay-As-You-Go balance",
  );
});

test("alwaysOnCardCopy lists n4 and n8 tiers, break-even hours, and all pilot disclosures", () => {
  const copy = alwaysOnCardCopy();
  assert.deepEqual(
    copy.tiers.map((tier) => ({
      spec: tier.spec,
      price: tier.price,
      cadence: tier.cadence,
      breakEvenHours: tier.breakEvenHours,
    })),
    [
      { spec: "n4", price: "$25", cadence: "/mo", breakEvenHours: 556 },
      { spec: "n8", price: "$39", cadence: "/mo", breakEvenHours: 517 },
    ],
  );
  assert.match(copy.tiers[0].comparison, /~556h vs \$0\.0450\/hr/);
  assert.match(copy.tiers[1].comparison, /~517h vs \$0\.0754\/hr/);
  assert.match(copy.tiers[1].capNote ?? "", /\$56.*Pay-As-You-Go only/);

  const joined = [copy.eyebrow, copy.summary, copy.regionLabel, ...copy.disclosures].join("\n");
  assert.match(joined, /US East \(US-EAST-VA-1\)/);
  assert.match(joined, /UTC calendar proration.*1st at 00:00 UTC/);
  assert.match(joined, /\$0 in-place switch fee/);
  assert.match(joined, /Settled wallet funds only/);
  assert.match(joined, /Idle auto-pause is disabled.*no additional uptime SLA/);
  assert.match(joined, /No automatic hourly fallback.*requires migration/);
  assert.match(joined, /Intermittent-use workloads should stay on Pay-As-You-Go/);
  assert.match(joined, /\$56 per UTC month running cap on 8 GB \(n8\) nodes applies to Pay-As-You-Go only/);

  const section = plansSectionCopy(false, true);
  assert.match(section.eyebrow, /Free tier.*Pay-As-You-Go.*Always On/);
  assert.match(section.intro, /Always On/);
});

test("with Always On off, the plans section offers only the free tier and hourly Pay-As-You-Go", () => {
  assert.deepEqual(plansSectionCopy(false, false), {
    eyebrow: "Free tier · Pay-As-You-Go",
    heading: "Start free. Scale hourly.",
    intro:
      "Try the Console on the free tier, then prepay Pay-As-You-Go credit for hourly nodes.",
  });
  assert.deepEqual(plansSectionCopy(false), plansSectionCopy(false, false));
});

test("the credit copy states both minimums, the payment methods, and no added tax", () => {
  assert.equal(
    CREDIT_MINIMUM_SENTENCE,
    "With Console access, the smallest pack is $10. To skip the access review, the minimum is $25.",
  );
  assert.equal(
    CHECKOUT_SENTENCE,
    "Checkout adds no tax: you pay the listed amount. Pay with a card, Apple Pay, Google Pay, or Link. Apple Pay and Google Pay appear only on supported devices.",
  );
  for (const monthlyPlans of [false, true]) {
    assert.ok(paygCardCopy(monthlyPlans).bullets.includes(CREDIT_MINIMUM_SENTENCE));
  }
});

test("the footer links the Console legal pages and names the legal entity", () => {
  assert.deepEqual(LEGAL_LINKS, [
    { label: "Terms of service", href: "https://console.mifune.dev/legal/terms" },
    { label: "Privacy policy", href: "https://console.mifune.dev/legal/privacy" },
    { label: "Refund policy", href: "https://console.mifune.dev/legal/refunds" },
  ]);
  for (const { href } of LEGAL_LINKS) {
    assert.ok(href.startsWith(`${OFFERING_URLS.cloud}/legal/`), href);
  }
  assert.equal(LEGAL_NAME, "Mifune LLC");
  const footer = readSource("sections/FooterSection.tsx");
  assert.match(footer, /LEGAL_LINKS\.map/);
  assert.match(readSource("lib/schema.ts"), /legalName: LEGAL_NAME,/);
  assert.match(footer, /getFullYear\(\)\} \{LEGAL_NAME\}\. All rights reserved\./);
});

test("the pricing page states the currency once and links the refund policy and the free-tier terms", () => {
  assert.equal(PRICE_CURRENCY_SENTENCE, "All prices are in US dollars (USD).");
  const page = readSource("app/pricing/page.tsx");
  assert.equal(page.split("{PRICE_CURRENCY_SENTENCE}").length - 1, 1);
  assert.match(page, /<PolicyLinkAnchor link=\{refundPolicyLink\}/);
  assert.match(page, /<PolicyLinkAnchor link=\{freeTierTermsLink\}/);
  assert.equal(
    OFFERING_URLS.freeTierTerms,
    `${OFFERING_URLS.terms}#charges-and-metering`,
  );
});
