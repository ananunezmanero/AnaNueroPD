"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  ["Work", "/#work"],
  ["About me", "/about"],
  ["Start a project", "mailto:hello@ananunez.design"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-50">
      <nav className="site-nav" aria-label="Main navigation">
        <div className="nav-links">
          {links.map(([label, href]) => (
            <Link key={label} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </div>

        <Link href="/" className="nav-brand" onClick={() => setOpen(false)}>
          Ana Núñez
        </Link>

        <a className="nav-availability" href="mailto:hello@ananunez.design">
          Available for select projects <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </nav>
      {open && (
        <div className="mobile-nav">
          {links.map(([label, href]) => (
            <Link key={label} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
