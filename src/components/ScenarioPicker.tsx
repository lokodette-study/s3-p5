import { SCENARIOS } from "../data/scenarios";
import type { Scenario } from "../types/simulator";

interface ScenarioPickerProps {
  activeId: string | undefined; // Den situation, der passer lige nu (eller ingen)
  onSelect: (scenario: Scenario) => void;
}

// Kompakte chips med ikon. Beskrivelsen af den valgte situation står under.
export function ScenarioPicker({ activeId, onSelect }: ScenarioPickerProps) {
  const active = SCENARIOS.find((scenario) => scenario.id === activeId);

  return (
    <section className="scenarios" aria-labelledby="scenarios-titel">
      <h2 id="scenarios-titel" className="scenarios__title">
        Vælg en situation
      </h2>

      <div className="scenarios__list">
        {SCENARIOS.map((scenario) => {
          const isActive = scenario.id === activeId;

          return (
            <button
              key={scenario.id}
              type="button"
              className={`scenarios__chip ${isActive ? "is-active" : ""}`}
              aria-pressed={isActive}
              onClick={() => onSelect(scenario)}>
              <span className="scenarios__icon" aria-hidden="true">
                {scenario.icon}
              </span>
              {scenario.title}
            </button>
          );
        })}
      </div>

      <p className="scenarios__status" aria-live="polite">
        {active ? active.description : "Du har dine egne indstillinger."}
      </p>
    </section>
  );
}
