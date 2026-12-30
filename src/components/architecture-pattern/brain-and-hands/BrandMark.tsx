import type { ReactNode } from "react";
import { FaLinkedin } from "react-icons/fa6";
import { SiDocker, SiInstagram, SiX, SiYoutube } from "react-icons/si";
import type { Channel } from "@/lib/architecture-patterns/brain-and-hands";

const MARKS: Record<Channel | "Docker", ReactNode> = {
  Docker: (
    <SiDocker
      className="size-4.5 shrink-0 text-(--graph-docker)"
      aria-hidden="true"
    />
  ),
  LinkedIn: (
    <FaLinkedin
      className="size-4 shrink-0 text-(--graph-linkedin)"
      aria-hidden="true"
    />
  ),
  YouTube: (
    <SiYoutube
      className="size-4 shrink-0 text-(--graph-youtube)"
      aria-hidden="true"
    />
  ),
  X: <SiX className="size-3.5 shrink-0" aria-hidden="true" />,
  Instagram: (
    <SiInstagram
      className="size-4 shrink-0 text-(--graph-instagram)"
      aria-hidden="true"
    />
  ),
};

export function BrandMark({ name }: { name: keyof typeof MARKS }) {
  return MARKS[name];
}
