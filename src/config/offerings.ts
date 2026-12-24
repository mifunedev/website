export const OFFERING_URLS = {
  cloud: "https://console.mifune.dev",
  openSource: "https://github.com/mifunedev/agro",
  docs: "/docs",
  pricing: "/pricing",
  support: "/services",
  supportEmail: "support@mifune.dev",
  supportContact:
    "mailto:support@mifune.dev?subject=Discuss%20a%20Mifune%20Console%20deployment",
  terms: "https://console.mifune.dev/legal/terms",
  freeTierTerms:
    "https://console.mifune.dev/legal/terms#charges-and-metering",
  privacy: "https://console.mifune.dev/legal/privacy",
  refunds: "https://console.mifune.dev/legal/refunds",
} as const;

export const LEGAL_NAME = "Mifune LLC";

export const LEGAL_LINKS = [
  { label: "Terms of service", href: OFFERING_URLS.terms },
  { label: "Privacy policy", href: OFFERING_URLS.privacy },
  { label: "Refund policy", href: OFFERING_URLS.refunds },
] as const;
