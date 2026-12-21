import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Aperture, Code2, LineChart } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { MagneticLink } from "@/components/ui/magnetic-link";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { services } from "@/data/services";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const principles = [
  ["01", "Creativity", "Thoughtful ideas and high-quality visual storytelling."],
  ["02", "Technology", "Professional digital experiences and reliable web solutions."],
  ["03", "Collaboration", "One connected partner across creative and digital requirements."],
  ["04", "Growth", "A strategic approach to digital visibility and brand development."],
];
const process = [
  ["01", "DISCOVER", "Understand the brand, audience, objectives and requirements."],
  ["02", "STRATEGIZE", "Define the creative direction, priorities and project scope."],
  ["03", "CREATE", "Produce, design, develop and execute the project."],
  ["04", "DELIVER & IMPROVE", "Review the work, deliver the final output and identify future opportunities."],
];
const packages = [
  { name: "CREATOR STUDIO", audience: "For creators, influencers and content-driven brands.", list: ["Short-form editing", "Long-form video editing", "Content repurposing", "Creative content support"] },
  { name: "DIGITAL PRESENCE", audience: "For businesses building their online identity.", list: ["Website development", "Landing pages", "WordPress solutions", "SEO foundations"] },
  { name: "GROWTH PARTNER", audience: "For brands that need connected creative and marketing support.", list: ["Video production", "Website solutions", "SEO", "Social strategy & campaigns"] },
];
const serviceIcons = [Aperture, Code2, LineChart];
const marqueeItems = ["VIDEO PRODUCTION", "WEB DEVELOPMENT", "DIGITAL MARKETING", "SEO", "CREATIVE STRATEGY", "BRAND GROWTH"];

export default function Home() {
  return <>
    <section className="hero"><div className="hero-grain" /><div className="hero-content"><div className="hero-kicker">Independent creative & digital studio</div><h1><span className="hero-line-orange">We turn ideas into</span><span className="hero-line-serif">Digital Experiences.</span></h1><div className="hero-copy-row"><p className="hero-copy">We create compelling content, powerful websites and digital experiences that help ambitious brands stand out and move forward.</p><div className="hero-actions"><MagneticLink className="button button-primary" href="/contact/">Start a project <ArrowUpRight size={15} /></MagneticLink><MagneticLink className="button button-outline" href="/work/">Explore our work <ArrowDownRight size={15} /></MagneticLink></div></div></div><div className="hero-bottom"><span>NYX PRODUCTIONS — EST. INDEPENDENTLY</span><span>CREATIVE / DIGITAL / GROWTH</span><span className="hero-scroll">SCROLL TO EXPLORE <span /></span></div></section>

    <div className="marquee" aria-label="Our capabilities"><div className="marquee-track">{[0, 1].map((repeat) => <div className="marquee-set" key={repeat} aria-hidden={repeat === 1}>{marqueeItems.map((item) => <span className="marquee-item" key={`${repeat}-${item}`}>{item}</span>).flatMap((element, index) => index < marqueeItems.length - 1 ? [element, <i className="marquee-dot" key={`${repeat}-dot-${index}`} />] : [element])}</div>)}</div></div>

    <section className="section"><div className="section-inner intro-layout"><Reveal><span className="eyebrow">A CONNECTED CREATIVE PARTNER</span><h2 className="display-title" style={{ marginTop: 20 }}>One Partner.<br /><span className="serif">Multiple Ways</span><br />to Grow.</h2><p className="intro-copy">From the first creative concept to a fully developed digital presence, NYX Productions brings the right skills together to move your brand forward.</p><Link className="text-link" href="/about/">Meet the studio <ArrowRight size={15} /></Link></Reveal><Reveal delay={.15}><div className="pillar-stack">{services.map((service, i) => { const Icon = serviceIcons[i]; return <Link className="pillar" href={`/services/${service.slug}/`} key={service.slug}><span className="pillar-index">0{i + 1}</span><span><strong>{service.short}</strong><small>{service.name}</small></span><Icon size={18} /></Link>; })}</div></Reveal></div></section>

    <section className="section services-section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">THREE PILLARS. ONE STUDIO.</span><h2>What We Do Best.</h2></div><p>Ideas, craft and technical thinking, brought together to make the next move matter.</p></Reveal><div className="service-grid">{services.map((service, i) => { const Icon = serviceIcons[i]; return <Reveal key={service.slug} delay={i * .08}><article className="service-card"><div><div className="service-top"><span className="service-number">{service.number} / {service.short}</span><span className="service-symbol"><Icon size={21} /></span></div><h3>{service.name}</h3><p>{service.description}</p><div className="service-tags">{service.items.slice(0, 5).map((item) => <span key={item}>{item}</span>)}</div></div><Link className="service-bottom" href={`/services/${service.slug}/`}>EXPLORE {i === 0 ? "VIDEO" : i === 1 ? "WEB" : "GROWTH"} SERVICES <ArrowUpRight size={15} /></Link></article></Reveal>; })}</div></div></section>

    <section className="section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">A FEW WORLDS WE&apos;VE IMAGINED</span><h2>Selected Work.</h2></div><div><p>A selection of creative concepts and digital experiences across different industries. Clearly marked spec work, made to show our approach.</p><Link className="text-link" href="/work/" style={{ marginTop: 22 }}>View all concepts <ArrowRight size={15} /></Link></div></Reveal><PortfolioGrid compact /></div></section>

    <section className="section"><div className="section-inner why-layout"><Reveal className="why-title"><span className="eyebrow">WHY NYX PRODUCTIONS</span><h2>Creative Vision.<br /><em>Technical Execution.</em><br />Digital Growth.</h2></Reveal><div className="principles">{principles.map(([number, title, copy], i) => <Reveal key={number} delay={i * .07}><article className="principle"><span className="principle-number">{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article></Reveal>)}</div></div></section>

    <section className="section process-section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">A CLEAR PATH FROM FIRST NOTE TO FINAL FILE</span><h2>Good Work Comes<br />From a Good Process.</h2></div><p>Thoughtful collaboration at every stage keeps the work focused, considered and moving forward.</p></Reveal><div className="process-grid">{process.map(([number, title, copy], i) => <Reveal className="process-step" key={number} delay={i * .08}><span>{number} / THE APPROACH</span><h3>{title}</h3><p>{copy}</p></Reveal>)}</div></div></section>

    <section className="section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">BUILT AROUND YOUR NEXT CHAPTER</span><h2>Different Needs.<br />One Creative Partner.</h2></div><p>Engagements are shaped around your goals and scope. No fixed packages or promised outcomes—just a considered starting point.</p></Reveal><div className="engagement-grid">{packages.map((item, i) => <Reveal key={item.name} delay={i * .08}><article className="engagement"><span className="eyebrow">OPTION 0{i + 1}</span><h3>{item.name}</h3><p>{item.audience}</p><ul>{item.list.map((listItem) => <li key={listItem}>{listItem}</li>)}</ul><Link className="text-link" href="/contact/">Request a custom quote <ArrowRight size={14} /></Link></article></Reveal>)}</div></div></section>

    <section className="section faq-section"><div className="section-inner faq-layout"><Reveal><span className="eyebrow">GOOD QUESTIONS, CLEAR ANSWERS</span><h2 className="display-title" style={{ marginTop: 17 }}>A few things<br /><span className="serif">you might ask.</span></h2><p className="intro-copy">Still wondering about something? Tell us what you have in mind and we’ll take it from there.</p><Link className="text-link" href="/contact/">Ask us directly <ArrowRight size={14} /></Link></Reveal><FAQAccordion /></div></section>

    <section className="final-cta"><span className="eyebrow">THE NEXT GOOD THING STARTS SOMEWHERE</span><h2>Have Something in Mind?<em>Let&apos;s Make It Happen.</em></h2><p>Tell us about your next project. Let&apos;s create something meaningful together.</p><div className="final-actions"><Link className="button button-primary" href="/contact/">Start a project <ArrowUpRight size={15} /></Link><Link className="button button-outline" href="/contact/">Get in touch <ArrowUpRight size={15} /></Link></div></section>
  </>;
}
