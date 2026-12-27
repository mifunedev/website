import { ExternalLink } from "lucide-react";
import { FaGithub, FaYoutube } from "react-icons/fa";
import { FaLinkedin, FaXTwitter } from "react-icons/fa6";
import TopNavBar from "@/components/nav/TopNavBar";
import { YOUTUBE_CHANNEL_URL, YOUTUBE_HANDLE } from "@/lib/youtube";
import FooterSection from "@/sections/FooterSection";

const socials = [
  {
    name: "YouTube",
    handle: YOUTUBE_HANDLE,
    icon: FaYoutube,
    url: YOUTUBE_CHANNEL_URL,
  },
  {
    name: "X",
    handle: "@mifunedev",
    icon: FaXTwitter,
    url: "https://x.com/mifunedev",
  },
  {
    name: "GitHub",
    handle: "mifunedev",
    icon: FaGithub,
    url: "https://github.com/mifunedev",
  },
  {
    name: "LinkedIn",
    handle: "Mifune",
    icon: FaLinkedin,
    url: "https://www.linkedin.com/company/mifune-dev",
  },
];

const SocialPage = () => {
  return (
    <>
      <header>
        <TopNavBar />
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="scroll-mt-20 bg-background"
      >
        <section className="relative overflow-hidden px-4 pb-12 pt-24 sm:pt-28">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808024_1px,transparent_1px),linear-gradient(to_bottom,#80808024_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_85%_60%_at_50%_0%,#000_65%,transparent_100%)]" />
          <div className="absolute left-1/2 top-1/4 h-96 w-[min(46rem,100vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/15 blur-[120px]" />

          <div className="relative mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <h1 className="text-balance font-montserrat text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.04]">
                Follow{" "}
                <span className="font-space text-oh-accent">Mifune.</span>
              </h1>
              <p className="mt-4 font-montserrat text-base leading-relaxed text-foreground/80 md:text-lg">
                AI automation walkthroughs, agent-building guides, and product
                updates.
              </p>
            </div>
          </div>
        </section>

        <section className="px-4 pb-20 sm:pb-24" aria-label="Social accounts">
          <div className="mx-auto max-w-6xl">
            <ul className="max-w-2xl space-y-3">
              {socials.map(({ name, handle, icon: Icon, url }) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-16 items-center gap-4 rounded-2xl border border-border bg-card p-5 font-montserrat text-foreground shadow-md shadow-black/5 ring-1 ring-border/70 transition-colors hover:border-green-500/45 hover:text-oh-accent dark:shadow-black/35 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-green-500/35 bg-green-500/12">
                      <Icon
                        className="h-5 w-5 text-oh-accent"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-semibold">
                        {name}
                      </span>
                      <span className="block text-sm text-muted-foreground">
                        {handle}
                      </span>
                    </span>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
};

export default SocialPage;
