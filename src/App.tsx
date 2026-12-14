import { useState } from "react";
import "./App.scss";
import { calculateCognitiveProfile } from "./logic/calculateCognitiveProfile";

function App() {
  const [aiApproach, setAiApproach] = useState<
    "resistance" | "scaffolding" | "displacement"
  >("scaffolding");
  const [taskDifficulty, setTaskDifficulty] = useState(5);
  const [priorKnowledge, setPriorKnowledge] = useState(10);
  const [aiAssistance, setAiAssistance] = useState(30);
  const [metacognitionLevel, setMetacognitionLevel] = useState(50);
  const [auditoryNoise, setAuditoryNoise] = useState(false);
  const [visualNoise, setVisualNoise] = useState(false);
  const [digitalNoise, setDigitalNoise] = useState(false);
  const [cognitiveNoise, setCognitiveNoise] = useState(false);
  const [socialNoise, setSocialNoise] = useState(false);
  const [organizationalNoise, setOrganizationalNoise] = useState(false);
  const [innerNoise, setInnerNoise] = useState(false);
  const noise =
    (auditoryNoise ? 15 : 0) +
    (visualNoise ? 15 : 0) +
    (digitalNoise ? 15 : 0) +
    (cognitiveNoise ? 15 : 0) +
    (socialNoise ? 15 : 0) +
    (organizationalNoise ? 15 : 0) +
    (innerNoise ? 15 : 0);
  const profile = calculateCognitiveProfile({
    taskDifficulty: taskDifficulty,
    aiAssistance: aiAssistance,
    metacognitionLevel: metacognitionLevel,
    noise: noise,
    aiApproach: aiApproach,
    priorKnowledge: priorKnowledge,
  });

  return (
    <>
      <h1>Cognitive Load Simulator</h1>
      {/* Søjlerne */}
      <p>Intrinsic: {profile.intrinsic}</p>
      <p>Extraneous: {profile.extraneous}</p>
      <p>Germane: {profile.germane}</p>
      <p>TotalLoad: {profile.totalLoad}</p>
      
      <div className="memory">
        <div
          className="bar bar--intrinsic"
          style={{ height: profile.intrinsic * 4 + "px" }}></div>
        <div
          className="bar bar--extraneous"
          style={{ height: profile.extraneous * 4 + "px" }}></div>
        <div
          className="bar bar--germane"
          style={{ height: profile.germane * 4 + "px" }}></div>
      </div>
      <div
        className="bar bar--totalLoad"
        style={{ height: profile.totalLoad * 4 + "px" }}></div>
        
      <h2>Opgavens sværhedsgrad</h2>
      <input
        type="range"
        min="0"
        max="100"
        value={taskDifficulty}
        onChange={(e) => setTaskDifficulty(Number(e.target.value))}
      />
      <p>{taskDifficulty}</p>
      <h2>Forhåndsviden</h2>
      <input
        type="range"
        min="0"
        max="100"
        value={priorKnowledge}
        onChange={(e) => setPriorKnowledge(Number(e.target.value))}
      />
      <p>{priorKnowledge}</p>
      <h2>AI-hjælp</h2>
      <input
        type="range"
        min="0"
        max="100"
        value={aiAssistance}
        onChange={(e) => setAiAssistance(Number(e.target.value))}
      />
      <p>{aiAssistance}</p>
      <h2>Metakognition</h2>
      <input
        type="range"
        min="0"
        max="100"
        value={metacognitionLevel}
        onChange={(e) => setMetacognitionLevel(Number(e.target.value))}
      />
      <p>{metacognitionLevel}</p>
      <h2>Støj</h2>
      <input
        type="checkbox"
        checked={auditoryNoise}
        onChange={(e) => setAuditoryNoise(e.target.checked)}
      />
      Auditiv støj
      <input
        type="checkbox"
        checked={visualNoise}
        onChange={(e) => setVisualNoise(e.target.checked)}
      />
      Visuel støj
      <input
        type="checkbox"
        checked={digitalNoise}
        onChange={(e) => setDigitalNoise(e.target.checked)}
      />
      Digital støj
      <input
        type="checkbox"
        checked={cognitiveNoise}
        onChange={(e) => setCognitiveNoise(e.target.checked)}
      />
      Kognitiv støj
      <input
        type="checkbox"
        checked={socialNoise}
        onChange={(e) => setSocialNoise(e.target.checked)}
      />
      Social støj
      <input
        type="checkbox"
        checked={organizationalNoise}
        onChange={(e) => setOrganizationalNoise(e.target.checked)}
      />
      Organisatorisk støj
      <input
        type="checkbox"
        checked={innerNoise}
        onChange={(e) => setInnerNoise(e.target.checked)}
      />
      Indre støj
      <button onClick={() => setAiApproach("resistance")}>Resistance</button>
      <button onClick={() => setAiApproach("scaffolding")}>Scaffolding</button>
      <button onClick={() => setAiApproach("displacement")}>
        Displacement
      </button>
    </>
  );
}

export default App;
