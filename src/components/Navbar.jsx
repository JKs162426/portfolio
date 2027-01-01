import { useState } from "react";
import "../styles/navbar.css";
import { useLang } from "../context/useLang";
import content from "../data/content";
import { Link } from "react-router-dom";

// Mismo orden que content[lang].nav
const NAV_PATHS = ["/#about", "/#skills", "/#projects", "/#contact", "/lab"];

function Navbar() {
  const { lang, toggleLang } = useLang();
  const t = content[lang].nav;
  const a11y = content[lang].navA11y;
  const nextLang = lang === "en" ? "ES" : "EN";
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="nav" aria-label={a11y.label}>
      <Link to="/" className="nav-logo" onClick={closeMenu}>
        jfigueroa<span>.dev</span>
      </Link>
      <ul id="primary-navigation" className={`nav-links ${menuOpen ? "open" : ""}`}>
        {NAV_PATHS.map((path, i) => (
          <li key={path}>
            <Link to={path} onClick={closeMenu}>
              // {t[i]}
            </Link>
          </li>
        ))}
      </ul>
      <div className="nav-right">
        {/* El nombre empieza por el texto visible ("ES"): así también funciona por voz (WCAG 2.5.3) */}
        <button
          className="lang-btn"
          type="button"
          onClick={toggleLang}
          aria-label={`${nextLang} · ${a11y.language}`}
        >
          {nextLang}
        </button>
        <button
          className="hamburger"
          type="button"
          onClick={toggleMenu}
          aria-label={menuOpen ? a11y.closeMenu : a11y.openMenu}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
