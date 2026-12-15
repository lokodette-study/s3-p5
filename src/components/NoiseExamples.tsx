import type { NoiseOption } from "../types/simulator";

interface NoiseExamplesProps {
  activeNoise: NoiseOption[]; // De støjkilder, der er slået til
}

// Eksempler på de støjtyper, du har valgt
export function NoiseExamples({ activeNoise }: NoiseExamplesProps) {
  if (activeNoise.length === 0) return null;

  return (
    <div className="info-box info-box--noise">
      <p className="info-box__title">Din støj</p>
      <dl className="info-box__defs">
        {activeNoise.map((option) => (
          <div key={option.type}>
            <dt>{option.label} støj</dt>
            <dd>{option.examples.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
