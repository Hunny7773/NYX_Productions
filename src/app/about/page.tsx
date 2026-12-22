import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "About NYX Productions | Creative, Web & Digital Studio",
  description: "Meet NYX Productions, an independent studio bringing thoughtful video editing, website development, and practical digital marketing together.",
  alternates: { canonical: "/about/" },
};

const values = [
  ["01", "Useful over noisy", "Every edit, page and campaign should have a clear reason to exist and a clear audience in mind."],
  ["02", "Craft with care", "We pay attention to the details that shape the experience, from a clean cut to a clear call to action."],
  ["03", "Straightforward collaboration", "Clear scope, honest communication and useful feedback make better work easier to deliver."],
];

export default function AboutPage() {
  return <>
    <section className="page-hero"><div className="section-inner"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Studio</span></div><span className="eyebrow" style={{ display: "block", marginTop: 38 }}>ABOUT NYX PRODUCTIONS</span><h1>Independent studio.<br /><em>Considered by design.</em></h1><p>NYX Productions brings video, web and digital marketing into one independent studio. The right mix changes from project to project; our first job is to understand yours.</p></div></section>

    <section className="section"><div className="section-inner inner-intro"><Reveal><span className="eyebrow">WHY WE BRING IT TOGETHER</span><h2>Every detail shapes the whole.</h2></Reveal><Reveal delay={.12}><p>A film can introduce your point of view. A website can give people the clarity to act on it. Search and digital marketing help the right audience find their way in. We consider how these pieces connect, then give each one the attention it deserves.<br /><br />Sometimes that means a single edit or landing page. Sometimes it means a complete digital presence. Either way, the work begins with a clear brief and a scope shaped around it.</p><Link className="text-link" href="/services/">Explore our services <ArrowRight size={14} /></Link></Reveal></div></section>

    <section className="section services-section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">WHAT GUIDES OUR WORK</span><h2>Good work earns its place.</h2></div><p>We value clarity, craft and a working relationship where people know what is happening and why.</p></Reveal><div className="about-values">{values.map(([number, title, copy], index) => <Reveal className="about-value" key={number} delay={index * .08}><span>{number} / PRINCIPLE</span><h3>{title}</h3><p>{copy}</p></Reveal>)}</div></div></section>

    <section className="section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">THREE PARTS OF A STRONGER PRESENCE</span><h2>Make it. Build it. Help people find it.</h2></div><p>We connect the creative, technical and marketing decisions that shape how your brand shows up online.</p></Reveal><div className="capability-list"><div className="capability"><span>01 / VIDEO</span><h3>Give the story a shape.</h3><p>Edit short-form and long-form video with a clear message, considered pacing and versions prepared for the intended platform.</p></div><div className="capability"><span>02 / WEB</span><h3>Make the next step clear.</h3><p>Plan and build responsive websites with useful content structure, considered design and maintainable foundations.</p></div><div className="capability"><span>03 / SEARCH & MARKETING</span><h3>Connect discovery to action.</h3><p>Improve website SEO and content direction so the right visitors can find relevant pages and understand what to do next.</p></div></div></div></section>

    <section className="section process-section"><div className="section-inner"><Reveal className="section-heading"><div><span className="eyebrow">HOW WE WORK TOGETHER</span><h2>Open communication.<br />A clear next step.</h2></div><p>We agree the project scope and practical details early, share work at useful review points and keep decisions connected to the brief.</p></Reveal><div className="about-note"><span className="eyebrow">A NOTE ON THE PORTFOLIO</span><p>The work shown on this site is fictional concept work created to demonstrate creative directions. It is labelled as such and does not represent client results.</p><Link className="text-link" href="/work/">View concept work <ArrowUpRight size={14} /></Link></div></div></section>

    <section className="final-cta"><span className="eyebrow">A GOOD PROJECT STARTS WITH CONTEXT</span><h2>Tell us what you&apos;re<em>trying to make better.</em></h2><p>We&apos;ll listen, ask useful questions and help define the right next step.</p><Link className="button button-primary" href="/contact/">Start a conversation <ArrowUpRight size={15} /></Link></section>
  </>;
}
