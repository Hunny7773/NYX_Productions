"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const links = [{ href: "/work/", label: "Work" }, { href: "/services/", label: "Services" }, { href: "/about/", label: "Studio" }];

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navigating, setNavigating] = useState(false);
  const path = usePathname();
  const activePath = useRef(path);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target || anchor.origin !== window.location.origin || anchor.pathname === window.location.pathname || anchor.hash) return;
      setNavigating(true);
      setOpen(false);
      if (timeout.current) clearTimeout(timeout.current);
      timeout.current = setTimeout(() => setNavigating(false), 1800);
    };
    document.addEventListener("click", onDocumentClick);
    return () => {
      document.removeEventListener("click", onDocumentClick);
      if (timeout.current) clearTimeout(timeout.current);
    };
  }, []);

  useEffect(() => {
    if (activePath.current === path) return;
    activePath.current = path;
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setNavigating(false), 180);
    setOpen(false);
    setServicesOpen(false);
  }, [path]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return <>
    {navigating && <div className="route-loader" role="progressbar" aria-label="Loading page"><span /></div>}
    <header className="site-header"><nav className={`nav-shell ${scrolled ? "nav-scrolled" : ""}`} aria-label="Main navigation">
      <Link href="/" className="brand-lockup" aria-label="NYX Productions home"><span className="brand-mark">NYX</span><span className="brand-sub">PRODUCTIONS</span></Link>
      <div className="desktop-nav">{links.map((item) => item.label === "Services" ? <div className={`nav-dropdown ${servicesOpen ? "dropdown-open" : ""}`} key={item.href} onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
        <button className={`nav-link ${path.startsWith("/services") ? "active" : ""}`} aria-expanded={servicesOpen} aria-haspopup="true" onClick={() => setServicesOpen(!servicesOpen)}>Services <ChevronDown size={13} /></button>
        {servicesOpen && <div className="dropdown-panel"><Link href="/services/" onClick={() => setServicesOpen(false)}>All services <ArrowRight size={14} /></Link><Link href="/services/video-editing/" onClick={() => setServicesOpen(false)}>Video & production</Link><Link href="/services/web-development/" onClick={() => setServicesOpen(false)}>Web development</Link><Link href="/services/digital-marketing-seo/" onClick={() => setServicesOpen(false)}>Marketing & SEO</Link></div>}
      </div> : <Link key={item.href} href={item.href} className={`nav-link ${path.startsWith(item.href) ? "active" : ""}`}>{item.label}</Link>)}</div>
      <Link href="/contact/" className="nav-cta">Get in touch <ArrowUpRight size={14} /></Link>
      <button className="mobile-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </nav>
    {open && <nav id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation">
      {[...links, { href: "/contact/", label: "Contact" }].map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={16} /></Link>)}
      <Link className="mobile-sub-link" href="/services/video-editing/" onClick={() => setOpen(false)}>Video editing</Link><Link className="mobile-sub-link" href="/services/web-development/" onClick={() => setOpen(false)}>Web development</Link><Link className="mobile-sub-link" href="/services/digital-marketing-seo/" onClick={() => setOpen(false)}>Digital marketing & SEO</Link>
    </nav>}</header>
  </>;
}
