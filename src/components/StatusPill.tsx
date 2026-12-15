import { ZONES } from "../data/options";
import { WORKING_MEMORY_CAPACITY } from "../logic/constants";
import type { ZoneKey } from "../types/simulator";

interface StatusPillProps {
  zone: ZoneKey;
  totalLoad: number;
}

// Ikon for hver zone
const ZONE_ICONS: Record<ZoneKey, string> = {
  optimal: "✓",
  overloadedLearning: "!",
  understimulated: "–",
  overloaded: "✕",
};

// Over dette tal markeres "Tæt på grænsen" (men stadig under kapaciteten)
const NEAR_LIMIT = 85;

// Tydelig status øverst i scenen. Farven skifter med zonen.
export function StatusPill({ zone, totalLoad }: StatusPillProps) {
  const isNearLimit = totalLoad >= NEAR_LIMIT && totalLoad <= WORKING_MEMORY_CAPACITY;

  return (
    <div className="status" aria-live="polite">
      <p className="status__pill" data-zone={zone}>
        <span className="status__icon" aria-hidden="true">
          {ZONE_ICONS[zone]}
        </span>
        {ZONES[zone].label}
        <span className="status__load">{totalLoad} %</span>
      </p>
      {isNearLimit && (
        <p className="status__warning">
          <span aria-hidden="true">⚠</span> Tæt på grænsen
        </p>
      )}
    </div>
  );
}
