// src/components/Header.jsx
import { useState } from "react";
import logo from '../assets/logo.png';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isHomePage = ["/", "/index.html"].includes(window.location.pathname);
  const sectionHref = (hash) => (isHomePage ? hash : `/${hash}`);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href={isHomePage ? "#home" : "/"} className="flex items-center">
          <img
            src={logo}
            alt="OMNI System"
            width="1273"
            height="600"
            decoding="sync"
            fetchPriority="high"
            className="site-logo w-auto"
          />
        </a>

        {/* Burger dla urządzeń mobilnych */}
        <button
          className="lg:hidden text-2xl text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? "×" : "☰"}
        </button>

        {/* Menu desktopowe */}
        <nav className="hidden lg:flex items-center gap-4 text-sm xl:gap-6 xl:text-base">
          <a
            href={sectionHref("#directions")}
            className="text-primary hover:text-accent transition-colors cursor-pointer"
          >
            Kierunki
          </a>
          <a
            href={sectionHref("#features")}
            className="text-primary hover:text-accent transition-colors cursor-pointer"
          >
            Transport
          </a>
          <a
            href={sectionHref("#platformy")}
            className="text-primary hover:text-accent transition-colors cursor-pointer"
          >
            Forguard/Wialon
          </a>
          <a
            href={sectionHref("#sport-monitoring")}
            className="text-primary hover:text-accent transition-colors cursor-pointer"
          >
            Sport
          </a>
          <a
            href={sectionHref("#regatta")}
            className="text-primary hover:text-accent transition-colors cursor-pointer"
          >
            Regatta
          </a>
          <a
            href={sectionHref("#shop")}
            className="text-primary hover:text-accent transition-colors cursor-pointer"
          >
            Sklep
          </a>
          <a
            href={sectionHref("#faq")}
            className="text-primary hover:text-accent transition-colors cursor-pointer"
          >
            FAQ
          </a>
          <a
            href={sectionHref("#contact")}
            className="text-primary hover:text-accent transition-colors cursor-pointer"
          >
            Kontakt
          </a>
        </nav>
      </div>

      {/* Menu mobilne */}
        <nav id="mobile-menu" hidden={!menuOpen} className="lg:hidden bg-white shadow-lg px-4 py-2 space-y-3">
          <a
            href={sectionHref("#directions")}
            onClick={() => setMenuOpen(false)}
            className="block text-left text-primary hover:text-accent transition-colors cursor-pointer"
          >
            Kierunki
          </a>
          <a
            href={sectionHref("#features")}
            onClick={() => setMenuOpen(false)}
            className="block text-left text-primary hover:text-accent transition-colors cursor-pointer"
          >
            Transport
          </a>
          <a
            href={sectionHref("#platformy")}
            onClick={() => setMenuOpen(false)}
            className="block text-left text-primary hover:text-accent transition-colors cursor-pointer"
          >
            Forguard/Wialon
          </a>
          <a
            href={sectionHref("#sport-monitoring")}
            onClick={() => setMenuOpen(false)}
            className="block text-left text-primary hover:text-accent transition-colors cursor-pointer"
          >
            Sport
          </a>
          <a
            href={sectionHref("#regatta")}
            onClick={() => setMenuOpen(false)}
            className="block text-left text-primary hover:text-accent transition-colors cursor-pointer"
          >
            Regatta
          </a>
          <a
            href={sectionHref("#shop")}
            onClick={() => setMenuOpen(false)}
            className="block text-left text-primary hover:text-accent transition-colors cursor-pointer"
          >
            Sklep
          </a>
          <a
            href={sectionHref("#faq")}
            onClick={() => setMenuOpen(false)}
            className="block text-left text-primary hover:text-accent transition-colors cursor-pointer"
          >
            FAQ
          </a>
          <a
            href={sectionHref("#contact")}
            onClick={() => setMenuOpen(false)}
            className="block text-left text-primary hover:text-accent transition-colors cursor-pointer"
          >
            Kontakt
          </a>
        </nav>
    </header>
  );
}
