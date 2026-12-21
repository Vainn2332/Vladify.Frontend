import {
  Pause as PauseIcon,
  Play as PlayIcon,
  SkipBack as SkipBackIcon,
  SkipForward as SkipForwardIcon,
  Volume1 as VolumeIcon,
} from "lucide-react";
import { useState } from "react";
import { IconButton } from "../../Buttons/IconButton";
import { CoverImage } from "../../CoverImage/CoverImage";
import { imageUrl } from "../../../utils/imageUrl";
import { formatSeconds } from "../../../utils/formatDuration";
import { usePlayerActions } from "./hooks/usePlayerActions";
import { usePlayerState } from "./hooks/usePlayerState";
import { PlayerSlider } from "./PlayerSlider";

const BUTTON_CLASS =
  "text-gray-200 hover:text-white disabled:cursor-default disabled:opacity-40";

export function Player() {
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    canGoNext,
  } = usePlayerState();
  const { togglePlay, playNext, playPrevious, seek, setVolume } =
    usePlayerActions();

  const [seekPreview, setSeekPreview] = useState<{
    songId: string | null;
    time: number;
  } | null>(null);

  const currentSongId = currentSong?.id ?? null;
  const previewTime =
    seekPreview?.songId === currentSongId ? seekPreview.time : null;
  const playbackTime = previewTime ?? Math.min(currentTime, duration || 0);

  function handleSeekChange(time: number) {
    setSeekPreview({ songId: currentSongId, time });
  }

  function handleSeekCommit(time: number) {
    seek(time);
    setSeekPreview(null);
  }

  return (
    <div className="fixed right-0 bottom-0 left-0 z-50 grid grid-cols-3 items-center bg-cyan-950 p-2 px-1 text-white sm:px-2">
      <div className="flex items-center gap-1 sm:gap-2">
        {currentSong ? (
          <>
            <div className="size-8 shrink-0 overflow-hidden rounded-lg bg-gray-100 sm:size-14">
              <CoverImage
                alt="track cover"
                url={currentSong.coverUrl}
                fallbackUrl={imageUrl(currentSong.id)}
                className="w-full sm:w-full"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="line-clamp-2 text-xs wrap-break-word sm:text-sm">
                {currentSong.title}
              </span>
              <span className="text-2xs line-clamp-2 wrap-break-word text-gray-400 sm:text-xs">
                {currentSong.author}
              </span>
            </div>
          </>
        ) : (
          <span className="text-xs text-gray-400 sm:text-sm">
            Nothing playing
          </span>
        )}
      </div>

      <div className="flex w-full max-w-xl flex-col items-center justify-self-center px-1">
        <div className="flex items-center gap-4">
          <IconButton
            icon={SkipBackIcon}
            isFilled={true}
            aria-label="Previous track"
            className={BUTTON_CLASS}
            disabled={!currentSong}
            onClick={playPrevious}
          />
          <IconButton
            icon={isPlaying ? PauseIcon : PlayIcon}
            isFilled={true}
            aria-label={isPlaying ? "Pause" : "Play"}
            className={BUTTON_CLASS}
            disabled={!currentSong}
            onClick={togglePlay}
          />
          <IconButton
            icon={SkipForwardIcon}
            isFilled={true}
            aria-label="Next track"
            className={BUTTON_CLASS}
            disabled={!canGoNext}
            onClick={playNext}
          />
        </div>

        <div className="text-2xs mt-1 flex w-full items-center gap-2 text-gray-400">
          <span className="w-8 text-right tabular-nums">
            {formatSeconds(playbackTime)}
          </span>
          <PlayerSlider
            className="w-full"
            disabled={!duration}
            max={duration || 0}
            onChange={handleSeekChange}
            onCommit={handleSeekCommit}
            step={0.1}
            value={playbackTime}
          />
          <span className="w-8 tabular-nums">{formatSeconds(duration)}</span>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-end gap-1">
        <VolumeIcon className="h-5 w-5 fill-current" />
        <PlayerSlider
          className="w-16 sm:w-20"
          max={100}
          onChange={(value) => setVolume(value / 100)}
          value={Math.round(volume * 100)}
        />
      </div>
    </div>
  );
}
