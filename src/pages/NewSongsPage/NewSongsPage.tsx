import { useState } from "react";
import { useInfiniteQuery, useMutation } from "@tanstack/react-query";
import { PlaylistHeader } from "../../components/PlaylistHeader/PlaylistHeader";
import { songQueries } from "../../api/song/songQueries";
import { songMutations } from "../../api/song/songMutations";
import type { Song } from "../../api/song/song";
import { useInfiniteSongs } from "../../hooks/useInfiniteSongs";
import { InfiniteListFooter } from "../../components/Sections/InfiniteListFooter/InfiniteListFooter";
import { SongSection } from "../../components/Sections/SongSection/SongSection";
import { ConfirmModal } from "../../components/Modals/ConfirmModal/ConfirmModal";
import { usePlayerActions } from "../../components/Layout/Player/hooks/usePlayerActions";

const PAGE_SIZE = 20;

export function NewSongsPage() {
  const [songToReject, setSongToReject] = useState<Song | null>(null);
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
  const rejectSong = useMutation(songMutations.reject);
  const { playSong } = usePlayerActions();

  if (songsQuery.isPending) return <p>Loading...</p>;
  if (songsQuery.isError) return <p>Error loading page.</p>;

  const handleRejectSong = (id: string) => {
    const song = songs.find((s) => s.id === id);
    if (song) setSongToReject(song);
  };

  return (
    <>
      <div className="flex flex-col gap-8">
        <PlaylistHeader headerImage="someImage" headerName="New songs" />

        <SongSection
          songs={songs}
          onRejectSong={handleRejectSong}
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

      {songToReject && (
        <ConfirmModal
          title="Reject song"
          message={
            <>
              Reject <b>{songToReject.title}</b>?
            </>
          }
          onClose={() => setSongToReject(null)}
          onConfirm={() => rejectSong.mutate(songToReject.id)}
        />
      )}
    </>
  );
}
