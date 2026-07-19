"use client";

export default function FloatingCard() {
  return (
    <div
      className="group absolute bottom-12 right-8 z-10 w-[200px] overflow-hidden rounded-sm bg-white shadow-lg transition-all duration-500 hover:-translate-y-2.5 hover:shadow-2xl"
      data-cursor="SHOP"
    >
      <div className="relative aspect-square overflow-hidden bg-[#f0f0f0]">
        <img
          src="/images/image-14.jpg"
          alt="Oversized Tee"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      </div>
      <div className="px-3.5 py-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-mid-grey">
          Oversized Tee
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-mid-grey/60">
          220GSM / Black
        </p>
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide">$64</span>
          <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.15em] text-ink transition-colors group-hover:text-dark-grey">
            View Product
            <svg
              className="h-2.5 w-2.5 transition-transform duration-300 group-hover:translate-x-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
