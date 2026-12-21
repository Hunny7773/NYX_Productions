"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = element.current;
    if (!node) return;
    if (reduced || !("IntersectionObserver" in window)) {
      node.classList.add("reveal-visible");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add("reveal-visible");
        observer.disconnect();
      }
    }, { threshold: .12 });
    node.classList.add("reveal-ready");
    observer.observe(node);
    const fallback = window.setTimeout(() => node.classList.add("reveal-visible"), 900);
    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, [reduced]);
  return <div ref={element} className={`${className} reveal`} style={{ "--reveal-delay": `${reduced ? 0 : delay}s` } as React.CSSProperties}>{children}</div>;
}
