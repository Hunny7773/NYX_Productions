"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { services } from "@/data/services";

const primaryLinks = [
  { href: "/work/", label: "Selected work" },
  { href: "/about/", label: "The studio" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [path]);

  useEffect(() => {
    if (!servicesOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (event.target instanceof Node && !dropdownRef.current?.contains(event.target)) setServicesOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [servicesOpen]);

  const isServicePage = path.startsWith("/services");

  return <header className={`site-header ${scrolled ? "header-scrolled" : ""}`}>
    <nav className={`nav-shell ${scrolled ? "nav-scrolled" : ""}`} aria-label="Main navigation">
      <Link href="/" className="brand-lockup" aria-label="NYX Productions home">
        <span className="brand-mark">NYX</span><span className="brand-sub">INDEPENDENT<br />CREATIVE STUDIO</span>
      </Link>

      <div className="desktop-nav">
        {primaryLinks.slice(0, 1).map((item) => <Link key={item.href} href={item.href} className={`nav-link ${path.startsWith(item.href) ? "active" : ""}`} aria-current={path.startsWith(item.href) ? "page" : undefined}>{item.label}</Link>)}
        <div className="nav-dropdown" ref={dropdownRef} onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
          <button className={`nav-link ${isServicePage ? "active" : ""}`} aria-expanded={servicesOpen} aria-controls="services-menu" aria-haspopup="true" onClick={() => setServicesOpen((value) => !value)}>
            What we do <ChevronDown size={14} aria-hidden="true" />
          </button>
          {servicesOpen && <div className="dropdown-panel header-services-panel" id="services-menu">
            <span className="dropdown-kicker">CREATIVE / DIGITAL / GROWTH</span>
            {services.map((service) => <Link href={`/services/${service.slug}/`} key={service.slug} onClick={() => setServicesOpen(false)} className="header-service-link">
              <span className="header-service-copy"><strong>{service.name}</strong><small>{service.description}</small></span><ArrowUpRight size={16} aria-hidden="true" />
            </Link>)}
            <Link href="/services/" onClick={() => setServicesOpen(false)} className="dropdown-all">Explore all services <ArrowRight size={14} aria-hidden="true" /></Link>
          </div>}
        </div>
        {primaryLinks.slice(1).map((item) => <Link key={item.href} href={item.href} className={`nav-link ${path.startsWith(item.href) ? "active" : ""}`} aria-current={path.startsWith(item.href) ? "page" : undefined}>{item.label}</Link>)}
      </div>

      <Link href="/contact/" className="nav-cta"><span className="nav-cta-dot" aria-hidden="true" />Start a conversation <ArrowUpRight size={15} aria-hidden="true" /></Link>
      <button className="mobile-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>{open ? <X size={19} /> : <Menu size={19} />}</button>
    </nav>

    {open && <nav id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation">
      <span className="mobile-menu-kicker">EXPLORE THE STUDIO</span>
      <Link href="/work/" onClick={() => setOpen(false)}>Selected work <ArrowUpRight size={16} aria-hidden="true" /></Link>
      <button className="mobile-services-toggle" aria-expanded={mobileServicesOpen} aria-controls="mobile-service-links" onClick={() => setMobileServicesOpen((value) => !value)}>What we do <ChevronDown size={16} aria-hidden="true" /></button>
      {mobileServicesOpen && <div className="mobile-service-links" id="mobile-service-links">
        <Link href="/services/" onClick={() => setOpen(false)}>All services <ArrowRight size={14} aria-hidden="true" /></Link>
        {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}/`} onClick={() => setOpen(false)}><i aria-hidden="true" />{service.name}<ArrowUpRight size={14} aria-hidden="true" /></Link>)}
      </div>}
      <Link href="/about/" onClick={() => setOpen(false)}>The studio <ArrowUpRight size={16} aria-hidden="true" /></Link>
      <Link href="/contact/" className="mobile-contact-link" onClick={() => setOpen(false)}>Talk about a project <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </nav>}
  </header>;
}
