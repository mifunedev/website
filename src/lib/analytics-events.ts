import {
  mayLoadAnalytics,
  readAnalyticsConsent,
  type ConsentStorage,
} from "./analytics-consent.ts";

export const CHECKOUT_SOURCE = "compare";
export const SCENARIO_PARAM_PATTERN = /^[a-z0-9-]+$/;

const CONSOLE_HOST = "console.mifune.dev";
const PAGE_TAG_NAMES = ["utm_source", "utm_medium", "utm_campaign"];

export type AnalyticsEventParams = {
  comparison_view: { scenario_id: string };
  scenario_select: { scenario_id: string };
  checkout_start: { scenario_id: string; link_url: string };
};

export type AnalyticsEventName = keyof AnalyticsEventParams;

export type AnalyticsSink = (
  command: "event",
  name: AnalyticsEventName,
  params: AnalyticsEventParams[AnalyticsEventName],
) => void;

export type AnalyticsEnvironment = {
  storage: ConsentStorage | null;
  sink: AnalyticsSink;
};

type DataLayerWindow = Window & { dataLayer?: unknown[] };

function dataLayerSink(..._args: Parameters<AnalyticsSink>) {
  const target = window as DataLayerWindow;
  target.dataLayer = target.dataLayer || [];
  target.dataLayer.push(arguments);
}

function browserEnvironment(): AnalyticsEnvironment | null {
  if (typeof window === "undefined") return null;
  let storage: ConsentStorage | null = null;
  try {
    storage = window.localStorage;
  } catch {
    storage = null;
  }
  return { storage, sink: dataLayerSink };
}

export function trackEvent<Name extends AnalyticsEventName>(
  name: Name,
  params: AnalyticsEventParams[Name],
  environment: AnalyticsEnvironment | null = browserEnvironment(),
): boolean {
  if (!environment) return false;
  if (!mayLoadAnalytics(readAnalyticsConsent(environment.storage))) {
    return false;
  }
  environment.sink("event", name, { ...params });
  return true;
}

export function checkoutUrl(consoleUrl: string, scenarioId: string): string {
  const url = new URL(consoleUrl);
  url.searchParams.set("src", CHECKOUT_SOURCE);
  if (SCENARIO_PARAM_PATTERN.test(scenarioId)) {
    url.searchParams.set("scenario", scenarioId);
  }
  return url.toString();
}

export function consoleCampaign(pathname: string): string {
  const campaign = pathname
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return campaign === "" || campaign === "index" ? "home" : campaign;
}

function parseUrl(href: string): URL | null {
  try {
    return new URL(href);
  } catch {
    return null;
  }
}

function isPageTag(parameter: string): boolean {
  const [name] = new URLSearchParams(parameter).keys();
  return PAGE_TAG_NAMES.includes(name);
}

export function consoleLinkUrl(
  href: string | undefined,
  pathname: string,
): string | undefined {
  if (href === undefined) return href;
  const url = parseUrl(href);
  if (url?.host !== CONSOLE_HOST) return href;

  const [, query = "", fragment = ""] =
    /^[^?#]*(?:\?([^#]*))?(#[^]*)?$/.exec(href) ?? [];
  const kept = query
    .split("&")
    .filter((parameter) => parameter !== "" && !isPageTag(parameter));
  url.search = "";
  url.hash = "";
  const parameters = [
    ...kept,
    "utm_source=mifune.dev",
    "utm_medium=website",
    `utm_campaign=${consoleCampaign(pathname)}`,
  ];
  return `${url.href}?${parameters.join("&")}${fragment}`;
}
