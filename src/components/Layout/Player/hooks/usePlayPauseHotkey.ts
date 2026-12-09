import { useEffect } from "react";

const IGNORED_TARGETS = [
  "input:not([type='range'])",
  "textarea",
  "select",
  "button",
  "a[href]",
  "[contenteditable]:not([contenteditable='false'])",
  "[role='button']",
].join(", ");

export function usePlayPauseHotkey(togglePlay: () => void, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    function handleKeyDown(event: KeyboardEvent) {
      const isRepeatableOrNonSpaceClick =
        event.code !== "Space" || event.repeat;
      const isKeyPlusSpaceCombination =
        event.ctrlKey || event.altKey || event.metaKey;
      const isEventAlreadyProceededByOtherHandler = event.defaultPrevented;
      const isInIgnoredTargets =
        event.target instanceof Element &&
        event.target.closest(IGNORED_TARGETS);

      if (isRepeatableOrNonSpaceClick) return;
      if (isKeyPlusSpaceCombination) return;
      if (isEventAlreadyProceededByOtherHandler) return;
      if (isInIgnoredTargets) return;

      event.preventDefault();
      togglePlay();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enabled, togglePlay]);
}
