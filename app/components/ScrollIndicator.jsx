"use client";

export default function ScrollIndicator() {
  const handleClick = () => {
    if (window.__lenis) {
      const target = document.getElementById("categories");
      if (target) {
        window.__lenis.scrollTo(target, { duration: 1.6 });
      }
    }
  };

  return (
    <button
      onClick={handleClick}
      className="group absolute bottom-8 left-[clamp(20px,5vw,64px)] z-10 flex flex-col items-center gap-2"
      aria-label="Scroll to next section"
      data-cursor="SCROLL"
    >
      <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 group-hover:border-ink/60 group-hover:bg-ink/5">
        <svg
          className="h-4 w-4 animate-[float_2s_ease-in-out_infinite]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </button>
  );
}
