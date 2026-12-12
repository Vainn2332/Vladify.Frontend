import { useCallback } from "react";
import type {
  InfiniteData,
  UseInfiniteQueryResult,
} from "@tanstack/react-query";
import type { PagedResult } from "../api/dtos/pagedResult";
import type { Song } from "../api/song/song";
import { useInfiniteScroll } from "./useInfiniteScroll";

type SongsQueryResult = UseInfiniteQueryResult<
  InfiniteData<PagedResult<Song>>,
  Error
>;

// shared by the pages that load songs page by page and feed them to the player
export function useInfiniteSongs(query: SongsQueryResult) {
  const {
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
  } = query;

  const canLoadMore =
    hasNextPage && !isFetchingNextPage && !isFetchNextPageError;

  // resolves with every loaded song, not just the next page, so the player
  // can rebase its queue on the same list the page shows
  const loadSongs = useCallback(async () => {
    const result = await fetchNextPage();

    if (result.isFetchNextPageError) {
      throw result.error ?? new Error("Failed to load next page");
    }

    return result.data?.pages.flatMap((page) => page.data) ?? [];
  }, [fetchNextPage]);

  const handleLoadMore = useCallback(() => {
    // the query cache already shows the error toast, the rejection is only
    // swallowed here to avoid an unhandled promise
    void loadSongs().catch(() => {});
  }, [loadSongs]);

  const sentinelRef = useInfiniteScroll(handleLoadMore, canLoadMore);

  return {
    songs: query.data?.pages.flatMap((page) => page.data) ?? [],
    hasNextPage,
    isFetchingNextPage,
    isNextPageError: isFetchNextPageError,
    loadSongs,
    handleLoadMore,
    sentinelRef,
  };
}
