import type { ReactNode } from "react";
import { InfoToggle } from "./InfoToggle";

interface LayerBandProps {
  layer: "germane" | "extraneous" | "intrinsic"; // Styrer farveprikken, så den matcher laget i bægeret
  name: string;
  description: string; // Vises først, når man klikker på (i)
  value: number;
  children: ReactNode; // Indstillingerne, der påvirker laget
}

// Én sektion i kontrolpanelet: en farveprik + lagets navn og værdi,
// og de indstillinger, der påvirker laget. Farven bruges kun i prikken,
// så panelet forbliver roligt – farverne hører til i bægeret.
export function LayerBand({ layer, name, description, value, children }: LayerBandProps) {
  return (
    <section className="layer-band" aria-label={name}>
      <header className="layer-band__header">
        <span className={`layer-dot layer-dot--${layer}`} aria-hidden="true" />
        <h3 className="layer-band__name">{name}</h3>
        <InfoToggle label={name} text={description} />
        <span className="layer-band__value">{value}</span>
      </header>

      <div className="layer-band__controls">{children}</div>
    </section>
  );
}
