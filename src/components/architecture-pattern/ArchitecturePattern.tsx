import { Fragment, type ReactNode } from "react";
import type { ArchitecturePattern as Pattern } from "@/lib/architecture-patterns/pattern";
import { SetupBuilder } from "./SetupBuilder";
import { Walkthrough } from "./Walkthrough";
import "./architecture-pattern.css";

const SPACE_AFTER_COMMA = /(?<=,) /;

export function ArchitecturePattern({
  pattern,
  headingId,
  diagram,
}: {
  pattern: Pattern;
  headingId: string;
  diagram: ReactNode;
}) {
  return (
    <div className="architecture-pattern font-montserrat @container text-(--graph-ink)">
      <h2
        id={headingId}
        className="text-3xl leading-tight font-bold tracking-tight text-balance wrap-break-word sm:text-5xl sm:leading-none"
      >
        {pattern.title.split(SPACE_AFTER_COMMA).map((phrase, index) => (
          <Fragment key={phrase}>
            {index > 0 ? " " : null}
            <span className="inline-block">{phrase}</span>
          </Fragment>
        ))}
      </h2>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-(--graph-muted) sm:text-xl">
        {pattern.subtitle}
      </p>
      <Walkthrough
        label={`${pattern.name} architecture graph`}
        steps={pattern.walkthrough}
        caption={pattern.caption}
      >
        {diagram}
      </Walkthrough>
      {pattern.roadmap ? (
        <p className="mx-auto mt-4 max-w-2xl @min-[61rem]:max-w-none">
          <span className="inline-block rounded-lg border border-dashed border-(--graph-border) px-3 py-1.5 text-sm leading-relaxed text-(--graph-muted)">
            {pattern.roadmap.label}{" "}
            <strong className="font-semibold text-(--graph-ink)">
              {pattern.roadmap.status}
            </strong>
          </span>
        </p>
      ) : null}
      <SetupBuilder computers={pattern.computers} setup={pattern.setup} />
    </div>
  );
}
