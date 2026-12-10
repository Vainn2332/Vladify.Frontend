import { useInfiniteQuery } from "@tanstack/react-query";
import { PlaylistHeader } from "../../components/PlaylistHeader/PlaylistHeader";
import { songQueries } from "../../api/song/songQueries";
import { useInfiniteSongs } from "../../hooks/useInfiniteSongs";
import { InfiniteListFooter } from "../../components/Sections/InfiniteListFooter/InfiniteListFooter";
import { SongSection } from "../../components/Sections/SongSection/SongSection";
import { usePlayerActions } from "../../components/Layout/Player/hooks/usePlayerActions";

const PAGE_SIZE = 20;

export function NewSongsPage() {
  const songsQuery = useInfiniteQuery(songQueries.newSongsInfinite(PAGE_SIZE));
  const {
    songs,
    hasNextPage,
    isFetchingNextPage,
    isNextPageError,
    loadSongs,
    handleLoadMore,
    sentinelRef,
  } = useInfiniteSongs(songsQuery);
  const { playSong } = usePlayerActions();

  if (songsQuery.isPending) return <p>Loading...</p>;
  if (songsQuery.isError) return <p>Error loading page.</p>;

  return (
    <div className="flex flex-col gap-8">
      <PlaylistHeader headerImage="someImage" headerName="New songs" />

      <SongSection
        songs={songs}
        onClick={(song) =>
          playSong(song, songs, hasNextPage ? loadSongs : undefined)
        }
      />

      <InfiniteListFooter
        sentinelRef={sentinelRef}
        isLoading={isFetchingNextPage}
        canRetry={isNextPageError}
        onRetry={handleLoadMore}
      />
    </div>
  );
}
