import type { ReactNode } from "react";
import { useAudioPlayer } from "./hooks/useAudioPlayer";
import { PlayerActionsContext, PlayerStateContext } from "./playerContext";

export function PlayerProvider({ children }: { children: ReactNode }) {
  const { audioRef, actions, state, handlers } = useAudioPlayer();

  return (
    <PlayerActionsContext.Provider value={actions}>
      <PlayerStateContext.Provider value={state}>
        {children}
        <audio ref={audioRef} preload="metadata" {...handlers} />
      </PlayerStateContext.Provider>
    </PlayerActionsContext.Provider>
  );
}
