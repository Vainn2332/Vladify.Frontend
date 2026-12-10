import { useContext } from "react";
import { PlayerActionsContext } from "../playerContext";
import type { PlayerActions } from "../playerTypes";

export function usePlayerActions(): PlayerActions {
  const context = useContext(PlayerActionsContext);

  if (!context) {
    throw new Error("usePlayerActions must be used within PlayerProvider");
  }

  return context;
}
