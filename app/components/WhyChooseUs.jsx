"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextReveal from "./TextReveal";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUs() {
  const gridRef = useRef(null);

  const items = [
    {
      icon: (
        <svg className="w-8 h-8 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.2">
          <path d="M3 7h18v11a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
          <path d="M8 7V5a4 4 0 018 0v2" />
        </svg>
      ),
      title: "Premium Shipping",
      description: "Tracked, carbon-offset delivery in 2–4 days, packed in reusable garment bags."
    },
    {
      icon: (
        <svg className="w-8 h-8 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.2">
          <path d="M4 4h16v16H4z" />
          <path d="M4 12h16M12 4v16" />
        </svg>
      ),
      title: "Heavyweight Cotton",
      description: "220gsm combed cotton, brushed for a softer hand-feel that gets better with wash."
    },
    {
      icon: (
        <svg className="w-8 h-8 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.2">
          <path d="M12 3l3 6 6 1-4.5 4.5L18 21l-6-3-6 3 1.5-6.5L3 10l6-1 3-6z" />
        </svg>
      ),
      title: "Made To Last",
      description: "Double-stitched seams and reinforced cuffs tested through 50+ industrial washes."
    },
    {
      icon: (
        <svg className="w-8 h-8 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.2">
          <path d="M12 2l9 5v10l-9 5-9-5V7z" />
        </svg>
      ),
      title: "Limited Drops",
      description: "Every style is produced once, in fixed quantity. When it's gone, it's gone."
    },
    {
      icon: (
        <svg className="w-8 h-8 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.2">
          <path d="M12 21s-7-4.5-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.5-9 9-9 9z" />
        </svg>
      ),
      title: "Ethically Produced",
      description: "Fair-wage partner mills, audited twice yearly, with full supply-chain visibility."
    },
    {
      icon: (
        <svg className="w-8 h-8 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.2">
          <path d="M4 8l8-5 8 5-8 5-8-5z" />
          <path d="M4 8v9l8 5 8-5V8" />
        </svg>
      ),
      title: "Luxury Packaging",
      description: "Recycled kraft boxes with a printed garment tag — ready to gift, no wrap required."
    }
  ];

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll(".why-item");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, grid);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 px-[clamp(20px,5vw,64px)] border-b border-line-grey bg-white" id="why">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <TextReveal as="h2" className="font-display text-[clamp(44px,6vw,80px)] font-black uppercase leading-[0.9] tracking-[-0.02em]">
          Why It
          <br />
          Holds Up
        </TextReveal>
        <p className="max-w-[320px] font-mono text-[11px] uppercase tracking-[0.14em] text-mid-grey leading-relaxed">
          The standards we don&apos;t compromise on, drop after drop.
        </p>
      </div>

      {/* Grid */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item, index) => (
          <div
            key={index}
            className="why-item group p-8 border border-line-grey bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-lg"
          >
            <div className="text-ink/60 mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:text-ink">
              {item.icon}
            </div>
            <h3 className="font-display text-xl font-black uppercase tracking-wide text-ink mb-3">
              {item.title}
            </h3>
            <p className="text-sm text-dark-grey leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
