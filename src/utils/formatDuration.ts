// "00:03:20" (TimeSpan hh:mm:ss) -> "3:20"
export function formatDuration(duration: string): string {
  const [, minutes = "0", seconds = "0"] = duration.split(":");

  return `${Number.parseInt(minutes)}:${seconds.slice(0, 2)}`;
}

// seconds -> "3:20"
export function formatSeconds(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "0:00";

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);

  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}
