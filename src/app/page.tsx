import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Aperture, Code2, LineChart } from "lucide-react";
import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { MagneticLink } from "@/components/ui/magnetic-link";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Video Editing, Web Design & SEO for Growing Brands",
  description: "NYX Productions creates brand and social video, thoughtful business websites, and practical website SEO and digital marketing for businesses ready to grow.",
  alternates: { canonical: "/" },
};

const principles = [
  ["01", "Start with the audience", "Know who the work is for, what they need and what should happen next."],
  ["02", "Make the message clear", "Strong editing and useful page structure help the important idea land."],
  ["03", "Build for real use", "Create responsive, accessible experiences that work across devices and everyday workflows."],
  ["04", "Improve with evidence", "Use agreed goals and available data to guide practical next steps over time."],
];
const process = [
  ["01", "LISTEN", "We learn about your audience, offer, materials, goals and constraints."],
  ["02", "PLAN", "We agree the direction, scope, deliverables, timeline and review points."],
  ["03", "MAKE", "We edit, design, develop or prepare the agreed marketing work and share it for review."],
  ["04", "REFINE", "We apply feedback, prepare final files or launch-ready pages, and discuss sensible next steps."],
];
const engagements = [
  { name: "VIDEO THAT HOLDS ATTENTION", audience: "For brands, creators and teams with a story to tell.", list: ["Short-form social edits", "YouTube and podcast editing", "Product and brand videos", "Captions, motion and cutdowns"] },
  { name: "A WEBSITE THAT WORKS HARDER", audience: "For businesses building or improving their online home.", list: ["Website strategy and structure", "Responsive design and development", "WordPress and landing pages", "Technical foundations and handover"] },
  { name: "MORE VALUE FROM YOUR WEBSITE", audience: "For teams ready to improve how people find and use their site.", list: ["Technical and on-page SEO", "Search-focused content planning", "Analytics and landing-page review", "Connected digital campaigns"] },
];
const serviceIcons = [Aperture, Code2, LineChart];
const marqueeItems = ["VIDEO EDITING", "WEB DESIGN & DEVELOPMENT", "WEBSITE SEO", "CONTENT STRATEGY", "DIGITAL CAMPAIGNS", "BRAND STORYTELLING"];

export default function Home() {
  return <>
    <section className="hero">
      <div className="hero-content hero-composition">
        <div className="hero-message">
          <div className="hero-kicker">Independent creative & digital studio</div>
          <h1><span className="hero-line-orange">Ideas with</span><span className="hero-line-serif">a life beyond the scroll.</span></h1>
          <p className="hero-copy">We edit video, build considered websites and help the right people find them. One connected studio for the story, the site and what comes next.</p>
          <div className="hero-actions">
            <MagneticLink className="button button-primary" href="/contact/">Start a conversation <ArrowUpRight size={15} /></MagneticLink>
            <MagneticLink className="button button-outline" href="/work/">Explore the work <ArrowDownRight size={15} /></MagneticLink>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-grid" />
          <div className="hero-art-orbit hero-art-orbit-a" /><div className="hero-art-orbit hero-art-orbit-b" />
          <div className="hero-art-core"><span>NYX</span><i>CREATIVE / DIGITAL</i></div>
          <div className="hero-art-tag hero-art-tag-top"><span>01</span> STORY / VIDEO</div>
          <div className="hero-art-tag hero-art-tag-side"><span>02</span> EXPERIENCE / WEB</div>
          <div className="hero-art-tag hero-art-tag-bottom"><span>03</span> DISCOVERY / SEARCH</div>
          <div className="hero-art-cross hero-art-cross-one">✳</div><div className="hero-art-cross hero-art-cross-two">✳</div>
        </div>
      </div>
      <div className="hero-bottom"><span>NYX PRODUCTIONS / INDEPENDENT CREATIVE STUDIO</span><span>VIDEO / WEB / SEARCH</span><span className="hero-scroll">SCROLL TO EXPLORE <span /></span></div>
    </section>

    <div className="marquee" aria-label="NYX services"><div className="marquee-track">{[0, 1].map((repeat) => <div className="marquee-set" key={repeat} aria-hidden={repeat === 1}>{marqueeItems.map((item) => <span className="marquee-item" key={`${repeat}-${item}`}>{item}</span>).flatMap((element, index) => index < marqueeItems.length - 1 ? [element, <i className="marquee-dot" key={`${repeat}-dot-${index}`} />] : [element])}</div>)}</div></div>

    <section className="section"><div className="section-inner intro-layout">
      <Reveal><span className="eyebrow">ONE STUDIO, CONNECTED WORK</span><h2 className="display-title" style={{ marginTop: 20 }}>Good stories.<br /><span className="serif">Good websites.</span><br />Room to grow.</h2><p className="intro-copy">A video can earn attention. A clear website can turn that interest into action. Search and digital marketing can help the right people find you. We bring these pieces together around your goals.</p><Link className="text-link" href="/about/">Meet NYX <ArrowRight size={15} /></Link></Reveal>
      <Reveal delay={.12}><div className="pillar-stack">{services.map((service, i) => { const Icon = serviceIcons[i]; return <Link className="pillar" href={`/services/${service.slug}/`} key={service.slug}><span className="pillar-index">0{i + 1}</span><span><strong>{service.short}</strong><small>{service.name}</small></span><Icon size={18} /></Link>; })}</div></Reveal>
    </div></section>

    <section className="section services-section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">WHAT WE CAN HELP WITH</span><h2>Clear craft. Connected thinking.</h2></div><p>Choose a focused service or bring us a project where video, web and marketing need to work together.</p></Reveal><div className="service-grid">{services.map((service, i) => { const Icon = serviceIcons[i]; return <Reveal key={service.slug} delay={i * .08}><article className="service-card"><div><div className="service-top"><span className="service-number">{service.number} / {service.short}</span><span className="service-symbol"><Icon size={21} /></span></div><h3>{service.name}</h3><p>{service.description}</p><div className="service-tags">{service.items.slice(0, 4).map((item) => <span key={item}>{item}</span>)}</div></div><Link className="service-bottom" href={`/services/${service.slug}/`}>SEE WHAT&apos;S INCLUDED <ArrowUpRight size={15} /></Link></article></Reveal>; })}</div></div></section>

    <section className="section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">CONCEPT WORK / CLEARLY LABELLED</span><h2>Ideas made tangible.</h2></div><div><p>Explore fictional projects that show how we think about a video story, a website experience and a digital presence.</p><Link className="text-link" href="/work/" style={{ marginTop: 22 }}>View all concepts <ArrowRight size={15} /></Link></div></Reveal><PortfolioGrid compact /></div></section>

    <section className="section"><div className="section-inner why-layout"><Reveal className="why-title"><span className="eyebrow">THE WAY WE APPROACH THE WORK</span><h2>Make it clear.<br /><em>Make it useful.</em><br />Make it last.</h2></Reveal><div className="principles">{principles.map(([number, title, copy], i) => <Reveal key={number} delay={i * .07}><article className="principle"><span className="principle-number">{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article></Reveal>)}</div></div></section>

    <section className="section process-section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">A PRACTICAL, COLLABORATIVE PROCESS</span><h2>Know what happens next.</h2></div><p>Clear scope and regular reviews keep the work moving and give everyone a shared view of the next decision.</p></Reveal><div className="process-grid">{process.map(([number, title, copy], i) => <Reveal className="process-step" key={number} delay={i * .08}><span>{number} / OUR PROCESS</span><h3>{title}</h3><p>{copy}</p></Reveal>)}</div></div></section>

    <section className="section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">START WITH THE NEED</span><h2>One project or a longer partnership.</h2></div><p>We shape the scope around the work you need, your team and your timing. Deliverables are agreed before a project begins.</p></Reveal><div className="engagement-grid">{engagements.map((item, i) => <Reveal key={item.name} delay={i * .08}><article className="engagement"><span className="eyebrow">A GOOD PLACE TO START / 0{i + 1}</span><h3>{item.name}</h3><p>{item.audience}</p><ul>{item.list.map((listItem) => <li key={listItem}>{listItem}</li>)}</ul><Link className="text-link" href={`/contact/?service=${services[i].slug}`}>Talk through your project <ArrowRight size={14} /></Link></article></Reveal>)}</div></div></section>

    <section className="section faq-section"><div className="section-inner faq-layout"><Reveal><span className="eyebrow">A FEW USEFUL ANSWERS</span><h2 className="display-title" style={{ marginTop: 17 }}>Before we<br /><span className="serif">get started.</span></h2><p className="intro-copy">Have a different question? Tell us what you&apos;re working on and we&apos;ll help you find the right next step.</p><Link className="text-link" href="/contact/">Ask the studio <ArrowRight size={14} /></Link></Reveal><FAQAccordion /></div></section>

    <section className="final-cta"><span className="eyebrow">YOUR NEXT GOOD IDEA STARTS HERE</span><h2>What are you ready<em>to make happen?</em></h2><p>Share the idea, the challenge or the brief. We&apos;ll come back with a practical next step.</p><div className="final-actions"><Link className="button button-primary" href="/contact/">Start a conversation <ArrowUpRight size={15} /></Link><Link className="button button-outline" href="/work/">See concept work <ArrowUpRight size={15} /></Link></div></section>
  </>;
}
