import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Aperture, Code2, LineChart } from "lucide-react";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Video Editing, Website Development & SEO Services",
  description: "Explore NYX Productions services for video editing and production, business website design and development, and website SEO and digital marketing.",
  alternates: { canonical: "/services/" },
};

const icons = [Aperture, Code2, LineChart];
const serviceNotes = [
  "Bring order, pace and personality to your source footage. We edit short-form and long-form video for social channels, brands, products and podcasts.",
  "Plan and build a responsive website around your audience and offer, with clear content structure, considered design and practical technical foundations.",
  "Make your website easier to discover and use. We connect technical and on-page SEO with useful content and focused digital marketing activity.",
];

export default function ServicesPage() {
  return <>
    <section className="page-hero"><div className="section-inner"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Services</span></div><span className="eyebrow" style={{ display: "block", marginTop: 38 }}>VIDEO / WEB / SEARCH</span><h1>Creative work<br /><em>with somewhere to go.</em></h1><p>From a video that tells your story to a website that helps people find and choose you, we make digital work with a clear purpose.</p></div></section>

    <section className="section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">THREE CONNECTED CAPABILITIES</span><h2>Choose your next move.</h2></div><p>Start with the service you need. If your project spans more than one, we can plan the pieces together.</p></Reveal><div className="service-grid">{services.map((service, index) => { const Icon = icons[index]; return <Reveal key={service.slug} delay={index * .08}><article className="service-card"><div><div className="service-top"><span className="service-number">{service.number} / {service.short}</span><span className="service-symbol"><Icon size={21} /></span></div><h3>{service.name}</h3><p>{serviceNotes[index]}</p><div className="service-tags">{service.items.slice(0, 5).map((item) => <span key={item}>{item}</span>)}</div></div><Link className="service-bottom" href={`/services/${service.slug}/`}>EXPLORE THIS SERVICE <ArrowUpRight size={15} /></Link></article></Reveal>; })}</div></div></section>

    <section className="section process-section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">NO GUESSWORK ABOUT THE SCOPE</span><h2>Clear before we create.</h2></div><p>Before work begins, we align on what is included, what you will provide, when you will review and how the final work will be delivered.</p></Reveal><div className="service-start-grid"><Reveal><span>01 / SHARE</span><h3>Tell us about the goal.</h3><p>What are you making, who is it for and what needs to change?</p></Reveal><Reveal delay={.08}><span>02 / SHAPE</span><h3>Agree the right scope.</h3><p>We outline deliverables, timing, responsibilities and review points.</p></Reveal><Reveal delay={.16}><span>03 / BEGIN</span><h3>Move into the work.</h3><p>With a shared plan, we can focus on the making and keep you in the loop.</p></Reveal></div></div></section>

    <section className="final-cta"><span className="eyebrow">NOT SURE WHICH SERVICE FITS?</span><h2>Start with the<em>challenge you have.</em></h2><p>We&apos;ll help you work out whether the next step is a video, a website, better search foundations or a combination.</p><Link className="button button-primary" href="/contact/">Talk through the brief <ArrowRight size={15} /></Link></section>
  </>;
}
