import { createContext } from "react";

export interface ToastItem {
  id: number;
  message: string;
}

export type ShowToast = (message: string) => void;

// only the stable showToast function is shared, toasts live in ToastProvider
export const ToastContext = createContext<ShowToast | null>(null);
