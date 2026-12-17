// AI-LOG (15.12.2026): Sideskiftet med useState er skrevet af Lotte
// efter et mønster, AI (Claude) viste og forklarede. Valget af løsning
// (React-state frem for flere HTML-sider) er Lottes eget.


import type { Page } from "./types/simulator";
import { useState } from "react"; // ① henter useState fra React
import LandingPage from "./LandingPage";
import Simulator from "./Simulator";
import { Glossary } from "./components/Glossary";

function App() {
  const [page, setPage] = useState<Page>("landing");
function goTo(next: Page) {
  setPage(next);
}
  // Vælg sidens indhold
  let content;
  if (page === "landing") {
    content = <LandingPage onStart={() => goTo("simulator")} />;
  } else if (page === "glossary") {
    content = <Glossary />;
  } else {
    content = <Simulator onShowGlossary={() => goTo("glossary")} />;
  }

  return (
    <>
      
      {content}
    </>
  );
  
}

export default App;
