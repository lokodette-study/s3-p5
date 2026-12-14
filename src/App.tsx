import { useState } from "react";
import "./App.scss";

import { ApproachSelector } from "./components/ApproachSelector";
import { ControlGroup } from "./components/ControlGroup";
import { LoadChart } from "./components/LoadChart";
import { NoiseSelector } from "./components/NoiseSelector";
import { ResultSummary } from "./components/ResultSummary";
import { SliderControl } from "./components/SliderControl";
import { INITIAL_NOISE } from "./data/options";
import { calculateCognitiveProfile } from "./logic/calculateCognitiveProfile";
import { calculateNoise } from "./logic/calculateNoise";
import { getLearningZone } from "./logic/getLearningZone";
import type { AIApproach, NoiseState, NoiseType } from "./types/simulator";

function App() {
  // --- State: det brugeren kan ændre ---
  const [aiApproach, setAiApproach] = useState<AIApproach>("scaffolding");
  const [taskDifficulty, setTaskDifficulty] = useState(5);
  const [priorKnowledge, setPriorKnowledge] = useState(10);
  const [aiAssistance, setAiAssistance] = useState(30);
  const [metacognitionLevel, setMetacognitionLevel] = useState(50);
  const [noiseSources, setNoiseSources] = useState<NoiseState>(INITIAL_NOISE);

  // --- Udregninger: afledt af state, så de skal ikke selv være state ---
  const profile = calculateCognitiveProfile({
    taskDifficulty,
    priorKnowledge,
    aiAssistance,
    metacognitionLevel,
    noise: calculateNoise(noiseSources),
    aiApproach,
  });
  const zone = getLearningZone(profile);

  // Slår én støjtype til/fra og beholder resten
  function toggleNoise(type: NoiseType) {
    setNoiseSources((prev) => ({ ...prev, [type]: !prev[type] }));
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Hvorfor er det svært lige nu?</h1>
        <p className="app__intro">
          En simulator af kognitiv belastning. Se, hvad der fylder i din
          arbejdshukommelse, og hvad du selv kan gøre ved det.
        </p>
      </header>

      <main className="app__main">
        <section className="stage" aria-label="Resultat">
          <LoadChart profile={profile} />
          <ResultSummary profile={profile} zone={zone} />
        </section>

        <div className="controls">
          <ControlGroup title="Opgaven" description="Hvor svær er den, og hvad ved du i forvejen?">
            <SliderControl
              label="Sværhedsgrad"
              value={taskDifficulty}
              onChange={setTaskDifficulty}
            />
            <SliderControl
              label="Forhåndsviden"
              value={priorKnowledge}
              onChange={setPriorKnowledge}
            />
          </ControlGroup>

          <ControlGroup title="Dig" description="Hvor aktivt tjekker du, om du forstår det?">
            <SliderControl
              label="Metakognition"
              value={metacognitionLevel}
              onChange={setMetacognitionLevel}
            />
          </ControlGroup>

          <ControlGroup title="AI" description="Hvordan og hvor meget bruger du AI?">
            <ApproachSelector value={aiApproach} onChange={setAiApproach} />
            <SliderControl
              label="AI-hjælp"
              value={aiAssistance}
              onChange={setAiAssistance}
            />
          </ControlGroup>

          <ControlGroup title="Omgivelser" description="Hvad forstyrrer dig lige nu?">
            <NoiseSelector value={noiseSources} onToggle={toggleNoise} />
          </ControlGroup>
        </div>
      </main>
    </div>
  );
}

export default App;
