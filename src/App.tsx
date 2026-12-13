import { useState } from "react";
import "./App.css";
import { calculateCognitiveProfile } from "./logic/calculateCognitiveProfile";

function App() {
  const [taskDifficulty, setTaskDifficulty] = useState(5);
  const [priorKnowledge, setPriorKnowledge] = useState(10);

  const profile = calculateCognitiveProfile({
    taskDifficulty: taskDifficulty,
    aiAssistance: 30,
    metacognitionLevel: 50,
    noise: 60,
    aiApproach: "scaffolding",
    priorKnowledge: priorKnowledge,
  });

  return (
    <>
      <h1>Cognitive Load Simulator</h1>

      <h2>Opgavens sværhedsgrad</h2>

      <input
        type="range"
        min="0"
        max="100"
        value={taskDifficulty}
        onChange={(e) => setTaskDifficulty(Number(e.target.value))}
      />

      <p>{taskDifficulty}</p>
      <p>Intrinsic: {profile.intrinsic}</p>

      <h2>Forhåndsviden</h2>
      <input
        type="range"
        min="0"
        max="100"
        value={priorKnowledge}
        onChange={(e) => setPriorKnowledge(Number(e.target.value))}
      />
         <p>{priorKnowledge}</p>

    </>
  );
}

export default App;
