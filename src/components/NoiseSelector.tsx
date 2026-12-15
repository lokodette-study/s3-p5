import { NOISE_OPTIONS } from "../data/options";
import type { NoiseState, NoiseType } from "../types/simulator";

interface NoiseSelectorProps {
  value: NoiseState;
  noiseLoad: number; // Hvor meget støjen fylder i bægeret (vises i menuen)
  onToggle: (type: NoiseType) => void;
}

// Støj som en sammenfoldet menu, så de 7 typer ikke skaber uro.
// Fold ud for at vælge – eksemplerne på de valgte typer står nedenunder.
export function NoiseSelector({ value, noiseLoad, onToggle }: NoiseSelectorProps) {
  const selected = NOISE_OPTIONS.filter((option) => value[option.type]);
  const summary = selected.length === 0 ? "Ingen" : `${selected.length} valgt`;

  return (
    <details className="noise">
      <summary className="noise__summary">
        <span className="noise__summary-label">Støj omkring dig</span>
        <span className="noise__summary-count">{summary}</span>
        {noiseLoad > 0 && <span className="noise__summary-load">+{noiseLoad}</span>}
      </summary>

      <fieldset className="noise__chips">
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

      {selected.length > 0 && (
        <dl className="noise__examples">
          {selected.map((option) => (
            <div key={option.type}>
              <dt>{option.label} støj</dt>
              <dd>{option.examples.join(", ")}</dd>
            </div>
          ))}
        </dl>
      )}
    </details>
  );
}
