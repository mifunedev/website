import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { ChapterId } from "../../data/heroTerminal.ts";
import { SessionPlayer } from "./sessionPlayer.ts";
import {
  activeChapter,
  buildTimeline,
  completeFrame,
  firstStepOf,
} from "./sessionTimeline.ts";

export function useTerminalSession({
  reducedMotion,
  paused,
}: {
  reducedMotion: boolean;
  paused: boolean;
}) {
  const player = useMemo(() => new SessionPlayer(buildTimeline()), []);
  const [completed, setCompleted] = useState<ChapterId | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    player.start();
    return () => player.stop();
  }, [player, reducedMotion]);

  useEffect(() => {
    player.setPaused(paused);
  }, [player, paused]);

  const frame = useSyncExternalStore(
    player.subscribe,
    player.getSnapshot,
    player.getSnapshot,
  );
  const ended = useSyncExternalStore(
    player.subscribe,
    player.getEnded,
    player.getEnded,
  );

  const jumpTo = useCallback(
    (chapter: ChapterId) => {
      if (reducedMotion) setCompleted(chapter);
      else player.jumpToStep(firstStepOf(chapter));
    },
    [player, reducedMotion],
  );

  const replay = useCallback(() => player.replay(), [player]);

  const { view } = reducedMotion
    ? completeFrame(player.timeline, completed)
    : frame;

  return {
    view,
    ended,
    jumpTo,
    replay,
    chapter: activeChapter(view),
  };
}
