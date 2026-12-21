import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Aperture, Code2, LineChart } from "lucide-react";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = { title: "Services", description: "Explore video editing and production, web development, digital marketing and SEO services from NYX Productions.", alternates: { canonical: "/services/" } };
const icons = [Aperture, Code2, LineChart];
export default function ServicesPage() {
  return <><section className="page-hero"><div className="section-inner"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Services</span></div><span className="eyebrow" style={{ display: "block", marginTop: 38 }}>CONNECTED CREATIVE & DIGITAL CAPABILITIES</span><h1>One studio.<br /><em>Three ways forward.</em></h1><p>From compelling visual stories to thoughtful websites and digital growth strategy, find the right kind of support for where you’re headed.</p></div></section><section className="section"><div className="section-inner"><div className="service-grid">{services.map((service, i) => { const Icon = icons[i]; return <Reveal key={service.slug}><article className="service-card"><div><div className="service-top"><span className="service-number">{service.number} / {service.short}</span><span className="service-symbol"><Icon size={21} /></span></div><h3>{service.name}</h3><p>{service.description}</p><div className="service-tags">{service.items.slice(0, 5).map((item) => <span key={item}>{item}</span>)}</div></div><Link className="service-bottom" href={`/services/${service.slug}/`}>EXPLORE SERVICE <ArrowUpRight size={15} /></Link></article></Reveal>; })}</div></div></section><section className="final-cta"><span className="eyebrow">NOT SURE WHERE TO START?</span><h2>Let&apos;s find the right<em>way forward.</em></h2><p>Share a little about your goals. We’ll help shape the conversation around them.</p><Link className="button button-primary" href="/contact/">Start a project <ArrowUpRight size={15} /></Link></section></>;
}
