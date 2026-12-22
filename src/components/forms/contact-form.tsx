"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { site } from "@/config/site";

const serviceOptions = [
  "Video editing & production",
  "Website design & development",
  "Website SEO & digital marketing",
  "Website redesign",
  "Multiple services",
  "Something else",
];

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [preparedMessage, setPreparedMessage] = useState("");
  const [serviceChoice, setServiceChoice] = useState("");

  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");
    const initial = service === "video-editing" ? serviceOptions[0] : service === "web-development" ? serviceOptions[1] : service === "digital-marketing-seo" ? serviceOptions[2] : "";
    if (initial) setServiceChoice(initial);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const body = ["NYX PRODUCTIONS / PROJECT ENQUIRY", "", ...Array.from(data.entries()).map(([key, value]) => `${key.replaceAll("_", " ")}: ${String(value)}`)].join("\n");
    const subject = encodeURIComponent(`Project enquiry from ${data.get("full_name")}`);
    const message = encodeURIComponent(body);

    if (site.whatsappNumber.trim()) {
      window.open(`https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}?text=${message}`, "_blank", "noopener,noreferrer");
      setStatus("Your enquiry is ready in WhatsApp. Review the details and send it there.");
    } else if (site.email.trim()) {
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${message}`;
      setStatus("Your email app should open with the enquiry. Review the details and send it there.");
    } else {
      setPreparedMessage(body);
      setStatus("Your enquiry is prepared below. Copy it to send it to the studio.");
    }
  }

  async function copyPreparedMessage() {
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setStatus("Enquiry copied. You can paste it into your email or message.");
    } catch {
      setStatus("Select the prepared enquiry below and copy it to your email or message.");
    }
  }

  return <form className="contact-form" onSubmit={submit}>
    <div className="form-grid">
      <label>Full name <span>*</span><input name="full_name" placeholder="Your name" required autoComplete="name" /></label>
      <label>Business or brand<input name="business_name" placeholder="Company or brand name" autoComplete="organization" /></label>
      <label>Email address <span>*</span><input name="email" type="email" placeholder="you@example.com" required autoComplete="email" /></label>
      <label>Phone or WhatsApp<input name="phone" type="tel" placeholder="Include your country code" autoComplete="tel" /></label>
      <label>Service you&apos;re interested in <span>*</span><select name="service" required value={serviceChoice} onChange={(event) => setServiceChoice(event.target.value)}><option value="" disabled>Choose a service</option>{serviceOptions.map((service) => <option key={service}>{service}</option>)}</select></label>
      <label>Current website <span className="optional">(if relevant)</span><input name="website" type="url" placeholder="https://yourwebsite.com" autoComplete="url" /></label>
      <label>Indicative budget <span className="optional">(optional)</span><select name="budget" defaultValue=""><option value="">Choose a range</option>{["Under ₹10,000", "₹10,000–₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "Above ₹1,00,000", "Let’s discuss scope first"].map((budget) => <option key={budget}>{budget}</option>)}</select></label>
      <label>Ideal start <select name="timeline" defaultValue=""><option value="">Choose a timeframe</option>{["As soon as practical", "Within 2–4 weeks", "Within 1–3 months", "Flexible / exploring"].map((timeline) => <option key={timeline}>{timeline}</option>)}</select></label>
      <label className="full-field">What would you like the project to do? <span>*</span><textarea name="project_description" placeholder="Tell us about the audience, the goal and what you have in mind. For video, mention the footage and formats. For a website or SEO, share the pages or challenges you want to address." rows={5} required /></label>
    </div>
    <div className="form-submit"><p>{site.whatsappNumber ? "WhatsApp will open with your enquiry addressed to NYX. Review it there and tap Send. This form does not store submissions." : site.email ? "Your email app will open with the enquiry for you to review and send. This form does not store submissions." : "This form prepares your enquiry for copying. Add a studio WhatsApp number or email to enable a direct handoff."}</p><button className="button button-primary" type="submit">{site.whatsappNumber ? "Continue in WhatsApp" : site.email ? "Prepare email enquiry" : "Prepare enquiry"} <ArrowUpRight size={16} /></button></div>
    {status && <p className="form-status" role="status"><Check size={16} />{status}</p>}
    {preparedMessage && <div className="prepared-message"><label htmlFor="prepared-enquiry">Prepared enquiry</label><textarea id="prepared-enquiry" readOnly value={preparedMessage} rows={8} onFocus={(event) => event.currentTarget.select()} /><button className="copy-enquiry" type="button" onClick={copyPreparedMessage}><Copy size={15} />Copy enquiry</button></div>}
  </form>;
}
