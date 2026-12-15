import { ZONES } from "../data/options";
import type { Feedback } from "../logic/getFeedback";
import type { ZoneKey } from "../types/simulator";

interface ResultSummaryProps {
  zone: ZoneKey;
  feedback: Feedback; // Gode valg og råd, der passer til dine indstillinger
}

// Forklaring af zonen + gode valg og råd.
// Zonens navn og procenten står i status-pillen over bægeret.
export function ResultSummary({ zone, feedback }: ResultSummaryProps) {
  return (
    <div className="feedback" aria-live="polite">
      <p className="feedback__summary">{ZONES[zone].summary}</p>

      {/* Gode valg vises kun, hvis der er nogen */}
      {feedback.praise.length > 0 && (
        <div className="feedback__group">
          <p className="feedback__title">Du har truffet nogle gode valg</p>
          <ul className="feedback__list feedback__list--praise">
            {feedback.praise.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="feedback__group">
        <p className="feedback__title">
          {feedback.advice.length === 1 ? "Et godt råd" : "Gode råd"}
        </p>
        <ul className="feedback__list">
          {feedback.advice.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
