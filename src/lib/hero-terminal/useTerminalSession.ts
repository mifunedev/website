import { useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
import type { ChapterId } from "../../data/heroTerminal.ts";
import { SessionPlayer } from "./sessionPlayer.ts";
import {
  activeChapter,
  buildTimeline,
  firstStepOf,
} from "./sessionTimeline.ts";

export function useTerminalSession({
  reducedMotion,
  paused,
}: {
  reducedMotion: boolean;
  paused: boolean;
}) {
  const player = useMemo(
    () => new SessionPlayer(buildTimeline({ reducedMotion })),
    [reducedMotion],
  );

  useEffect(() => {
    player.start();
    return () => player.stop();
  }, [player]);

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
    (chapter: ChapterId) => player.jumpToStep(firstStepOf(chapter)),
    [player],
  );

  const replay = useCallback(() => player.replay(), [player]);

  return {
    view: frame.view,
    ended,
    jumpTo,
    replay,
    chapter: activeChapter(frame.view),
  };
}
