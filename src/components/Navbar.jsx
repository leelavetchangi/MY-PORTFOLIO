import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { navigationItems } from "../data/portfolio.js";
import ThemeToggle from "./ThemeToggle.jsx";

function Navbar({ theme, onThemeToggle }) {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const menuToggleRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
    setActiveSection(null);
    if (pathname !== "/") return undefined;

    const sections = navigationItems
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter(Boolean);
    if (!sections.length) return undefined;

    let frameId = 0;
    function updateActiveSection() {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        const marker = window.innerHeight * 0.35;
        const currentSection = sections.reduce(
          (active, section) =>
            section.getBoundingClientRect().top <= marker ? section : active,
          sections[0],
        );
        setActiveSection(currentSection.id);
      });
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  function sectionHref(href) {
    return pathname === "/" ? href : `/${href}`;
  }

  function closeMenu() {
    setMenuOpen(false);
    if (menuOpen) {
      window.requestAnimationFrame(() => menuToggleRef.current?.focus());
    }
  }

  return (
    <header className="site-header">
      <nav aria-label="Main navigation" className="navbar container">
        <a
          aria-label="Vetchangi Sai Leela home"
          className="brand"
          href={sectionHref("#home")}
          onClick={closeMenu}
        >
          <span className="brand-mark">L</span>
          <span>leela<span className="brand-dot">.</span></span>
        </a>

        <div
          className={`nav-links${menuOpen ? " nav-links--open" : ""}`}
          id="primary-navigation"
        >
          {navigationItems.map((item) => {
            const sectionId = item.href.slice(1);
            return (
              <a
                aria-current={activeSection === sectionId ? "location" : undefined}
                className={activeSection === sectionId ? "nav-link nav-link--active" : "nav-link"}
                href={sectionHref(item.href)}
                key={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="nav-actions">
          <ThemeToggle onToggle={onThemeToggle} theme={theme} />
          <a
            className="button button--small button--outline nav-contact"
            href={sectionHref("#contact")}
          >
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
          <button
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="icon-button menu-toggle"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            ref={menuToggleRef}
            type="button"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
