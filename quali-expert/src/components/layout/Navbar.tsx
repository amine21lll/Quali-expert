"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Accueil", href: "#accueil" },
  {
    label: "Services",
    href: "#services",
    dropdown: [
      "Mise en place ISO",
      "Audit interne",
      "Structuration organisationnelle",
      "Amélioration continue",
      "Formation",
    ],
  },
  { label: "Normes ISO", href: "#normes" },
  { label: "À propos", href: "#apropos" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
          : "bg-white/90 backdrop-blur-sm py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="#accueil" className="flex items-center gap-2.5 group">
            <div className="relative w-10 h-10 flex-shrink-0">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <circle cx="20" cy="32" r="3" fill="#0F172A" />
                <rect x="18.5" y="18" width="3" height="14" fill="#0F172A" rx="1.5" />
                <circle cx="20" cy="16" r="2" fill="#22C55E" />
                <ellipse cx="12" cy="20" rx="5" ry="7" fill="#22C55E" opacity="0.85" transform="rotate(-20 12 20)" />
                <ellipse cx="28" cy="20" rx="5" ry="7" fill="#22C55E" opacity="0.85" transform="rotate(20 28 20)" />
                <ellipse cx="15" cy="11" rx="4" ry="6" fill="#16A34A" opacity="0.9" transform="rotate(-35 15 11)" />
                <ellipse cx="25" cy="11" rx="4" ry="6" fill="#16A34A" opacity="0.9" transform="rotate(35 25 11)" />
                <ellipse cx="20" cy="8" rx="3.5" ry="5" fill="#22C55E" />
                <circle cx="14" cy="6" r="2" fill="#86EFAC" opacity="0.8" />
                <circle cx="26" cy="6" r="2" fill="#86EFAC" opacity="0.8" />
                <circle cx="20" cy="3" r="2.5" fill="#4ADE80" />
              </svg>
            </div>
            <span className="text-xl font-bold text-dark group-hover:text-green-600 transition-colors">
              Quali-Expert
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={link.href}
                  className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-dark-700 hover:text-green-600 rounded-lg hover:bg-green-50 transition-all duration-200"
                >
                  {link.label}
                  {link.dropdown && (
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        activeDropdown === link.label ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </a>
                {link.dropdown && activeDropdown === link.label && (
                  <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 dropdown-animate">
                    {link.dropdown.map((item) => (
                      <a
                        key={item}
                        href="#services"
                        className="block px-4 py-2.5 text-sm text-dark-700 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all duration-150"
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden lg:inline-flex btn-primary text-sm"
          >
            Demander un diagnostic (30 min)
          </a>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-5 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block px-4 py-3 text-sm font-medium text-dark-700 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              className="btn-primary w-full justify-center text-sm"
              onClick={() => setMenuOpen(false)}
            >
              Demander un diagnostic (30 min)
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
