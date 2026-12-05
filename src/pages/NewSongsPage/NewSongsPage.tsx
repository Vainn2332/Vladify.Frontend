import { useQuery } from "@tanstack/react-query";
import { PlaylistHeader } from "../../components/PlaylistHeader/PlaylistHeader";
import { songQueries } from "../../api/song/songQueries";
import { usePagination } from "../../hooks/usePagination";
import { SongSection } from "../../components/Sections/SongSection/SongSection";

export function NewSongsPage() {
  const { pageNumber, pageSize } = usePagination();

  const {
    data: response,
    isPending,
    isError,
  } = useQuery(songQueries.newSongs({ pageNumber, pageSize }));

  if (isPending) return <p>Loading...</p>;
  if (isError || !response) return <p>Error loading page.</p>;

  const songs = response.data ?? [];

  //TODO: implement song playback when clicking on a song in the playlist
  const handleClick = (id: string) => {
    console.log(`song with ${id} clicked!`);
  };

  return (
    <div className="flex flex-col gap-8">
      <PlaylistHeader headerImage="bla" headerName="New songs" />

      <SongSection songs={songs} onClick={handleClick} />
    </div>
  );
}
