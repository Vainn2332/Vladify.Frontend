import type { ReactNode } from "react";
import { useAudioPlayer } from "./hooks/useAudioPlayer";
import { usePlayPauseHotkey } from "./hooks/usePlayPauseHotkey";
import { PlayerActionsContext, PlayerStateContext } from "./playerContext";

export function PlayerProvider({ children }: { children: ReactNode }) {
  const { audioRef, actions, state, handlers } = useAudioPlayer();

  usePlayPauseHotkey(actions.togglePlay, Boolean(state.currentSong));

  return (
    <PlayerActionsContext.Provider value={actions}>
      <PlayerStateContext.Provider value={state}>
        {children}
        <audio ref={audioRef} preload="metadata" {...handlers} />
      </PlayerStateContext.Provider>
    </PlayerActionsContext.Provider>
  );
}
