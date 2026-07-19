"use client";

import { useState } from "react";
import { gsap } from "gsap";

export default function ProductCard({ name, spec, price, cat, image }) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    // Fire a custom event to notify the Nav component to update cart count
    const event = new CustomEvent("quick-add-to-bag");
    window.dispatchEvent(event);
  };

  const toggleWishlist = (e) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <article
      className="group relative flex flex-col bg-white border border-line-grey transition-all duration-500 hover:-translate-y-2.5 hover:shadow-2xl"
      data-cat={cat}
      data-cursor="VIEW"
    >
      {/* Image Frame */}
      <div className="relative aspect-[3/4] overflow-hidden bg-bone">
        <img
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
          src={image}
          alt={name}
          loading="lazy"
        />

        {/* Actions overlay */}
        <div className="absolute top-4 right-4 z-10">
          <button
            className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm shadow-md transition-all duration-300 hover:bg-white hover:scale-110 ${
              isWishlisted ? "text-ink" : "text-ink/40"
            }`}
            aria-label="Add to wishlist"
            onClick={toggleWishlist}
          >
            <svg
              className="h-[18px] w-[18px]"
              viewBox="0 0 24 24"
              fill={isWishlisted ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M12 21s-7-4.5-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.5-9 9-9 9z" />
            </svg>
          </button>
        </div>

        {/* Quick Add Button */}
        <button
          className="absolute bottom-0 left-0 right-0 py-4 bg-ink text-white font-mono text-[10px] uppercase tracking-[0.2em] translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
          onClick={handleQuickAdd}
        >
          + Quick Add
        </button>
      </div>

      {/* Card Info */}
      <div className="flex items-start justify-between p-4 bg-white border-t border-line-grey">
        <div>
          <h3 className="font-display text-lg font-black uppercase tracking-wide leading-tight text-ink">
            {name}
          </h3>
          <div className="font-mono text-[10px] uppercase tracking-wider text-mid-grey mt-1">
            {spec}
          </div>
        </div>
        <div className="font-mono text-sm font-semibold tracking-tight text-ink">
          {price}
        </div>
      </div>
    </article>
  );
}
