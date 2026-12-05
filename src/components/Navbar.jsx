
import React, { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import "./Navbar.css";

const Navbar = ({ darkMode, setDarkMode }) => {

  const [menuOpen, setMenuOpen] = useState(false);

  // Toggle theme controlled by App.jsx
  const toggleTheme = () => {
    setDarkMode((previousMode) => !previousMode);
  };

  // Close mobile menu
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <h2 className="logo">
        Shreedhar<span>.</span>
      </h2>

      {/* Navigation Links */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>

        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>

      </div>

      {/* Navbar Actions */}
      <div className="navbar-actions">

        {/* Theme Toggle */}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title="Switch theme"
        >
          {darkMode ? <Sun size={22} /> : <Moon size={22} />}
        </button>

        {/* Mobile Menu */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

    </nav>
  );
};

export default Navbar;
