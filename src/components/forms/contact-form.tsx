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

  return <form className="contact-form contact-form-compact" onSubmit={submit}>
    <div className="form-grid">
      <label><span className="contact-label-copy">Full name <span aria-hidden="true" className="required-mark">*</span></span><input name="full_name" placeholder="Your name" required autoComplete="name" /></label>
      <label><span className="contact-label-copy">Email address <span aria-hidden="true" className="required-mark">*</span></span><input name="email" type="email" placeholder="you@example.com" required autoComplete="email" /></label>
      <label><span className="contact-label-copy">Service <span aria-hidden="true" className="required-mark">*</span></span><select name="service" required value={serviceChoice} onChange={(event) => setServiceChoice(event.target.value)}><option value="" disabled>Choose a service</option>{serviceOptions.map((service) => <option key={service}>{service}</option>)}</select></label>
      <label><span className="contact-label-copy">Phone <span className="optional">(optional)</span></span><input name="phone" type="tel" placeholder="Include country code" autoComplete="tel" /></label>
      <label className="full-field"><span className="contact-label-copy">What would you like to make or improve? <span aria-hidden="true" className="required-mark">*</span></span><textarea name="project_description" placeholder="A few lines about your goal and audience is a great start." rows={3} required /></label>
    </div>
    <details className="contact-extra"><summary>Optional project details <span>Brand, website, budget and timing</span></summary><div className="form-grid contact-extra-grid">
      <label>Business or brand<input name="business_name" placeholder="Company or brand name" autoComplete="organization" /></label>
      <label>Current website<input name="website" type="url" placeholder="https://yourwebsite.com" autoComplete="url" /></label>
      <label>Indicative budget<select name="budget" defaultValue=""><option value="">Choose a range</option>{["Under ₹10,000", "₹10,000–₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "Above ₹1,00,000", "Let’s discuss scope first"].map((budget) => <option key={budget}>{budget}</option>)}</select></label>
      <label>Ideal start<select name="timeline" defaultValue=""><option value="">Choose a timeframe</option>{["As soon as practical", "Within 2–4 weeks", "Within 1–3 months", "Flexible / exploring"].map((timeline) => <option key={timeline}>{timeline}</option>)}</select></label>
    </div></details>
    <div className="form-submit"><p>{site.whatsappNumber ? "WhatsApp opens with your enquiry for you to review and send." : site.email ? "Your email app opens with the enquiry for you to review and send." : "Your enquiry stays here. Copy it to send privately using your preferred app."}</p><button className="button button-primary" type="submit">{site.whatsappNumber ? "Continue in WhatsApp" : site.email ? "Prepare email enquiry" : "Prepare enquiry"}<ArrowUpRight size={16} /></button></div>
    {status && <p className="form-status" role="status"><Check size={16} />{status}</p>}
    {preparedMessage && <div className="prepared-message"><label htmlFor="prepared-enquiry">Prepared enquiry</label><textarea id="prepared-enquiry" readOnly value={preparedMessage} rows={8} onFocus={(event) => event.currentTarget.select()} /><button className="copy-enquiry" type="button" onClick={copyPreparedMessage}><Copy size={15} />Copy enquiry</button></div>}
  </form>;
}
