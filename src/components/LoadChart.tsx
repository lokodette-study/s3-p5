import type { CSSProperties } from "react";
import { CHART_MAX, WORKING_MEMORY_CAPACITY } from "../logic/constants";
import type { CognitiveProfile } from "../types/simulator";

interface LoadChartProps {
  profile: CognitiveProfile;
}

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
          style={{ height: toPercent(profile.extraneous) }}
        />
        <div
          className="vessel__layer vessel__layer--germane"
          style={{ height: toPercent(profile.germane) }}
        />
      </div>
      <figcaption className="vessel__capacity-label">Din kapacitet</figcaption>
    </figure>
  );
}
