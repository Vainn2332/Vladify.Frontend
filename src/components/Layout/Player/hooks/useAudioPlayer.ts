import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { RefObject, SyntheticEvent } from "react";
import type { Song } from "../../../../api/song/song";
import { useToast } from "../../../../hooks/useToast";
import type { LoadMoreSongs, PlayerActions, PlayerState } from "../playerTypes";

interface AudioHandlers {
  onPlay: () => void;
  onPause: () => void;
  onTimeUpdate: (event: SyntheticEvent<HTMLAudioElement>) => void;
  onLoadedMetadata: (event: SyntheticEvent<HTMLAudioElement>) => void;
  onEnded: () => void;
  onVolumeChange: (event: SyntheticEvent<HTMLAudioElement>) => void;
  onError: () => void;
}

interface AudioPlayer {
  audioRef: RefObject<HTMLAudioElement | null>;
  actions: PlayerActions;
  state: PlayerState;
  handlers: AudioHandlers;
}

const DEFAULT_AUDIO_VOLUME = 0.15;
const RESTART_THRESHOLD_SECONDS = 3;
const PLAYBACK_ERROR_MESSAGE = "Couldn't play this track";

export function useAudioPlayer(): AudioPlayer {
  const audioRef = useRef<HTMLAudioElement>(null);
  const queueRef = useRef<Song[]>([]);
  const queueLoaderRef = useRef<LoadMoreSongs | null>(null);
  const isLoadingQueueRef = useRef(false);
  const currentIndexRef = useRef(-1);
  const loadedAudioUrlRef = useRef<string | null>(null);
  const showToast = useToast();

  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false); //state that we get from <audio>events(we don't manage it ourselves)
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(DEFAULT_AUDIO_VOLUME);
  const [canGoNext, setCanGoNext] = useState(false);

  // the <audio> element starts with the browser default volume (1), so the state must be applied to it
  useEffect(() => {
    const audio = audioRef.current;

    if (audio) audio.volume = volume;
  }, [volume]);

  // AbortError is expected when a new src replaces the current one, so it stays silent
  const showPlaybackError = useCallback(
    (error: unknown) => {
      if (error instanceof DOMException && error.name === "AbortError") return;
      // media loading failures also fire the audio error event, which shows its own toast
      if (audioRef.current?.error) return;

      showToast(PLAYBACK_ERROR_MESSAGE);
    },
    [showToast],
  );

  const playIndex = useCallback(
    (index: number) => {
      const song = queueRef.current[index];
      const audio = audioRef.current;

      if (!song || !audio) return;

      const isAlreadyLoaded = loadedAudioUrlRef.current === song.audioUrl;

      currentIndexRef.current = index;
      setCurrentSong(song);
      setCanGoNext(
        index < queueRef.current.length - 1 || queueLoaderRef.current !== null,
      );

      if (!isAlreadyLoaded) {
        loadedAudioUrlRef.current = song.audioUrl;
        audio.src = song.audioUrl;
        setCurrentTime(0);
        setDuration(0);
      }

      void audio.play().catch(showPlaybackError);
    },
    [showPlaybackError],
  );

  const playSong = useCallback(
    (song: Song, queue: Song[] = [song], loadMore?: LoadMoreSongs) => {
      const index = queue.findIndex((item) => item.id === song.id);

      queueRef.current = queue;
      queueLoaderRef.current = loadMore ?? null;
      playIndex(index === -1 ? 0 : index);
    },
    [playIndex],
  );

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;

    if (!audio?.src) return;

    if (audio.paused) {
      void audio.play().catch(showPlaybackError);
    } else {
      audio.pause();
    }
  }, [showPlaybackError]);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;

    if (!audio || !Number.isFinite(audio.duration)) return;

    audio.currentTime = time;
    setCurrentTime(time);
  }, []);

  const playPrevious = useCallback(() => {
    const audio = audioRef.current;

    if (audio && audio.currentTime > RESTART_THRESHOLD_SECONDS) {
      seek(0);
      return;
    }

    const previousIndex = currentIndexRef.current - 1;

    if (previousIndex >= 0) playIndex(previousIndex);
  }, [playIndex, seek]);

  // songs are loaded page by page, so the queue grows only when playback reaches its end
  const advanceQueue = useCallback(async () => {
    let nextIndex = currentIndexRef.current + 1;

    if (nextIndex >= queueRef.current.length) {
      const loadMore = queueLoaderRef.current;

      if (!loadMore || isLoadingQueueRef.current) {
        setCanGoNext(false);
        return;
      }

      isLoadingQueueRef.current = true;
      const queueAtStart = queueRef.current;
      const playingSong = queueAtStart[currentIndexRef.current];

      try {
        const loadedSongs = await loadMore();

        // the user started another track while the next page was loading
        if (queueRef.current !== queueAtStart) return;

        // the loader returns all loaded pages, so the queue is replaced instead of
        // appended: this keeps it in sync with songs scrolled into view meanwhile
        const playingIndex = playingSong
          ? loadedSongs.findIndex((song) => song.id === playingSong.id)
          : -1;

        if (playingIndex === -1 || playingIndex >= loadedSongs.length - 1) {
          queueLoaderRef.current = null;
          setCanGoNext(false);
          return;
        }

        queueRef.current = loadedSongs;
        nextIndex = playingIndex + 1;
      } catch {
        // the query cache shows the error toast; next stays enabled for retry
        return;
      } finally {
        isLoadingQueueRef.current = false;
      }
    }

    playIndex(nextIndex);
  }, [playIndex]);

  const playNext = useCallback(() => {
    void advanceQueue();
  }, [advanceQueue]);

  const changeVolume = useCallback((value: number) => {
    const audio = audioRef.current;

    if (audio) audio.volume = value;
  }, []);

  const actions = useMemo<PlayerActions>(
    () => ({
      playSong,
      togglePlay,
      playNext,
      playPrevious,
      seek,
      setVolume: changeVolume,
    }),
    [playSong, togglePlay, playNext, playPrevious, seek, changeVolume],
  );

  const state = useMemo<PlayerState>(
    () => ({
      currentSong,
      isPlaying,
      currentTime,
      duration,
      volume,
      canGoNext,
    }),
    [currentSong, isPlaying, currentTime, duration, volume, canGoNext],
  );

  const handlers = useMemo<AudioHandlers>(
    () => ({
      onPlay: () => setIsPlaying(true),
      onPause: () => setIsPlaying(false),
      onTimeUpdate: (event) => {
        setCurrentTime(event.currentTarget.currentTime);
      },
      onLoadedMetadata: (event) => {
        const audioDuration = event.currentTarget.duration;

        setDuration(Number.isFinite(audioDuration) ? audioDuration : 0);
      },
      onEnded: () => {
        setIsPlaying(false);
        playNext();
      },
      onVolumeChange: (event) => {
        setVolume(event.currentTarget.volume);
      },
      onError: () => {
        showToast(PLAYBACK_ERROR_MESSAGE);
      },
    }),
    [playNext, showToast],
  );

  return { audioRef, actions, state, handlers };
}
