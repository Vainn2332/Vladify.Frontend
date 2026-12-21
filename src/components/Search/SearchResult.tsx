import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { SearchData } from "./SearchData";
import type { SearchResult } from "../../api/search/searchResult";
import { SONG_STATUS } from "../../api/song/songStatus";
import type { Song, SongSearchResult } from "../../api/song/song";
import { usePlayerActions } from "../Layout/Player/hooks/usePlayerActions";
import { imageUrl } from "../../utils/imageUrl";

const mapSearchSongResultToSong = (result: SongSearchResult): Song => ({
  id: result.id,
  title: result.title,
  album: "",
  author: result.author,
  status: SONG_STATUS.Approved, // api sends only approved songs in search
  authorId: 0,
  isAuthor: false,
  duration: "",
  audioUrl: result.audioUrl,
  coverUrl: result.coverUrl,
});

interface SearchResultProps {
  searchResult: SearchResult;
  onClose: () => void;
  contextMenuRef: RefObject<HTMLDivElement | null>;
}

export function SearchResult({
  searchResult,
  onClose,
  contextMenuRef,
}: SearchResultProps) {
  const { playSong } = usePlayerActions();
  const songs = searchResult.songs.map(mapSearchSongResultToSong);
  const [openMenuSongId, setOpenMenuSongId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => setOpenMenuSongId(null), []);

  const toggleMenu = (id: string) =>
    setOpenMenuSongId((current) => (current === id ? null : id));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openMenuSongId) closeMenu();
        else onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, openMenuSongId, closeMenu]);

  useEffect(() => {
    if (!openMenuSongId) return;

    const handleScroll = (e: Event) => {
      if (scrollRef.current?.contains(e.target as Node)) {
        closeMenu();
      }
    };

    // Element scroll doesn't bubble, so listen in capture phase.
    // contains() keeps playlist submenu scroll from closing the menu.
    document.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", closeMenu);

    return () => {
      document.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", closeMenu);
    };
  }, [openMenuSongId, closeMenu]);

  const hasResults =
    searchResult.songs.length > 0 ||
    searchResult.playlists.length > 0 ||
    searchResult.users.length > 0;

  return (
    <div className="absolute top-full left-1/2 z-10 mt-1 w-3/4 -translate-x-1/2 overflow-hidden rounded-2xl bg-white shadow-md sm:left-0 sm:w-full sm:translate-x-0">
      <div
        ref={scrollRef}
        className="flex max-h-48 min-h-20 scrollbar-thin flex-col gap-1 overflow-y-auto py-2 pr-1 pl-1"
      >
        {!hasResults && (
          <div className="mt-auto self-center p-2">No results found</div>
        )}

        {songs.map((song) => (
          <SearchData
            key={song.id}
            id={song.id}
            imageUrl={song.coverUrl}
            fallbackImageUrl={imageUrl(song.id)}
            title={song.title}
            subtitle={song.author}
            description="song"
            onClick={() => playSong(song, songs)}
            isMenuOpen={openMenuSongId === song.id}
            onToggleMenu={toggleMenu}
            onCloseMenu={closeMenu}
            song={song}
            contextMenuRef={contextMenuRef}
            onCloseSearch={onClose}
          />
        ))}

        {searchResult.playlists.map((playlist) => (
          <SearchData
            key={playlist.id}
            id={playlist.id}
            imageUrl={imageUrl(playlist.id)}
            title={playlist.name}
            subtitle={playlist.authorName}
            description="playlist"
            linkUrl={`/Playlists/${playlist.id}`}
            onCloseSearch={onClose}
          />
        ))}

        {searchResult.users.map((user) => (
          <SearchData
            key={user.id}
            id={user.id}
            imageUrl={imageUrl(user.id)}
            title={user.name}
            description="user"
            onCloseSearch={onClose}
          />
        ))}
      </div>
    </div>
  );
}
