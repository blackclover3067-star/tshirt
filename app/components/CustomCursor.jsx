"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const labelRef = useRef(null);
  const [label, setLabel] = useState("");
  const mouse = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const scale = useRef(1);
  const rafId = useRef(null);

  useEffect(() => {
    // Hide on touch devices
    if (typeof window !== "undefined" && "ontouchstart" in window) return;

    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const handleMouseOver = (e) => {
      const target = e.target.closest("[data-cursor]");
      if (target) {
        setLabel(target.getAttribute("data-cursor"));
        scale.current = 2.5;
      } else if (
        e.target.closest("a") ||
        e.target.closest("button") ||
        e.target.closest("[role='button']")
      ) {
        scale.current = 1.6;
        setLabel("");
      } else {
        scale.current = 1;
        setLabel("");
      }
    };

    const handleMouseLeave = () => {
      scale.current = 0;
    };

    const handleMouseEnter = () => {
      scale.current = 1;
    };

    const animate = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * 0.12;
      pos.current.y += (mouse.current.y - pos.current.y) * 0.12;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) scale(${scale.current})`;
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `translate(${mouse.current.x}px, ${mouse.current.y}px)`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  // Hide on mobile via media query (handled in CSS), but also check here
  if (typeof window !== "undefined" && "ontouchstart" in window) return null;

  return (
    <>
      {/* Outer ring */}
      <div
        ref={outerRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block"
        style={{ willChange: "transform" }}
      >
        <div className="relative -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-ink/30 transition-[width,height,border-color] duration-300">
          {label && (
            <span className="absolute text-[9px] font-mono font-bold uppercase tracking-[0.15em] text-ink whitespace-nowrap">
              {label}
            </span>
          )}
        </div>
      </div>
      {/* Inner dot */}
      <div
        ref={innerRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block"
        style={{ willChange: "transform" }}
      >
        <div className="-ml-1 -mt-1 h-2 w-2 rounded-full bg-ink" />
      </div>
    </>
  );
}
