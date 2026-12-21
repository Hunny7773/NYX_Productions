"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [{ href: "/work/", label: "Work" }, { href: "/services/", label: "Services" }, { href: "/about/", label: "Studio" }];

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => { setOpen(false); setServicesOpen(false); }, [path]);

  return <header className="site-header"><nav className={`nav-shell ${scrolled ? "nav-scrolled" : ""}`} aria-label="Main navigation">
    <Link href="/" className="brand-lockup" aria-label="NYX Productions home"><span className="brand-mark">NYX</span><span className="brand-sub">PRODUCTIONS</span></Link>
    <div className="desktop-nav">{links.map((item) => item.label === "Services" ? <div className="nav-dropdown" key={item.href} onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
      <button className={`nav-link ${path.startsWith("/services") ? "active" : ""}`} aria-expanded={servicesOpen} aria-haspopup="true" onClick={() => setServicesOpen(!servicesOpen)}>Services <ChevronDown size={13} /></button>
      {servicesOpen && <div className="dropdown-panel"><Link href="/services/" onClick={() => setServicesOpen(false)}>All services <ArrowRight size={14} /></Link><Link href="/services/video-editing/" onClick={() => setServicesOpen(false)}>Video & production</Link><Link href="/services/web-development/" onClick={() => setServicesOpen(false)}>Web development</Link><Link href="/services/digital-marketing-seo/" onClick={() => setServicesOpen(false)}>Marketing & SEO</Link></div>}
    </div> : <Link key={item.href} href={item.href} className={`nav-link ${path.startsWith(item.href) ? "active" : ""}`}>{item.label}</Link>)}</div>
    <Link href="/contact/" className="nav-cta">Start a project <ArrowUpRight size={14} /></Link>
    <button className="mobile-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
  </nav>{open && <nav id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation">
    {[...links, { href: "/contact/", label: "Contact" }].map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={16} /></Link>)}
  </nav>}</header>;
}
