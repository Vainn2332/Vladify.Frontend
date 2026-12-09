import { useCallback } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { PlaylistHeader } from "../../components/PlaylistHeader/PlaylistHeader";
import { songQueries } from "../../api/song/songQueries";
import { useInfiniteScroll } from "../../hooks/useInfiniteScroll";
import { SongSection } from "../../components/Sections/SongSection/SongSection";
import { usePlayerActions } from "../../components/Layout/Player/hooks/usePlayerActions";

const PAGE_SIZE = 20;

export function NewSongsPage() {
  const {
    data,
    isPending,
    isError,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
  } = useInfiniteQuery(songQueries.newSongsInfinite(PAGE_SIZE));
  const { playSong } = usePlayerActions();

  const canLoadMore =
    hasNextPage && !isFetchingNextPage && !isFetchNextPageError;

  //after checking "isPending & isError" isFetchNextPageError sets as "never"
  // but it still might occur,so we set it to bool explicitly
  const canRetryNextPage: boolean = isFetchNextPageError;

  // one loader for the scroll sentinel, the retry button and the player queue
  const loadNextPage = useCallback(async () => {
    const result = await fetchNextPage();

    if (result.isFetchNextPageError) {
      throw result.error ?? new Error("Failed to load next page");
    }

    // the player needs the full list to rebase its queue, not just the new page
    return result.data?.pages.flatMap((page) => page.data) ?? [];
  }, [fetchNextPage]);

  const handleLoadNextPage = useCallback(() => {
    void loadNextPage().catch((error) => {
      console.error("Failed to load next page", error);
    });
  }, [loadNextPage]);

  const sentinelRef = useInfiniteScroll(handleLoadNextPage, canLoadMore);

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error loading page.</p>;

  const songs = data.pages.flatMap((page) => page.data);

  return (
    <div className="flex flex-col gap-8">
      <PlaylistHeader headerImage="someImage" headerName="New songs" />

      <SongSection
        songs={songs}
        onClick={(song) =>
          playSong(song, songs, hasNextPage ? loadNextPage : undefined)
        }
      />

      <div ref={sentinelRef} className="h-px w-full" />

      {isFetchingNextPage && (
        <p className="text-center text-sm text-black/50">Loading more...</p>
      )}
      {canRetryNextPage && (
        <button
          type="button"
          className="cursor-pointer self-center rounded-lg px-2 ring-1 ring-black/20 hover:bg-black/5"
          onClick={handleLoadNextPage}
        >
          Retry
        </button>
      )}
    </div>
  );
}
