"use client";

import { useEffect, useRef } from "react";
import { CATEGORIES } from "../data/categories";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextReveal from "./TextReveal";
import SectionReveal from "./SectionReveal";

gsap.registerPlugin(ScrollTrigger);

export default function Categories() {
  const gridRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll(".cat-card");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        {
          y: 80,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "power4.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // Add image initial scale animations
      cards.forEach((card) => {
        const img = card.querySelector(".cat-img");
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.2 },
            {
              scale: 1,
              duration: 1.6,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      });
    }, grid);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = (e) => {
    const card = e.currentTarget;
    const img = card.querySelector(".cat-img");
    const overlay = card.querySelector(".cat-overlay");
    const arrow = card.querySelector(".cat-arrow");

    if (img) gsap.to(img, { scale: 1.1, duration: 0.6, ease: "power2.out" });
    if (overlay) gsap.to(overlay, { y: 0, duration: 0.5, ease: "power3.out" });
    if (arrow) gsap.to(arrow, { rotate: 45, duration: 0.3 });
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    const img = card.querySelector(".cat-img");
    const overlay = card.querySelector(".cat-overlay");
    const arrow = card.querySelector(".cat-arrow");

    if (img) gsap.to(img, { scale: 1, duration: 0.6, ease: "power2.out" });
    if (overlay) gsap.to(overlay, { y: "100%", duration: 0.5, ease: "power3.out" });
    if (arrow) gsap.to(arrow, { rotate: 0, duration: 0.3 });
  };

  return (
    <section className="py-24 px-[clamp(20px,5vw,64px)] border-b border-line-grey bg-paper" id="categories">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <TextReveal as="h2" className="font-display text-[clamp(44px,6vw,80px)] font-black uppercase leading-[0.9] tracking-[-0.02em]">
          Shop By
          <br />
          Category
        </TextReveal>
        <p className="max-w-[320px] font-mono text-[11px] uppercase tracking-[0.14em] text-mid-grey leading-relaxed">
          Five silhouettes, one construction standard. Start where your rotation needs it most.
        </p>
      </div>

      <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {CATEGORIES.map((cat, idx) => (
          <div
            key={idx}
            className="cat-card group relative aspect-[3/4] overflow-hidden bg-bone cursor-none"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            data-cursor="EXPLORE"
          >
            {/* Image */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                className="cat-img h-full w-full object-cover transition-transform duration-700"
                src={cat.image}
                alt={`${cat.name} category`}
              />
              {/* Dark Hover Overlay */}
              <div className="cat-overlay absolute inset-0 translate-y-full bg-ink/30 transition-transform duration-500" />
            </div>

            {/* Info */}
            <div className="absolute inset-0 flex flex-col justify-between p-6 z-10 text-white">
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/70">
                {cat.count}
              </span>
              <div>
                <h3 className="font-display text-2xl font-black uppercase tracking-wide mb-2 leading-none">
                  {cat.name}
                </h3>
                <a className="cat-link inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-white/90 hover:text-white" href={cat.link}>
                  Shop Now{" "}
                  <svg
                    className="cat-arrow h-3.5 w-3.5 transition-transform duration-300"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
