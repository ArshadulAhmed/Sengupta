"use client";

import { useRef, useState } from "react";

const items = [
  ["About", "#about"],
  ["Academic journey", "#academic"],
  ["Research", "#research"],
  ["Consultation", "#consultation"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header className="header">
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label="Dr. Soumik Sengupta, home">
          <span className="monogram" aria-hidden="true">S<span>S</span></span>
          <span className="brand-copy"><strong>Dr. Soumik Sengupta</strong><small>Psychiatry</small></span>
        </a>
        <button type="button" className="menu-toggle" ref={menuButton} aria-controls="site-nav" aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
          <span></span><span></span><span></span>
        </button>
        <nav id="site-nav" className={open ? "nav nav-open" : "nav"} aria-label="Main navigation"
          onKeyDown={(e) => { if (e.key === "Escape") { setOpen(false); menuButton.current?.focus(); } }}>
          {items.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
      </div>
    </header>
  );
}
