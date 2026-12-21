import { Link } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  CardSection,
  type CardSectionItem,
} from "../../components/Sections/CardSection/CardSection";
import { songQueries } from "../../api/song/songQueries";
import { playlistQueries } from "../../api/playlist/playlistQueries";
import type { Song } from "../../api/song/song";
import type { Playlist } from "../../api/playlist/playlist";
import { playlistMutations } from "../../api/playlist/playlistMutations";
import { IconButton } from "../../components/Buttons/IconButton";
import { CirclePlus } from "lucide-react";
import { useState } from "react";
import { TextInputModal } from "../../components/Modals/TextInputModal";
import { usePlayerActions } from "../../components/Layout/Player/hooks/usePlayerActions";
import { imageUrl } from "../../utils/imageUrl";

const NEW_SONG_ITEMS = 25;
const PLAYLIST_ITEMS = 20;

function songToCardItem(song: Song): CardSectionItem {
  return {
    id: song.id,
    title: song.title,
    subtitle: song.author,
    imageUrl: song.coverUrl,
    fallbackImageUrl: imageUrl(song.id),
  };
}

function playlistToCardItem(playlist: Playlist): CardSectionItem {
  return {
    id: playlist.id,
    title: playlist.name,
    subtitle: playlist.authorName,
    imageUrl: imageUrl(playlist.id),
  };
}

function getPlaceholder(
  isPending: boolean,
  isError: boolean,
  emptyText: string,
) {
  if (isPending) return "Loading...";
  if (isError) return "Failed to load";

  return emptyText;
}

export function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { playSong } = usePlayerActions();
  const newSongs = useQuery(
    songQueries.newSongs({ pageNumber: 1, pageSize: NEW_SONG_ITEMS }),
  );
  const playlists = useQuery(
    playlistQueries.page({ pageNumber: 1, pageSize: PLAYLIST_ITEMS }),
  );
  const createPlaylist = useMutation(playlistMutations.create);

  const handleCreatePlaylist = (title: string) =>
    createPlaylist.mutate({ name: title });

  const songs = newSongs.data?.data ?? [];

  return (
    <>
      <CardSection
        title="New Songs"
        items={songs.map(songToCardItem)}
        onItemClick={(item) => {
          const song = songs.find((s) => s.id === item.id);
          if (song) {
            playSong(song, songs);
          }
        }}
        action={<Link to="/NewSongs">See all</Link>}
        placeholder={getPlaceholder(
          newSongs.isPending,
          newSongs.isError,
          "No songs yet",
        )}
      />

      <CardSection
        title="My Playlists"
        items={(playlists.data?.data ?? []).map(playlistToCardItem)}
        linkTemplate={(item) => `/playlists/${item.id}`}
        action={
          <IconButton
            icon={CirclePlus}
            size="lg"
            onClick={() => setIsModalOpen(true)}
            className="cursor-pointer hover:opacity-90"
          />
        }
        placeholder={getPlaceholder(
          playlists.isPending,
          playlists.isError,
          "Create your first playlist",
        )}
      />

      {isModalOpen && (
        <TextInputModal
          title="Create playlist"
          placeholder="Playlist name"
          submitLabel="Create"
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreatePlaylist}
        />
      )}
    </>
  );
}
