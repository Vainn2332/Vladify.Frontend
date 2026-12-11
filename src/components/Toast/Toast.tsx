interface ToastProps {
  message: string;
}

const TOAST_DURATION_MS = 3000;

export function Toast({ message }: ToastProps) {
  return (
    <div className="shadow-card pointer-events-none fixed right-4 bottom-24 z-60 rounded-2xl bg-red-400 p-2">
      {message}
    </div>
  );
}
