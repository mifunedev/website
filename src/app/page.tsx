import type { Metadata } from "next";
import TopNavBar from "@/components/nav/TopNavBar";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/config/app";
import { monthlyPlansEnabled } from "@/config/features";
import { homeMetaDescription } from "@/config/pricing-copy";
import { faqs } from "@/data/faqs";
import {
  cloudServiceSchema,
  faqPageSchema,
  agroSoftwareSchema,
} from "@/lib/schema";
import AgentPickerSection from "@/sections/AgentPickerSection";
import CTASection from "@/sections/CTASection";
import FAQSection from "@/sections/FAQSection";
import FooterSection from "@/sections/FooterSection";
import HeroSection from "@/sections/HeroSection";
import AgroValueSection from "@/sections/AgroValueSection";
import ConsoleFactorySection from "@/sections/ConsoleFactorySection";
import OpenSourceSection from "@/sections/OpenSourceSection";

const HOME_TITLE = "AGRO by Mifune: a portable home for autonomous coding agents";
const HOME_DESCRIPTION = homeMetaDescription(monthlyPlansEnabled());

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Mifune",
    url: SITE_URL,
    locale: "en_US",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={cloudServiceSchema()} />
      <JsonLd data={agroSoftwareSchema()} />
      <JsonLd data={faqPageSchema(faqs)} />
      <header>
        <TopNavBar />
      </header>
      <main id="main-content" tabIndex={-1} className="scroll-mt-20">
        <HeroSection />
        <AgentPickerSection />
        <AgroValueSection />
        <ConsoleFactorySection />
        <OpenSourceSection />
        <FAQSection
          faqs={faqs}
          eyebrow="Common questions"
          heading="AGRO, clearly explained."
          idPrefix="homepage-faq"
        />
        <CTASection freeHoursFirst />
      </main>
      <FooterSection />
    </>
  );
}
