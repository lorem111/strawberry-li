"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const orbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarsePointer || reducedMotion) return;

    let rafId: number | null = null;
    let targetX = -9999;
    let targetY = -9999;
    let visible = false;

    const flush = () => {
      rafId = null;
      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${targetX - 400}px, ${targetY - 400}px, 0)`;
      }
      if (containerRef.current) {
        containerRef.current.style.opacity = visible ? "1" : "0";
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;
      schedule();
    };

    const handleMouseLeave = () => {
      visible = false;
      schedule();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.body.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden transition-opacity duration-300"
      style={{ opacity: 0 }}
    >
      <div
        ref={orbRef}
        className="absolute top-0 left-0 h-[800px] w-[800px] rounded-full will-change-transform"
        style={{
          transform: "translate3d(-9999px, -9999px, 0)",
          background:
            "radial-gradient(circle, rgba(220, 38, 38, 0.22) 0%, rgba(220, 38, 38, 0) 60%)",
        }}
      />
    </div>
  );
}
