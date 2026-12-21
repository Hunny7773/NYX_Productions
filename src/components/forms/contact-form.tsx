"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { site } from "@/config/site";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [preparedMessage, setPreparedMessage] = useState("");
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
    } else if (site.email.trim()) {
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${message}`;
      setStatus("Your email app should open with the enquiry. Review the details and send it there.");
    } else {
      setPreparedMessage(body);
      setStatus("Your enquiry is ready. Copy it using the field below.");
    }
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-grid"><label>Full name <span>*</span><input name="full_name" placeholder="Your name" required autoComplete="name" /></label><label>Business / brand name<input name="business_name" placeholder="Your company or brand" autoComplete="organization" /></label><label>Email address <span>*</span><input name="email" type="email" placeholder="you@example.com" required autoComplete="email" /></label><label>WhatsApp number<input name="whatsapp_number" type="tel" placeholder="+91 00000 00000" autoComplete="tel" /></label><label>Service required <span>*</span><select name="service" required value={serviceChoice} onChange={(event) => setServiceChoice(event.target.value)}><option value="" disabled>Select a service</option>{["Short-form Video Editing", "Long-form Video Editing", "Complete Video Production", "Website Development", "WordPress Development", "E-commerce Development", "SEO Services", "Digital Marketing", "Social Media Management", "Multiple Services", "Other"].map((service) => <option key={service}>{service}</option>)}</select></label><label>Project budget <span className="optional">(indicative)</span><select name="budget" defaultValue=""><option value="">Select a range</option>{["Under ₹10,000", "₹10,000–₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "Above ₹1,00,000", "Discuss My Budget"].map((budget) => <option key={budget}>{budget}</option>)}</select></label><label>Expected timeline<select name="timeline" defaultValue=""><option value="">Choose a timeline</option>{["Immediately", "Within 1–2 weeks", "Within a month", "Flexible"].map((timeline) => <option key={timeline}>{timeline}</option>)}</select></label><label className="full-field">Tell us about your project <span>*</span><textarea name="project_description" placeholder="A few details about what you have in mind..." rows={5} required /></label></div>
    <div className="form-submit"><p>{site.email || site.whatsappNumber ? "Your details open a pre-filled message for review. Nothing is stored on a server." : "Prepare a copy of your enquiry. Online delivery is currently unavailable."}</p><button className="button button-primary" type="submit">Prepare enquiry <ArrowUpRight size={16} /></button></div>{status && <p className="form-status" role="status"><Check size={16} />{status}</p>}{preparedMessage && <label>Prepared enquiry<textarea readOnly value={preparedMessage} rows={8} onFocus={(event) => event.currentTarget.select()} /></label>}
  </form>;
}
