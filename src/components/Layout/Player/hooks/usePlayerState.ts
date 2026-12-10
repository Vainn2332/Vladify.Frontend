import { useContext } from "react";
import { PlayerStateContext } from "../playerContext";
import type { PlayerState } from "../playerTypes";

export function usePlayerState(): PlayerState {
  const context = useContext(PlayerStateContext);

  if (!context) {
    throw new Error("usePlayerState must be used within PlayerProvider");
  }

  return context;
}
