import { useRef } from "react";
import type { CSSProperties } from "react";
import "./PlayerSlider.css";

interface PlayerSliderProps {
  value: number;
  max: number;
  ariaLabel: string;
  onChange: (value: number) => void;
  onCommit?: (value: number) => void;
  step?: number;
  disabled?: boolean;
  className?: string;
}

export function PlayerSlider({
  value,
  max,
  ariaLabel,
  onChange,
  onCommit,
  step = 1,
  disabled = false,
  className = "",
}: PlayerSliderProps) {
  const isDraggingRef = useRef(false);
  const latestValueRef = useRef(value);

  const progress = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  const style = { "--slider-progress": `${progress}%` } as CSSProperties;

  function handleChange(next: number) {
    latestValueRef.current = next;
    onChange(next);

    // keyboard changes have no release event, so they are committed at once
    if (onCommit && !isDraggingRef.current) onCommit(next);
  }

  function handlePointerDown() {
    if (!onCommit) return;

    isDraggingRef.current = true;
    latestValueRef.current = value;

    const finish = () => {
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      isDraggingRef.current = false;
      onCommit(latestValueRef.current);
    };

    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
  }

  return (
    <div className={`player-slider ${className}`} style={style}>
      <div className="player-slider__track" />
      <div className="player-slider__fill" />
      <input
        type="range"
        min="0"
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(event) => handleChange(Number(event.target.value))}
        onPointerDown={handlePointerDown}
        className="player-slider__input"
      />
    </div>
  );
}
