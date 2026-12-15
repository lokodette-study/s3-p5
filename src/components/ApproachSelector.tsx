import { APPROACH_OPTIONS } from "../data/options";
import type { AIApproach } from "../types/simulator";

interface ApproachSelectorProps {
  value: AIApproach;
  onChange: (approach: AIApproach) => void;
}

// De tre AI-tilgange som knapper. Forklaringen af den valgte står i ApproachDetails.
export function ApproachSelector({ value, onChange }: ApproachSelectorProps) {
  return (
    <div className="approach" role="group" aria-label="Hvordan bruger du AI?">
      {APPROACH_OPTIONS.map((option) => {
        const isActive = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            className={`approach__button ${isActive ? "is-active" : ""}`}
            aria-pressed={isActive} // Fortæller skærmlæsere hvilken knap der er valgt
            onClick={() => onChange(option.value)}>
            <span className="approach__label">{option.label}</span>
            <span className="approach__description">{option.description}</span>
          </button>
        );
      })}
    </div>
  );
}
