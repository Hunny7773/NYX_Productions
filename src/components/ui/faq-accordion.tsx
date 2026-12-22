"use client";

import { useState } from "react";
import { faqs } from "@/data/faq";

export function FAQAccordion() {
  const [active, setActive] = useState<number | null>(0);
  return <div className="faq-list">{faqs.map(([question, answer], index) => <div className={`faq-item ${active === index ? "faq-active" : ""}`} key={question}>
    <button type="button" id={`faq-question-${index}`} aria-controls={`faq-answer-${index}`} onClick={() => setActive(active === index ? null : index)} aria-expanded={active === index}>
      <span className="faq-number">{String(index + 1).padStart(2, "0")}</span><span>{question}</span><span className="faq-plus" aria-hidden="true">{active === index ? "−" : "+"}</span>
    </button>
    {active === index && <div id={`faq-answer-${index}`} className="faq-answer" role="region" aria-labelledby={`faq-question-${index}`}><p>{answer}</p></div>}
  </div>)}</div>;
}
