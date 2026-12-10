import { useRef } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import "./PlayerSlider.css";

interface PlayerSliderProps {
  value: number;
  max: number;
  onChange: (value: number) => void;
  onCommit?: (value: number) => void;
  step?: number;
  disabled?: boolean;
  className?: string;
}

export function PlayerSlider({
  value,
  max,
  onChange,
  onCommit,
  step = 1,
  disabled = false,
  className = "",
}: PlayerSliderProps) {
  const isDraggingRef = useRef(false);
  const latestValueRef = useRef(value);

  const progress = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const style = { "--slider-progress": progress } as CSSProperties;

  function handleChange(next: number) {
    latestValueRef.current = next;
    onChange(next);

    // keyboard changes have no release event, so they are committed at once
    if (onCommit && !isDraggingRef.current) onCommit(next);
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLInputElement>) {
    if (!onCommit) return;

    // capture keeps pointerup on the input even when the cursor leaves it
    event.currentTarget.setPointerCapture(event.pointerId);
    isDraggingRef.current = true;
    latestValueRef.current = value;
  }

  function handlePointerUp() {
    if (!isDraggingRef.current) return;

    isDraggingRef.current = false;
    onCommit?.(latestValueRef.current);
  }

  function handlePointerCancel() {
    isDraggingRef.current = false;
  }

  function handleLostPointerCapture() {
    // a disabled input loses capture without firing pointercancel (e.g. a track change)
    isDraggingRef.current = false;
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
        onChange={(event) => handleChange(Number(event.target.value))}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onLostPointerCapture={handleLostPointerCapture}
        className="player-slider__input"
      />
    </div>
  );
}
