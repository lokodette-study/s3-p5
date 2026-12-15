import { useId, useState } from "react";

interface InfoToggleProps {
  label: string; // Hvad forklaringen handler om – bruges af skærmlæsere
  text: string;
}

// Et lille (i), der viser en forklaring, når man klikker på det.
// useState husker, om forklaringen er åben eller lukket.
export function InfoToggle({ label, text }: InfoToggleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();

  return (
    <>
      <button
        type="button"
        className={`info-toggle ${isOpen ? "is-open" : ""}`}
        aria-expanded={isOpen}
        aria-controls={id}
        aria-label={`Forklaring: ${label}`}
        onClick={() => setIsOpen(!isOpen)}>
        i
      </button>
      {isOpen && (
        <p id={id} className="info-toggle__text">
          {text}
        </p>
      )}
    </>
  );
}
