import type { ReactNode } from "react";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { RootProvider } from "fumadocs-ui/provider/next";
import { ExternalLink } from "lucide-react";
import { DocsLink } from "@/components/ConsoleLink";
import MifuneLockup from "@/components/brand/MifuneLockup";
import { ModeToggle } from "@/components/mode-toggle";
import { OFFERING_URLS } from "@/config/offerings";
import { source } from "@/lib/source";

const sidebarLinkClassName =
  "relative flex flex-row items-center gap-2 rounded-lg p-2 text-start text-fd-muted-foreground wrap-anywhere [&_svg]:size-4 [&_svg]:shrink-0 transition-colors hover:bg-fd-accent/50 hover:text-fd-accent-foreground/80 hover:transition-none";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <RootProvider theme={{ enabled: false }}>
      <DocsLayout
        tree={source.getPageTree()}
        nav={{ title: <MifuneLockup size={28} />, url: "/" }}
        themeSwitch={{ component: <ModeToggle /> }}
        links={[
          { text: "Pricing", url: OFFERING_URLS.pricing },
          { text: "Support", url: OFFERING_URLS.support },
          { text: "Blog", url: "/blog" },
          {
            type: "custom",
            children: (
              <DocsLink href={OFFERING_URLS.cloud} className={sidebarLinkClassName}>
                <ExternalLink />
                Open Console
              </DocsLink>
            ),
          },
        ]}
      >
        {children}
      </DocsLayout>
    </RootProvider>
  );
}
