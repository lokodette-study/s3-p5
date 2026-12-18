// AI-LOG (15.12.2026): Sideskiftet med useState er skrevet af Lotte
// efter et mønster, AI (Claude) viste og forklarede. Valget af løsning
// (React-state frem for flere HTML-sider) er Lottes eget.

import type { Page, SectionId } from "./types/simulator";
import { useState, useEffect } from "react";
import LandingPage from "./LandingPage";
import Simulator from "./Simulator";
import { Glossary } from "./components/Glossary";
import SiteHeader from "./components/SiteHeader";

function App() {
  const [page, setPage] = useState<Page>("landing");
  const [sectionId, setSectionId] = useState<SectionId | null>(null);

  function goTo(next: Page) {
    setPage(next);
    window.scrollTo(0, 0);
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
  function goToSection(id: SectionId) {
    setSectionId(id);
    setPage("landing");
  }
  useEffect(() => {
    if (page === "landing" && sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [page, sectionId]);

  return (
  <>
    <SiteHeader
      page={page}
      onNavigate={goTo}
      onNavigateSection={goToSection}
    />
    {content}
  </>
);
}

export default App;
