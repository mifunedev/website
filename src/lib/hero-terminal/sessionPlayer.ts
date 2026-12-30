import { frameAt, type Frame, type Timeline } from "./sessionTimeline.ts";

const TICK_MS = 16;

export class SessionPlayer {
  private t = 0;
  private active = false;
  private paused = false;
  private last = 0;
  private timer: ReturnType<typeof setInterval> | null = null;
  private frame: Frame;
  private ended = false;
  private listeners = new Set<() => void>();
  readonly timeline: Timeline;
  private readonly now: () => number;

  constructor(timeline: Timeline, now: () => number = () => Date.now()) {
    this.timeline = timeline;
    this.now = now;
    this.frame = frameAt(timeline, 0);
  }

  readonly subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  readonly getSnapshot = () => this.frame;

  readonly getEnded = () => this.ended;

  get time() {
    return this.t;
  }

  start() {
    this.active = true;
    this.syncTimer();
  }

  stop() {
    this.active = false;
    this.syncTimer();
  }

  setPaused(paused: boolean) {
    this.paused = paused;
    this.syncTimer();
  }

  seek(t: number) {
    this.t = Math.min(Math.max(t, 0), this.timeline.total);
    this.publish();
    this.syncTimer();
  }

  jumpToStep(index: number) {
    this.seek(
      this.timeline.stepStarts[
        Math.min(index, this.timeline.stepStarts.length - 1)
      ],
    );
  }

  replay() {
    this.seek(0);
  }

  private tick() {
    const now = this.now();
    const elapsed = now - this.last;
    this.last = now;
    this.seek(this.t + elapsed);
  }

  private syncTimer() {
    const running = this.active && !this.paused && !this.ended;
    if (running === (this.timer !== null)) return;
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
      return;
    }
    this.last = this.now();
    this.timer = setInterval(() => this.tick(), TICK_MS);
  }

  private publish() {
    const next = frameAt(this.timeline, this.t);
    const ended = this.t >= this.timeline.total;
    if (next === this.frame && ended === this.ended) return;
    this.frame = next;
    this.ended = ended;
    for (const listener of this.listeners) listener();
  }
}
