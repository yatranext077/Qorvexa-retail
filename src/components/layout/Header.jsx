import { useState } from "react";
import { COMPANY_INFO } from "@/data/company";
import { useTradeDesk } from "@/hooks/useTradeDesk";
import { BrandLogo } from "@/components/common/BrandLogo";

export function Header({ activePage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { inquiries } = useTradeDesk();

  const closeMenu = () => setMenuOpen(false);

  const handleHomeSection = (sectionId) => (event) => {
    event.preventDefault();
    closeMenu();
    onNavigate("home", sectionId);
  };

  const handleInfoPage = (event) => {
    event.preventDefault();
    closeMenu();
    onNavigate("info");
  };

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a
          href="#top"
          className="brand"
          aria-label={`${COMPANY_INFO.legalName} Home`}
          onClick={handleHomeSection("top")}
        >
          <span className="brand-mark-enhanced" aria-hidden="true">
            <BrandLogo size={46} />
          </span>

          <span className="brand-wordmark">
            <strong>QORVEXA</strong>
            <span>RETAIL PRIVATE LIMITED</span>
          </span>
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`primary-nav ${menuOpen ? "open" : ""}`}
          id="primary-nav"
          aria-label="Main navigation"
        >
          <a
            href="#top"
            className={activePage === "home" ? "nav-active" : ""}
            onClick={handleHomeSection("top")}
          >
            Home
          </a>
          <a href="#about-info" onClick={handleHomeSection("about-info")}>
            About
          </a>
          <a href="#commodities" onClick={handleHomeSection("commodities")}>
            Commodities
          </a>
          <a href="#how-it-works" onClick={handleHomeSection("how-it-works")}>
            How It Works
          </a>
          <a href="#reviews" onClick={handleHomeSection("reviews")}>
            Reviews
          </a>
          <a href="#faq" onClick={handleHomeSection("faq")}>
            FAQ
          </a>
          <a
            href="#information"
            className={activePage === "info" ? "nav-active" : ""}
            onClick={handleInfoPage}
          >
            Company
          </a>
          <a href="#trade-desk" className="nav-cta" onClick={handleHomeSection("trade-desk")}>
            Buy / Sell Inquiry
            {inquiries.length > 0 && (
              <span className="nav-count" title="Logged inquiries">
                {inquiries.length}
              </span>
            )}
          </a>
        </nav>
      </div>
    </header>
  );
}
