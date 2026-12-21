"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, X } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { faqs } from "@/data/faq";
import { site } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const reduced = useReducedMotion();
  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);
  const links = [{ href: "/work/", label: "Work" }, { href: "/services/", label: "Services" }, { href: "/about/", label: "Studio" }];
  return <header className="site-header"><nav className={`nav-shell ${scrolled ? "nav-scrolled" : ""}`} aria-label="Main navigation">
    <Link href="/" className="brand-lockup" aria-label="NYX Productions home"><span className="brand-mark">NYX</span><span className="brand-sub">PRODUCTIONS</span></Link>
    <div className="desktop-nav">{links.map((item) => item.label === "Services" ? <div className="nav-dropdown" key={item.href} onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
      <button className={`nav-link ${path.startsWith("/services") ? "active" : ""}`} aria-expanded={servicesOpen} onClick={() => setServicesOpen(!servicesOpen)}>Services <ChevronDown size={13} /></button>
      <AnimatePresence>{servicesOpen && <motion.div className="dropdown-panel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: reduced ? 0 : .18 }}>
        <Link href="/services/" onClick={() => setServicesOpen(false)}>All services <ArrowRight size={14} /></Link><Link href="/services/video-editing/" onClick={() => setServicesOpen(false)}>Video & production</Link><Link href="/services/web-development/" onClick={() => setServicesOpen(false)}>Web development</Link><Link href="/services/digital-marketing-seo/" onClick={() => setServicesOpen(false)}>Marketing & SEO</Link>
      </motion.div>}</AnimatePresence>
    </div> : <Link key={item.href} href={item.href} className={`nav-link ${path.startsWith(item.href) ? "active" : ""}`}>{item.label}</Link>)}</div>
    <Link href="/contact/" className="nav-cta">Get in touch <ArrowUpRight size={14} /></Link>
    <button className="mobile-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </nav>
  <AnimatePresence>{open && <motion.div className="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
    {[...links, { href: "/contact/", label: "Contact" }].map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={16} /></Link>)}
    <Link className="mobile-sub-link" href="/services/video-editing/" onClick={() => setOpen(false)}>Video editing</Link><Link className="mobile-sub-link" href="/services/web-development/" onClick={() => setOpen(false)}>Web development</Link><Link className="mobile-sub-link" href="/services/digital-marketing-seo/" onClick={() => setOpen(false)}>Digital marketing & SEO</Link>
  </motion.div>}</AnimatePresence></header>;
}

export function Footer() {
  return <footer className="footer"><div className="footer-top"><div><Link href="/" className="brand-lockup footer-brand"><span className="brand-mark">NYX</span><span className="brand-sub">PRODUCTIONS</span></Link><p className="footer-blurb">Independent creative & digital studio.<br />We Create. We Build. We Grow.</p></div><div className="footer-column"><span className="eyebrow">EXPLORE</span><Link href="/work/">Selected work</Link><Link href="/services/">Services</Link><Link href="/about/">Studio</Link><Link href="/contact/">Contact</Link></div><div className="footer-column"><span className="eyebrow">CAPABILITIES</span><Link href="/services/video-editing/">Video & production</Link><Link href="/services/web-development/">Web development</Link><Link href="/services/digital-marketing-seo/">Marketing & SEO</Link></div><div className="footer-column"><span className="eyebrow">SAY HELLO</span><a href={`mailto:${site.email}`}>{site.email}</a><a href={site.socials.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a><a href={site.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} NYX Productions. All rights reserved.</span><span>Independent by nature. Ambitious by design.</span><button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top <ArrowDown className="arrow-up" size={14} /></button></div></footer>;
}

export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = element.current;
    if (!node || reduced || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: .12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);
  return <motion.div ref={element} className={className} initial={false} animate={{ opacity: 1, y: visible ? 0 : 16 }} transition={{ duration: reduced ? 0 : .7, delay: reduced ? 0 : delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>;
}

const filters = ["All Work", "Video Editing", "Web Development", "Marketing & SEO"] as const;
export function PortfolioGrid({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState<(typeof filters)[number]>("All Work");
  const reduced = useReducedMotion();
  const visible = projects.filter((p) => active === "All Work" || p.category === active).slice(0, compact ? 3 : undefined);
  return <div className="portfolio-wrap">
    {!compact && <div className="filter-row" role="group" aria-label="Filter projects">{filters.map((filter) => <button key={filter} className={`filter-button ${active === filter ? "selected" : ""}`} onClick={() => setActive(filter)}>{filter}<span>{filter === "All Work" ? projects.length : projects.filter((p) => p.category === filter).length}</span></button>)}</div>}
    <motion.div layout className="project-grid">{visible.map((project, index) => <motion.article layout key={project.slug} className={`project-card project-card-${index % 2}`} initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .45, delay: reduced ? 0 : index * .06 }}>
      <Link href={`/work/${project.slug}/`} className="project-image" style={{ backgroundImage: `linear-gradient(180deg,rgba(0,0,0,.03) 35%,rgba(0,0,0,.55)), url(/images/${project.image})`, "--project-accent": project.accent } as React.CSSProperties} aria-label={`View ${project.name} concept project`}><span className="concept-stamp">CONCEPT / SPEC WORK</span><span className="project-open"><ArrowUpRight size={18} /></span><span className="project-index">0{index + 1}</span></Link>
      <div className="project-meta"><div><span className="eyebrow">{project.category} <i>·</i> {project.industry}</span><h3>{project.name}</h3></div><Link aria-label={`View ${project.name}`} href={`/work/${project.slug}/`} className="round-arrow"><ArrowUpRight size={17} /></Link></div>
    </motion.article>)}</motion.div>
  </div>;
}

export function FAQAccordion() {
  const [active, setActive] = useState<number | null>(0);
  const reduced = useReducedMotion();
  return <div className="faq-list">{faqs.map(([question, answer], i) => <div className={`faq-item ${active === i ? "faq-active" : ""}`} key={question}><button onClick={() => setActive(active === i ? null : i)} aria-expanded={active === i}><span className="faq-number">0{i + 1}</span><span>{question}</span><span className="faq-plus">{active === i ? "−" : "+"}</span></button><AnimatePresence initial={false}>{active === i && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : .25 }}><p>{answer}</p></motion.div>}</AnimatePresence></div>)}</div>;
}

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [serviceChoice, setServiceChoice] = useState("");
  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");
    const initial = service === "video-editing" ? "Short-form Video Editing" : service === "web-development" ? "Website Development" : service === "digital-marketing-seo" ? "SEO Services" : "";
    if (initial) setServiceChoice(initial);
  }, []);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const body = ["NYX PRODUCTIONS — PROJECT ENQUIRY", "", ...Array.from(data.entries()).map(([key, value]) => `${key.replaceAll("_", " ")}: ${String(value)}`)].join("\n");
    const subject = encodeURIComponent(`Project enquiry — ${data.get("full_name")}`);
    const message = encodeURIComponent(body);
    if (site.whatsappNumber.trim()) {
      window.open(`https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}?text=${message}`, "_blank", "noopener,noreferrer");
      setStatus("Your enquiry is ready in WhatsApp. Review and send it there.");
    } else {
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${message}`;
      setStatus(`Your email app should open with the enquiry. Replace ${site.email} in src/config/site.ts with your live address.`);
    }
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-grid"><label>Full name <span>*</span><input name="full_name" placeholder="Your name" required autoComplete="name" /></label><label>Business / brand name<input name="business_name" placeholder="Your company or brand" autoComplete="organization" /></label><label>Email address <span>*</span><input name="email" type="email" placeholder="you@example.com" required autoComplete="email" /></label><label>WhatsApp number<input name="whatsapp_number" type="tel" placeholder="+91 00000 00000" autoComplete="tel" /></label><label>Service required <span>*</span><select name="service" required value={serviceChoice} onChange={(event) => setServiceChoice(event.target.value)}><option value="" disabled>Select a service</option>{["Short-form Video Editing", "Long-form Video Editing", "Complete Video Production", "Website Development", "WordPress Development", "E-commerce Development", "SEO Services", "Digital Marketing", "Social Media Management", "Multiple Services", "Other"].map((s) => <option key={s}>{s}</option>)}</select></label><label>Project budget <span className="optional">(indicative)</span><select name="budget" defaultValue=""><option value="">Select a range</option>{["Under ₹10,000", "₹10,000–₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "Above ₹1,00,000", "Discuss My Budget"].map((s) => <option key={s}>{s}</option>)}</select></label><label>Expected timeline<select name="timeline" defaultValue=""><option value="">Choose a timeline</option>{["Immediately", "Within 1–2 weeks", "Within a month", "Flexible"].map((s) => <option key={s}>{s}</option>)}</select></label><label className="full-field">Tell us about your project <span>*</span><textarea name="project_description" placeholder="A few details about what you have in mind..." rows={5} required /></label></div>
    <div className="form-submit"><p>Your details open a pre-filled email or WhatsApp message. Nothing is stored on a server.</p><button className="button button-primary" type="submit">Prepare enquiry <ArrowUpRight size={16} /></button></div>{status && <p className="form-status" role="status"><Check size={16} />{status}</p>}
  </form>;
}
