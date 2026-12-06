import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  CardSection,
  type CardSectionItem,
} from "../../components/Sections/CardSection/CardSection";
import { songQueries } from "../../api/song/songQueries";
import { playlistQueries } from "../../api/playlist/playlistQueries";
import type { Song } from "../../api/song/song";
import type { Playlist } from "../../api/playlist/playlist";

const NEW_SONG_ITEMS = 25;
const PLAYLIST_ITEMS = 20;

function songToCardItem(song: Song): CardSectionItem {
  return {
    id: song.id,
    title: song.title,
    subtitle: song.author,
    imageUrl: song.coverUrl,
  };
}

function playlistToCardItem(playlist: Playlist): CardSectionItem {
  return {
    id: playlist.id,
    title: playlist.name,
    subtitle: playlist.authorName,
    imageUrl: `https://picsum.photos/seed/${playlist.id}/300/300`,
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
  const newSongs = useQuery(
    songQueries.newSongs({ pageNumber: 1, pageSize: NEW_SONG_ITEMS }),
  );
  const playlists = useQuery(
    playlistQueries.page({ pageNumber: 1, pageSize: PLAYLIST_ITEMS }),
  );

  if (newSongs.error || playlists.error)
    console.log("smth went wrong ", newSongs.error, playlists.error);

  return (
    <>
      <CardSection
        title="New Songs"
        items={(newSongs.data?.data ?? []).map(songToCardItem)}
        linkTemplate={(item) => `/tracks/${item.id}`}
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
        placeholder={getPlaceholder(
          playlists.isPending,
          playlists.isError,
          "No playlists yet",
        )}
      />
    </>
  );
}
