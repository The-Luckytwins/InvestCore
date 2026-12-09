"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "#approach", label: "Our approach" },
  { href: "#opportunities", label: "Explore" },
  { href: "#insights", label: "Insights" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="#home" aria-label="InvestCore home" onClick={() => setOpen(false)}>
          <span className="brand-mark"><span/></span><span>invest<span>core</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <Link href="#contact" className="header-cta">Get in touch <ArrowUpRight size={15}/></Link>
        <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={21}/> : <Menu size={21}/>}</button>
      </div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}<Link href="#contact" onClick={() => setOpen(false)}>Get in touch <ArrowUpRight size={15}/></Link></nav>}
    </header>
  );
}
