import { useEffect } from "react";

interface ToastProps {
  id: number;
  message: string;
  onDismiss: (id: number) => void;
}

const TOAST_DURATION_MS = 3000;

export function Toast({ id, message, onDismiss }: ToastProps) {
  // onDismiss is stable, so the timer restarts only for a new toast id
  useEffect(() => {
    const timeout = setTimeout(() => onDismiss(id), TOAST_DURATION_MS);

    return () => clearTimeout(timeout);
  }, [id, onDismiss]);

  return (
    <div
      role="status"
      className="shadow-card pointer-events-auto rounded-2xl bg-red-400 px-4 py-2 text-white transition duration-200 starting:translate-y-2 starting:opacity-0"
    >
      {message}
    </div>
  );
}
