"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`
          w-full max-w-6xl flex items-center justify-between
          px-6 py-3 rounded-full
          transition-all duration-300
          ${scrolled
            ? "bg-[#050D14]/95 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/50"
            : "bg-[#07141D]/80 backdrop-blur-md border border-white/[0.06]"
          }
        `}
      >
        {/* Logo */}
        <div
          className="text-white font-display text-2xl font-bold tracking-tight select-none"
        >
          N7
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          {["Solutions", "Resources", "About Us", "Contact"].map((link) => (
            <a
              key={link}
              href="#"
              className="hover:text-white transition-colors duration-200 relative group"
            >
              {link}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-blue-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <button className="hidden md:block px-5 py-2 text-sm font-medium text-white rounded-full border border-white/20 hover:border-blue-500 hover:bg-blue-600/10 transition-all duration-200">
            Request Demo
          </button>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-white transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-white transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-white transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-20 left-4 right-4 bg-[#07141D]/98 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col gap-4 shadow-2xl md:hidden">
          {["Solutions", "Resources", "About Us", "Contact"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-gray-300 hover:text-white text-sm font-medium py-2 border-b border-white/[0.05] last:border-0 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <button className="mt-2 px-5 py-2.5 text-sm font-medium text-white rounded-full bg-blue-600 hover:bg-blue-700 transition-colors">
            Request Demo
          </button>
        </div>
      )}
    </header>
  );
}
