import type { ToastItem } from "./toastContext";
import { Toast } from "./Toast";

interface ToastViewportProps {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}

export function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed right-4 bottom-24 z-60 flex flex-col items-end gap-2">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          id={toast.id}
          message={toast.message}
          onDismiss={onDismiss}
        />
      ))}
    </div>
  );
}
