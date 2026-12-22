"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { services } from "@/data/services";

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
    if (!servicesOpen && !open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setOpen(false);
      }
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
  }, [open, servicesOpen]);

  const isServicePage = path.startsWith("/services");

  return <header className={`site-header ${scrolled ? "header-scrolled" : ""}`}>
    <nav className={`nav-shell ${scrolled ? "nav-scrolled" : ""}`} aria-label="Main navigation">
      <Link href="/" className="brand-lockup" aria-label="NYX Productions home">
        <span className="brand-mark">NYX</span><span className="brand-sub">INDEPENDENT<br />CREATIVE STUDIO</span>
      </Link>

      <div className="desktop-nav">
        <Link href="/portfolio/" className={`nav-link ${path.startsWith("/portfolio") || path.startsWith("/work") ? "active" : ""}`} aria-current={path.startsWith("/portfolio") || path.startsWith("/work") ? "page" : undefined}>Portfolio</Link>
        <Link href="/videos/" className={`nav-link ${path.startsWith("/videos") ? "active" : ""}`} aria-current={path.startsWith("/videos") ? "page" : undefined}>Video</Link>
        <div className="nav-dropdown" ref={dropdownRef} onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
          <button className={`nav-link ${isServicePage ? "active" : ""}`} aria-expanded={servicesOpen} aria-controls="services-menu" aria-haspopup="true" onClick={() => setServicesOpen((value) => !value)}>
            Services <ChevronDown size={14} aria-hidden="true" />
          </button>
          {servicesOpen && <div className="dropdown-panel header-services-panel" id="services-menu">
            <span className="dropdown-kicker">CREATIVE / DIGITAL / GROWTH</span>
            {services.map((service) => <Link href={`/services/${service.slug}/`} key={service.slug} onClick={() => setServicesOpen(false)} className="header-service-link">
              <span className="header-service-copy"><strong>{service.name}</strong><small>{service.description}</small></span><ArrowUpRight size={16} aria-hidden="true" />
            </Link>)}
            <Link href="/services/" onClick={() => setServicesOpen(false)} className="dropdown-all">Explore all services <ArrowRight size={14} aria-hidden="true" /></Link>
          </div>}
        </div>
        <Link href="/about/" className={`nav-link ${path.startsWith("/about") ? "active" : ""}`} aria-current={path.startsWith("/about") ? "page" : undefined}>Studio</Link>
      </div>

      <Link href="/contact/" className="nav-cta"><span>Have a project in mind?</span><strong>Let&apos;s talk</strong><ArrowUpRight size={15} aria-hidden="true" /></Link>
      <button className="mobile-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>{open ? <X size={19} /> : <Menu size={19} />}</button>
    </nav>

    {open && <nav id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation">
      <span className="mobile-menu-kicker">A SMALL STUDIO FOR BIG IDEAS</span>
      <Link href="/portfolio/" onClick={() => setOpen(false)}>Portfolio <ArrowUpRight size={16} aria-hidden="true" /></Link>
      <Link href="/videos/" onClick={() => setOpen(false)}>Video <ArrowUpRight size={16} aria-hidden="true" /></Link>
      <button className="mobile-services-toggle" aria-expanded={mobileServicesOpen} aria-controls="mobile-service-links" onClick={() => setMobileServicesOpen((value) => !value)}>Services <ChevronDown size={16} aria-hidden="true" /></button>
      {mobileServicesOpen && <div className="mobile-service-links" id="mobile-service-links">
        <Link href="/services/" onClick={() => setOpen(false)}>All services <ArrowRight size={14} aria-hidden="true" /></Link>
        {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}/`} onClick={() => setOpen(false)}><i aria-hidden="true" />{service.name}<ArrowUpRight size={14} aria-hidden="true" /></Link>)}
      </div>}
      <Link href="/about/" onClick={() => setOpen(false)}>Studio <ArrowUpRight size={16} aria-hidden="true" /></Link>
      <Link href="/contact/" className="mobile-contact-link" onClick={() => setOpen(false)}>Tell us what you&apos;re making <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </nav>}
  </header>;
}
