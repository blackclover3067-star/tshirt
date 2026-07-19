"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextReveal from "./TextReveal";
import ImageReveal from "./ImageReveal";

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
  const containerRef = useRef(null);

  const galleryItems = [
    { className: "col-span-12 md:col-span-6 lg:col-span-4 aspect-[4/5]", image: "/images/image-07.jpg", alt: "Gallery photo 1" },
    { className: "col-span-12 md:col-span-6 lg:col-span-4 aspect-[3/4] lg:translate-y-12", image: "/images/image-08.jpg", alt: "Gallery photo 2" },
    { className: "col-span-12 md:col-span-6 lg:col-span-4 aspect-[4/5]", image: "/images/image-09.jpg", alt: "Gallery photo 3" },
    { className: "col-span-12 md:col-span-6 lg:col-span-8 aspect-[16/10]", image: "/images/image-10.jpg", alt: "Gallery photo 4" },
    { className: "col-span-12 md:col-span-6 lg:col-span-4 aspect-[3/4] lg:-translate-y-8", image: "/images/image-11.jpg", alt: "Gallery photo 5" },
    { className: "col-span-12 md:col-span-6 lg:col-span-5 aspect-[4/5]", image: "/images/image-12.jpg", alt: "Gallery photo 6" },
    { className: "col-span-12 md:col-span-6 lg:col-span-7 aspect-[16/10]", image: "/images/image-13.jpg", alt: "Gallery photo 7" },
  ];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll(".gal-item");

    const ctx = gsap.context(() => {
      // Small parallax movement for each card to feel organic
      items.forEach((item, idx) => {
        const speed = (idx % 3) * 15 + 10; // variable speeds
        gsap.to(item, {
          yPercent: -speed / 3,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 px-[clamp(20px,5vw,64px)] border-b border-line-grey bg-paper overflow-hidden" id="gallery">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-24">
        <TextReveal as="h2" className="font-display text-[clamp(44px,6vw,80px)] font-black uppercase leading-[0.9] tracking-[-0.02em]">
          In The
          <br />
          Field
        </TextReveal>
        <p className="max-w-[320px] font-mono text-[11px] uppercase tracking-[0.14em] text-mid-grey leading-relaxed">
          Fabric, fit, and the people wearing it out in the world.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-12 gap-8 lg:gap-12 max-w-7xl mx-auto">
        {galleryItems.map((item, index) => (
          <div key={index} className={`gal-item overflow-hidden relative group bg-bone shadow-sm cursor-none ${item.className}`} data-cursor="VIEW">
            <ImageReveal
              src={item.image}
              alt={item.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
