import { FaGithub, FaLinkedin, FaYoutube, FaSlack } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { YOUTUBE_CHANNEL_URL, YOUTUBE_HANDLE } from "@/lib/youtube";

export const NODE_ENV = process.env.NEXT_PUBLIC_NODE_ENV || "production";
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mifune.dev";
export const MEDIUM_RSS_URL = "https://medium.com/feed/@ryaneggz";

export const socialIcons = [
  {
    Icon: FaYoutube,
    tooltip: YOUTUBE_HANDLE,
    key: "youtube",
    link: YOUTUBE_CHANNEL_URL,
  },
  {
    Icon: FaXTwitter,
    tooltip: "@mifunedev",
    key: "x",
    link: "https://x.com/mifunedev",
  },
  {
    Icon: FaGithub,
    tooltip: "mifune-dev",
    key: "github",
    link: "https://github.com/mifunedev",
  },
  {
    Icon: FaSlack,
    tooltip: "Mifune Slack",
    key: "slack",
    link: "#",
  },
  {
    Icon: FaLinkedin,
    tooltip: "Mifune",
    key: "linkedin",
    link: "https://www.linkedin.com/company/mifune-dev",
  },
];
