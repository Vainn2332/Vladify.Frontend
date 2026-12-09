import type { Song } from "../../../api/song/song";

// resolves with the full list of loaded songs (all pages), not just the next page
export type LoadMoreSongs = () => Promise<Song[]>;

export interface PlayerActions {
  playSong: (song: Song, queue?: Song[], loadMore?: LoadMoreSongs) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrevious: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
}

export interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  canGoNext: boolean;
}
