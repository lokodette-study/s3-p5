import type { Page } from "../types/simulator";

// Navnene, der står i brødkrummerne
const PAGE_NAMES: Record<Page, string> = {
  landing: "Forside",
  simulator: "Simulator",
  glossary: "Begreber",
};

// Vejen fra forsiden til hver side
const PAGE_PATHS: Record<Page, Page[]> = {
  landing: ["landing"],
  simulator: ["landing", "simulator"],
  glossary: ["landing", "glossary"],
};

interface BreadcrumbsProps {
  page: Page;
  backTo?: Page;
  onNavigate: (page: Page) => void;
}

export function Breadcrumbs({ page, onNavigate, backTo }: BreadcrumbsProps) {
  const path = PAGE_PATHS[page];

  return (
    <nav className="breadcrumbs" aria-label="Brødkrummer">
      {backTo && (
        <button type="button" className="breadcrumbs__back" onClick={() => onNavigate(backTo)}>
          ← Tilbage
        </button>
      )}
      <ol className="breadcrumbs__list">
        {path.map((step) => (
          <li key={step} className="breadcrumbs__item">
            {step === page ? (
              <span aria-current="page">{PAGE_NAMES[step]}</span>
            ) : (
              <button type="button" className="breadcrumbs__link" onClick={() => onNavigate(step)}>
                {PAGE_NAMES[step]}
              </button>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}