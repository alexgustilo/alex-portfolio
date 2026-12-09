"use client";

import { useState } from "react";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Journey", href: "#journey" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="public-navbar">
      <nav className="container flex h-16 items-center justify-between" aria-label="Main navigation">
        <a href="#home" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#7390fa] text-sm font-extrabold text-[#0a0b12]">
            AG
          </span>
          <span className="text-base font-bold tracking-tight text-[#e9ebf4]">
            Alex Gustilo
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="public-nav-link">
              {item.label}
            </a>
          ))}
          <a href="#contact" className="public-button public-button-primary">
            Get in touch ↗
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-[#1d2030] lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="public-mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`h-0.5 w-5 bg-[#e9ebf4] transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-5 bg-[#e9ebf4] transition ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-5 bg-[#e9ebf4] transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {menuOpen && (
        <div id="public-mobile-navigation" className="border-t border-[#1d2030] bg-[#0a0b12] px-5 py-5 lg:hidden">
          <div className="container flex flex-col gap-5">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="public-nav-link">
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="public-button public-button-primary text-center">
              Get in touch ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
