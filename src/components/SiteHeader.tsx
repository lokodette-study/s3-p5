import "./SiteHeader.scss";
import type { Page, SectionId } from "../types/simulator";
import { landingPageContent } from "../data/landingPageContent";

type SiteHeaderProps = {
  page: Page;
  onNavigate: (page: Page) => void;
  onNavigateSection: (id: SectionId) => void;
};

function SiteHeader({ page, onNavigate, onNavigateSection }: SiteHeaderProps) {
  const { siteTitle, skipLink, navigationLabel, navigation, simulatorLabel } =
    landingPageContent;

  return (
    <header className="site-header">
      <a className="site-header__skip-link" href="#indhold">
        {skipLink}
      </a>

      <p className="site-header__title">{siteTitle}</p>

      <nav aria-label={navigationLabel}>
        <ul className="site-header__nav">
          {navigation.map((item) => (
            <li key={item.sectionId}>
              <button
                type="button"
                className="site-header__link"
                onClick={() => onNavigateSection(item.sectionId)}>
                {item.label}
              </button>
            </li>
          ))}
          <li>
            <button
              type="button"
              className="site-header__link"
              onClick={() => onNavigate("simulator")}
              aria-current={page === "simulator" ? "page" : undefined}>
              {simulatorLabel}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default SiteHeader;
