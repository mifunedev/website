import { socialIcons, SITE_URL } from "@/config/app";
import { OFFERING_URLS } from "@/config/offerings";
import { CLOUD_SERVICE_DESCRIPTION } from "@/config/pricing-copy";
import type { Post } from "@/types/post";

const ORG_NAME = "Mifune";
const ORG_LEGAL_NAME = "Mifune";
const ORG_EMAIL = OFFERING_URLS.supportEmail;
const LOGO_URL = `${SITE_URL}/brand/mifune/avatar-500.png`;
const OG_IMAGE_URL = `${SITE_URL}/brand/mifune/og-1200x630.png`;
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const CLOUD_SERVICE_ID = `${SITE_URL}/#mifune-cloud-console`;
const OPEN_SOURCE_ID = `${OFFERING_URLS.openSource}#software`;
const SUPPORT_SERVICE_ID = `${SITE_URL}/services/#service`;

const sameAs = socialIcons
  .map((social) => social.link)
  .filter((link) => link.startsWith("http"));

function toAbsolute(src: string): string {
  if (src.startsWith("http")) return src;
  try {
    return new URL(src, SITE_URL).href;
  } catch {
    return LOGO_URL;
  }
}

export function organizationSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: ORG_NAME,
    legalName: ORG_LEGAL_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: LOGO_URL,
    },
    description:
      "Mifune maintains the Apache-2.0 licensed AGRO coding-agent workspace, operates the Mifune Console, and offers forward-deployed engineering support for Console customers.",
    email: ORG_EMAIL,
    founder: {
      "@type": "Person",
      name: "Ryan Eggleston",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Saint George",
      addressRegion: "UT",
      addressCountry: "US",
    },
    areaServed: "US",
    sameAs,
  };
}

export function websiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: ORG_NAME,
    url: SITE_URL,
    description:
      "Mifune workspaces for coding agents: the managed Mifune Console, Apache-2.0 licensed AGRO, and engineering support for Console customers.",
    publisher: { "@id": ORG_ID },
  };
}

export function cloudServiceSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": CLOUD_SERVICE_ID,
    name: "Mifune Console",
    serviceType: "Managed coding-agent workspace",
    category: "Coding agent workspace",
    description: CLOUD_SERVICE_DESCRIPTION,
    url: OFFERING_URLS.cloud,
    provider: { "@id": ORG_ID },
    subjectOf: {
      "@type": "WebSite",
      name: "AGRO Documentation",
      url: `${SITE_URL}${OFFERING_URLS.docs}`,
    },
  };
}

export function agroSoftwareSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    "@id": OPEN_SOURCE_ID,
    name: "AGRO",
    description:
      "AGRO (Agent Governance Runtime Orchestrator): Apache-2.0 licensed source for an isolated, persistent workspace that keeps one coding-agent project and its toolchain off the host.",
    url: OFFERING_URLS.openSource,
    codeRepository: OFFERING_URLS.openSource,
    license: `${OFFERING_URLS.openSource}/blob/main/LICENSE`,
    runtimePlatform: ["Linux", "Docker"],
    isAccessibleForFree: true,
    author: { "@id": ORG_ID },
  };
}

export function supportServiceSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": SUPPORT_SERVICE_ID,
    name: "Mifune Console engineering support",
    serviceType: "Forward-deployed engineering support",
    category: "Engineering support for managed coding-agent workspaces",
    description:
      "Mifune engineering help for Mifune Console customers to plan, implement, integrate, troubleshoot, and hand off a deployment.",
    url: `${SITE_URL}/services`,
    provider: { "@id": ORG_ID },
    audience: {
      "@type": "Audience",
      audienceType: "Mifune Console customers",
    },
  };
}

export function blogPostingSchema(post: Post): Record<string, unknown> {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const image = post.socialImage ? toAbsolute(post.socialImage) : OG_IMAGE_URL;
  const mappedAuthors = post.authors?.length
    ? post.authors.map((a) => ({
        "@type": "Person",
        name: a.name,
        ...(a.url ? { url: a.url } : {}),
        ...(a.imageUrl ? { image: a.imageUrl } : {}),
      }))
    : null;
  const author = mappedAuthors
    ? mappedAuthors.length === 1
      ? mappedAuthors[0]
      : mappedAuthors
    : post.author
      ? {
          "@type": "Person",
          name: post.author.name,
          ...(post.author.picture ? { image: post.author.picture } : {}),
        }
      : { "@type": "Organization", name: ORG_NAME };

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: post.title,
    ...(post.excerpt ? { description: post.excerpt } : {}),
    image,
    datePublished: post.date,
    dateModified: post.date,
    author,
    publisher: {
      "@type": "Organization",
      name: ORG_NAME,
      logo: { "@type": "ImageObject", url: LOGO_URL },
    },
    ...(post.categories?.length
      ? { keywords: post.categories.join(", ") }
      : {}),
  };
}

export function breadcrumbSchema(
  items: { name: string; url: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqPageSchema(
  faqs: { question: string; answer: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
