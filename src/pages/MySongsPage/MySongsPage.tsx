import { useState } from "react";
import type { AddSongDto, Song } from "../../api/song/song";
import { PlaylistHeader } from "../../components/PlaylistHeader/PlaylistHeader";
import { HEADER_IMAGE_URL } from "../../constants/urls";
import { songQueries } from "../../api/song/songQueries";
import { useInfiniteSongs } from "../../hooks/useInfiniteSongs";
import { songMutations } from "../../api/song/songMutations";
import { useInfiniteQuery, useMutation } from "@tanstack/react-query";
import { InfiniteListFooter } from "../../components/Sections/InfiniteListFooter/InfiniteListFooter";
import { SongSection } from "../../components/Sections/SongSection/SongSection";
import { ConfirmModal } from "../../components/Modals/ConfirmModal/ConfirmModal";
import { CreateSongModal } from "../../components/Modals/CreateSongModal/CreateSongModal";
import { usePlayerActions } from "../../components/Layout/Player/hooks/usePlayerActions";

const PAGE_SIZE = 20;

export function MySongsPage() {
  const [songToDelete, setSongToDelete] = useState<Song | null>(null);
  const [isCreateSongModalOpen, setIsCreateSongModalOpen] = useState(false);

  const songsQuery = useInfiniteQuery(songQueries.mySongsInfinite(PAGE_SIZE));
  const {
    songs,
    hasNextPage,
    isFetchingNextPage,
    isNextPageError,
    loadSongs,
    handleLoadMore,
    sentinelRef,
  } = useInfiniteSongs(songsQuery);
  const deleteSong = useMutation(songMutations.delete);
  const createSong = useMutation(songMutations.create);
  const { playSong } = usePlayerActions();

  const handleCreateSong = (dto: AddSongDto) =>
    createSong.mutate(dto, {
      onError: (error) => console.error("Failed to create song", error),
    });

  if (songsQuery.isPending) return <p>Loading...</p>;
  if (songsQuery.isError) return <p>Error loading page.</p>;

  const handleDeleteSong = (id: string) => {
    const song = songs.find((s) => s.id === id);
    if (song) setSongToDelete(song);
  };

  return (
    <>
      <div className="flex flex-col gap-4">
        <PlaylistHeader
          headerImage={HEADER_IMAGE_URL}
          headerName="My songs"
          metadata={
            <div className="list-inside list-disc">
              <li> maybe you should post a new one?</li>
            </div>
          }
        />
        <button
          className="mr-4 cursor-pointer self-end rounded-xl bg-green-500/80 px-4 py-2 text-xs font-semibold transition-colors hover:bg-green-400/80 sm:mr-10 sm:px-6 sm:text-sm"
          onClick={() => setIsCreateSongModalOpen(true)}
        >
          Create new song
        </button>
        <SongSection
          songs={songs}
          onDeleteSong={handleDeleteSong}
          onClick={(song) =>
            playSong(song, songs, hasNextPage ? loadSongs : undefined)
          }
          showStatus
        />

        <InfiniteListFooter
          sentinelRef={sentinelRef}
          isLoading={isFetchingNextPage}
          canRetry={isNextPageError}
          onRetry={handleLoadMore}
        />
      </div>

      {isCreateSongModalOpen && (
        <CreateSongModal
          onClose={() => setIsCreateSongModalOpen(false)}
          onConfirm={handleCreateSong}
        />
      )}

      {songToDelete && (
        <ConfirmModal
          title="Delete song"
          message={
            <>
              Remove <b>{songToDelete.title}</b> from playlist?
            </>
          }
          onClose={() => setSongToDelete(null)}
          onConfirm={() =>
            deleteSong.mutate(songToDelete.id, {
              onError: (error) => console.error("Failed to delete song", error),
            })
          }
        />
      )}
    </>
  );
}
