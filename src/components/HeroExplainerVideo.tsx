"use client";

import { motion } from "motion/react";

const DESKTOP_VIDEO_URL =
  "https://raw.githubusercontent.com/mifunedev/static/master/videos/architecture-explainer/mifune-architecture-30s.mp4";
const DESKTOP_POSTER_URL =
  "https://raw.githubusercontent.com/mifunedev/static/master/videos/architecture-explainer/thumb-16x9-a.png";
const MOBILE_VIDEO_URL =
  "https://raw.githubusercontent.com/mifunedev/static/master/videos/architecture-explainer/mifune-architecture-30s-9x16.mp4";
const MOBILE_POSTER_URL =
  "https://raw.githubusercontent.com/mifunedev/static/master/videos/architecture-explainer/thumb-9x16-a.png";

export function HeroExplainerVideo({
  reduceMotion,
}: {
  reduceMotion: boolean;
}) {
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.12, ease: "easeOut" }}
      className="mt-10 rounded-2xl border border-green-500/25 bg-card/85 p-3 shadow-sm sm:p-5 lg:mt-0"
    >
      <div className="mb-3 flex flex-col gap-1 sm:mb-4 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
            30s Architecture Explainer
          </p>
          <h2 className="mt-1 font-montserrat text-lg font-bold text-foreground sm:text-xl">
            See how Mifune runs your agents.
          </h2>
        </div>
        <p className="font-mono text-xs text-muted-foreground sm:text-right">
          Persistent Brain · Isolated Hands · Zero public IPv4
        </p>
      </div>

      <div className="hidden md:block">
        <div className="mx-auto aspect-video w-full max-w-5xl overflow-hidden rounded-xl border border-border bg-black">
          <video
            src={DESKTOP_VIDEO_URL}
            poster={DESKTOP_POSTER_URL}
            controls
            playsInline
            preload="metadata"
            aria-label="Mifune 30-second architecture explainer video (landscape)"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="block md:hidden">
        <div className="mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-xl border border-border bg-black">
          <video
            src={MOBILE_VIDEO_URL}
            poster={MOBILE_POSTER_URL}
            controls
            playsInline
            preload="metadata"
            aria-label="Mifune 30-second architecture explainer video (portrait)"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </motion.div>
  );
}
