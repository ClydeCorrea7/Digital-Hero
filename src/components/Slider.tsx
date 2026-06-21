import React, { useState } from 'react';

interface SliderProps {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (val: number) => void;
  tooltip?: string;
  unit?: string;
  step?: number;
  accentClass?: string;
}

export const Slider: React.FC<SliderProps> = ({
  label,
  min,
  max,
  value,
  onChange,
  tooltip,
  unit = '',
  step = 1,
  accentClass = 'accent-crimson',
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  // Calculate percentage for progress fill styling
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="slider-control">
      <div className="slider-header">
        <label className="slider-label">
          {label}
          {tooltip && (
            <span
              className="tooltip-trigger"
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              onClick={() => setShowTooltip(!showTooltip)}
              title={tooltip}
            >
              ?
              {showTooltip && <span className="tooltip-content">{tooltip}</span>}
            </span>
          )}
        </label>
        <span className="slider-value">
          {value}
          {unit && <span className="slider-unit"> {unit}</span>}
        </span>
      </div>
      <div className="slider-track-container">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          step={step}
          onChange={(e) => onChange(Number(e.target.value))}
          className={`custom-slider ${accentClass}`}
          style={{
            background: `linear-gradient(to right, var(--accent-fill) ${percentage}%, var(--slider-track-bg) ${percentage}%)`,
          }}
        />
      </div>
    </div>
  );
};
