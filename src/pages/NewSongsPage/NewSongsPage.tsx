import { useCallback } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { PlaylistHeader } from "../../components/PlaylistHeader/PlaylistHeader";
import { songQueries } from "../../api/song/songQueries";
import { useInfiniteScroll } from "../../hooks/useInfiniteScroll";
import { SongSection } from "../../components/Sections/SongSection/SongSection";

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

  const canLoadMore =
    hasNextPage && !isFetchingNextPage && !isFetchNextPageError;

  //after checking "isPending & isError" isFetchNextPageError sets as "never"
  // but it still might occur,so we set it to bool explicitly
  const canRetryNextPage: boolean = isFetchNextPageError;

  const handleFetchNextPage = useCallback(
    () =>
      fetchNextPage().catch((error) => {
        console.error("Failed to load next page", error);
      }),
    [fetchNextPage],
  );

  const loadMore = useCallback(() => {
    if (!canLoadMore) return;
    void handleFetchNextPage();
  }, [canLoadMore, handleFetchNextPage]);

  const sentinelRef = useInfiniteScroll(loadMore, canLoadMore);

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error loading page.</p>;

  const songs = data.pages.flatMap((page) => page.data);

  //TODO: implement song playback when clicking on a song in the playlist
  const handleClick = (id: string) => {
    console.log(`song with ${id} clicked!`);
  };

  return (
    <div className="flex flex-col gap-8">
      <PlaylistHeader headerImage="someImage" headerName="New songs" />

      <SongSection songs={songs} onClick={handleClick} />

      <div ref={sentinelRef} className="h-px w-full" />

      {isFetchingNextPage && (
        <p className="text-center text-sm text-black/50">Loading more...</p>
      )}
      {canRetryNextPage && (
        <button
          type="button"
          className="cursor-pointer self-center rounded-lg px-2 ring-1 ring-black/20 hover:bg-black/5"
          onClick={() => {
            void handleFetchNextPage();
          }}
        >
          Retry
        </button>
      )}
    </div>
  );
}
