import { useCallback, useEffect, useState, type ReactNode } from "react";
import { setErrorNotifier } from "../../api/errorHandler";
import { ToastContext, type ToastItem } from "./toastContext";
import { ToastViewport } from "./ToastViewport";

let nextToastId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string) => {
    setToasts((current) => [...current, { id: nextToastId++, message }]);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  // queries and mutations fail outside the React tree, so the cache needs a way
  // to reach the toast state
  useEffect(() => {
    setErrorNotifier({ notify: showToast });

    return () => setErrorNotifier(null);
  }, [showToast]);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </ToastContext.Provider>
  );
}
