import { FEEDBACK_RULES } from "../data/feedbackRules";
import type { FeedbackInput, FeedbackType } from "../data/feedbackRules";
import { ZONES } from "../data/options";

const MAX_PRAISE = 2;
const MAX_ADVICE = 3;

export interface Feedback {
  praise: string[]; // Gode valg, du har truffet
  advice: string[]; // Råd til, hvad du kan gøre
}

// Finder de regler af en bestemt type, der passer til dine indstillinger
function findMessages(input: FeedbackInput, type: FeedbackType, max: number): string[] {
  return FEEDBACK_RULES
    .filter((rule) => rule.type === type) // Kun ros eller kun råd
    .filter((rule) => rule.zones.includes(input.zone)) // Reglen hører til zonen
    .filter((rule) => rule.applies(input)) // Og passer til indstillingerne
    .slice(0, max) // Kun de vigtigste
    .map((rule) => rule.message(input)); // Lav teksten
}

export function getFeedback(input: FeedbackInput): Feedback {
  const praise = findMessages(input, "praise", MAX_PRAISE);
  const advice = findMessages(input, "advice", MAX_ADVICE);

  return {
    praise,
    // Hvis ingen råd passer, bruges zonens standardråd
    advice: advice.length > 0 ? advice : [ZONES[input.zone].fallback],
  };
}
