"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Marquee() {
  const trackRef = useRef(null);
  const xRef = useRef(0);
  const directionRef = useRef(-1); // -1 = left, 1 = right

  const items = [
    "Premium Fabrics",
    "Timeless Design",
    "Built To Last",
    "Daily Uniform",
  ];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Listen for scroll direction from Lenis
    const handleScroll = () => {
      if (window.__lenis) {
        directionRef.current = window.__lenis.direction >= 0 ? -1 : 1;
      }
    };

    const speed = 0.3; // px per frame — very slow

    const animate = () => {
      xRef.current += speed * directionRef.current;
      const totalWidth = track.scrollWidth / 2;

      // Wrap around
      if (Math.abs(xRef.current) >= totalWidth) {
        xRef.current = 0;
      }
      if (xRef.current > 0) {
        xRef.current = -totalWidth;
      }

      gsap.set(track, { x: xRef.current });
    };

    gsap.ticker.add(animate);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      gsap.ticker.remove(animate);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const renderItems = () =>
    items.map((item, i) => (
      <span key={i} className="flex items-center gap-6">
        <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.2em] text-ink/50">
          {item}
        </span>
        <span className="h-1 w-1 rounded-full bg-ink/30" />
      </span>
    ));

  return (
    <div className="relative overflow-hidden border-y border-line-grey bg-paper py-4">
      <div ref={trackRef} className="flex items-center gap-6 whitespace-nowrap" style={{ willChange: "transform" }}>
        <div className="flex items-center gap-6">{renderItems()}</div>
        <div className="flex items-center gap-6">{renderItems()}</div>
        <div className="flex items-center gap-6">{renderItems()}</div>
        <div className="flex items-center gap-6">{renderItems()}</div>
      </div>
    </div>
  );
}
