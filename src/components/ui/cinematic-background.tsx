"use client";

import { useEffect, useRef } from "react";

export function CinematicBackground() {
  const halo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(pointer: fine)").matches) return;
    const element = halo.current;
    if (!element) return;

    let frame = 0;
    let x = window.innerWidth * .68;
    let y = window.innerHeight * .36;
    let targetX = x;
    let targetY = y;
    let active = false;

    const animate = () => {
      frame = 0;
      x += (targetX - x) * .055;
      y += (targetY - y) * .055;
      element.style.setProperty("--pointer-x", `${x.toFixed(1)}px`);
      element.style.setProperty("--pointer-y", `${y.toFixed(1)}px`);
      if (active && (Math.abs(targetX - x) > 1 || Math.abs(targetY - y) > 1)) frame = window.requestAnimationFrame(animate);
      else active = false;
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      active = true;
      if (!frame) frame = window.requestAnimationFrame(animate);
    };
    const onLeave = () => {
      active = true;
      targetX = window.innerWidth * .68;
      targetY = window.innerHeight * .36;
      if (!frame) frame = window.requestAnimationFrame(animate);
    };

    element.style.setProperty("--pointer-x", `${x}px`);
    element.style.setProperty("--pointer-y", `${y}px`);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="cinematic-background" aria-hidden="true"><div className="pointer-halo" ref={halo} /></div>;
}
