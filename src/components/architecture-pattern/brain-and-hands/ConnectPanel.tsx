"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { Code, KeyRound, Monitor } from "lucide-react";
import { SiGhostty } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import {
  CONNECT,
  CONNECTIONS,
  type ConnectionId,
} from "@/lib/architecture-patterns/brain-and-hands";
import { AgentLogo } from "@/sections/AgentPickerSection";

const ICONS: Record<ConnectionId, ReactNode> = {
  terminal: <SiGhostty className="size-4.5 shrink-0" aria-hidden="true" />,
  editor: <Code className="size-4.5 shrink-0" aria-hidden="true" />,
  t3: <AgentLogo logo="t3-code" size={20} className="size-5 rounded" />,
  desktop: <Monitor className="size-4.5 shrink-0" aria-hidden="true" />,
  ssh: <KeyRound className="size-4.5 shrink-0" aria-hidden="true" />,
  vscode: <VscVscode className="size-4.5 shrink-0" aria-hidden="true" />,
};

export function ConnectPanel() {
  const [selected, setSelected] = useState<ConnectionId>("terminal");
  const name = useId();

  return (
    <div className="rounded-2xl border border-(--graph-edge) bg-(--graph-card) p-2.5 @min-[18rem]:p-4 @min-[61rem]:p-5">
      <div className="-mt-1.5 flex flex-wrap items-center justify-between gap-x-4">
        <h3 className="text-lg font-bold tracking-tight">{CONNECT.title}</h3>
        <Link
          href={CONNECT.guide.href}
          className="inline-flex min-h-(--graph-control) items-center rounded text-sm font-semibold text-(--graph-accent) underline decoration-current/40 underline-offset-4 hover:text-(--graph-ink)"
        >
          {CONNECT.guide.label}
        </Link>
      </div>
      <fieldset className="mt-1 min-w-0">
        <legend className="sr-only">Ways to connect to the Brain</legend>
        <div className="grid gap-2 @min-[13rem]:grid-cols-2 @min-[34rem]:grid-cols-3 @min-[61rem]:grid-cols-6">
          {CONNECTIONS.map(({ id, label }) => (
            <label
              key={id}
              className="relative flex min-h-(--graph-control) cursor-pointer items-center justify-center gap-2 rounded-lg border border-(--graph-border) bg-(--graph-inset) px-2 py-2 text-sm font-semibold transition-colors hover:border-(--graph-edge) has-checked:border-(--graph-selected) has-checked:bg-(--graph-selected) has-checked:text-(--graph-selected-ink) has-checked:underline has-checked:decoration-2 has-checked:underline-offset-4 has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-(--oh-focus)"
            >
              <input
                type="radio"
                name={name}
                value={id}
                checked={selected === id}
                onChange={() => setSelected(id)}
                aria-describedby={`${name}-${id}`}
                className="absolute inset-0 cursor-pointer appearance-none opacity-0"
              />
              {ICONS[id]}
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-3 grid text-sm leading-relaxed">
        {CONNECTIONS.map(({ id, title, detail, command }) => (
          <p
            key={id}
            id={`${name}-${id}`}
            className={`col-start-1 row-start-1 min-w-0 text-(--graph-muted) ${
              selected === id ? "" : "invisible"
            }`}
          >
            <strong className="font-semibold text-(--graph-accent)">
              {title}.
            </strong>{" "}
            {detail}
            {command ? (
              <>
                {" "}
                <code className="font-mono font-semibold text-(--graph-ink)">
                  {command}
                </code>
              </>
            ) : null}
          </p>
        ))}
      </div>
    </div>
  );
}
