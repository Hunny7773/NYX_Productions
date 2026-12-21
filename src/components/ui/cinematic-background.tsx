"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export type CinematicVariant = "home" | "video" | "web" | "marketing";

type Particle = { x: number; y: number; vx: number; vy: number; size: number; phase: number };
type Ripple = { x: number; y: number; radius: number; alpha: number };

function variantFromPath(path: string): CinematicVariant {
  if (path.includes("video-editing")) return "video";
  if (path.includes("web-development")) return "web";
  if (path.includes("digital-marketing-seo") || path.includes("marketing")) return "marketing";
  return "home";
}

export function CinematicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compact = window.matchMedia("(max-width: 760px)").matches;
    const variant = variantFromPath(pathname);

    let width = 0;
    let height = 0;
    let frame = 0;
    let lastFrame = 0;
    let particles: Particle[] = [];
    const ripples: Ripple[] = [];
    const pointer = { x: window.innerWidth * 0.68, y: window.innerHeight * 0.42, tx: window.innerWidth * 0.68, ty: window.innerHeight * 0.42, active: false };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.65);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = compact ? 14 : width < 1100 ? 24 : 42;
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        size: index % 5 === 0 ? 1.25 : 0.7,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.tx = event.clientX;
      pointer.ty = event.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => { pointer.active = false; };
    const onClick = (event: PointerEvent) => {
      if (reduceMotion) return;
      ripples.push({ x: event.clientX, y: event.clientY, radius: 8, alpha: 0.28 });
      if (ripples.length > 5) ripples.shift();
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointerdown", onClick, { passive: true });
    resize();

    const drawFilmFrames = (time: number) => {
      context.save();
      context.strokeStyle = "rgba(240,75,32,.145)";
      context.lineWidth = 1;
      const span = 160;
      for (let i = 0; i < 3; i += 1) {
        const x = ((time * (0.018 + i * 0.004) + i * span) % (width + span * 2)) - span;
        const y = height * (0.22 + i * 0.24);
        context.strokeRect(x, y, 92, 54);
        context.beginPath();
        context.moveTo(x + 12, y + 27);
        context.lineTo(x + 80, y + 27);
        context.stroke();
      }
      context.restore();
    };

    const drawWebGrid = (time: number) => {
      context.save();
      context.strokeStyle = "rgba(255,105,62,.09)";
      context.lineWidth = 1;
      const gap = compact ? 48 : 64;
      const drift = reduceMotion ? 0 : (time * 0.006) % gap;
      for (let x = -gap + drift; x < width + gap; x += gap) {
        context.beginPath(); context.moveTo(x, 0); context.lineTo(x, height); context.stroke();
      }
      for (let y = -gap + drift; y < height + gap; y += gap) {
        context.beginPath(); context.moveTo(0, y); context.lineTo(width, y); context.stroke();
      }
      context.restore();
    };

    const drawMarketingRings = (time: number) => {
      context.save();
      const cx = pointer.active ? pointer.x : width * 0.72;
      const cy = pointer.active ? pointer.y : height * 0.46;
      for (let i = 0; i < 4; i += 1) {
        const radius = 48 + i * 54 + (reduceMotion ? 0 : ((time * 0.018 + i * 36) % 54));
        context.beginPath();
        context.arc(cx, cy, radius, 0, Math.PI * 2);
        context.strokeStyle = `rgba(240,75,32,${Math.max(0.025, 0.09 - i * 0.015)})`;
        context.lineWidth = 1;
        context.stroke();
      }
      context.restore();
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);

      pointer.x += (pointer.tx - pointer.x) * 0.065;
      pointer.y += (pointer.ty - pointer.y) * 0.065;

      const glowX = compact ? width * 0.72 : pointer.x;
      const glowY = compact ? height * 0.32 : pointer.y;
      const glow = context.createRadialGradient(glowX, glowY, 0, glowX, glowY, compact ? 300 : 480);
      glow.addColorStop(0, "rgba(240,75,32,.16)");
      glow.addColorStop(0.38, "rgba(240,75,32,.06)");
      glow.addColorStop(1, "rgba(240,75,32,0)");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      if (variant === "video") drawFilmFrames(time);
      if (variant === "web") drawWebGrid(time);
      if (variant === "marketing") drawMarketingRings(time);

      particles.forEach((particle, index) => {
        if (!reduceMotion && !compact) {
          particle.x += particle.vx;
          particle.y += particle.vy;

          const dx = pointer.x - particle.x;
          const dy = pointer.y - particle.y;
          const distanceSquared = dx * dx + dy * dy;
          if (pointer.active && distanceSquared < 220 * 220) {
            const distance = Math.sqrt(distanceSquared) || 1;
            const force = (220 - distance) / 220;
            particle.x -= (dx / distance) * force * 0.16;
            particle.y -= (dy / distance) * force * 0.16;
          }
        }

        if (particle.x < -10) particle.x = width + 10;
        if (particle.x > width + 10) particle.x = -10;
        if (particle.y < -10) particle.y = height + 10;
        if (particle.y > height + 10) particle.y = -10;

        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fillStyle = index % 7 === 0 ? "rgba(255,105,62,.48)" : "rgba(255,255,255,.24)";
        context.fill();
      });

      if (!compact) {
        context.save();
        context.lineWidth = 0.55;
        for (let i = 0; i < particles.length; i += 1) {
          for (let j = i + 1; j < particles.length; j += 1) {
            const a = particles[i];
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 118) {
              context.strokeStyle = `rgba(255,105,62,${(1 - distance / 118) * 0.11})`;
              context.beginPath();
              context.moveTo(a.x, a.y);
              context.lineTo(b.x, b.y);
              context.stroke();
            }
          }
        }
        context.restore();
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const ripple = ripples[i];
        ripple.radius += 2.8;
        ripple.alpha *= 0.965;
        context.beginPath();
        context.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        context.strokeStyle = `rgba(255,105,62,${ripple.alpha})`;
        context.lineWidth = 1;
        context.stroke();
        if (ripple.alpha < 0.018) ripples.splice(i, 1);
      }

    };

    const animate = (time: number) => {
      if (document.hidden) return;
      if (time - lastFrame >= 1000 / 45) {
        draw(time);
        lastFrame = time;
      }
      frame = window.requestAnimationFrame(animate);
    };
    const onVisibilityChange = () => {
      window.cancelAnimationFrame(frame);
      if (!document.hidden && !reduceMotion) frame = window.requestAnimationFrame(animate);
    };

    if (reduceMotion || compact) draw(0);
    else frame = window.requestAnimationFrame(animate);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [pathname]);

  return (
    <div className="cinematic-background" data-variant={pathname.includes("video") ? "video" : pathname.includes("web") ? "web" : pathname.includes("marketing") ? "marketing" : "home"} aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="cinematic-aurora cinematic-aurora-one" />
      <div className="cinematic-aurora cinematic-aurora-two" />
      <div className="cinematic-grain" />
    </div>
  );
}
