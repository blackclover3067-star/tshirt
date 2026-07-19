"use client";

import { useRef, useEffect } from "react";
import { PRODUCTS } from "../data/products";
import ProductCard from "./ProductCard";
import TextReveal from "./TextReveal";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BestSellers() {
  const scrollerRef = useRef(null);
  const containerRef = useRef(null);

  const bestSellers = PRODUCTS.filter((p) => p.cat.includes("best"));

  const scroll = (direction) => {
    if (scrollerRef.current) {
      const scrollAmount = direction === "left" ? -400 : 400;
      scrollerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const cards = scroller.querySelectorAll("article");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        {
          x: 100,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 border-b border-line-grey bg-white overflow-hidden" id="best-sellers">
      <div className="px-[clamp(20px,5vw,64px)] flex justify-between items-end gap-6 mb-12">
        <div className="flex flex-col md:flex-row justify-between w-full items-start md:items-end gap-6">
          <TextReveal as="h2" className="font-display text-[clamp(44px,6vw,80px)] font-black uppercase leading-[0.9] tracking-[-0.02em]">
            Best
            <br />
            Sellers
          </TextReveal>
          <div className="flex items-center gap-4 justify-between w-full md:w-auto">
            <p className="max-w-[280px] font-mono text-[10px] uppercase tracking-[0.14em] text-mid-grey leading-relaxed hidden md:block">
              The six pieces that never leave rotation.
            </p>
            {/* Scroll navigation arrows */}
            <div className="flex gap-2">
              <button
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line-grey bg-white text-ink transition-all duration-300 hover:border-ink hover:bg-ink hover:text-white"
                id="bestPrev"
                aria-label="Scroll left"
                onClick={() => scroll("left")}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M15 6l-6 6 6 6" />
                </svg>
              </button>
              <button
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line-grey bg-white text-ink transition-all duration-300 hover:border-ink hover:bg-ink hover:text-white"
                id="bestNext"
                aria-label="Scroll right"
                onClick={() => scroll("right")}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Scroller */}
      <div
        ref={scrollerRef}
        className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory px-[clamp(20px,5vw,64px)] pb-8"
        style={{ scrollbarWidth: "none" }}
        id="bestScroller"
      >
        {bestSellers.map((product, idx) => (
          <div key={idx} className="w-[280px] sm:w-[320px] shrink-0 snap-start">
            <ProductCard
              name={product.name}
              spec={product.spec}
              price={product.price}
              cat={product.cat}
              image={product.image}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
