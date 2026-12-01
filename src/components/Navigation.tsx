import { useState } from "react";
import { Mail, Github, Linkedin, Sun, Moon } from "lucide-react";

export function Navigation() {
  const [isDark, setIsDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <div>
      <nav className="navbar">
        <div className="nav-brand">
          <span className="mark">Abinash</span><span className="mark-sub">Swain</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#expertise">Expertise</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="enter-btn" onClick={() => {}}>Enter portfolio</button>
          <button className="mobile-menu-btn" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            ☰
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMobileOpen(false)}>
          <div className="mobile-menu">
            <div className="mobile-header">
              <span>Navigate</span>
              <button className="close-btn" onClick={() => setMobileOpen(false)}>✕</button>
            </div>
            <div className="mobile-links">
              <a href="#home">01 Home</a>
              <a href="#about">02 About</a>
              <a href="#work">03 Work</a>
              <a href="#expertise">04 Expertise</a>
              <a href="#contact">05 Contact</a>
            </div>
            <button className="mobile-enter-btn" onClick={() => {}}>
              Enter portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}