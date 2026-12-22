import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MoveUpRight } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Start a Video, Website or SEO Project",
  description: "Tell NYX Productions about the video edit, website, website SEO or digital marketing work you are planning. Share your brief to discuss scope and next steps.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return <section className="contact-landing">
    <div className="section-inner contact-landing-inner">
      <div className="contact-intro">
        <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></div>
        <span className="eyebrow contact-kicker">A NEW PROJECT / A GOOD FIRST NOTE</span>
        <h1>Let&apos;s make<br /><em>the next move.</em></h1>
        <p className="contact-lede">Tell us what you want to make or improve. A rough outline is enough to get the conversation started.</p>
        <div className="contact-promise"><span className="contact-promise-mark"><MoveUpRight size={17} /></span><div><strong>Clear from the first conversation.</strong><span>We&apos;ll ask useful questions, check the fit, and agree scope and timing before work begins.</span></div></div>
        <div className="contact-paths"><Link href="/services/">Explore services <ArrowRight size={14} /></Link><Link href="/work/">Browse concept work <ArrowUpRight size={14} /></Link></div>
        {site.email && <a className="contact-direct-email" href={`mailto:${site.email}`}><Mail size={15} />{site.email}</a>}
      </div>
      <div className="contact-form-wrap">
        <div className="contact-form-heading"><span className="eyebrow">PROJECT ENQUIRY / 01</span><h2>What are you working on?</h2><p>Share the essentials now. Add optional details when you&apos;re ready.</p><p className="contact-required-note"><i>*</i> Required fields</p></div>
        <ContactForm />
      </div>
    </div>
  </section>;
}
