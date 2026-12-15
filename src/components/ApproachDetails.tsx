import { APPROACH_OPTIONS } from "../data/options";
import type { AIApproach } from "../types/simulator";

interface ApproachDetailsProps {
  approach: AIApproach;
}

// Fold-ud med forklaringen af den valgte AI-tilgang
export function ApproachDetails({ approach }: ApproachDetailsProps) {
  const selected = APPROACH_OPTIONS.find((option) => option.value === approach);
  if (!selected) return null;

  return (
    <details className="disclosure">
      <summary className="disclosure__summary">
        <span>Hvad betyder {selected.label}?</span>
      </summary>
      <div className="disclosure__body">
        <p className="disclosure__lead">{selected.description}</p>
        <ul className="disclosure__list">
          {selected.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </div>
    </details>
  );
}
