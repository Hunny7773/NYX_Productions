"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { faqs } from "@/data/faq";

export function FAQAccordion() {
  const [active, setActive] = useState<number | null>(0);
  const reduced = useReducedMotion();
  return <div className="faq-list">{faqs.map(([question, answer], index) => <div className={`faq-item ${active === index ? "faq-active" : ""}`} key={question}><button id={`faq-question-${index}`} aria-controls={`faq-answer-${index}`} onClick={() => setActive(active === index ? null : index)} aria-expanded={active === index}><span className="faq-number">0{index + 1}</span><span>{question}</span><span className="faq-plus" aria-hidden="true">{active === index ? "−" : "+"}</span></button><AnimatePresence initial={false}>{active === index && <motion.div id={`faq-answer-${index}`} className="faq-answer" role="region" aria-labelledby={`faq-question-${index}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : .25 }}><p>{answer}</p></motion.div>}</AnimatePresence></div>)}</div>;
}
