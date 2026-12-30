import {
  laptopShell,
  SESSION_END_HOLD_MS,
  sessionSteps,
  type ChapterId,
  type OutputLine,
  type SessionStep,
  type Shell,
} from "../../data/heroTerminal.ts";

export type SessionEntry =
  | { kind: "prompt"; shell: Shell; text: string }
  | { kind: "output"; line: OutputLine; spinning: boolean };

export type SessionView = {
  entries: SessionEntry[];
  shell: Shell;
  draft: string | null;
  stepIndex: number;
};

export type Frame = { start: number; end: number; view: SessionView };

export type Timeline = { frames: Frame[]; total: number; stepStarts: number[] };

export const SESSION_SPEED = 1.532;
const THINK_MS = 450;
const STREAM_LINE_MS = 90;
const RESPONSE_WAIT_SCALE = 0.448;

const readingBeatMs = (command: string) => 670 + command.length * 8.2;

export function buildTimeline({
  steps = sessionSteps,
  speed = SESSION_SPEED,
}: {
  steps?: SessionStep[];
  speed?: number;
} = {}): Timeline {
  const frames: Frame[] = [];
  const stepStarts: number[] = [];
  const entries: SessionEntry[] = [];
  let shell = laptopShell;
  let clock = 0;

  const emit = (
    rawDuration: number,
    draft: string | null,
    stepIndex: number,
  ) => {
    const duration = rawDuration / speed;
    if (duration <= 0) return;
    frames.push({
      start: clock,
      end: clock + duration,
      view: { entries: [...entries], shell, draft, stepIndex },
    });
    clock += duration;
  };

  steps.forEach((step, i) => {
    stepStarts.push(clock);
    emit(THINK_MS, "", i);
    emit(readingBeatMs(step.cmd), step.cmd, i);
    entries.push({ kind: "prompt", shell, text: step.cmd });
    step.output.forEach((line, lineIndex) => {
      if (line.spinnerMs) {
        entries.push({ kind: "output", line, spinning: true });
        emit(
          lineIndex === 0
            ? line.spinnerMs * RESPONSE_WAIT_SCALE
            : line.spinnerMs,
          null,
          i,
        );
        entries[entries.length - 1] = { kind: "output", line, spinning: false };
      } else {
        entries.push({ kind: "output", line, spinning: false });
      }
      emit(line.afterMs ?? STREAM_LINE_MS, null, i);
    });
    if (step.enterShell) shell = step.enterShell;
    emit(step.holdMs, "", i);
  });
  stepStarts.push(clock);
  emit(SESSION_END_HOLD_MS, "", steps.length - 1);

  return { frames, total: clock, stepStarts };
}

export function frameAt(timeline: Timeline, t: number): Frame {
  const { frames } = timeline;
  let lo = 0;
  let hi = frames.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (frames[mid].start <= t) lo = mid;
    else hi = mid - 1;
  }
  return frames[lo];
}

export const activeChapter = (
  view: SessionView,
  steps: SessionStep[] = sessionSteps,
) => steps[view.stepIndex].chapter;

export const completeFrame = (
  { frames }: Timeline,
  chapter: ChapterId | null,
): Frame =>
  frames.findLast(
    ({ view }) => chapter === null || activeChapter(view) === chapter,
  ) ?? frames[frames.length - 1];

export function firstStepOf(
  chapter: ChapterId,
  steps: SessionStep[] = sessionSteps,
) {
  return Math.max(
    0,
    steps.findIndex((step) => step.chapter === chapter),
  );
}
