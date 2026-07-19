"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextReveal from "./TextReveal";

gsap.registerPlugin(ScrollTrigger);

export default function Instagram() {
  const gridRef = useRef(null);

  const instaPhotos = [
    "/images/image-34.jpg",
    "/images/image-35.jpg",
    "/images/image-36.jpg",
    "/images/image-37.jpg",
    "/images/image-38.jpg",
    "/images/image-39.jpg",
    "/images/image-40.jpg",
    "/images/image-41.jpg",
  ];

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const tiles = grid.querySelectorAll(".insta-tile");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        tiles,
        {
          scale: 0.9,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          stagger: 0.08,
          ease: "power3.out",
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
    <section className="py-24 px-[clamp(20px,5vw,64px)] border-b border-line-grey bg-white" id="instagram">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <TextReveal as="h2" className="font-display text-[clamp(44px,6vw,80px)] font-black uppercase leading-[0.9] tracking-[-0.02em]">
          Worn By
          <br />
          You
        </TextReveal>
        <p className="max-w-[320px] font-mono text-[11px] uppercase tracking-[0.14em] text-mid-grey leading-relaxed">
          Tag <strong className="text-ink">@overstate</strong> to be featured.
        </p>
      </div>

      {/* Grid */}
      <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-4 gap-4" id="instaGrid">
        {instaPhotos.map((src, i) => (
          <div
            key={i}
            className="insta-tile group relative aspect-square overflow-hidden bg-bone shadow-sm cursor-none"
            data-cursor="OPEN"
          >
            <img
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
              src={src}
              alt={`Customer photo ${i + 1}`}
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-ink/40 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 21s-7-4.5-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.5-9 9-9 9z" />
                </svg>{" "}
                View Post
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
