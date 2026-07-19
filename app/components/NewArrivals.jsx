"use client";

import { useState, useRef, useEffect } from "react";
import { PRODUCTS } from "../data/products";
import ProductCard from "./ProductCard";
import TextReveal from "./TextReveal";
import { gsap } from "gsap";

export default function NewArrivals() {
  const [activeFilter, setActiveFilter] = useState("all");
  const gridRef = useRef(null);

  const filters = [
    { label: "All", value: "all" },
    { label: "Oversized", value: "oversized" },
    { label: "Graphic", value: "graphic" },
    { label: "Plain", value: "plain" },
    { label: "Best Sellers", value: "best" },
  ];

  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeFilter === "all") return true;
    const cats = product.cat.split(" ");
    return cats.includes(activeFilter);
  });

  // Animate grid items when filter changes
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll("article");
    if (cards.length === 0) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 30, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.05, ease: "power3.out" }
    );
  }, [activeFilter]);

  const handleFilterClick = (value) => {
    const cards = gridRef.current?.querySelectorAll("article");
    if (cards && cards.length > 0) {
      gsap.to(cards, {
        opacity: 0,
        y: -15,
        duration: 0.3,
        stagger: 0.02,
        ease: "power2.in",
        onComplete: () => {
          setActiveFilter(value);
        },
      });
    } else {
      setActiveFilter(value);
    }
  };

  return (
    <section className="py-24 px-[clamp(20px,5vw,64px)] border-b border-line-grey bg-paper" id="new-arrivals">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <div>
          <TextReveal as="h2" className="font-display text-[clamp(44px,6vw,80px)] font-black uppercase leading-[0.9] tracking-[-0.02em]">
            New
            <br />
            Arrivals
          </TextReveal>
        </div>
        <p className="max-w-[320px] font-mono text-[11px] uppercase tracking-[0.14em] text-mid-grey leading-relaxed">
          Drop 04 landed this week. Filter by cut to find your fit.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-12">
        {filters.map((filter) => (
          <button
            key={filter.value}
            className={`px-6 py-2.5 rounded-full font-mono text-[10px] uppercase tracking-widest border transition-all duration-300 ${
              activeFilter === filter.value
                ? "bg-ink text-white border-ink"
                : "border-line-grey bg-white text-ink/65 hover:border-ink/40 hover:text-ink"
            }`}
            onClick={() => handleFilterClick(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="arrivalGrid">
        {filteredProducts.map((product, idx) => (
          <ProductCard
            key={`${activeFilter}-${idx}`}
            name={product.name}
            spec={product.spec}
            price={product.price}
            cat={product.cat}
            image={product.image}
          />
        ))}
      </div>

      {/* View All */}
      <div className="flex justify-center mt-16">
        <a
          href="#"
          className="group relative inline-flex items-center gap-3 border border-ink bg-transparent px-8 py-4 font-mono text-[12px] uppercase tracking-[0.1em] text-ink transition-colors duration-500 hover:bg-ink hover:text-white"
          data-cursor="EXPLORE"
        >
          <span>View All Products</span>
          <svg
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </section>
  );
}
