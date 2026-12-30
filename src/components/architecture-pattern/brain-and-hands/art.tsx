import type { ReactNode } from "react";
import type { HandArtKind } from "@/lib/architecture-patterns/brain-and-hands";

export function OperatorPortrait() {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true" className="size-14 shrink-0">
      <circle
        cx="28"
        cy="28"
        r="27"
        fill="#bef3c9"
        stroke="#19251e"
        strokeWidth="1.5"
      />
      <g
        stroke="#13211b"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M10 47q3-9 12-10h12q9 1 12 10-19 16-36 0" fill="#1c3026" />
        <path d="M22 32v7q6 8 12 0v-7" fill="#fff9e9" />
        <path d="M16 25q0-14 12-14t12 14q-1 13-12 13T16 25Z" fill="#fff9e9" />
        <path
          d="M16 26q-4-14 7-15 4-6 15 0 7 6 2 15l-4-10q-6 6-16 5l-2 6Z"
          fill="#18261f"
        />
        <path d="M12 25Q12 7 28 7t16 18m-21 0v2m9-2v2m-6 5h4" fill="none" />
        <rect x="11" y="22" width="6" height="11" rx="3" fill="#50da83" />
        <rect x="39" y="22" width="6" height="11" rx="3" fill="#50da83" />
        <path d="M42 33q0 4-10 3" fill="none" />
      </g>
    </svg>
  );
}

function ServerSlab({ y }: { y: number }) {
  return (
    <g
      transform={`translate(0 ${y})`}
      stroke="#162019"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      <path d="m12 70 61-30 61 30-61 31z" fill="#f8f8ef" />
      <path d="M12 70v14l61 31v-14z" fill="#c3e7cb" />
      <path d="M134 70v14l-61 31v-14z" fill="#4dbc73" />
      <path d="m21 82 6 3m4 2 4 2m19 9 11 5" strokeWidth="3" />
    </g>
  );
}

const ART: Record<HandArtKind, { slabs: number[]; detail: ReactNode }> = {
  terminal: {
    slabs: [4, -15],
    detail: (
      <g stroke="#12241a" strokeLinejoin="round" strokeWidth="1.8">
        <path
          fill="#fafff3"
          d="m43 36 9-4 56 28v-42L52-10l-9 4Z"
          transform="translate(0 23)"
        />
        <path fill="#25352c" d="m43 17 56 28v43L43 60Z" />
        <path fill="#65d88a" d="m99 45 9-4v42l-9 5Z" />
        <path d="m50 26 41 21v30L50 56Z" fill="#101a15" />
        <path
          d="m58 39 8 10-8 2m14 7 11 6"
          fill="none"
          stroke="#7cfca6"
          strokeWidth="3"
        />
      </g>
    ),
  },
  globe: {
    slabs: [4, -16, -36],
    detail: (
      <g stroke="#13291e" strokeWidth="2.4" strokeLinejoin="round">
        <circle cx="110" cy="40" r="26" fill="#94efac" />
        <ellipse cx="110" cy="40" rx="12" ry="26" fill="none" />
        <path d="M84 40h52M88 27q22 8 44 0M88 53q22-8 44 0" fill="none" />
      </g>
    ),
  },
  video: {
    slabs: [4],
    detail: (
      <g
        stroke="#162019"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path fill="#f6fff5" d="M22 30 105 5l11 5v63L33 99l-11-6Z" />
        <path fill="#68cf89" d="m22 30 11 5v64l-11-6Z" />
        <path fill="#1a2c23" d="m33 35 83-25v63L33 99Z" />
        <path fill="#a6efbc" d="m40 39 69-21v34L40 73Z" />
        <path fill="#12251c" d="m68 38 15 5-15 13Z" />
        <path
          d="m41 80 19-6m5-1 24-7m5-2 14-4M41 88l36-11m5-1 26-8"
          stroke="#76ec9a"
          strokeWidth="4"
        />
        <path d="M58 70v16" stroke="#fff" />
        <circle cx="99" cy="29" r="4" fill="#ff775d" strokeWidth="1.4" />
      </g>
    ),
  },
};

export function HandArt({ kind }: { kind: HandArtKind }) {
  const { slabs, detail } = ART[kind];
  return (
    <svg
      viewBox="4 0 138 124"
      aria-hidden="true"
      className="h-auto w-22 shrink-0"
    >
      {slabs.map((y) => (
        <ServerSlab key={y} y={y} />
      ))}
      {detail}
    </svg>
  );
}
