"use client";

import { useRef, useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { Play, X } from "lucide-react";

const LANDSCAPE_QUERY = "(min-width: 768px)";

const VIDEOS = {
  landscape: {
    src: "https://raw.githubusercontent.com/mifunedev/static/master/videos/architecture-explainer/mifune-architecture-30s.mp4",
    poster:
      "https://raw.githubusercontent.com/mifunedev/static/master/videos/architecture-explainer/thumb-16x9-a.png",
    label: "Mifune 30-second architecture explainer video (landscape)",
    frameClassName:
      "aspect-video w-[min(64rem,100vw-2.5rem,(100dvh-7rem)*16/9)]",
  },
  portrait: {
    src: "https://raw.githubusercontent.com/mifunedev/static/master/videos/architecture-explainer/mifune-architecture-30s-9x16.mp4",
    poster:
      "https://raw.githubusercontent.com/mifunedev/static/master/videos/architecture-explainer/thumb-9x16-a.png",
    label: "Mifune 30-second architecture explainer video (portrait)",
    frameClassName: "aspect-9/16 w-[min(100vw-2.5rem,(100dvh-8rem)*9/16)]",
  },
} as const;

export function ExplainerVideoButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [playback, setPlayback] = useState<{
    id: number;
    orientation: keyof typeof VIDEOS;
  }>({ id: 0, orientation: "landscape" });
  const videoRef = useRef<HTMLVideoElement>(null);
  const video = VIDEOS[playback.orientation];

  const open = () => {
    const orientation = window.matchMedia(LANDSCAPE_QUERY).matches
      ? "landscape"
      : "portrait";
    setPlayback(({ id }) => ({ id: id + 1, orientation }));
    setIsOpen(true);
  };

  const close = () => {
    videoRef.current?.pause();
    setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={open}
        className="group relative inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-oh-accent/45 bg-green-500/10 px-4 py-2.75 font-montserrat text-base font-semibold text-foreground shadow-[0_0_10px_rgb(34_197_94/0.14)] transition duration-300 before:pointer-events-none before:absolute before:-inset-px before:animate-glow-breathe before:rounded-xl before:shadow-[0_0_12px_1px_rgb(34_197_94/0.34),0_0_32px_5px_rgb(34_197_94/0.30)] hover:border-oh-accent/75 hover:bg-green-500/16 hover:shadow-[0_0_24px_3px_rgb(34_197_94/0.55)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:before:animate-none focus-visible:before:opacity-0 motion-reduce:before:animate-none motion-reduce:before:opacity-60 sm:w-auto"
      >
        <span
          aria-hidden="true"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-500/20 text-oh-accent transition-colors group-hover:bg-green-500/30"
        >
          <Play className="ml-px h-3 w-3 fill-current" />
        </span>
        Watch Video
      </button>

      <Dialog open={isOpen} onClose={close} className="relative z-100">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-200 ease-out data-closed:opacity-0"
        />
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-2">
            <DialogPanel
              transition
              className="max-w-full rounded-2xl border border-green-500/25 bg-card p-2.5 text-card-foreground shadow-2xl transition duration-200 ease-out data-closed:scale-97 data-closed:opacity-0"
            >
              <div className="mb-2.5 flex items-center justify-between gap-3 pl-1.5">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-oh-accent">
                    30s Architecture Explainer
                  </p>
                  <DialogTitle className="text-balance font-montserrat text-base font-bold leading-snug text-foreground sm:text-lg">
                    See how Mifune runs your agents.
                  </DialogTitle>
                </div>
                <button
                  type="button"
                  data-autofocus
                  aria-label="Close explainer video"
                  onClick={close}
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:border-green-500/50 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div
                className={`mx-auto overflow-hidden rounded-xl bg-black ${video.frameClassName}`}
              >
                <video
                  key={playback.id}
                  ref={videoRef}
                  src={video.src}
                  poster={video.poster}
                  controls
                  playsInline
                  autoPlay
                  aria-label={video.label}
                  className="h-full w-full object-contain"
                />
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
}
