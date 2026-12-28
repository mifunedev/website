"use client";

import type { ComponentProps } from "react";
import { usePathname } from "next/navigation";
import Link from "fumadocs-core/link";
import { consoleLinkUrl } from "@/lib/analytics-events";

export function ConsoleLink({ href, ...props }: ComponentProps<"a">) {
  return <a {...props} href={consoleLinkUrl(href, usePathname())} />;
}

export function DocsLink({ href, ...props }: ComponentProps<"a">) {
  return <Link {...props} href={consoleLinkUrl(href, usePathname())} />;
}
