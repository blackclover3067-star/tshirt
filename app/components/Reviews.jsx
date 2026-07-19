"use client";

import { useEffect, useRef } from "react";
import { REVIEWS } from "../data/reviews";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextReveal from "./TextReveal";

gsap.registerPlugin(ScrollTrigger);

export default function Reviews() {
  const gridRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll(".review-card");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        {
          y: 40,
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
    <section className="py-24 px-[clamp(20px,5vw,64px)] border-b border-line-grey bg-paper" id="reviews">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <TextReveal as="h2" className="font-display text-[clamp(44px,6vw,80px)] font-black uppercase leading-[0.9] tracking-[-0.02em]">
          What People
          <br />
          Are Saying
        </TextReveal>
        <p className="max-w-[320px] font-mono text-[11px] uppercase tracking-[0.14em] text-mid-grey leading-relaxed">
          Unedited, from customers three washes in.
        </p>
      </div>

      {/* Grid */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {REVIEWS.map((review, index) => (
          <div
            key={index}
            className="review-card group relative p-8 bg-white border border-line-grey flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:border-ink/20"
          >
            <div>
              <span className="font-serif text-5xl leading-none text-ink/10 group-hover:text-ink/25 transition-colors duration-300 block mb-4 select-none">
                &ldquo;
              </span>
              <p className="text-sm leading-relaxed text-dark-grey italic">
                {review.quote}
              </p>
            </div>

            <div className="flex items-center gap-4 mt-8 pt-6 border-t border-line-grey">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bone text-xs font-mono font-bold uppercase tracking-wider text-ink">
                {review.monogram}
              </div>
              <div>
                <strong className="text-xs font-semibold block leading-tight text-ink">
                  {review.name}
                </strong>
                <span className="font-mono text-[9px] uppercase tracking-widest text-mid-grey block mt-0.5">
                  {review.role}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
