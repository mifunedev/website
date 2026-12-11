import { Box, GitBranch, Laptop } from "lucide-react";

const outcomes = [
  {
    icon: Box,
    title: "Isolated",
    description: "project toolchains stay off your host.",
  },
  {
    icon: Laptop,
    title: "Local or remote",
    description: "the same workspace on a laptop or a VM.",
  },
  {
    icon: GitBranch,
    title: "Parallel",
    description: "git worktrees keep branches apart.",
  },
];

export default function AgroValueSection() {
  return (
    <section
      className="relative overflow-hidden border-y border-oh-rule bg-oh-paper px-4 py-20 text-oh-ink sm:py-24"
      aria-labelledby="agro-value-heading"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--oh-rule)_1px,transparent_1px),linear-gradient(to_bottom,var(--oh-rule)_1px,transparent_1px)] bg-size-[32px_32px] opacity-20" />
      <div className="relative mx-auto max-w-6xl">
        <h2
          id="agro-value-heading"
          className="max-w-3xl text-balance font-montserrat text-4xl font-bold leading-tight tracking-tight text-oh-ink sm:text-5xl sm:leading-none"
        >
          One repo. One workspace.
        </h2>

        <ul className="mt-10 grid list-none gap-5 p-0 md:grid-cols-3">
          {outcomes.map((outcome) => {
            const Icon = outcome.icon;
            return (
              <li
                key={outcome.title}
                className="flex items-start gap-4 rounded-2xl border border-oh-rule bg-oh-raised p-6 text-oh-ink"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-oh-rule bg-oh-paper">
                  <Icon className="h-5 w-5 text-oh-accent" aria-hidden="true" />
                </span>
                <p className="font-montserrat text-base leading-relaxed text-oh-muted">
                  <strong className="font-semibold text-oh-ink">
                    {outcome.title}:
                  </strong>{" "}
                  {outcome.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
