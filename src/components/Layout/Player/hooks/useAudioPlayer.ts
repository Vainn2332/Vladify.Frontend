import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { RefObject, SyntheticEvent } from "react";
import type { Song } from "../../../../api/song/song";
import type { PlayerActions, PlayerState } from "../playerTypes";

interface AudioHandlers {
  onPlay: () => void;
  onPause: () => void;
  onTimeUpdate: (event: SyntheticEvent<HTMLAudioElement>) => void;
  onLoadedMetadata: (event: SyntheticEvent<HTMLAudioElement>) => void;
  onEnded: () => void;
  onVolumeChange: (event: SyntheticEvent<HTMLAudioElement>) => void;
}

interface AudioPlayer {
  audioRef: RefObject<HTMLAudioElement | null>;
  actions: PlayerActions;
  state: PlayerState;
  handlers: AudioHandlers;
}

const DEFAULT_AUDIO_VOLUME = 0.15;

export function useAudioPlayer(): AudioPlayer {
  const audioRef = useRef<HTMLAudioElement>(null);
  const queueRef = useRef<Song[]>([]);
  const currentIndexRef = useRef(-1);
  const loadedAudioUrlRef = useRef<string | null>(null);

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

  const playIndex = useCallback((index: number) => {
    const song = queueRef.current[index];
    const audio = audioRef.current;

    if (!song || !audio) return;

    const isAlreadyLoaded = loadedAudioUrlRef.current === song.audioUrl;

    currentIndexRef.current = index;
    setCurrentSong(song);
    setCanGoNext(index < queueRef.current.length - 1);

    if (!isAlreadyLoaded) {
      loadedAudioUrlRef.current = song.audioUrl;
      audio.src = song.audioUrl;
      setCurrentTime(0);
      setDuration(0);
    }

    void audio.play().catch((error) => {
      console.error("Failed to play song", error);
    });
  }, []);

  const playSong = useCallback(
    (song: Song, queue: Song[] = [song]) => {
      const index = queue.findIndex((item) => item.id === song.id);

      queueRef.current = queue;
      playIndex(index === -1 ? 0 : index);
    },
    [playIndex],
  );

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;

    if (!audio || !audio.src) return;

    if (audio.paused) {
      void audio.play().catch((error: unknown) => {
        console.error("Failed to play song", error);
      });
    } else {
      audio.pause();
    }
  }, []);

  const playNext = useCallback(() => {
    const nextIndex = currentIndexRef.current + 1;

    if (nextIndex < queueRef.current.length) playIndex(nextIndex);
  }, [playIndex]);

  const playPrevious = useCallback(() => {
    const audio = audioRef.current;

    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }

    const previousIndex = currentIndexRef.current - 1;

    if (previousIndex >= 0) playIndex(previousIndex);
  }, [playIndex]);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;

    if (!audio || !Number.isFinite(audio.duration)) return;

    audio.currentTime = time;
    setCurrentTime(time);
  }, []);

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
    }),
    [playNext],
  );

  return { audioRef, actions, state, handlers };
}
