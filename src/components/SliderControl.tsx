import { useId } from "react";
import type { CSSProperties } from "react";

interface SliderControlProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

// Genbrugelig slider: label + den aktuelle værdi + range
export function SliderControl({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
}: SliderControlProps) {
  // useId laver et unikt id, så <label> og <input> hænger sammen
  const id = useId();

  // Hvor langt sliderens farvede spor skal gå (bruges i SCSS som --fill)
  const fill = ((value - min) / (max - min)) * 100;

  return (
    <div className="slider">
      <div className="slider__top">
        <label htmlFor={id} className="slider__label">
          {label}
        </label>
        <output htmlFor={id} className="slider__value">
          {value}
        </output>
      </div>
      <input
        id={id}
        className="slider__input"
        type="range"
        min={min}
        max={max}
        value={value}
        style={{ "--fill": `${fill}%` } as CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}
