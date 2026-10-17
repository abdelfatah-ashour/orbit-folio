"use client";

import { useEffect, useState } from "react";
import { OrbitMark } from "./icons";

const links = [
  { label: "Index", href: "#work" },
  { label: "Practice", href: "#practice" },
  { label: "Lab", href: "#lab" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="site-header" data-menu-open={menuOpen}>
      <a className="brand" href="#top" aria-label="Orbit, back to top">
        <OrbitMark />
        <span className="brand-name">Orbit</span>
      </a>
      <p className="header-status">
        <span className="status-dot" aria-hidden="true" />
        Booking projects from March 2027
      </p>
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="primary-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="menu-icon" aria-hidden="true" />
        Menu
      </button>
      <nav id="primary-nav" className="primary-nav" aria-label="Primary">
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
