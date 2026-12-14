import { ZONES } from "../data/options";
import { WORKING_MEMORY_CAPACITY } from "../logic/constants";
import type { CognitiveProfile, ZoneKey } from "../types/simulator";

interface ResultSummaryProps {
  profile: CognitiveProfile;
  zone: ZoneKey;
}

// Lagene i bægeret – samme rækkefølge som oppefra og ned
const LAYERS: {
  key: "germane" | "extraneous" | "intrinsic";
  name: string;
  description: string;
}[] = [
  { key: "germane", name: "Germane", description: "Læring og forståelse" },
  { key: "extraneous", name: "Extraneous", description: "Støj og forstyrrelser" },
  { key: "intrinsic", name: "Intrinsic", description: "Opgavens egen sværhed" },
];

export function ResultSummary({ profile, zone }: ResultSummaryProps) {
  const isOverloaded = profile.totalLoad > WORKING_MEMORY_CAPACITY;

  return (
    <div className="readout">
      <p className={`readout__load ${isOverloaded ? "is-overloaded" : ""}`}>
        Din arbejdshukommelse er fyldt{" "}
        <strong className="readout__number">{profile.totalLoad} %</strong>
      </p>

      {/* aria-live: skærmlæsere læser zonen op, når den ændrer sig */}
      <div className="zone" data-zone={zone} aria-live="polite">
        <p className="zone__label">{ZONES[zone].label}</p>
        <p className="zone__advice">{ZONES[zone].advice}</p>
      </div>

      <dl className="legend">
        {LAYERS.map((layer) => (
          <div key={layer.key} className={`legend__row legend__row--${layer.key}`}>
            <dt className="legend__name">
              {layer.name}
              <span className="legend__description">{layer.description}</span>
            </dt>
            <dd className="legend__value">{profile[layer.key]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
