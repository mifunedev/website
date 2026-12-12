import type { ReactNode } from "react";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { RootProvider } from "fumadocs-ui/provider/next";
import MifuneLockup from "@/components/brand/MifuneLockup";
import { OFFERING_URLS } from "@/config/offerings";
import { source } from "@/lib/source";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <RootProvider theme={{ enabled: false }}>
      <DocsLayout
        tree={source.getPageTree()}
        nav={{ title: <MifuneLockup size={28} />, url: "/" }}
        links={[
          { text: "Pricing", url: OFFERING_URLS.pricing },
          { text: "Support", url: OFFERING_URLS.support },
          { text: "Blog", url: "/blog" },
          { text: "Open Console", url: OFFERING_URLS.cloud, external: true },
        ]}
      >
        {children}
      </DocsLayout>
    </RootProvider>
  );
}
