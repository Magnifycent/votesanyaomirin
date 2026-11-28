"use client";

import { useState } from "react";

const links = [
  ["His story", "/story"],
  ["Priorities", "/priorities"],
  ["Election results", "/results"],
  ["Get involved", "/connect"],
];

export function SiteHeader({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  if (home) return (
    <header className="home-header">
      <a className="home-brand" href="/" aria-label="Sanya Omirin home"><span className="home-mark">SO</span><span>SANYA OMIRIN<small>IJESA SOUTH · OSUN STATE</small></span></a>
      <button className="home-menu-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "×" : "☰"}</button>
      <nav className={`home-nav${open ? " is-open" : ""}`}>{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <a className="home-nav-cta" href="/connect">JOIN THE TEAM <span>↗</span></a>
    </header>
  );
  return (
    <header className="header">
      <a href="/" className="brand"><span className="brandmark">SO</span><span>SANYA <b>OMIRIN</b><small>LEADERSHIP · SERVICE · PROGRESS</small></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav className={`nav${open ? " open" : ""}`}>{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <a className="header-cta" href="/connect">JOIN THE TEAM <span>↗</span></a>
    </header>
  );
}
