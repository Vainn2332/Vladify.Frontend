import { useEffect, useRef } from "react";

const ROOT_MARGIN = "200px 0px";

export function useInfiniteScroll(
  onLoadMore: () => void, //must be stable ref (in useCallback)
  canLoadMore: boolean,
) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !canLoadMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) onLoadMore();
      },
      { rootMargin: ROOT_MARGIN },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [canLoadMore, onLoadMore]);

  return sentinelRef;
}
