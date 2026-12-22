import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Start a Video, Website or SEO Project",
  description: "Tell NYX Productions about the video edit, website, website SEO or digital marketing work you are planning. Share your brief to discuss scope and next steps.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return <>
    <section className="page-hero"><div className="section-inner"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></div><span className="eyebrow" style={{ display: "block", marginTop: 38 }}>LET&apos;S TALK ABOUT THE WORK</span><h1>Start with the idea.<br /><em>We&apos;ll shape the next step.</em></h1><p>Tell us what you want to make or improve. A rough outline is welcome. Useful details about your audience, website, footage and timing help us understand the brief.</p></div></section>

    <section className="section"><div className="section-inner contact-layout">
      <div className="contact-copy"><span className="eyebrow">A GOOD FIRST NOTE</span><h2>What are you<br /><em style={{ fontFamily: "var(--serif)", fontWeight: 400 }}>working towards?</em></h2><p>Share the goal, what you already have and where you would like help. We can discuss video editing, a new or improved website, website SEO and digital marketing.</p>
        {site.email ? <a className="contact-email" href={`mailto:${site.email}`}><Mail size={14} style={{ verticalAlign: "middle", marginRight: 9 }} />{site.email}</a> : <div className="contact-email-note"><Mail size={15} /><span>Prefer email? The contact address is being configured.</span></div>}
        <div className="contact-next"><span className="eyebrow">WHAT HAPPENS NEXT</span><p>We review the information, follow up to clarify the fit and scope, then outline deliverables and timing before work begins.</p><Link className="text-link" href="/services/">Review the services <ArrowUpRight size={14} /></Link></div>
      </div>
      <div className="contact-form-wrap"><div className="contact-form-heading"><span className="eyebrow">PROJECT ENQUIRY</span><h2>Tell us a little more.</h2><p>There&apos;s no need to have every detail figured out.</p></div><ContactForm /></div>
    </div></section>
  </>;
}
