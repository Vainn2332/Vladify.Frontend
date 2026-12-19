import { useState } from "react";
import { PlaylistHeader } from "../../components/PlaylistHeader/PlaylistHeader";
import { SongSection } from "../../components/Sections/SongSection/SongSection";
import { ConfirmModal } from "../../components/Modals/ConfirmModal/ConfirmModal";
import { TextInputModal } from "../../components/Modals/TextInputModal";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { playlistQueries } from "../../api/playlist/playlistQueries";
import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import { playlistMutations } from "../../api/playlist/playlistMutations";
import { songMutations } from "../../api/song/songMutations";
import type { Song } from "../../api/song/song";
import { HEADER_IMAGE_URL } from "../../constants/urls";
import { useInfiniteSongs } from "../../hooks/useInfiniteSongs";
import { InfiniteListFooter } from "../../components/Sections/InfiniteListFooter/InfiniteListFooter";
import { usePlayerActions } from "../../components/Layout/Player/hooks/usePlayerActions";

const PAGE_SIZE = 20;

interface PlaylistPageContentProps {
  playlistId: string;
}

export function PlaylistPage() {
  const { playlistId } = useParams<string>();

  if (!playlistId) return <Navigate to="/MyPlaylists" replace />;

  return <PlaylistPageContent key={playlistId} playlistId={playlistId} />;
}

function PlaylistPageContent({ playlistId }: PlaylistPageContentProps) {
  const [isRenameModalOpen, setIsRenameModalOpen] = useState(false);
  const [isDeletePlaylistModalOpen, setIsDeletePlaylistModalOpen] =
    useState(false);
  const [songToReject, setSongToReject] = useState<Song | null>(null);

  const navigate = useNavigate();
  const { playSong } = usePlayerActions();

  const { data, isPending, isError } = useQuery(
    playlistQueries.detail(playlistId),
  );
  const songsQuery = useInfiniteQuery(
    playlistQueries.songsInfinite(playlistId, PAGE_SIZE),
  );
  const {
    songs,
    hasNextPage,
    isFetchingNextPage,
    isNextPageError,
    loadSongs,
    handleLoadMore,
    sentinelRef,
  } = useInfiniteSongs(songsQuery);
  const renamePlaylist = useMutation(playlistMutations.rename);
  const deletePlaylist = useMutation(playlistMutations.delete);
  const deleteSongFromPlaylist = useMutation(
    playlistMutations.removeSongFromPlaylist,
  );
  const rejectSong = useMutation(songMutations.reject);

  if (isPending || songsQuery.isPending) return <p>Loading...</p>;
  if (isError || songsQuery.isError || !data)
    return <p>Error loading playlist.</p>;

  const handleRename = (name: string) =>
    renamePlaylist.mutate({ id: playlistId, name });
  const handleDelete = (id: string) => {
    deletePlaylist.mutate(id, {
      onSuccess: () => void navigate("/MyPlaylists", { replace: true }),
    });
  };

  const handleDeleteSongFromPlaylist = (songId: string) =>
    deleteSongFromPlaylist.mutate({
      playlistId,
      songId,
    });

  const handleRejectSong = (id: string) => {
    const song = songs.find((s) => s.id === id);
    if (song) setSongToReject(song);
  };

  return (
    <>
      <PlaylistHeader
        headerImage={HEADER_IMAGE_URL}
        headerName={data.name}
        metadata={
          <div className="list-inside list-disc">
            <li> {data.authorName}</li>
            <li> {songs.length} songs loaded</li>
          </div>
        }
        onDelete={
          data.isOwner ? () => setIsDeletePlaylistModalOpen(true) : undefined
        }
        onRename={data.isOwner ? () => setIsRenameModalOpen(true) : undefined}
      />

      <div className="mt-16 flex flex-col gap-4">
        <SongSection
          songs={songs}
          onDeleteSongFromPlaylist={
            data.isOwner ? handleDeleteSongFromPlaylist : undefined
          }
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

      {isRenameModalOpen && (
        <TextInputModal
          title="Rename playlist"
          placeholder="Playlist name"
          initialValue={data.name}
          onClose={() => setIsRenameModalOpen(false)}
          onSubmit={handleRename}
        />
      )}

      {isDeletePlaylistModalOpen && (
        <ConfirmModal
          message={
            <>
              Are you sure you want to delete <b>{data.name}</b>?
            </>
          }
          onClose={() => setIsDeletePlaylistModalOpen(false)}
          onConfirm={() => handleDelete(playlistId)}
          title="Delete playlist"
        />
      )}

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
