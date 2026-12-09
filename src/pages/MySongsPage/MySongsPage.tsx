import { useCallback, useState } from "react";
import type { AddSongDto, Song } from "../../api/song/song";
import { PlaylistHeader } from "../../components/PlaylistHeader/PlaylistHeader";
import { HEADER_IMAGE_URL } from "../../constants/urls";
import { songQueries } from "../../api/song/songQueries";
import { useInfiniteScroll } from "../../hooks/useInfiniteScroll";
import { songMutations } from "../../api/song/songMutations";
import { useInfiniteQuery, useMutation } from "@tanstack/react-query";
import { SongSection } from "../../components/Sections/SongSection/SongSection";
import { ConfirmModal } from "../../components/Modals/ConfirmModal/ConfirmModal";
import { CreateSongModal } from "../../components/Modals/CreateSongModal/CreateSongModal";
import { usePlayerActions } from "../../components/Layout/Player/hooks/usePlayerActions";

const PAGE_SIZE = 20;

export function MySongsPage() {
  const [songToDelete, setSongToDelete] = useState<Song | null>(null);
  const [isCreateSongModalOpen, setIsCreateSongModalOpen] = useState(false);

  const {
    data,
    isPending,
    isError,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
  } = useInfiniteQuery(songQueries.mySongsInfinite(PAGE_SIZE));
  const deleteSong = useMutation(songMutations.delete);
  const createSong = useMutation(songMutations.create);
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

  const handleCreateSong = (dto: AddSongDto) =>
    createSong.mutate(dto, {
      onError: (error) => console.error("Failed to create song", error),
    });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error loading page.</p>;

  const songs = data.pages.flatMap((page) => page.data);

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
            playSong(song, songs, hasNextPage ? loadNextPage : undefined)
          }
          showStatus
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
