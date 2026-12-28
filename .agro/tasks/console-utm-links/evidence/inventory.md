# Console link inventory

```text
source inventory at 63721532bbbd268526112c34c01420c3749b010b

$ git grep -nE "OFFERING_URLS\.(cloud|terms|freeTierTerms|privacy|refunds)|LEGAL_LINKS|consoleStartLink|buyCreditLink|checkoutUrl\(" HEAD -- src
HEAD:src/app/blog/page.tsx:10:import { consoleStartLink } from "@/config/pricing-copy";
HEAD:src/app/blog/page.tsx:119:              <ConsoleStartButton link={consoleStartLink()} />
HEAD:src/app/docs/[[...slug]]/page.tsx:76:                  href={OFFERING_URLS.cloud}
HEAD:src/app/docs/layout.tsx:18:          { text: "Open Console", url: OFFERING_URLS.cloud, external: true },
HEAD:src/app/pricing/compare/page.tsx:17:import { consoleStartLink } from "@/config/pricing-copy";
HEAD:src/app/pricing/compare/page.tsx:135:              <ConsoleStartButton link={consoleStartLink()} />
HEAD:src/app/pricing/page.tsx:43:  buyCreditLink,
HEAD:src/app/pricing/page.tsx:44:  consoleStartLink,
HEAD:src/app/pricing/page.tsx:120:  href: OFFERING_URLS.freeTierTerms,
HEAD:src/app/pricing/page.tsx:125:  href: OFFERING_URLS.refunds,
HEAD:src/app/pricing/page.tsx:250:        href={OFFERING_URLS.cloud}
HEAD:src/app/pricing/page.tsx:301:              link={buyCreditLink()}
HEAD:src/app/pricing/page.tsx:549:                <ConsoleStartButton link={consoleStartLink()} />
HEAD:src/app/services/page.tsx:20:  consoleStartLink,
HEAD:src/app/services/page.tsx:94:  const startLink = consoleStartLink();
HEAD:src/app/services/page.tsx:173:                  href={OFFERING_URLS.cloud}
HEAD:src/components/buttons/RegisterButton.tsx:26:      href={OFFERING_URLS.cloud}
HEAD:src/components/consent/AnalyticsConsent.tsx:118:                href={OFFERING_URLS.privacy}
HEAD:src/components/nav/TopNavBar.tsx:134:              href={OFFERING_URLS.cloud}
HEAD:src/components/nav/TopNavBar.tsx:221:                    href={OFFERING_URLS.cloud}
HEAD:src/components/pricing/CompareTable.tsx:9:  buyCreditLink,
HEAD:src/components/pricing/CompareTable.tsx:10:  consoleStartLink,
HEAD:src/components/pricing/CompareTable.tsx:235:  const startUrl = checkoutUrl(OFFERING_URLS.cloud, selected.id);
HEAD:src/components/pricing/CompareTable.tsx:308:          {consoleStartLink().label}
HEAD:src/components/pricing/CompareTable.tsx:312:        <ConsoleStartButton link={buyCreditLink()} variant="secondary" />
HEAD:src/components/pricing/FleetCalculator.tsx:27:import { billingSourcePhrase, buyCreditLink } from "@/config/pricing-copy";
HEAD:src/components/pricing/FleetCalculator.tsx:657:          <ConsoleStartButton link={buyCreditLink()} variant="primary" />
HEAD:src/config/offerings.ts:19:export const LEGAL_LINKS = [
HEAD:src/config/offerings.ts:20:  { label: "Terms of service", href: OFFERING_URLS.terms },
HEAD:src/config/offerings.ts:21:  { label: "Privacy policy", href: OFFERING_URLS.privacy },
HEAD:src/config/offerings.ts:22:  { label: "Refund policy", href: OFFERING_URLS.refunds },
HEAD:src/config/pricing-copy.test.ts:11:  buyCreditLink,
HEAD:src/config/pricing-copy.test.ts:14:  consoleStartLink,
HEAD:src/config/pricing-copy.test.ts:36:import { LEGAL_LINKS, LEGAL_NAME, OFFERING_URLS } from "./offerings.ts";
HEAD:src/config/pricing-copy.test.ts:163:  assert.deepEqual(consoleStartLink(), {
HEAD:src/config/pricing-copy.test.ts:173:  assert.deepEqual(buyCreditLink(), {
HEAD:src/config/pricing-copy.test.ts:174:    href: consoleStartLink().href,
HEAD:src/config/pricing-copy.test.ts:391:    buyCreditLink().label,
HEAD:src/config/pricing-copy.test.ts:530:  assert.deepEqual(LEGAL_LINKS, [
HEAD:src/config/pricing-copy.test.ts:535:  for (const { href } of LEGAL_LINKS) {
HEAD:src/config/pricing-copy.test.ts:536:    assert.ok(href.startsWith(`${OFFERING_URLS.cloud}/legal/`), href);
HEAD:src/config/pricing-copy.test.ts:540:  assert.match(footer, /LEGAL_LINKS\.map/);
HEAD:src/config/pricing-copy.test.ts:552:    OFFERING_URLS.freeTierTerms,
HEAD:src/config/pricing-copy.test.ts:553:    `${OFFERING_URLS.terms}#charges-and-metering`,
HEAD:src/config/pricing-copy.ts:431:    cta: consoleStartLink(),
HEAD:src/config/pricing-copy.ts:532:export function consoleStartLink(): CopyLink {
HEAD:src/config/pricing-copy.ts:533:  return { href: OFFERING_URLS.cloud, label: freeTierCard.cta };
HEAD:src/config/pricing-copy.ts:536:export function buyCreditLink(): CopyLink {
HEAD:src/config/pricing-copy.ts:538:    href: OFFERING_URLS.cloud,
HEAD:src/config/pricing-copy.ts:705:      href: OFFERING_URLS.cloud,
HEAD:src/lib/analytics-events.test.ts:49:  const link = checkoutUrl(CONSOLE_URL, "node-8gb-744h");
HEAD:src/lib/analytics-events.test.ts:63:    checkoutUrl(CONSOLE_URL, "brain-4gb-730h-plus-hands-150h"),
HEAD:src/lib/analytics-events.test.ts:67:    checkoutUrl("https://console.mifune.dev/sign-in", "hand-4gb-50h"),
HEAD:src/lib/analytics-events.test.ts:74:    checkoutUrl(CONSOLE_URL, "Brain 4GB&x=1"),
HEAD:src/lib/analytics-events.ts:61:export function checkoutUrl(consoleUrl: string, scenarioId: string): string {
HEAD:src/lib/schema.ts:81:    url: OFFERING_URLS.cloud,
HEAD:src/sections/CTASection.tsx:9:import { compareStartPath, consoleStartLink } from "@/config/pricing-copy";
HEAD:src/sections/CTASection.tsx:100:                  link={consoleStartLink()}
HEAD:src/sections/FAQSection.tsx:32:    href: OFFERING_URLS.cloud,
HEAD:src/sections/FAQSection.tsx:68:    { label: "Mifune Console", href: OFFERING_URLS.cloud, external: true },
HEAD:src/sections/FAQSection.tsx:83:    { label: "Open Console", href: OFFERING_URLS.cloud, external: true },
HEAD:src/sections/FAQSection.tsx:106:    { label: "Open Console", href: OFFERING_URLS.cloud, external: true },
HEAD:src/sections/FAQSection.tsx:116:    { label: "Refund policy", href: OFFERING_URLS.refunds, external: true },
HEAD:src/sections/FAQSection.tsx:117:    { label: "Open Console", href: OFFERING_URLS.cloud, external: true },
HEAD:src/sections/FooterSection.tsx:6:import { LEGAL_LINKS, LEGAL_NAME, OFFERING_URLS } from "@/config/offerings";
HEAD:src/sections/FooterSection.tsx:37:                  href={OFFERING_URLS.cloud}
HEAD:src/sections/FooterSection.tsx:141:              {LEGAL_LINKS.map((link) => (
HEAD:src/sections/HeroSection.tsx:19:  consoleStartLink,
HEAD:src/sections/HeroSection.tsx:180:              <ConsoleStartButton link={consoleStartLink()} />

$ git grep -nI "console\.mifune\.dev" HEAD -- src content posts public scripts README.md .example.env
HEAD:content/docs/console/api-tokens.md:52:curl -H "Authorization: Bearer <token>" https://console.mifune.dev/api/nodes
HEAD:content/docs/console/connect.md:153:2. If your SSH key is not enrolled, the gateway prints a link to `https://console.mifune.dev/auth/ssh-key`. The link is valid for 5 minutes.
HEAD:content/docs/console/connect.md:222:- On the approval page `https://console.mifune.dev/auth/ssh-key`, select **Scoped key / Brain key (selected nodes only)**, then select the hands. This page only grants access.
HEAD:content/docs/console/free-tier.md:44:For the free-tier rules in the terms of service, read [Charges and metering](https://console.mifune.dev/legal/terms#charges-and-metering).
HEAD:content/docs/console/getting-started.md:11:1. Open [console.mifune.dev](https://console.mifune.dev) in your browser. The **Sign in** page opens.
HEAD:content/docs/index.md:9:Mifune operates each node for you. You create, open, and control your nodes in your browser. The Console runs at [console.mifune.dev](https://console.mifune.dev).
HEAD:content/docs/open-core.md:18:Mifune Console runs at [console.mifune.dev](https://console.mifune.dev).
HEAD:posts/four-words-multi-agent.md:84:- **Sandbox**: locally, AGRO uses a Docker container plus isolated git worktrees under `.worktrees/` for parallel tasks. On [Mifune Console](https://console.mifune.dev), each **Brain** or **Hands** node runs as a dedicated cloud VM ([Console nodes docs](/docs/console/nodes)).
HEAD:posts/run-agro-on-mifune-console.md:16:Open [Mifune Console](https://console.mifune.dev) and select **Continue with GitHub**. Your first GitHub sign-in creates your account. There is no separate sign-up form.
HEAD:posts/run-agro-on-mifune-console.md:108:The CLI uses `https://console.mifune.dev` by default. In CI, set `AGRO_CONSOLE_TOKEN` instead of signing in.
HEAD:posts/tokenmaxxing-openharness.md:70:AGRO is not an enterprise token-governance product, and this post is not a vendor ranking. AGRO is a per-repo developer harness that runs locally or on [Mifune Console](https://console.mifune.dev) Brain and Hands nodes—one isolated project workspace at a time. The useful question is not "which model wins?" The useful question is "which part of the workflow should carry the most expensive reasoning?"
HEAD:public/llm.txt:28:- Mifune Console: https://console.mifune.dev
HEAD:public/llms.txt:28:- Mifune Console: https://console.mifune.dev
HEAD:scripts/generate-llm-txt.mjs:111:- Mifune Console: https://console.mifune.dev
HEAD:src/config/offerings.ts:2:  cloud: "https://console.mifune.dev",
HEAD:src/config/offerings.ts:10:  terms: "https://console.mifune.dev/legal/terms",
HEAD:src/config/offerings.ts:12:    "https://console.mifune.dev/legal/terms#charges-and-metering",
HEAD:src/config/offerings.ts:13:  privacy: "https://console.mifune.dev/legal/privacy",
HEAD:src/config/offerings.ts:14:  refunds: "https://console.mifune.dev/legal/refunds",
HEAD:src/config/pricing-copy.test.ts:164:    href: "https://console.mifune.dev",
HEAD:src/config/pricing-copy.test.ts:197:    href: "https://console.mifune.dev",
HEAD:src/config/pricing-copy.test.ts:275:    cta: { href: "https://console.mifune.dev", label: planCards(false)[0].cta },
HEAD:src/config/pricing-copy.test.ts:531:    { label: "Terms of service", href: "https://console.mifune.dev/legal/terms" },
HEAD:src/config/pricing-copy.test.ts:532:    { label: "Privacy policy", href: "https://console.mifune.dev/legal/privacy" },
HEAD:src/config/pricing-copy.test.ts:533:    { label: "Refund policy", href: "https://console.mifune.dev/legal/refunds" },
HEAD:src/data/faqs.ts:99:      answer: `Open console.mifune.dev to start free after a short review (no card): ${freeTierOffer}, with ${FREE_TIER_PAUSED_RETENTION_DAYS}-day paused retention. When free hours run out, add a payment method and buy credit from $${TOP_UP_AMOUNTS_USD[0]} (nodes from ${formatHourlyUsd(fullHourUsd(entryPlan))}/hr; manual snapshots are available on ${monthlyPlans ? "paid plans" : "Pay-As-You-Go"}). Self-host via github.com/mifunedev/agro or mifune.dev/docs/agro/intro, or email support@mifune.dev for support.`,
HEAD:src/lib/analytics-events.test.ts:10:const CONSOLE_URL = "https://console.mifune.dev";
HEAD:src/lib/analytics-events.test.ts:64:    "https://console.mifune.dev/?src=compare&scenario=brain-4gb-730h-plus-hands-150h",
HEAD:src/lib/analytics-events.test.ts:67:    checkoutUrl("https://console.mifune.dev/sign-in", "hand-4gb-50h"),
HEAD:src/lib/analytics-events.test.ts:68:    "https://console.mifune.dev/sign-in?src=compare&scenario=hand-4gb-50h",
HEAD:src/lib/analytics-events.test.ts:75:    "https://console.mifune.dev/?src=compare",
HEAD:src/sections/FAQSection.tsx:31:    match: "console.mifune.dev",

rendered inventory: GET each sitemap URL of https://mifune.dev on 2026-12-28
columns: Console anchors, tagged Console anchors, page
8 0 https://mifune.dev
14 0 https://mifune.dev/pricing
8 0 https://mifune.dev/pricing/compare
7 0 https://mifune.dev/services
7 0 https://mifune.dev/blog
5 0 https://mifune.dev/socials
1 0 https://mifune.dev/docs/agro/agro-directory-layout
1 0 https://mifune.dev/docs/agro/configuration
1 0 https://mifune.dev/docs/agro/connecting
1 0 https://mifune.dev/docs/agro/contributing
1 0 https://mifune.dev/docs/agro/deployment-prebuilt-image
1 0 https://mifune.dev/docs/agro/hands-auto-pause
1 0 https://mifune.dev/docs/agro/harnesses/antigravity-cli
1 0 https://mifune.dev/docs/agro/harnesses/claude-code
1 0 https://mifune.dev/docs/agro/harnesses/codex
1 0 https://mifune.dev/docs/agro/harnesses/fx
1 0 https://mifune.dev/docs/agro/harnesses/grok-build
1 0 https://mifune.dev/docs/agro/harnesses/hermes
1 0 https://mifune.dev/docs/agro/harnesses/muse-code
1 0 https://mifune.dev/docs/agro/harnesses/openclaw
1 0 https://mifune.dev/docs/agro/harnesses/opencode
2 0 https://mifune.dev/docs/agro/harnesses/overview
1 0 https://mifune.dev/docs/agro/harnesses/pi-roam
1 0 https://mifune.dev/docs/agro/harnesses/pi
1 0 https://mifune.dev/docs/agro/harnesses/prime-agent
1 0 https://mifune.dev/docs/agro/harnesses/roder
1 0 https://mifune.dev/docs/agro/harnesses/t3code
1 0 https://mifune.dev/docs/agro/installation
1 0 https://mifune.dev/docs/agro/integrations/agent-browser
1 0 https://mifune.dev/docs/agro/integrations/debugmcp
1 0 https://mifune.dev/docs/agro/integrations/github
1 0 https://mifune.dev/docs/agro/integrations/herdr
1 0 https://mifune.dev/docs/agro/integrations/langfuse
1 0 https://mifune.dev/docs/agro/integrations/pi-fff
1 0 https://mifune.dev/docs/agro/integrations/slack
1 0 https://mifune.dev/docs/agro/integrations/sshd
1 0 https://mifune.dev/docs/agro/intro
1 0 https://mifune.dev/docs/agro/lifecycle-commands
1 0 https://mifune.dev/docs/agro/quickstart
1 0 https://mifune.dev/docs/agro/runtimes/overview
1 0 https://mifune.dev/docs/agro/sandbox-python
1 0 https://mifune.dev/docs/agro/security-considerations
1 0 https://mifune.dev/docs/console/api-tokens
1 0 https://mifune.dev/docs/console/apps
1 0 https://mifune.dev/docs/console/billing
1 0 https://mifune.dev/docs/console/connect
1 0 https://mifune.dev/docs/console/custom-domains
2 0 https://mifune.dev/docs/console/free-tier
2 0 https://mifune.dev/docs/console/getting-started
1 0 https://mifune.dev/docs/console/nodes
1 0 https://mifune.dev/docs/console/organizations
1 0 https://mifune.dev/docs/console/snapshots
1 0 https://mifune.dev/docs/glossary
2 0 https://mifune.dev/docs
1 0 https://mifune.dev/docs/model-selection
2 0 https://mifune.dev/docs/open-core
1 0 https://mifune.dev/docs/resources
6 0 https://mifune.dev/blog/voice-control-coding-agents-tailscale-ssh
6 0 https://mifune.dev/blog/coding-agent-brain-and-hand
6 0 https://mifune.dev/blog/agro-getting-started
6 0 https://mifune.dev/blog/daily-work-with-agro
7 0 https://mifune.dev/blog/run-agro-on-mifune-console
6 0 https://mifune.dev/blog/first-sandbox-agent-auth
7 0 https://mifune.dev/blog/tokenmaxxing-openharness
6 0 https://mifune.dev/blog/containers-microvms-vms
6 0 https://mifune.dev/blog/compound-engineering
7 0 https://mifune.dev/blog/four-words-multi-agent
6 0 https://mifune.dev/blog/statusline-context-rot
174 0 TOTAL over 68 pages
```
