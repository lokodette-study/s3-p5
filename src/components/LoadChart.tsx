import type { CSSProperties } from "react";
import { CHART_MAX, WORKING_MEMORY_CAPACITY } from "../logic/constants";
import type { CognitiveProfile } from "../types/simulator";

interface LoadChartProps {
  profile: CognitiveProfile;
}

// Tallene på skalaen ved siden af bægeret
const SCALE_STEPS = [0, 50, 100, 150];

// Omregner en værdi til procent af bægerets højde
function toPercent(value: number): string {
  return `${(value / CHART_MAX) * 100}%`;
}

// Arbejdshukommelsen som et målebæger, der fyldes op i tre lag
export function LoadChart({ profile }: LoadChartProps) {
  const isOverloaded = profile.totalLoad > WORKING_MEMORY_CAPACITY;

  return (
    <figure
      className={`vessel ${isOverloaded ? "is-overloaded" : ""}`}
      // Kapacitetslinjens placering sendes til SCSS som en variabel
      style={{ "--capacity": toPercent(WORKING_MEMORY_CAPACITY) } as CSSProperties}>
      <div
        className="vessel__glass"
        role="img"
        aria-label={`Arbejdshukommelsen er fyldt ${profile.totalLoad} ud af ${WORKING_MEMORY_CAPACITY}`}>
        <div
          className="vessel__layer vessel__layer--intrinsic"
          style={{ height: toPercent(profile.intrinsic) }}
        />
        <div
          className="vessel__layer vessel__layer--extraneous"
          style={{ height: toPercent(profile.noiseLoad) }}
        />
        {/* AI's nye arbejdsbyrde: samme farve som støj, men stribet */}
        <div
          className="vessel__layer vessel__layer--ai-overhead"
          style={{ height: toPercent(profile.aiOverhead) }}
        />
        <div
          className="vessel__layer vessel__layer--germane"
          style={{ height: toPercent(profile.germane) }}
        />
      </div>
      <figcaption className="vessel__capacity-label">Din kapacitet</figcaption>

      {/* Skala som på et måleinstrument */}
      <div className="vessel__scale" aria-hidden="true">
        {SCALE_STEPS.map((step) => (
          <span key={step} className="vessel__tick" style={{ bottom: toPercent(step) }}>
            {step}
          </span>
        ))}
      </div>
    </figure>
  );
}
