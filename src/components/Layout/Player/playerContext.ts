import { createContext } from "react";
import type { PlayerActions, PlayerState } from "./playerTypes";

//two contexts for optimization

//actions almost never change and are read by pages
export const PlayerActionsContext = createContext<PlayerActions | null>(null);

//changes very often but is read only by Player
export const PlayerStateContext = createContext<PlayerState | null>(null);
