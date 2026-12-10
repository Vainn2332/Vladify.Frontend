import type { RefObject } from "react";

interface InfiniteListFooterProps {
  sentinelRef: RefObject<HTMLDivElement | null>;
  isLoading: boolean;
  canRetry: boolean;
  onRetry: () => void;
}

export function InfiniteListFooter({
  sentinelRef,
  isLoading,
  canRetry,
  onRetry,
}: InfiniteListFooterProps) {
  return (
    <>
      <div ref={sentinelRef} className="h-px w-full" />

      {isLoading && (
        <p className="text-center text-sm text-black/50">Loading more...</p>
      )}
      {canRetry && (
        <button
          type="button"
          className="cursor-pointer self-center rounded-lg px-2 ring-1 ring-black/20 hover:bg-black/5"
          onClick={onRetry}
        >
          Retry
        </button>
      )}
    </>
  );
}
