// AI-LOG (15.12.2026): Lotte flyttede simulatoren fra App.tsx hertil.
// AI (Claude) rettede rækkefølgen (state før udregninger) efter en
// kopieringsfejl. Indholdet er ikke ændret.

import { useState } from "react";
import "./Simulator.scss";
import { AiWorkload } from "./components/AiWorkload";
import { ApproachDetails } from "./components/ApproachDetails";
import { ApproachSelector } from "./components/ApproachSelector";
import { LayerBand } from "./components/LayerBand";
import { LoadChart } from "./components/LoadChart";
import { LongTermMemory } from "./components/LongTermMemory";
import { NoiseSelector } from "./components/NoiseSelector";
import { ResultSummary } from "./components/ResultSummary";
import { ScenarioPicker } from "./components/ScenarioPicker";
import { SliderControl } from "./components/SliderControl";
import { StatusPill } from "./components/StatusPill";
import { NOISE_OPTIONS } from "./data/options";
import { SCENARIOS } from "./data/scenarios";
import { calculateCognitiveProfile } from "./logic/calculateCognitiveProfile";
import { calculateNoise } from "./logic/calculateNoise";
import { findScenario } from "./logic/findScenario";
import { getFeedback } from "./logic/getFeedback";
import { getLearningZone } from "./logic/getLearningZone";
import type { NoiseType, Settings } from "./types/simulator";

function Simulator({ onShowGlossary }: { onShowGlossary: () => void }) {  // --- State: alle indstillinger i ét objekt ---
  // Vi starter i den første situation ("Rolig dag med ny opgave")
  const [settings, setSettings] = useState<Settings>(SCENARIOS[0].settings);

  // Ændrer én eller flere indstillinger og beholder resten.
  // Partial<Settings> betyder: et objekt med NOGLE af felterne fra Settings.
  function update(changes: Partial<Settings>) {
    setSettings((prev) => ({ ...prev, ...changes }));
  }

  // Slår én støjtype til/fra og beholder resten
  function toggleNoise(type: NoiseType) {
    setSettings((prev) => ({
      ...prev,
      noiseSources: { ...prev.noiseSources, [type]: !prev.noiseSources[type] },
    }));
  }

  // --- Udregninger: afledt af state, så de skal ikke selv være state ---
  const state = {
    taskDifficulty: settings.taskDifficulty,
    priorKnowledge: settings.priorKnowledge,
    aiAssistance: settings.aiAssistance,
    metacognitionLevel: settings.metacognitionLevel,
    aiApproach: settings.aiApproach,
    noise: calculateNoise(settings.noiseSources),
  };

  const profile = calculateCognitiveProfile(state);
  const zone = getLearningZone(profile);
  const activeNoise = NOISE_OPTIONS.filter(
    (option) => settings.noiseSources[option.type],
  );
  const feedback = getFeedback({ state, profile, zone, activeNoise });
  const activeScenario = findScenario(settings);

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Hvorfor er det svært lige nu?</h1>
        <p className="app__intro">Din arbejdshukommelse har en grænse. Få overblik over, hvad der stjæler din mentale energi og find ud af hvordan du nemt skaber plads til reel læring.
          Din arbejdshukommelse har en grænse. Se, hvad der skaber støj i hovedet og stjæler din mentale energi og find ud af hvordan du giver hjernen ro til faktisk at huske det, du lærer, så du kan lave andet end lektier.
  

        <p className="instructions">Tænk på en opgave, der drillede eller et nyt emne, du vil mestre – som fx JavaScript eller et nyt AI-værktøj. 
    Justér på parametrene herunder for at se, hvordan din <strong>kognitive belastning</strong> reagerer, når du fx deler stoffet op i mindre bidder, fjerner forstyrrelser eller tager pauser.
      </p>{" "}
        </p>
        <button type="button" className="app__glossary-link" onClick={onShowGlossary}>Se alle begreber</button>
      </header>

      <ScenarioPicker
        activeId={activeScenario?.id}
        onSelect={(scenario) => setSettings(scenario.settings)}
      />

      {/* Modellen læses fra venstre mod højre:
          indstillinger → scenen (arbejds- og langtidshukommelse) → hvad betyder det? */}
      <main className="model">
        <div className="model__controls" aria-label="Indstillinger">
          <LayerBand
            layer="intrinsic"
            name="Intrinsic (selve opgaven)"
            description="Opgavens egen sværhed. Den afhænger af, hvor kompleks opgaven er, og hvad du ved i forvejen."
            value={profile.intrinsic}>
            <SliderControl
              label="Sværhedsgrad"
              value={settings.taskDifficulty}
              onChange={(value) => update({ taskDifficulty: value })}
            />
            <SliderControl
              label="Forhåndsviden"
              value={settings.priorKnowledge}
              onChange={(value) => update({ priorKnowledge: value })}
            />
          </LayerBand>

          <LayerBand
            layer="extraneous"
            name="Extraneous"
            description={`Det, der forstyrrer dig og tager mental plads uden at hjælpe dig med at lære. Det kan være støj omkring dig, en forvirrende opgavebeskrivelse eller måde du bruger AI på. Lige nu: støj ${profile.noiseLoad} + AI ${profile.aiOverhead}.`}
            value={profile.extraneous}>
            <ApproachSelector
              value={settings.aiApproach}
              onChange={(value) => update({ aiApproach: value })}
            />
            <SliderControl
              label="AI-hjælp"
              value={settings.aiAssistance}
              onChange={(value) => update({ aiAssistance: value })}
            />
            <NoiseSelector
              value={settings.noiseSources}
              noiseLoad={profile.noiseLoad}
              onToggle={toggleNoise}
            />
          </LayerBand>

           <LayerBand
            layer="germane"
            name="Germane"
            description="Læring og forståelse: den indsats, du bruger på at forstå og bygge skemaer."
            value={profile.germane}>
            <SliderControl
              label="Metakognition"
              value={settings.metacognitionLevel}
              onChange={(value) => update({ metacognitionLevel: value })}
            />
          </LayerBand>

          
        </div>

        {/* Scenen: simulatorens "motor" */}
        <section className="scene" aria-label="Simulator">
          <StatusPill zone={zone} totalLoad={profile.totalLoad} />
          <div className="scene__models">
            <div className="scene__memory">
              <p className="scene__label">Arbejdshukommelse</p>
              <LoadChart profile={profile} />
            </div>
            <LongTermMemory
              priorKnowledge={settings.priorKnowledge}
              germane={profile.germane}
            />
          </div>
        </section>

        <aside className="model__result" aria-label="Hvad betyder det?">
          <ResultSummary zone={zone} feedback={feedback} />
          <ApproachDetails approach={settings.aiApproach} />
          <AiWorkload aiOverhead={profile.aiOverhead} />
        </aside>
      </main>
    </div>
  );
}

export default Simulator;
