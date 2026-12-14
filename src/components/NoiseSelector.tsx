import { NOISE_OPTIONS } from "../data/options";
import type { NoiseState, NoiseType } from "../types/simulator";

interface NoiseSelectorProps {
  value: NoiseState;
  onToggle: (type: NoiseType) => void;
}

// Støjkilder som "chips" – stadig rigtige checkboxe bag ved, så de virker med tastatur
export function NoiseSelector({ value, onToggle }: NoiseSelectorProps) {
  return (
    <fieldset className="noise">
      <legend className="visually-hidden">Vælg støjkilder</legend>

      {NOISE_OPTIONS.map((option) => (
        <label key={option.type} className="noise__chip">
          <input
            className="visually-hidden"
            type="checkbox"
            checked={value[option.type]}
            onChange={() => onToggle(option.type)}
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}
