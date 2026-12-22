"use client";

import { useEffect, useRef, useState } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    observer.observe(element);
    setReady(true);
    return () => observer.disconnect();
  }, []);

  return <div ref={elementRef} className={`${className} reveal${ready ? " reveal-ready" : ""}${visible ? " reveal-visible" : ""}`} style={{ "--reveal-delay": `${Math.min(Math.max(delay, 0), .5)}s` } as React.CSSProperties}>{children}</div>;
}
